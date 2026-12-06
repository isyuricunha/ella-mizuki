import { test, expect } from './preview'

test('phone users can open every destination and dismiss the menu with Escape', async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/pt')
  const menu = page.locator('.mobile-nav')
  const button = menu.locator('summary')
  await expect(button).toBeVisible()
  await button.focus()
  await page.keyboard.press('Enter')
  const items = menu.getByRole('link')
  await expect(items).toHaveCount(6)
  for (const item of await items.all()) {
    const box = await item.boundingBox()
    expect(box).not.toBeNull()
    expect(box!.height).toBeGreaterThanOrEqual(44)
    expect(box!.x).toBeGreaterThanOrEqual(0)
    expect(box!.x + box!.width).toBeLessThanOrEqual(375)
  }
  await page.keyboard.press('Escape')
  await expect(button).toBeFocused()
  await expect(items.first()).toBeHidden()
})

test('language alternatives keep the open document and expose the current locale', async ({
  page,
}) => {
  await page.goto('/pt/docs/architecture')
  const languages = page.getByRole('navigation', { name: 'Idiomas' })
  await expect(languages.locator('[aria-current]')).toHaveText('Português')
  await expect(languages.getByRole('link')).toHaveCount(6)
  await expect(languages.getByRole('link', { name: 'Deutsch' })).toHaveAttribute(
    'href',
    '/de/docs/architecture',
  )
  await expect(page.locator('.desktop-nav [aria-current]')).toHaveText('Docs')
})

test('the section index follows the actual section in a wide, short window', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 620 })
  await page.goto('/pt')
  await page
    .locator('#what-i-do')
    .evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'instant' }))
  await expect(page.locator('.desktop-nav [aria-current="location"]')).toHaveAttribute(
    'href',
    '/pt#what-i-do',
  )
})

test('reduced motion keeps a visible wordmark and decorative image assets decode', async ({
  page,
}) => {
  await page.goto('/')
  await expect(page.locator('html')).toHaveClass(/loom-(live|off)/)
  await expect(page.locator('.hero-name')).not.toHaveCSS('color', 'rgba(0, 0, 0, 0)')
  for (const [selector, attr] of [
    ['meta[property="og:image"]', 'content'],
    ['link[rel="icon"]', 'href'],
  ]) {
    const raw = await page.locator(selector!).first().getAttribute(attr!)
    expect(raw).toBeTruthy()
    // Exercise the asset in the environment under test, not the canonical domain.
    const path = new URL(raw!, page.url()).pathname
    const image = await page.evaluate(async (src) => {
      const img = new Image()
      img.src = src
      await img.decode()
      const thumb = document.createElement('canvas')
      thumb.width = thumb.height = 40
      const ctx = thumb.getContext('2d')!
      ctx.drawImage(img, 0, 0, 40, 40)
      return {
        w: img.naturalWidth,
        h: img.naturalHeight,
        colors: new Set(ctx.getImageData(0, 0, 40, 40).data).size,
      }
    }, path)
    expect(image.w).toBeGreaterThan(0)
    expect(image.h).toBeGreaterThan(0)
    expect(image.colors).toBeGreaterThan(4)
    if (path === '/og.png') expect([image.w, image.h]).toEqual([1200, 630])
  }
})

for (const locale of ['en', 'pt', 'es', 'fr', 'de', 'ja', 'zh-CN']) {
  test('cards, reading gutters and long inline paths: ' + locale, async ({ page }) => {
    const prefix = locale === 'en' ? '' : '/' + locale
    await page.setViewportSize({ width: 320, height: 780 })
    await page.goto(prefix + '/docs')
    const first = await page.locator('.doc-row').first().boundingBox()
    expect(first?.x).toBeGreaterThanOrEqual(12)
    await page.goto(prefix + '/docs/architecture')
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /\/og\.png$/)
    await expect(page.locator('meta[property="og:image:alt"]')).not.toHaveAttribute('content', '')
    const overflow = await page.locator('.doc-body :not(pre) > code').evaluateAll((nodes) =>
      nodes
        .filter((el) => {
          if (el.closest('pre')) return false
          return [...el.getClientRects()].some((r) => r.left < -1 || r.right > innerWidth + 1)
        })
        .map((n) => n.textContent),
    )
    expect(overflow).toEqual([])
  })
}

test('a failed WebGL context retries 2D on a fresh canvas without hiding the name', async ({
  page,
}) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext
    const originalCanvases = new WeakSet<HTMLCanvasElement>()
    HTMLCanvasElement.prototype.getContext = function (
      this: HTMLCanvasElement,
      ...args: Parameters<typeof original>
    ) {
      if (this.matches('.loom-canvas')) {
        if (args[0] === 'webgl2') {
          originalCanvases.add(this)
          throw new DOMException('Context initialization failed', 'InvalidStateError')
        }
        if (originalCanvases.has(this)) throw new Error('2D retried on a WebGL-owned canvas')
      }
      return Reflect.apply(original, this, args)
    } as typeof original
  })
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.goto('/')
  await expect(page.locator('html')).toHaveClass(/loom-live/)
  await expect(page.locator('.hero-name')).toBeVisible()
  expect(errors).toEqual([])
})
