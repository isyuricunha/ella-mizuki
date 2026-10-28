'use client'

import { useEffect, useRef, useState } from 'react'
import { useTranslations } from 'next-intl'

import { Icon } from '@/components/Icon'
import { Link } from '@/i18n/navigation'

/**
 * Floating glass pill navigation: centered on desktop, mark + toggle on
 * mobile with the slide-in sheet carrying the links.
 */
export function GlassNav() {
  const t = useTranslations()
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && open) {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    document.body.classList.toggle('menu-open', open)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.classList.remove('menu-open')
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const menu = document.getElementById('mobile-menu')
    if (!menu) return
    const items = () => Array.from(menu.querySelectorAll<HTMLElement>('a[href]'))
    items()[0]?.focus()
    const onTab = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return
      const list = items()
      const first = list[0]
      const last = list.at(-1)
      if (!first || !last) return
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onTab)
    return () => document.removeEventListener('keydown', onTab)
  }, [open])

  const links = (
    <>
      <Link href="/#about" onClick={() => setOpen(false)}>
        {t('nav.about')}
      </Link>
      <Link href="/#what-i-do" onClick={() => setOpen(false)}>
        {t('nav.whatIDo')}
      </Link>
      <Link href="/#where-i-live" onClick={() => setOpen(false)}>
        {t('nav.whereILive')}
      </Link>
      <Link href="/docs" onClick={() => setOpen(false)}>
        {t('nav.docs')}
      </Link>
    </>
  )

  return (
    <>
      <nav className="glass-nav" aria-label={t('header.ariaPrimary')}>
        <span className="glass-nav-mark">ella</span>
        <span className="glass-nav-links">{links}</span>
        <button
          ref={toggleRef}
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? t('header.closeMenu') : t('header.openMenu')}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name="menu" size="md" />
          <Icon name="x" size="md" />
        </button>
      </nav>

      {open && (
        <div
          className="mobile-backdrop"
          data-mobile-backdrop
          onClick={() => {
            setOpen(false)
            toggleRef.current?.focus()
          }}
        />
      )}
      <div
        className="mobile-menu"
        id="mobile-menu"
        data-mobile-menu={open ? '' : undefined}
        hidden={!open}
      >
        <nav aria-label={t('header.ariaMobile')}>
          <ul>
            <li>
              <Link href="/#about" onClick={() => setOpen(false)}>
                {t('nav.about')}
              </Link>
            </li>
            <li>
              <Link href="/#what-i-do" onClick={() => setOpen(false)}>
                {t('nav.whatIDo')}
              </Link>
            </li>
            <li>
              <Link href="/#how-i-work" onClick={() => setOpen(false)}>
                {t('nav.howIWork')}
              </Link>
            </li>
            <li>
              <Link href="/#where-i-live" onClick={() => setOpen(false)}>
                {t('nav.whereILive')}
              </Link>
            </li>
            <li>
              <Link href="/#selected-work" onClick={() => setOpen(false)}>
                {t('nav.selectedWork')}
              </Link>
            </li>
            <li>
              <Link href="/docs" onClick={() => setOpen(false)}>
                {t('nav.docs')}
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </>
  )
}
