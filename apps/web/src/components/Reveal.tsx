'use client'

import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from 'react'

interface RevealProps {
  children: ReactNode
  delayMs?: number
  className?: string
  id?: string
  as?: ElementType
}

/**
 * Scroll reveal: fades sections in as they enter the viewport (progressive
 * enhancement only, safe with JS disabled or reduced motion).
 */
export function Reveal({ children, delayMs = 0, className, id, as = 'div' }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const show = () => el.classList.add('is-visible')

    if (
      'IntersectionObserver' in window &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      let everFired = false
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              everFired = true
              show()
              observer.unobserve(entry.target)
            }
          })
        },
        { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
      )
      observer.observe(el)

      // Safety net: if the element never crossed the reveal threshold but is
      // on screen, show it anyway. Content below the fold keeps its normal
      // scroll reveal instead of being force-shown.
      window.setTimeout(() => {
        if (everFired) return
        const rect = el.getBoundingClientRect()
        if (rect.top < window.innerHeight && rect.bottom > 0) show()
      }, 2500)

      return () => observer.disconnect()
    }

    show()
  }, [])

  const Tag = as
  const style = delayMs ? ({ '--reveal-delay': `${delayMs}ms` } as CSSProperties) : undefined

  return (
    <Tag ref={ref as never} id={id} className={className} data-reveal style={style}>
      {children}
    </Tag>
  )
}
