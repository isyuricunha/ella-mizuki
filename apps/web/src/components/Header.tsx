'use client'

import { useEffect, useState } from 'react'
import { useTranslations } from 'next-intl'

import { Link } from '@/i18n/navigation'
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
  const [active, setActive] = useState('')

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-loom-section]'))
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.getAttribute('data-loom-section') ?? '')
        }
      },
      { rootMargin: '-40% 0px -40% 0px' },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <header className="site-header">
      <Link className="wordmark" href="/">
        {SITE.name}
      </Link>
      <nav className="site-nav" aria-label={h('ariaPrimary')}>
        {SECTIONS.map((section) => (
          <Link
            key={section.id}
            className={`nav-link${active === section.id ? ' active' : ''}`}
            aria-current={active === section.id ? 'true' : undefined}
            href={`/#${section.id}`}
          >
            {t(section.key)}
          </Link>
        ))}
        <Link className={`nav-link${active === 'docs' ? ' active' : ''}`} href="/docs">
          {t('docs')}
        </Link>
      </nav>
    </header>
  )
}
