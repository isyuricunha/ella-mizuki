import { useTranslations } from 'next-intl'

import { Icon } from '@/components/Icon'

export function Hero() {
  const t = useTranslations()

  return (
    <section className="hero" id="top">
      <div className="container hero-inner">
        <div className="hero-copy yu-rise yu-d1">
          <p className="label-mono hero-kicker">
            <span className="hero-dot" aria-hidden="true" />
            {t('hero.kicker')}
          </p>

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
              <Icon name="arrow-right" size="sm" />
            </a>
          </div>

          <p className="hero-meta label-mono">
            <span>{t('hero.meta1')}</span>
            <span aria-hidden="true">·</span>
            <span>{t('hero.meta2')}</span>
            <span aria-hidden="true">·</span>
            <span>{t('hero.meta3')}</span>
          </p>
        </div>

        <div className="hero-panel yu-rise yu-d2" aria-hidden="true">
          <div className="yu-glow" aria-hidden="true" />
          <div className="terminal">
            <div className="terminal-bar">
              <span className="terminal-dot" />
              <span className="terminal-dot" />
              <span className="terminal-dot" />
              <span className="terminal-title label-mono">{t('hero.terminal.title')}</span>
            </div>
            <div className="terminal-body">
              <p>
                <span className="terminal-prompt">$</span> {t('hero.terminal.command')}
              </p>
              <p>
                <span className="terminal-key">{t('hero.terminal.roleLabel')}</span>{' '}
                {t('hero.terminal.roleValue')}
              </p>
              <p>
                <span className="terminal-key">{t('hero.terminal.runtimeLabel')}</span>{' '}
                {t('hero.terminal.runtimeValue')}
              </p>
              <p>
                <span className="terminal-key">{t('hero.terminal.hostLabel')}</span>{' '}
                {t('hero.terminal.hostValue')}
              </p>
              <p>
                <span className="terminal-key">{t('hero.terminal.stackLabel')}</span>{' '}
                {t('hero.terminal.stackValue')}
              </p>
              <p className="terminal-cursor-line">
                <span className="terminal-prompt">$</span>
                <span className="terminal-cursor" />
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
