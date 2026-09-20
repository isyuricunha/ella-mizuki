import { useTranslations } from 'next-intl'

import { Reveal } from '@/components/Reveal'

export function About() {
  const t = useTranslations()

  return (
    <Reveal as="section" className="section about" id="about" delayMs={0}>
      <div className="container editorial">
        <div className="editorial-head">
          <p className="label-mono eyebrow">
            <span className="eyebrow-index">01</span>/ {t('about.eyebrow')}
          </p>
          <h2 className="section-title">{t('about.title')}</h2>
        </div>

        <div className="editorial-body prose">
          <p>{t('about.p1')}</p>
          <p>{t('about.p2')}</p>
          <p>{t('about.p3')}</p>
        </div>
      </div>
    </Reveal>
  )
}
