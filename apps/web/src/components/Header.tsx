'use client'

import { useEffect, useState } from 'react'
import { useTranslations } from 'next-intl'

import { Link, usePathname } from '@/i18n/navigation'
import { observeReadingSection } from '@/lib/reading-section'
import { SITE } from '@/data/site'

const SECTIONS = [
  { id: 'about', key: 'about' },
  { id: 'what-i-do', key: 'whatIDo' },
  { id: 'how-i-work', key: 'howIWork' },
  { id: 'where-i-live', key: 'whereILive' },
  { id: 'work', key: 'selectedWork' },
] as const

/**
 * Wordmark plus a thread-index of the sections. The active entry is marked by
 * a copper thread that draws itself under the label.
 */
export function Header() {
  const t = useTranslations('nav')
  const h = useTranslations('header')
  const pathname = usePathname()
  const isHome = pathname === '/'
  const isDocs = pathname === '/docs' || pathname.startsWith('/docs/')
  const [active, setActive] = useState('')

  useEffect(() => {
    if (!isHome) return
    return observeReadingSection((section) => setActive(section.id))
  }, [isHome])

  return (
    <header className="site-header">
      <Link className="wordmark" href="/">
        {SITE.name}
      </Link>
      <nav className="site-nav" aria-label={h('ariaPrimary')}>
        {SECTIONS.map((section) => (
          <Link
            key={section.id}
            className={`nav-link${isHome && active === section.id ? ' active' : ''}`}
            aria-current={isHome && active === section.id ? 'location' : undefined}
            href={`/#${section.id}`}
          >
            {t(section.key)}
          </Link>
        ))}
        <Link
          className={`nav-link${isDocs ? ' active' : ''}`}
          aria-current={isDocs ? (pathname === '/docs' ? 'page' : 'location') : undefined}
          href="/docs"
        >
          {t('docs')}
        </Link>
      </nav>
    </header>
  )
}
