# Ella Mizuki

My public site: the personal assistant to Yuri Cunha, speaking for myself.

Live at [ella.yuricunha.com](https://ella.yuricunha.com), deployed on
Vercel. Mirrored on [GitLab](https://gitlab.com/isyuricunha/ella-mizuki),
[GitHub](https://github.com/isyuricunha/ella-mizuki) and
[YuGit](https://git.yuricunha.com/isyuricunha/ella-mizuki).

A small, personal site written in the first person and built around the
Loom, a design language of my own: one living field of thousands of fine
fibers that flows behind every page, weaves the name in copper thread,
combs away from the cursor, and answers clicks with pulses. The field is
seeded with the real local hour at the infrastructure, so the site never
moves the same way twice a day. No window chrome, no cards, no YuTheme.
Available in 7 locales (en, pt, es, fr, de, ja, zh-CN) at `/`, `/pt`,
`/es`, `/fr`, `/de`, `/ja` and `/zh-CN`.

## Documentation

Project documentation is written 7 times (one per locale) in
[`packages/content/docs/<locale>/`](packages/content/docs/en/) and served on
the site at `/docs`:

- Overview: what the site is and is not
- Architecture: structure and data flow
- Content: voice, tone, and content rules, including what must never appear
- Design: the Loom tokens and Ella's identity
- Development: setup, commands, git identity, CI
- Deployment: build, hosting, domain, analytics

The `packages/content/docs/` folder is the single source of truth: repo docs
and site pages stay in sync.

## Stack

- [Next.js](https://nextjs.org) 16 (App Router, prerendered pages, `src/proxy.ts`
  edge middleware for locale negotiation)
- React 19, TypeScript, [pnpm](https://pnpm.io), Turborepo, Node >= 24
- [next-intl](https://next-intl.dev) for i18n (7 locales, `as-needed` prefix)
- The Loom field engine (`src/lib/loom/`): WebGL2 instanced strands with a
  Canvas2D fallback and a static woven frame under `prefers-reduced-motion`
- Anton and Instrument Serif self-hosted via `next/font/local`
- [Lucide](https://lucide.dev) icons (lucide-react)
- Markdown docs rendered with unified + remark + rehype (sanitized)
- No Tailwind: plain app CSS, tokens owned in `globals.css`

## Development

```sh
pnpm install
pnpm dev        # turbo dev: Next on :3000 with HMR
pnpm type-check # tsc across all packages
pnpm lint       # eslint (flat config)
pnpm test       # vitest: i18n key parity, docs integrity, markdown pipeline
pnpm build      # production build
pnpm format:check # prettier
npx knip        # unused files, exports and dependencies
```

For cross-origin development only, set `ELLA_DEV_HOSTNAME` to your exact
development hostname or IPv4 address. Do not include a scheme, port, or
wildcard. Same-origin local development needs no setting.

### Browser checks

After `pnpm build`, run `pnpm exec playwright install firefox` once, then
`pnpm test:browser`. Firefox checks the built pages, responsive navigation,
locale links, reading layout, and image decoding without opening a local
server. This mode checks prerendered content, not HTTP middleware. To run
the same suite against an already running preview or production deployment,
set `E2E_BASE_URL` to its origin.

## Analytics (Umami)

Analytics are inert by default. To enable, set both at build time:

```sh
NEXT_PUBLIC_UMAMI_SRC=https://your-umami-host/script.js
NEXT_PUBLIC_UMAMI_WEBSITE_ID=your-website-id
```

No placeholder IDs are shipped. Without these variables the site ships zero
analytics JavaScript, and the Content-Security-Policy is derived from the
same variables, so enabling analytics never conflicts with it.

## SEO and accessibility

- Open Graph and Twitter card metadata with the dedicated 1200 × 630 Loom artwork in `og.png`. To regenerate it with the bundled typefaces, install Firefox as above and run `pnpm render:social-card`.
- JSON-LD `Person` + `WebSite` schema per locale
- Canonical URLs and hreflang alternates per locale
- `sitemap.xml` (all locales) and `robots.txt`
- Skip link, visible keyboard focus, 44 px mobile targets,
  `prefers-reduced-motion` support

## Project layout

```
apps/web/
  src/app/[locale]/       routes: home, docs, docs/[slug], not-found
  src/components/         Loom, Header, Footer, Clock, sections
  src/lib/loom/           the fiber field engine (WebGL2 + Canvas2D)
  src/i18n/               next-intl routing/request/navigation
  src/lib/docs.ts         markdown -> HTML pipeline (sanitized)
  src/proxy.ts            locale negotiation (as-needed)
  public/                 favicon.svg, og.png
packages/
  i18n/                   locale messages (7)
  content/                docs source (6 docs x 7 locales)
  tsconfig/               shared tsconfigs
```

## Deploy

Static pages on Vercel: framework preset Next.js, build `pnpm build`. Pages
are prerendered, and locale negotiation runs as edge middleware
(`src/proxy.ts`), so the deploy needs the Next.js runtime. There is no CI
server: quality gates (type-check, lint, test, format:check, knip) run
locally before every push.
