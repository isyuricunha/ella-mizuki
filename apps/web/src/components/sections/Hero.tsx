import { useTranslations } from 'next-intl'

import { Icon } from '@/components/Icon'

/**
 * Aurora hero: centered statement with the gradient headline, a glass
 * console and choreographed entrance. The one gold shimmer lives here.
 */
export function Hero() {
  const t = useTranslations()

  return (
    <section className="hero" id="top">
      <span className="status-pill rise d1">{t('hero.badge')}</span>

      <h1 className="hero-title">{t('hero.headline')}</h1>

      <p className="hero-lede rise d2">{t('hero.desc')}</p>

      <div className="console rise d3">
        <div className="console-line">
          <span className="terminal-prompt">$</span> {t('hero.terminal.command')}
        </div>
        <div className="console-line">
          {t('hero.terminal.roleLabel')}{' '}
          <span className="console-value">{t('hero.terminal.roleValue')}</span>
          <span className="console-sep" aria-hidden="true">
            ·
          </span>
          {t('hero.terminal.runtimeLabel')}{' '}
          <span className="console-value">{t('hero.terminal.runtimeValue')}</span>
        </div>
        <div className="console-line">
          {t('hero.terminal.hostLabel')}{' '}
          <span className="console-value">{t('hero.terminal.hostValue')}</span>
          <span className="console-sep" aria-hidden="true">
            ·
          </span>
          {t('hero.terminal.stackLabel')}{' '}
          <span className="console-value">{t('hero.terminal.stackValue')}</span>
        </div>
        <div className="console-line">
          <span className="terminal-prompt">$</span>
          <span className="terminal-cursor" />
        </div>
      </div>

      <div className="hero-actions rise d4">
        <a className="btn btn-gold" href="#what-i-do">
          {t('hero.ctaWhat')}
          <Icon name="arrow-right" size="sm" />
        </a>
        <a className="btn btn-glass" href="#how-i-work">
          {t('hero.ctaHow')}
        </a>
      </div>
    </section>
  )
}
