# Ella Mizuki site — agent guidelines

Ella Mizuki's public site (ella.yuricunha.com), a Next.js 16 monorepo
built with pnpm + turborepo. Docs and UI copy are translated into 7 locales
(en, pt, es, fr, de, ja, zh-CN).

## Workspace layout

```
apps/web/                Next.js 16 app (App Router, static SSG, no server runtime)
  src/app/[locale]/      routes (home, docs, docs/[slug], not-found)
  src/components/        Header (client), Footer, sections, Reveal (client), Boot (client)
  src/i18n/              next-intl routing, request, navigation
  src/lib/docs.ts        markdown -> sanitized HTML pipeline
packages/ui/             YuTheme canonical CSS (styles/)
packages/i18n/           locale list + messages/*.json (7 locales, identical key trees)
packages/content/        docs source: docs/<locale>/<slug>.md (6 docs x 7 locales)
packages/tsconfig/       shared base + nextjs configs
```

## Commands

```sh
pnpm install            # install everything (workspace)
pnpm dev                # turbo dev: Next on :3000 (HMR)
pnpm type-check         # tsc over every package
pnpm lint               # eslint (flat config at repo root)
pnpm test               # vitest: i18n key parity, docs integrity, markdown pipeline
pnpm build              # production build (static 60 routes)
pnpm format:check       # prettier
```

Node >= 24 is required (engines) and pnpm is pinned via `packageManager`
(pnpm@12.3.4, enable with corepack).

## Rules

- i18n: every user-visible string lives in `packages/i18n/messages/<locale>.json`.
  All 7 locales MUST keep the exact same key tree (the vitest suite enforces
  this, plus no empty strings, no `{{placeholder}}` leftovers). Never add a key
  to one locale only.
- Docs: Markdown lives in `packages/content/docs/<locale>/<slug>.md` with
  frontmatter `title`, `description`, `order`, `updated` (ISO date). The six
  slugs (overview, architecture, content, design, development, deployment)
  exist in every locale; missing files fall back to English at read time but
  the tests flag real gaps.
- Styling: plain global CSS (YuTheme tokens), no Tailwind. `globals.css` is a
  1:1 port of the previous Astro theme including header/footer/sections/docs
  styles. Tokens live in the `:root` block; canonical YuTheme files stay in
  `packages/ui/styles/`.
- Components: server components by default. `'use client'` only for
  interactivity (Header menu/scrollspy, Reveal, Boot). Keep hooks out of
  server files.
- Next 16 conventions: `proxy.ts` (not `middleware.ts`), `next/font/local`,
  `serverExternalPackages` for packages that read the filesystem.
- TypeScript 6.x is pinned: typescript-eslint and eslint-config-next do not
  support TS 7 yet.
- Commit identity: `Ella Mizuki <ella@yuricunha.com>`.
- Prose (any language): no em dashes, no en dashes, no double hyphens.

## CI and deploy

GitLab CI runs on every push: `quality` (pnpm install --frozen-lockfile,
type-check, lint, test, format:check, knip, pnpm audit --prod), then `build`,
plus SAST and Secret Detection templates. A stale `pnpm-lock.yaml` fails the frozen install, so
commit lockfile updates together with dependency bumps. After pushing,
monitor the pipeline until it finishes. Deploy is on Vercel (project
`ella-mizuki`): Next.js preset, `pnpm build`, static output, no server
runtime.

## E2E

`~/ella/scripts/e2e-site/run.mjs` drives the dedicated Ella browser
(docker, cloud-lab) over CDP against the local dev server via Tailscale
(`http://100.78.106.99:3000`). It checks layout, overflow across viewports,
scrollspy, mobile menu, the full i18n matrix, docs pages, 404 and takes
screenshots into `~/ella/images/e2e/`. Run it after significant UI changes.
