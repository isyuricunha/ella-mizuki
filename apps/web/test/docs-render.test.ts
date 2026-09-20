import { describe, expect, it } from 'vitest'

import { getDocHtml, listDocsFor } from '@/lib/docs'

describe('docs rendering pipeline', () => {
  it('renders markdown to sanitized HTML for every locale', async () => {
    for (const locale of ['en', 'pt', 'es', 'fr', 'de', 'ja', 'zh-CN'] as const) {
      const result = await getDocHtml(locale, 'overview')
      expect(result, `overview in ${locale}`).not.toBeNull()
      expect(result!.html, `overview html in ${locale}`).toContain('<h2')
      expect(result!.html, `unsafe markup in ${locale}`).not.toMatch(
        /<script|onerror=|javascript:/i,
      )
    }
  })

  it('returns null for a missing slug instead of throwing', async () => {
    const doc = await getDocHtml('en', 'does-not-exist')
    expect(doc).toBeNull()
  })

  it('lists the six docs per locale through the app loader', async () => {
    const list = await listDocsFor('en')
    expect(list).toHaveLength(6)
    expect(list.map((doc) => doc.slug)).toEqual([
      'overview',
      'architecture',
      'content',
      'design',
      'development',
      'deployment',
    ])
  })

  it('prefixes internal /docs links with the locale (except en)', async () => {
    const en = await getDocHtml('en', 'architecture')
    const pt = await getDocHtml('pt', 'architecture')
    expect(en!.html).toContain('href="/docs/design"')
    expect(pt!.html).toContain('href="/pt/docs/design"')
    expect(pt!.html).not.toContain('href="/docs/design"')
  })
})
