import { describe, expect, it } from 'vitest'

import { localeHref, ogLocale, pageSocialMetadata } from '@/lib/metadata'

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

  it('keeps a complete localized image card for every docs URL', () => {
    const path = '/docs/overview'
    const social = pageSocialMetadata(
      'pt',
      path,
      'Visão geral',
      'Sobre este site',
      'Cartão da Ella',
    )
    expect(social.openGraph).toMatchObject({
      url: localeHref('pt', path),
      locale: 'pt_BR',
      title: 'Visão geral',
      description: 'Sobre este site',
      images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Cartão da Ella' }],
    })
    expect(social.twitter.images).toEqual(social.openGraph.images)
    expect(social.twitter.title).toBe(social.openGraph.title)
  })

  it('keeps localeHref canonical rules stable', () => {
    expect(localeHref('en', '/docs/design')).toBe('https://ella.yuricunha.com/docs/design')
    expect(localeHref('fr', '/docs/design')).toBe('https://ella.yuricunha.com/fr/docs/design')
  })
})
