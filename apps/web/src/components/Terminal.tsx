'use client'

import { useEffect, useRef } from 'react'
import { useTranslations } from 'next-intl'

const STEP_MS = 260
const START_MS = 700

/**
 * The hero terminal. The server renders the complete status readout, so
 * no-JS and reduced-motion users see the final state. With JS and motion
 * allowed, the lines fade in once on mount as the page's single entrance
 * moment; the animation drives inline styles on the DOM, not React state,
 * so assistive tech always has the full output.
 */
export function Terminal() {
  const t = useTranslations()
  const bodyRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const body = bodyRef.current
    if (!body) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    // The html.js gate (set before first paint) hides the lines via CSS;
    // this effect only reveals them.
    const lines = Array.from(
      body.querySelectorAll<HTMLElement>('.terminal-line:not(.terminal-idle)'),
    )
    const timers = lines.map((line, index) =>
      window.setTimeout(
        () => {
          line.style.opacity = '1'
        },
        START_MS + index * STEP_MS,
      ),
    )

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer))
      lines.forEach((line) => {
        line.style.opacity = ''
      })
    }
  }, [])

  const lines = [
    { kind: 'cmd' as const, value: t('hero.terminal.command') },
    {
      kind: 'kv' as const,
      label: t('hero.terminal.roleLabel'),
      value: t('hero.terminal.roleValue'),
    },
    {
      kind: 'kv' as const,
      label: t('hero.terminal.runtimeLabel'),
      value: t('hero.terminal.runtimeValue'),
    },
    {
      kind: 'kv' as const,
      label: t('hero.terminal.hostLabel'),
      value: t('hero.terminal.hostValue'),
    },
    {
      kind: 'kv' as const,
      label: t('hero.terminal.stackLabel'),
      value: t('hero.terminal.stackValue'),
    },
  ]

  return (
    <figure className="terminal">
      <div className="terminal-bar">
        <span className="terminal-title">{t('hero.terminal.title')}</span>
        <span className="terminal-status">
          <span className="terminal-dot" aria-hidden="true" />
          {t('hero.badge')}
        </span>
      </div>
      <div className="terminal-body" ref={bodyRef}>
        {lines.map((line) => (
          <div
            className={`terminal-line${line.kind === 'cmd' ? ' terminal-cmd-line' : ''}`}
            key={line.kind === 'cmd' ? 'cmd' : line.label}
          >
            {line.kind === 'cmd' ? (
              <>
                <span className="terminal-prompt">$</span>
                <span className="terminal-cmd">{line.value}</span>
              </>
            ) : (
              <>
                <span className="terminal-label">{line.label}</span>
                <span className="terminal-value">{line.value}</span>
              </>
            )}
          </div>
        ))}
        <div className="terminal-line terminal-idle">
          <span className="terminal-prompt">$</span>
          <span className="terminal-caret" aria-hidden="true" />
        </div>
      </div>
    </figure>
  )
}
