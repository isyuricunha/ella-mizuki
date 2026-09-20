import { locales } from '@ellamizuki/i18n'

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
