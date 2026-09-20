import type { MetadataRoute } from 'next'

import { locales } from '@ellamizuki/i18n'
import { DOC_SLUGS } from '@ellamizuki/content'
import { localeHref } from '@/lib/metadata'

const PATHS = ['', '/docs', ...DOC_SLUGS.map((slug) => `/docs/${slug}`)]

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = []

  for (const locale of locales) {
    for (const path of PATHS) {
      entries.push({
        url: localeHref(locale, path),
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: path === '' ? 1 : 0.8,
        alternates: {
          languages: Object.fromEntries(locales.map((other) => [other, localeHref(other, path)])),
        },
      })
    }
  }

  return entries
}
