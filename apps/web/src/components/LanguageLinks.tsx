'use client'

import { useLocale, useTranslations } from 'next-intl'
import { locales, localeNames } from '@ellamizuki/i18n'

import { Link, usePathname } from '@/i18n/navigation'

/** Preserve the current document when someone chooses another language. */
export function LanguageLinks() {
  const current = useLocale()
  const pathname = usePathname()
  const t = useTranslations('footer')

  return (
    <nav aria-label={t('languages')} className="language-links">
      <span className="language-label">{t('languages')}</span>
      <ul>
        {locales.map((locale) => (
          <li key={locale}>
            {locale === current ? (
              <span lang={locale} aria-current="true">
                {localeNames[locale]}
              </span>
            ) : (
              <Link href={pathname} locale={locale} hrefLang={locale} lang={locale}>
                {localeNames[locale]}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  )
}
