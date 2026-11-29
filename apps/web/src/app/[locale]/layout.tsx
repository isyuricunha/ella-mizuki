import type { Metadata, Viewport } from 'next'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server'
import localFont from 'next/font/local'
import { notFound } from 'next/navigation'

import { Analytics } from '@/components/Analytics'
import { Boot } from '@/components/Boot'
import { Footer } from '@/components/Footer'
import { SITE } from '@/data/site'
import { isLocale } from '@ellamizuki/i18n'
import { routing } from '@/i18n/routing'
import { localeHref, ogLocale } from '@/lib/metadata'
import { Starfield } from '@/components/Starfield'
import { Titlebar } from '@/components/Titlebar'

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
  themeColor: '#17191c',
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
    openGraph: {
      type: 'website',
      siteName: SITE.name,
      title: SITE.name,
      description: t('description'),
      url: localeHref(locale),
      images: [{ url: '/og.png', width: 1200, height: 630, alt: t('ogImageAlt') }],
      locale: ogLocale(locale),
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
  const t = await getTranslations({ locale, namespace: 'a11y' })
  const metaT = await getTranslations({ locale, namespace: 'meta' })
  const description = metaT('description')

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${SITE.url}/#person`,
        name: SITE.name,
        url: SITE.url,
        image: `${SITE.url}/og.png`,
        description,
        jobTitle: metaT('jobTitle'),
        knowsAbout: metaT('knowsAbout')
          .split(',')
          .map((area) => area.trim()),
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
        description,
        inLanguage: locale,
        publisher: { '@id': `${SITE.url}/#person` },
      },
    ],
  }

  return (
    <html lang={locale} data-theme="yu-dark">
      <head>
        <script
          // Runs before first paint: gates the terminal type-in CSS so the
          // server-rendered readout never flashes fully visible and then
          // restarts after hydration.
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
        <meta name="author" content={SITE.name} />
        <meta name="referrer" content="strict-origin-when-cross-origin" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${geist.variable} ${geistMono.variable}`}>
        <a className="skip-link" href="#main">
          {t('skipToContent')}
        </a>
        <Starfield />
        <NextIntlClientProvider messages={messages}>
          <div className="desktop">
            <div className="window">
              <Boot />
              <Titlebar />
              <main id="main">{children}</main>
              <Footer />
            </div>
          </div>
        </NextIntlClientProvider>
        <Analytics />
      </body>
    </html>
  )
}
