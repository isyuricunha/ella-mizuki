import { useTranslations } from 'next-intl'

import { Icon } from '@/components/Icon'

/**
 * Hero: the statement is the visual. One oversized headline, short copy, two
 * actions, and a borderless console strip as the only artifact.
 */
export function Hero() {
  const t = useTranslations()

  return (
    <section className="hero" id="top">
      <div className="container hero-inner">
        <div className="hero-copy yu-rise yu-d1">
          <h1 className="hero-title">
            {t('hero.titleStart')}{' '}
            <span className="hero-accent">
              <em>{t('hero.titleAccent')}</em>.
            </span>
          </h1>

          <p className="hero-sub">{t('hero.sub')}</p>

          <p className="hero-desc">{t('hero.desc')}</p>

          <div className="hero-actions">
            <a className="btn btn-primary" href="#what-i-do">
              {t('hero.ctaWhat')}
              <Icon name="arrow-right" size="sm" />
            </a>
            <a className="btn btn-ghost" href="#how-i-work">
              {t('hero.ctaHow')}
            </a>
          </div>
        </div>

        <div className="console yu-rise yu-d2" aria-hidden="true">
          <p className="console-line">
            <span className="hero-dot" />
            <span className="terminal-prompt">$</span> {t('hero.terminal.command')}
          </p>
          <p className="console-line">
            {t('hero.terminal.roleLabel')}{' '}
            <span className="console-value">{t('hero.terminal.roleValue')}</span>
            <span className="console-sep" aria-hidden="true">
              ·
            </span>
            {t('hero.terminal.runtimeLabel')}{' '}
            <span className="console-value">{t('hero.terminal.runtimeValue')}</span>
          </p>
          <p className="console-line">
            {t('hero.terminal.hostLabel')}{' '}
            <span className="console-value">{t('hero.terminal.hostValue')}</span>
            <span className="console-sep" aria-hidden="true">
              ·
            </span>
            {t('hero.terminal.stackLabel')}{' '}
            <span className="console-value">{t('hero.terminal.stackValue')}</span>
          </p>
          <p className="console-line console-cursor-line">
            <span className="terminal-prompt">$</span>
            <span className="terminal-cursor" />
          </p>
        </div>
      </div>
    </section>
  )
}
