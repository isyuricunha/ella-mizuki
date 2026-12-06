import { locales } from '@ellamizuki/i18n'
import type { Locale } from '@ellamizuki/i18n'

import { SITE } from '@/data/site'
import { routing } from '@/i18n/routing'

/** Absolute URL for a locale-prefixed path, using the as-needed prefix rule. */
export function localeHref(locale: string, path = ''): string {
  const prefix = locale === routing.defaultLocale ? '' : `/${locale}`
  return `${SITE.url}${prefix}${path}`
}

/** Canonical + hreflang alternates for one concrete page path ('' for home). */
export function pageAlternates(locale: string, path = '') {
  return {
    canonical: localeHref(locale, path),
    languages: {
      ...Object.fromEntries(locales.map((l) => [l, localeHref(l, path)])),
      'x-default': localeHref(routing.defaultLocale, path),
    },
  }
}

/** Open Graph locales use the language_TERRITORY format (ogp.me), not raw BCP-47 tags. */
const OG_LOCALES: Record<Locale, string> = {
  en: 'en_US',
  pt: 'pt_BR',
  es: 'es_ES',
  fr: 'fr_FR',
  de: 'de_DE',
  ja: 'ja_JP',
  'zh-CN': 'zh_CN',
}

export function ogLocale(locale: string): string {
  const mapped = (OG_LOCALES as Record<string, string | undefined>)[locale]
  return mapped ?? OG_LOCALES[routing.defaultLocale]
}

/** Nested metadata objects are replaced by Next, never merged with the layout. */
export function pageSocialMetadata(
  locale: string,
  path: string,
  title: string,
  description: string,
  imageAlt: string,
) {
  const image = { url: '/og.png', width: 1200, height: 630, alt: imageAlt }
  return {
    openGraph: {
      type: 'website' as const,
      siteName: SITE.name,
      title,
      description,
      url: localeHref(locale, path),
      locale: ogLocale(locale),
      images: [image],
    },
    twitter: { card: 'summary_large_image' as const, title, description, images: [image] },
  }
}
