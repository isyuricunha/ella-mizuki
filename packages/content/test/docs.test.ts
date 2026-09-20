import { describe, expect, it } from 'vitest'

import { DOC_SLUGS, getDoc, listDocs } from '../src/index'
import { locales } from '@ellamizuki/i18n'

describe('docs content', () => {
  it('parses exactly the six canonical slugs', () => {
    expect(DOC_SLUGS).toEqual([
      'overview',
      'architecture',
      'content',
      'design',
      'development',
      'deployment',
    ])
  })

  it('every locale resolves all six docs with full frontmatter', async () => {
    for (const locale of locales) {
      const docs = await listDocs(locale)
      expect(
        docs.map((d) => d.slug),
        `slug set mismatch in ${locale}`,
      ).toEqual([...DOC_SLUGS])
      for (const doc of docs) {
        expect(doc.title.trim().length, `${locale}/${doc.slug} title`).toBeGreaterThan(0)
        expect(doc.description.trim().length, `${locale}/${doc.slug} description`).toBeGreaterThan(
          0,
        )
        expect(doc.content.length, `${locale}/${doc.slug} content`).toBeGreaterThan(100)
        expect(String(doc.order), `${locale}/${doc.slug} order`).toMatch(/^\d+$/)
        expect(String(doc.updated), `${locale}/${doc.slug} updated`).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      }
    }
  })

  it('orders docs by frontmatter order', async () => {
    const docs = await listDocs('en')
    const orders = docs.map((d) => d.order)
    expect(orders).toEqual([...orders].sort((a, b) => a - b))
  })

  it('falls back to English for unknown locales without crashing', async () => {
    const doc = await getDoc('xx', 'overview')
    expect(doc).not.toBeNull()
    expect(doc?.slug).toBe('overview')
  })
})
