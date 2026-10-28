import { describe, expect, it } from 'vitest'

import { localeHref, ogLocale, pageOpenGraph } from '@/lib/metadata'

describe('open graph metadata helpers', () => {
  it('maps routing locales to the language_TERRITORY og:locale format', () => {
    expect(ogLocale('pt')).toBe('pt_BR')
    expect(ogLocale('zh-CN')).toBe('zh_CN')
    expect(ogLocale('en')).toBe('en_US')
    for (const locale of ['pt', 'es', 'fr', 'de', 'ja', 'zh-CN']) {
      expect(ogLocale(locale)).toMatch(/^[a-z]{2}_[A-Z]{2}$/)
    }
  })

  it('maps unknown locales to the default locale OG mapping', () => {
    expect(ogLocale('xx')).toBe('en_US')
  })

  it('builds page-level og:url per path, not the home URL', () => {
    expect(pageOpenGraph('pt', '/docs/overview').url).toBe(
      'https://ella.yuricunha.com/pt/docs/overview',
    )
    expect(pageOpenGraph('en', '/docs').url).toBe('https://ella.yuricunha.com/docs')
    expect(pageOpenGraph('de').url).toBe('https://ella.yuricunha.com/de')
  })

  it('keeps localeHref canonical rules stable', () => {
    expect(localeHref('en', '/docs/design')).toBe('https://ella.yuricunha.com/docs/design')
    expect(localeHref('fr', '/docs/design')).toBe('https://ella.yuricunha.com/fr/docs/design')
  })
})
