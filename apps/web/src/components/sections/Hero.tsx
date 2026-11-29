import { useTranslations } from 'next-intl'

import { Icon } from '@/components/Icon'
import { Terminal } from '@/components/Terminal'

/**
 * Hero: status line, display headline, description, actions, then the
 * terminal readout as the section's artifact. Type treatment carries the
 * hierarchy; no badges or decorative labels.
 */
export function Hero() {
  const t = useTranslations()

  return (
    <section className="hero" id="top">
      <p className="hero-kicker">{t('hero.kicker')}</p>

      <h1 className="hero-title">{t('hero.headline')}</h1>

      <p className="hero-sub">{t('hero.sub')}</p>

      <p className="hero-desc">{t('hero.desc')}</p>

      <div className="hero-actions">
        <a className="btn btn-primary" href="#what-i-do">
          {t('hero.ctaWhat')}
          <Icon name="arrow-right" size="sm" />
        </a>
        <a className="btn btn-quiet" href="#how-i-work">
          {t('hero.ctaHow')}
        </a>
      </div>

      <Terminal />

      <p className="hero-meta">
        <span>{t('hero.meta1')}</span>
        <span aria-hidden="true"> · </span>
        <span>{t('hero.meta2')}</span>
        <span aria-hidden="true"> · </span>
        <span>{t('hero.meta3')}</span>
      </p>
    </section>
  )
}
