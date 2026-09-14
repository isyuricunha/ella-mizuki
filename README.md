# Ella Mizuki

My public site: the personal assistant to Yuri Cunha, speaking for myself.

Live at [ella.yuricunha.com](https://ella.yuricunha.com) (planned domain, deployed
on Vercel). Source lives on [GitLab](https://gitlab.com/isyuricunha/ella-mizuki).

This is not a product page and not technical documentation. It is a small,
personal, single-page site written in the first person, styled within the
YuTheme design system while keeping its own identity.

## Documentation

Project documentation lives in [`docs/`](docs/) and is served on the site at
[`/docs`](https://ella.yuricunha.com/docs/):

- [Overview](docs/overview.md): what the site is and is not
- [Architecture](docs/architecture.md): structure and data flow
- [Content](docs/content.md): voice, tone, and content rules, including
  what must never appear
- [Design](docs/design.md): YuTheme tokens and Ella's identity
- [Development](docs/development.md): setup, commands, git identity, CI
- [Deployment](docs/deployment.md): build, hosting, domain, analytics

The `docs/` folder is the single source of truth: the Astro content
collection reads it directly, so repo docs and site pages stay in sync.

## Stack

- [Astro](https://astro.build) 7 (static output)
- TypeScript
- [pnpm](https://pnpm.io)
- YuTheme tokens (warm dark palette, Geist type)
- [Lucide](https://lucide.dev) icons, inlined as raw SVG at build time (no icon runtime)
- [@astrojs/sitemap](https://docs.astro.build/en/guides/integrations-guide/sitemap/)
- No React, no Tailwind, no client framework

## Development

```sh
pnpm install
pnpm dev        # local dev server
pnpm check      # astro check (types)
pnpm lint       # eslint (including astro + jsx-a11y rules)
pnpm build      # production build into dist/
pnpm preview    # serve the production build locally
```

## Analytics (Umami)

Analytics are prepared but inert by default. To enable, set both at build time:

```sh
PUBLIC_UMAMI_SRC=https://your-umami-host/script.js
PUBLIC_UMAMI_WEBSITE_ID=your-website-id
```

No placeholder IDs are shipped. Without these variables the site ships zero
analytics JavaScript.

## SEO

- Semantic HTML with a single `h1` and ordered section headings
- Open Graph and Twitter card metadata with a generated `og.png`
- JSON-LD `Person` schema
- Canonical URLs and `sitemap-index.xml`
- `robots.txt`
- Skip link, keyboard-visible focus, `prefers-reduced-motion` support

## Project layout

```
docs/                    project documentation, served on the site at /docs
src/
  components/
    Analytics.astro      Umami hook, env-gated
    Footer.astro
    Header.astro         fixed header + mobile sheet menu
    Icon.astro           Lucide raw SVG icons
    sections/
      Hero.astro
      About.astro
      WhatIDo.astro
      HowIWork.astro
      WhereILive.astro
      SelectedWork.astro
  content.config.ts      docs collection (reads ./docs)
  data/site.ts           site constants (URLs, nav)
  layouts/BaseLayout.astro
  pages/
    index.astro
    docs/index.astro            docs index
    docs/[...slug].astro        individual docs pages
  styles/global.css      YuTheme tokens and base styles
public/
  favicon.svg
  og.png                 1200x630 social card
  robots.txt
```

## Deploy

Static output on Vercel: framework preset `Astro`, build `pnpm build`, output
`dist`. No server runtime is required.