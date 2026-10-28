import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'

import { Icon } from '@/components/Icon'
import { Link } from '@/i18n/navigation'
import { isLocale } from '@ellamizuki/i18n'
import { listDocsFor } from '@/lib/docs'
import { pageAlternates, pageOpenGraph } from '@/lib/metadata'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const t = await getTranslations({ locale, namespace: 'docs' })
  return {
    title: t('pageTitle'),
    description: t('pageDescription'),
    alternates: pageAlternates(locale, '/docs'),
    openGraph: pageOpenGraph(locale, '/docs'),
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
        <div className="container">
          <p className="label-mono eyebrow">
            <span className="eyebrow-index">DOCS</span>/ {t('eyebrow')}
          </p>
          <h1 className="docs-title">{t('title')}</h1>
          <p className="docs-lead">{t('lead')}</p>
        </div>
      </div>

      <div className="docs-section container">
        <div className="docs-grid">
          {docs.map((doc, index) => (
            <Link className="docs-card" href={`/docs/${doc.slug}`} key={doc.slug}>
              <span className="doc-index" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="doc-card-title">{doc.title}</span>
              <span className="doc-card-desc">{doc.description}</span>
              <span className="doc-card-link">
                {t('read')}
                <Icon name="arrow-right" size="sm" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </>
  )
}
