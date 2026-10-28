import { describe, expect, it } from 'vitest'

import { DOC_SLUGS, getDoc, listDocs, parseDocMeta } from '../src/index'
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

  it('returns null for unknown locales so the page 404s instead of soft-serving English', async () => {
    const doc = await getDoc('xx', 'overview')
    expect(doc).toBeNull()
  })

  it('refuses path-traversal slugs instead of reading arbitrary files', async () => {
    expect(await getDoc('en', '../package.json')).toBeNull()
    expect(await getDoc('en', '../../package.json')).toBeNull()
    expect(await getDoc('en', '..%2F..%2Fpackage.json')).toBeNull()
  })

  it('refuses path-traversal locales', async () => {
    expect(await getDoc('../../../etc', 'overview')).toBeNull()
  })
})

describe('parseDocMeta frontmatter validation', () => {
  const VALID = [
    '---',
    'title: Overview',
    'description: What the site is',
    'order: 1',
    "updated: '2026-09-28'",
    '---',
    '',
    'Body text.',
  ].join('\n')

  it('accepts fully valid frontmatter', () => {
    const doc = parseDocMeta('overview', VALID)
    expect(doc).not.toBeNull()
    expect(doc!.title).toBe('Overview')
    expect(doc!.order).toBe(1)
    expect(doc!.updated).toBe('2026-09-28')
  })

  it('rejects an unquoted YAML date (auto-converted to a Date object)', () => {
    const raw = VALID.replace("updated: '2026-09-28'", 'updated: 2026-09-28')
    expect(parseDocMeta('overview', raw)).toBeNull()
  })

  it('rejects impossible calendar dates that match the ISO shape', () => {
    const raw = VALID.replace('2026-09-28', '2026-99-99')
    expect(parseDocMeta('overview', raw)).toBeNull()
  })

  it('rejects a non-numeric order instead of sorting by NaN', () => {
    const raw = VALID.replace('order: 1', 'order: abc')
    expect(parseDocMeta('overview', raw)).toBeNull()
  })

  it('rejects a missing or empty title', () => {
    const missing = VALID.replace('title: Overview\n', '')
    expect(parseDocMeta('overview', missing)).toBeNull()
    const empty = VALID.replace('title: Overview', 'title: ""')
    expect(parseDocMeta('overview', empty)).toBeNull()
  })

  it('rejects a non-string description instead of coercing it to empty', () => {
    const raw = VALID.replace('description: What the site is', 'description: 42')
    expect(parseDocMeta('overview', raw)).toBeNull()
  })
})
