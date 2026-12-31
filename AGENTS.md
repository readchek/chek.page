# chek.page development rules

These instructions apply throughout this repository. Follow the user's current
scope and explicit decisions first. Guidance and skills do not authorize extra work.

This repository is the static landing page for Chek. Read the
[website guide](docs/website.md) and the [design guide](docs/design.md) before
changing it. Product intent lives in the
[Chek repository](https://github.com/readchek/chek/blob/main/docs/product.md).

## Build and layout

```sh
bun install --frozen-lockfile
bun run dev        # http://127.0.0.1:18357, or set PORT
bun run lint && bun run format:check && bun run typecheck && bun run build
```

| Path | Contents |
| --- | --- |
| `src/` | The pages, styles, scripts and the development server |
| `scripts/build.ts` | Builds `dist/` and Cloudflare's prebuilt output |
| `public/` | Fonts, logos, screenshots and `extensions/index.json` |

- **Every push to `main` deploys chek.page**, so merge only with a maintainer's
  approval. Changes to public copy need their approval too.
- Keep `public/extensions/index.json` valid: Chek servers list it by default.
- Font files are named by their content hash. If one changes, update its name,
  CSS references and preload links together.
- Screenshots come from `apple/AppStore` in readchek/app; see the website guide.

## Scope and conduct

- Complete authorized work end to end. Continue routine, reversible steps without
  repeated approval; ask when a missing decision changes scope, risk, or correctness.
- Research, planning, and documentation requests do not authorize implementation.
  Stop when asked and resume only when the user authorizes it.
- Stay in this repository. Do not inspect or modify the old Chibi checkout without
  explicit authorization.
- Inspect the working tree before editing. Preserve unrelated changes, untracked
  files and exported `.agents/` skills. Never reset or clean the
  checkout to make your task easier.
- Do not commit, push, deploy, publish, or send external messages unless requested
  or already authorized. Use conventional commit messages when commits are requested.
- Delegate only when requested or explicitly called for by applicable instructions.
  Give agents independent scopes and synthesize their findings.
- Write concise, candid English. Separate facts, inference, and unperformed checks.
  Link primary sources for research claims. Use the Visualize skill when helpful.
- Keep README concise and project-facing. Put durable decisions in `docs/`, not
  session journals or speculative architecture documents.

## Editing and checks

1. Read affected code and applicable instructions before changing it.
2. Make focused edits. Do not rewrite source with Python, Perl, sed, or ad hoc
   JavaScript replacements for convenience.
3. Before structural or repeated transformations, check for suitable available
   language-aware codemods. Use them when they fit; otherwise use explicit patches.
   Do not install tooling merely to satisfy this rule.
4. Keep changes focused. Prefer concrete types and simple code; avoid speculative
   abstractions, unrelated refactors, and dependencies without a clear benefit.
5. Inspect the diff. Run the relevant existing formatter and focused checks.
   Format only files within scope and report material validation limits.

Established generators and formatters are allowed. Scripted source rewriting needs
an explicit user request or an established generator/codemod. Data processing and
artifact generation are separate from source rewriting.

**Do not write or add tests unless the user explicitly asks.** Relevant existing
tests, compiler checks, validators, and manual verification may be run. Do not
disguise new tests as temporary verification scripts.

## Bun

Preserve the existing `bun.lock`.

- Use Bun instead of Node.js, npm, pnpm, yarn, ts-node, or npx: `bun <file>`,
  `bun run <script>`, `bun install`, and `bunx <package> <command>`.
- Use `bun test` for authorized JavaScript/TypeScript tests. Do not write unrequested tests.
- Prefer Bun builds and HTML imports with Bun.serve for applicable new frontends.
  Do not introduce Vite or webpack; preserve established project tooling.
- Bun loads `.env`; do not add dotenv.
- Prefer Bun.serve over Express, bun:sqlite over better-sqlite3, Bun.redis over
  ioredis, Bun.sql over pg/postgres.js, and built-in WebSocket over ws.
- Prefer Bun.file for reads/writes and Bun's shell API over execa.
- Run `bun run lint` and `bun run format:check` before committing. Installed Bun API
  references live in `node_modules/bun-types/docs/`.

## Cloudflare

Prefer `cf` for new Cloudflare work. Check `cf --help` or `cf cli search` for
unfamiliar commands; do not assume Wrangler syntax applies.

If the affected project already has `wrangler.jsonc`, `wrangler.json`, or
`wrangler.toml`, keep Wrangler unless migration is requested. Use `cf migrate` for
an authorized migration. If cf fails in a project without Wrangler, investigate
and offer to report the failure; do not silently switch to Wrangler. CLI access
does not authorize deployment or production changes.
