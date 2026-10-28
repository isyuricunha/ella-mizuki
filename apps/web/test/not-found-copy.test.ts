import { describe, expect, it } from 'vitest'

import { resolveNotFoundCopy } from '@/lib/not-found-copy'

describe('global not-found copy resolution', () => {
  it('uses the URL locale prefix over the browser language', () => {
    const result = resolveNotFoundCopy('/de/gibtsnicht', 'pt-BR')
    expect(result.copy.lang).toBe('de')
    expect(result.copy.text).toBe(
      'Diese Seite hat sich verirrt. Sie ist nicht hier, aber ich bin da.',
    )
    expect(result.homeHref).toBe('/de')
  })

  it('resolves each prefixed locale with a locale-preserving home link', () => {
    for (const [prefix, lang] of [
      ['/pt', 'pt'],
      ['/es', 'es'],
      ['/fr', 'fr'],
      ['/ja', 'ja'],
    ] as const) {
      const result = resolveNotFoundCopy(`${prefix}/missing`, 'en-US')
      expect(result.copy.lang).toBe(lang)
      expect(result.homeHref).toBe(prefix)
    }
  })

  it('maps the zh-CN URL prefix to the Chinese copy', () => {
    const result = resolveNotFoundCopy('/zh-CN/missing', 'en-US')
    expect(result.copy.lang).toBe('zh-CN')
    expect(result.copy.text).toContain('走丢了')
    expect(result.homeHref).toBe('/zh-CN')
  })

  it('falls back to the browser language without a locale prefix', () => {
    const result = resolveNotFoundCopy('/missing', 'pt-BR')
    expect(result.copy.lang).toBe('pt')
    expect(result.homeHref).toBe('/')
  })

  it('falls back to English for an unknown path prefix', () => {
    const result = resolveNotFoundCopy('/xx/missing', 'en-US')
    expect(result.copy.lang).toBe('en')
    expect(result.homeHref).toBe('/')
  })

  it('prefers the URL locale even when the browser language differs', () => {
    const result = resolveNotFoundCopy('/ja/missing', 'de-DE')
    expect(result.copy.lang).toBe('ja')
    expect(result.homeHref).toBe('/ja')
  })
})
