// Checks the built site with axe, the way CI's Chrome sees it: light, dark,
// and 320 pixels wide, which is a desktop window zoomed to 400%. Run it
// after a build. CHROME_PATH names a browser when Chrome isn't installed.

import { resolve } from "node:path"
import { chromium } from "playwright-core"

const dist = resolve(import.meta.dir, "../dist")
const pages = ["/", "/privacy", "/support"]
const off: string[] = []
const server = Bun.serve({
  port: 0,
  async fetch(request) {
    const path = decodeURIComponent(new URL(request.url).pathname)
    for (const name of [path, `${path}.html`, `${path}/index.html`]) {
      const file = Bun.file(dist + name)
      if (await file.exists()) return new Response(file)
    }
    return new Response("Not found", { status: 404 })
  },
})
const executablePath = process.env.CHROME_PATH
const browser = await chromium.launch(executablePath ? { executablePath } : { channel: "chrome" })
const axe = await Bun.file(Bun.resolveSync("axe-core/axe.min.js", import.meta.dir)).text()

const looks = {
  light: { colorScheme: "light", viewport: { width: 1280, height: 800 } },
  dark: { colorScheme: "dark", viewport: { width: 1280, height: 800 } },
  narrow: { colorScheme: "light", viewport: { width: 320, height: 640 } },
} as const

const found = await Promise.all(
  Object.entries(looks).map(async ([look, options]) => {
    const problems: string[] = []
    const context = await browser.newContext({ ...options, reducedMotion: "reduce" })
    const page = await context.newPage()
    for (const path of pages) {
      const response = await page.goto(new URL(path, server.url).href)
      if (!response?.ok()) problems.push(`${path}: the build has no such page`)
      // The pages finish setting themselves up once the browser is idle.
      await page.waitForTimeout(400)
      await page.evaluate(axe)
      const wrong = await page.evaluate(async (off) => {
        const { axe } = window as unknown as { axe: typeof import("axe-core") }
        const { violations } = await axe.run(document, {
          iframes: false,
          runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"],
          rules: Object.fromEntries(off.map((rule) => [rule, { enabled: false }])),
        })
        const list = violations.flatMap((rule) =>
          rule.nodes.map((node) => `${rule.id}: ${node.target.join(" ")}`),
        )
        const { scrollWidth, clientWidth } = document.documentElement
        if (scrollWidth > clientWidth) list.push(`runs ${scrollWidth - clientWidth}px off the side`)
        return list
      }, off)
      problems.push(...wrong.map((problem) => `${path} (${look}) ${problem}`))
    }
    return problems
  }),
)

// The looks above ask for less motion, which hides the button that pauses it.
const moving = await browser.newPage()
await moving.goto(new URL("/", server.url).href)
const running = () =>
  moving.evaluate(
    () =>
      document
        .getAnimations()
        .filter(
          (one) => one.playState === "running" && one.effect?.getTiming().iterations === Infinity,
        ).length,
  )
const pause = moving.getByRole("button", { name: "Pause moving pictures" })
if ((await running()) === 0) found.push(["/ (moving) nothing moves, so there's nothing to check"])
await pause.press("Enter")
if ((await running()) > 0) found.push(["/ (moving) the pause button leaves something moving"])
await moving.getByRole("button", { name: "Play moving pictures" }).press("Enter")
if ((await running()) === 0) found.push(["/ (moving) the play button starts nothing"])
await browser.close()
await server.stop()

const problems = found.flat()
for (const problem of problems) console.error(problem)
console.log(`${pages.length} pages checked, ${problems.length} problems`)
process.exit(problems.length > 0 ? 1 : 0)
