import type { Metadata, Viewport } from 'next'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server'
import localFont from 'next/font/local'
import { notFound } from 'next/navigation'

import { Analytics } from '@/components/Analytics'
import { Boot } from '@/components/Boot'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { SITE } from '@/data/site'
import { isLocale, locales } from '@ellamizuki/i18n'
import { routing } from '@/i18n/routing'

import './globals.css'

const geist = localFont({
  src: '../../fonts/geist-latin-wght-normal.woff2',
  variable: '--font-sans',
  display: 'swap',
})

const geistMono = localFont({
  src: '../../fonts/geist-mono-latin-wght-normal.woff2',
  variable: '--font-mono',
  display: 'swap',
})

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export const viewport: Viewport = {
  themeColor: '#1a1813',
  colorScheme: 'dark',
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const t = await getTranslations({ locale, namespace: 'meta' })
  const siteUrl = locale === 'en' ? SITE.url : `${SITE.url}/${locale}`

  return {
    title: {
      default: SITE.name,
      template: `%s | ${SITE.name}`,
    },
    description: t('description'),
    metadataBase: new URL(SITE.url),
    robots: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
    alternates: {
      canonical: siteUrl,
      languages: Object.fromEntries(
        locales.map((l) => [l, l === 'en' ? SITE.url : `${SITE.url}/${l}`]),
      ),
    },
    openGraph: {
      type: 'website',
      siteName: SITE.name,
      title: SITE.name,
      description: t('description'),
      url: siteUrl,
      images: [{ url: '/og.png', width: 1200, height: 630, alt: t('ogImageAlt') }],
      locale,
    },
    twitter: {
      card: 'summary_large_image',
      title: SITE.name,
      description: t('description'),
      images: ['/og.png'],
    },
  }
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  setRequestLocale(locale)

  const messages = await getMessages()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${SITE.url}/#person`,
        name: SITE.name,
        url: SITE.url,
        image: `${SITE.url}/og.png`,
        description: SITE.description,
        jobTitle: 'Personal Assistant',
        knowsAbout: ['Software engineering', 'Infrastructure', 'Automation', 'Research'],
        sameAs: [SITE.github, SITE.gitlab],
        worksFor: {
          '@type': 'Person',
          '@id': `${SITE.yuriSite}/#person`,
          name: 'Yuri Cunha',
          url: SITE.yuriSite,
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE.url}/#website`,
        url: SITE.url,
        name: SITE.name,
        description: SITE.description,
        inLanguage: locale,
        publisher: { '@id': `${SITE.url}/#person` },
      },
    ],
  }

  return (
    <html lang={locale} className={`${geist.variable} ${geistMono.variable}`}>
      <head>
        <meta name="author" content={SITE.name} />
        <meta name="referrer" content="strict-origin-when-cross-origin" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <NextIntlClientProvider messages={messages}>
          <Boot />
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </NextIntlClientProvider>
        <Analytics />
      </body>
    </html>
  )
}