import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'

import { Icon } from '@/components/Icon'
import { Link } from '@/i18n/navigation'
import { isLocale, locales } from '@ellamizuki/i18n'
import { DOC_SLUGS } from '@ellamizuki/content'
import { getDocHtml, listDocsFor } from '@/lib/docs'
import { pageAlternates, pageSocialMetadata } from '@/lib/metadata'

interface Props {
  params: Promise<{ locale: string; slug: string }>
}

export function generateStaticParams() {
  return locales.flatMap((locale) => DOC_SLUGS.map((slug) => ({ locale, slug })))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  if (!isLocale(locale)) return {}
  const doc = await getDocHtml(locale, slug)
  if (!doc) return {}
  const meta = await getTranslations({ locale, namespace: 'meta' })
  return {
    title: doc.doc.title,
    description: doc.doc.description,
    alternates: pageAlternates(locale, `/docs/${slug}`),
    ...pageSocialMetadata(
      locale,
      `/docs/${slug}`,
      doc.doc.title,
      doc.doc.description,
      meta('ogImageAlt'),
    ),
  }
}

export default async function DocPage({ params }: Props) {
  const { locale, slug } = await params
  if (!isLocale(locale)) notFound()
  setRequestLocale(locale)

  const t = await getTranslations({ locale, namespace: 'docs' })
  const result = await getDocHtml(locale, slug)
  if (!result) notFound()

  const { doc, html } = result
  const all = await listDocsFor(locale)
  const index = all.findIndex((d) => d.slug === doc.slug)
  const prev = index > 0 ? all[index - 1] : null
  const next = index < all.length - 1 ? all[index + 1] : null

  return (
    <div className="doc-page">
      <div className="container">
        <Link className="doc-back" href="/docs">
          <Icon name="arrow-right" size="sm" />
          {t('allDocs')}
        </Link>

        <article className="doc-article">
          <header className="doc-header">
            <p className="doc-updated-label">{t('updated', { updated: doc.updated })}</p>
            <h1>{doc.title}</h1>
            <p className="doc-desc">{doc.description}</p>
          </header>

          <div className="doc-body" dangerouslySetInnerHTML={{ __html: html }} />
        </article>

        <nav className="doc-nav" aria-label={t('navLabel')}>
          {prev ? (
            <Link className="doc-nav-link" href={`/docs/${prev.slug}`}>
              <span className="doc-nav-direction">{t('previous')}</span>
              <span className="doc-nav-title">{prev.title}</span>
            </Link>
          ) : (
            <span />
          )}

          {next ? (
            <Link className="doc-nav-link doc-nav-link-next" href={`/docs/${next.slug}`}>
              <span className="doc-nav-direction">{t('next')}</span>
              <span className="doc-nav-title">{next.title}</span>
            </Link>
          ) : (
            <span />
          )}
        </nav>
      </div>
    </div>
  )
}
