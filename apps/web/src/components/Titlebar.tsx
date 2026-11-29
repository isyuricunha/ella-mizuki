'use client'

import { useEffect, useRef, useState } from 'react'
import { useTranslations } from 'next-intl'

import { Icon } from '@/components/Icon'
import { Link } from '@/i18n/navigation'

/**
 * The window titlebar: wordmark, section links and the mobile menu. Sticky
 * at the top of the window; the sheet carries focus traps, Escape handling
 * and a body scroll lock while open.
 */
export function Titlebar() {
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
      <Link href="/#how-i-work" onClick={() => setOpen(false)}>
        {t('nav.howIWork')}
      </Link>
      <Link href="/#where-i-live" onClick={() => setOpen(false)}>
        {t('nav.whereILive')}
      </Link>
      <Link href="/#selected-work" onClick={() => setOpen(false)}>
        {t('nav.selectedWork')}
      </Link>
      <Link href="/docs" onClick={() => setOpen(false)}>
        {t('nav.docs')}
      </Link>
    </>
  )

  return (
    <>
      <header className="titlebar">
        <Link className="titlebar-mark" href="/">
          ella <span aria-hidden="true">·</span> hermes
        </Link>
        <nav className="titlebar-links" aria-label={t('header.ariaPrimary')}>
          {links}
        </nav>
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
      </header>

      {open && (
        <div
          className="mobile-backdrop"
          onClick={() => {
            setOpen(false)
            toggleRef.current?.focus()
          }}
        />
      )}
      <div className="mobile-menu" id="mobile-menu" hidden={!open}>
        <nav aria-label={t('header.ariaMobile')}>
          <ul>{links}</ul>
        </nav>
      </div>
    </>
  )
}
