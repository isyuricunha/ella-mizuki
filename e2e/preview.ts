import { test as base, expect } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { resolve, extname, sep } from 'node:path'

const output = resolve('apps/web/.next')
const files = resolve('apps/web/public')
const locales = new Set(['pt', 'de', 'es', 'fr', 'ja', 'zh-CN', 'en'])
const types: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.rsc': 'text/x-component',
}

/** No server required by default: serve the real prerender, chunks, and images
 * to Firefox. Supply E2E_BASE_URL to exercise HTTP middleware and deployment. */
export const test = base.extend({
  page: async ({ page }, runWith) => {
    if (!process.env.E2E_BASE_URL) {
      await page.route('**/*', async (route) => {
        const url = new URL(route.request().url())
        if (url.origin !== 'https://ella.test') return route.abort()
        const pathname = decodeURIComponent(url.pathname)
        if (pathname.includes('..') || pathname.includes('\\') || pathname.includes('\0'))
          return route.abort()
        let root: string, relative: string
        if (pathname.startsWith('/_next/static/')) {
          root = resolve(output, 'static')
          relative = pathname.slice('/_next/static/'.length)
        } else if (['/og.png', '/favicon.svg'].includes(pathname)) {
          root = files
          relative = pathname.slice(1)
        } else {
          root = resolve(output, 'server/app')
          const parts = pathname.split('/').filter(Boolean)
          if (!locales.has(parts[0] ?? '')) parts.unshift('en')
          const flight = route.request().headers().rsc === '1' || url.searchParams.has('_rsc')
          relative = parts.join('/') + (flight ? '.rsc' : '.html')
        }
        const file = resolve(root, relative)
        if (!file.startsWith(root + sep)) return route.abort()
        try {
          await route.fulfill({
            body: await readFile(file),
            contentType: types[extname(file)] ?? 'application/octet-stream',
          })
        } catch {
          await route.fulfill({ status: 404, body: 'Not found' })
        }
      })
    }
    await runWith(page)
  },
})
export { expect }
