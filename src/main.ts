const header = document.querySelector<HTMLElement>("#site-header")!
const hero = document.querySelector<HTMLElement>(".hero")!
const video = document.querySelector<HTMLVideoElement>("#film")!
const playButton = document.querySelector<HTMLButtonElement>("#film-play")!
const soundButton = document.querySelector<HTMLButtonElement>("#film-sound")!
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)")

// Watched rather than read from scrollY, which would force a layout at load.
new IntersectionObserver(([entry]) =>
  header.classList.toggle("is-scrolled", !entry!.isIntersecting),
).observe(document.querySelector("#scroll-sentinel")!)

// The header sits on the blue hero until the hero scrolls away.
new IntersectionObserver(([entry]) => header.classList.toggle("is-solid", !entry!.isIntersecting), {
  rootMargin: "-76px 0px 0px 0px",
}).observe(hero)

// On Android, the APK comes first and the header button gets it, since the
// App Store is no use there.
if (/Android/i.test(navigator.userAgent)) {
  const apk = document.querySelectorAll<HTMLAnchorElement>("a.get-option[href$='.apk']")
  for (const link of apk) link.parentElement!.querySelector(".get-icon")!.after(link)
  document.querySelector<HTMLAnchorElement>("#header-cta")!.href = apk[0]!.href
}

const reveals = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      entry.target.classList.add("is-visible")
      reveals.unobserve(entry.target)
    }
  },
  { rootMargin: "0px 0px -8% 0px" },
)
for (const element of document.querySelectorAll(".reveal")) reveals.observe(element)

// The poster waits until the film is near, so it doesn't compete with the
// hero. The tall cut plays on phones held upright, and its poster matches.
const posterObserver = new IntersectionObserver(
  ([entry]) => {
    if (!entry!.isIntersecting) return
    const tall = matchMedia("(max-width: 640px) and (orientation: portrait)").matches
    video.poster = tall ? video.dataset.posterTall! : video.dataset.poster!
    posterObserver.disconnect()
  },
  { rootMargin: "800px 0px" },
)
posterObserver.observe(video)

// The formats strip and the hero's covers never stop moving on their own.
const motionButton = document.querySelector<HTMLButtonElement>("#motion")!
motionButton.addEventListener("click", () => {
  const still = document.documentElement.classList.toggle("still")
  motionButton.setAttribute("aria-label", still ? "Play moving pictures" : "Pause moving pictures")
})

function setLabel(button: HTMLButtonElement, pressed: boolean, label: string) {
  // Not aria-pressed: the label already changes to what the button does next,
  // and both together read as "Pause, pressed".
  button.dataset.on = String(pressed)
  button.querySelector(".film-label")!.textContent = label
}
video.addEventListener("play", () => setLabel(playButton, true, "Pause"))
video.addEventListener("pause", () => setLabel(playButton, false, "Play"))
video.addEventListener("volumechange", () =>
  setLabel(soundButton, !video.muted, video.muted ? "Sound on" : "Sound off"),
)
soundButton.addEventListener("click", () => {
  video.muted = !video.muted
  if (video.paused) {
    pausedByViewer = false
    void video.play()
  }
})

// Play the film muted while it's on screen, unless someone paused it or
// prefers less motion. Nothing downloads until it first comes into view.
let pausedByViewer = false
playButton.addEventListener("click", () => {
  pausedByViewer = !video.paused
  if (pausedByViewer) video.pause()
  else void video.play()
})
const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
  ?.saveData
new IntersectionObserver(
  ([entry]) => {
    if (!entry!.isIntersecting) return video.pause()
    if (!reducedMotion.matches && !saveData && !pausedByViewer) void video.play().catch(() => {})
  },
  { threshold: 0.5 },
).observe(video)
