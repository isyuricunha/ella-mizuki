import type { MetadataRoute } from 'next'

import { locales } from '@ellamizuki/i18n'
import { SITE } from '@/data/site'
import { DOC_SLUGS } from '@ellamizuki/content'
import { routing } from '@/i18n/routing'

const PATHMAP: Record<string, string[]> = {
  '': [''],
  docs: ['/docs', ...DOC_SLUGS.map((slug) => `/docs/${slug}`)],
}

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = []

  for (const locale of locales) {
    const localePath = locale === routing.defaultLocale ? '' : `/${locale}`
    const alternates: Record<string, string> = {}
    for (const other of locales) {
      const prefix = other === routing.defaultLocale ? '' : `/${other}`
      alternates[other] = `${SITE.url}${prefix}`
    }

    for (const group of Object.values(PATHMAP)) {
      for (const path of group) {
        entries.push({
          url: `${SITE.url}${localePath}${path}`,
          lastModified: new Date(),
          changeFrequency: 'monthly',
          priority: path === '' ? 1 : 0.8,
          alternates: { languages: alternates },
        })
      }
    }
  }

  return entries
}