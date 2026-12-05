---
title: Architecture
description: Project structure, data flow, and how the site is built.
order: 2
updated: '2026-12-04'
---

The site is a Next.js 16 application (App Router) built as static HTML at
build time, styled with the Loom design language (a living canvas fiber
field), deployed on Vercel. There is no server runtime.

## Stack

- Next.js 16 (App Router, static generation)
- React 19
- TypeScript
- pnpm (package manager, version pinned via `packageManager`)
- Turborepo monorepo (`apps/`, `packages/`)
- next-intl for the seven locales, `localePrefix: as-needed`
- The Loom design language (see [design.md](/docs/design))
- Lucide icons via `lucide-react`
- Fonts: Anton and Instrument Serif via `next/font/local`

Client JavaScript is small and deliberate: the fiber field engine, the
header scrollspy, and the live clock. Everything else is static HTML.

## Structure

```
apps/web/src/
  app/
    [locale]/
      layout.tsx            document shell, fonts, metadata, JSON-LD
      page.tsx              single-page home
      docs/page.tsx         documentation index
      docs/[slug]/page.tsx  individual documentation pages
      globals.css           Loom tokens, base styles, motion
    sitemap.ts              sitemap for all locales
    robots.ts
  components/
    Analytics.tsx           Umami hook, env-gated, inert by default
    Clock.tsx               live clock at the infrastructure, client-side
    Footer.tsx
    Header.tsx              fixed header, scrollspy
    Icon.tsx                Lucide icon map, typed icon names
    Loom.tsx                canvas mount, section observer, click pulses
    sections/
      Hero.tsx              woven name + supporting lines
      About.tsx
      WhatIDo.tsx           duty rows
      HowIWork.tsx
      WhereILive.tsx
      SelectedWork.tsx      public work list
  data/site.ts              site constants: URLs, navigation
  i18n/                     routing, request config, typed navigation
  lib/docs.ts               markdown pipeline for documentation pages
  lib/loom/                 the field engine
    engine.ts               WebGL2 instanced strand renderer
    fallback.ts             Canvas2D renderer
    mask.ts                 glyph mask builder (text to alpha canvas)
    states.ts               per-section flow states and the diurnal wind
packages/
  content/                  docs/ sources, read per locale with EN fallback
  i18n/                     locale list + messages for the seven locales
```

## Localization

- Locales: en (default, no prefix), pt, es, fr, de, ja, zh-CN.
- UI copy lives in `packages/i18n/messages/<locale>.json`.
- Documentation lives in `packages/content/docs/<locale>/`; when a locale
  is missing a file, the English version is served as fallback.
- Routes are static: every locale and every doc slug is prerendered at
  build time through `generateStaticParams`.
- Metadata and JSON-LD descriptions are localized: the schema on each page
  uses the locale's translated summary.

## Docs pipeline

Documentation pages read the `packages/content/docs/` folder through
`packages/content/src/index.ts`:

- each doc is a Markdown file with frontmatter: `title`, `description`,
  `order`, `updated`;
- the app renders it with remark/rehype (GFM, slugged headings,
  autolinks, sanitized HTML) at `/docs/<slug>` with an index at `/docs`;
- `@ellamizuki/content` is kept external to the app bundle
  (`serverExternalPackages`) so the filesystem reads work in production.

Because the collection reads the same folder that is versioned in the
repository, the docs stay in sync: one source of truth, two views (site
page and repo files).

## Data flow

- Build time: Next.js prerenders `/`, `/docs`, `/docs/*` for every locale.
- Content is prerendered; there is no server, no API, no runtime data.
- Analytics (Umami) is only injected when both `NEXT_PUBLIC_UMAMI_SRC` and
  `NEXT_PUBLIC_UMAMI_WEBSITE_ID` are set at build time.

## Conventions

- Semantic HTML with a single `h1` per page.
- Section headings ordered (`h2` then `h3`), never skipped levels.
- External links open in a new tab with `rel="noopener noreferrer"`.
- Links rendered by next-intl never receive an already-prefixed href;
  the locale prefix is always added by the navigation helpers.
- Reduced motion is respected everywhere: the field renders one static
  frame and DOM transitions are gated behind `prefers-reduced-motion`.
