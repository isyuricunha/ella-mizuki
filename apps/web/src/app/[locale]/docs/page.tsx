import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'

import { Icon } from '@/components/Icon'
import { Link } from '@/i18n/navigation'
import { isLocale } from '@ellamizuki/i18n'
import { listDocsFor } from '@/lib/docs'
import { pageAlternates, pageSocialMetadata } from '@/lib/metadata'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const t = await getTranslations({ locale, namespace: 'docs' })
  const meta = await getTranslations({ locale, namespace: 'meta' })
  return {
    title: t('pageTitle'),
    description: t('pageDescription'),
    alternates: pageAlternates(locale, '/docs'),
    ...pageSocialMetadata(
      locale,
      '/docs',
      t('pageTitle'),
      t('pageDescription'),
      meta('ogImageAlt'),
    ),
  }
}

export default async function DocsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  setRequestLocale(locale)

  const t = await getTranslations({ locale, namespace: 'docs' })
  const docs = await listDocsFor(locale)

  return (
    <>
      <div className="docs-hero">
        <p className="docs-eyebrow">{t('eyebrow')}</p>
        <h1 className="docs-title">{t('title')}</h1>
        <p className="docs-lead">{t('lead')}</p>
      </div>

      <nav className="doc-list" aria-label={t('navLabel')}>
        {docs.map((doc) => (
          <Link className="doc-row" href={`/docs/${doc.slug}`} key={doc.slug}>
            <span className="doc-slug">/docs/{doc.slug}</span>
            <span className="doc-row-main">
              <span className="doc-row-title">{doc.title}</span>
              <span className="doc-row-desc">{doc.description}</span>
            </span>
            <span className="doc-row-meta">
              <span className="doc-updated">{t('updated', { updated: doc.updated })}</span>
              <span className="doc-read">
                {t('read')}
                <Icon name="arrow-right" size="sm" />
              </span>
            </span>
          </Link>
        ))}
      </nav>
    </>
  )
}
