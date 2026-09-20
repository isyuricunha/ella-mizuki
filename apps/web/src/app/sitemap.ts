import type { MetadataRoute } from 'next'

import { DOC_SLUGS, listDocs } from '@ellamizuki/content'
import { defaultLocale, locales } from '@ellamizuki/i18n'
import { localeHref } from '@/lib/metadata'

const PATHS = ['', '/docs', ...DOC_SLUGS.map((slug) => `/docs/${slug}`)]

function toDate(iso: string | undefined): Date | undefined {
  if (!iso) return undefined
  const date = new Date(iso)
  return Number.isNaN(date.getTime()) ? undefined : date
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = []

  for (const locale of locales) {
    const docs = await listDocs(locale)
    const updatedBySlug = new Map(docs.map((doc) => [doc.slug, doc.updated]))
    const siteUpdated = docs
      .map((doc) => doc.updated)
      .sort()
      .at(-1)

    for (const path of PATHS) {
      const slug = path.startsWith('/docs/') ? path.slice('/docs/'.length) : undefined
      entries.push({
        url: localeHref(locale, path),
        lastModified: toDate(slug ? updatedBySlug.get(slug) : siteUpdated),
        changeFrequency: 'monthly',
        priority: path === '' ? 1 : 0.8,
        alternates: {
          languages: {
            ...Object.fromEntries(locales.map((other) => [other, localeHref(other, path)])),
            'x-default': localeHref(defaultLocale, path),
          },
        },
      })
    }
  }

  return entries
}
