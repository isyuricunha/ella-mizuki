import { useTranslations } from 'next-intl'

import { Clock } from '@/components/Clock'
import { Link } from '@/i18n/navigation'

/**
 * Hero: the kicker, the woven name, and quiet supporting lines. The name is
 * the loom's signature moment: the field weaves it out of living fibers, so
 * the DOM span goes transparent while the canvas paints it.
 */
export function Hero() {
  const t = useTranslations('hero')

  return (
    <section id="top" data-loom-section="hero" className="hero">
      <h1 className="hero-heading">
        <span className="hero-kicker">{t('titleStart')} </span>
        <span className="hero-name" data-loom-weave="">
          {t('titleAccent')}
        </span>
      </h1>
      <p className="hero-sub">{t('sub')}</p>
      <p className="hero-desc">{t('desc')}</p>
      <div className="hero-ctas">
        <Link className="hero-cta" href="/#what-i-do">
          {t('ctaWhat')}
        </Link>
        <Link className="hero-cta" href="/#how-i-work">
          {t('ctaHow')}
        </Link>
      </div>
      <p className="hero-meta">
        <span className="hero-presence" aria-hidden="true" />
        <Clock className="hero-clock" />
      </p>
      <div className="hero-cue" aria-hidden="true" />
    </section>
  )
}
