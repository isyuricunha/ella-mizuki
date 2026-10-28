'use client'

import { useEffect, useRef, useState } from 'react'
import { useTranslations } from 'next-intl'

import { Icon } from '@/components/Icon'
import { Link } from '@/i18n/navigation'
import { decodeFragment } from '@/lib/fragment'
import { SITE } from '@/data/site'

interface NavItem {
  href: string
  key: 'about' | 'whatIDo' | 'howIWork' | 'whereILive' | 'selectedWork' | 'docs'
}

const NAV: NavItem[] = [
  { href: '/#about', key: 'about' },
  { href: '/#what-i-do', key: 'whatIDo' },
  { href: '/#how-i-work', key: 'howIWork' },
  { href: '/#where-i-live', key: 'whereILive' },
  { href: '/#selected-work', key: 'selectedWork' },
  { href: '/docs', key: 'docs' },
]

export function Header() {
  const t = useTranslations()
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement | null>(null)

  // Menu close on Escape; body class while open.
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

  // Keep keyboard focus inside the open mobile menu: land on the first item
  // when it opens, cycle Tab between first and last while it stays open.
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

  // Robust in-page anchor scrolling (honors reduced motion).
  useEffect(() => {
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const onClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return
      const link = event.target.closest<HTMLAnchorElement>('a[href^="#"], a[href*="#"]')
      if (!link) return
      const rawHref = link.getAttribute('href')
      if (!rawHref) return
      let url: URL
      try {
        url = new URL(rawHref, window.location.href)
      } catch {
        return
      }
      if (url.origin !== window.location.origin) return
      const id = decodeFragment(url.hash.slice(1))
      if (!id) return
      const target = document.getElementById(id)
      if (!target) return
      event.preventDefault()
      setOpen(false)
      target.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' })
      history.replaceState(null, '', `#${id}`)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  // Scrollspy. Sections mount after the layout shell, so the queries are
  // re-run on every update instead of being captured once at mount time.
  useEffect(() => {
    let navLinks = document.querySelectorAll<HTMLAnchorElement>('a[data-nav-link]')

    const setActive = (id: string | null) => {
      navLinks.forEach((link) => {
        const target = link.getAttribute('href')?.split('#')[1]
        const active = id !== null && target === id
        link.classList.toggle('is-active', active)
        if (active) link.setAttribute('aria-current', 'location')
        else link.removeAttribute('aria-current')
      })
    }

    const update = () => {
      navLinks = document.querySelectorAll<HTMLAnchorElement>('a[data-nav-link]')
      const sections = document.querySelectorAll<HTMLElement>('main section[id]:not([id="top"])')
      const probe = window.scrollY + window.innerHeight * 0.4
      let current: string | null = null
      sections.forEach((section) => {
        if (section.offsetTop <= probe) current = section.id
      })
      setActive(current)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update, { passive: true })
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <Link
            className="wordmark"
            href="/"
            aria-label={t('header.backToTop', { name: SITE.name })}
          >
            <span className="wordmark-mark" aria-hidden="true">
              E
            </span>
            <span className="wordmark-name">{SITE.name}</span>
          </Link>

          <nav className="nav-desktop" aria-label={t('header.ariaPrimary')}>
            <ul>
              {NAV.map((item) => (
                <li key={item.key}>
                  <Link href={item.href} data-nav-link={item.href}>
                    {t(`nav.${item.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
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
        </div>
      </header>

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
            {NAV.map((item) => (
              <li key={item.key}>
                <Link href={item.href} data-nav-link={item.href} onClick={() => setOpen(false)}>
                  {t(`nav.${item.key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  )
}
