import { useTranslations } from 'next-intl'

import { Reveal } from '@/components/Reveal'

export function About() {
  const t = useTranslations()

  return (
    <Reveal as="section" className="section about" id="about" delayMs={0}>
      <div className="container editorial">
        <div className="editorial-head">
          <h2 className="section-title">{t('about.title')}</h2>
        </div>

        <div className="editorial-body prose">
          <p className="standfirst">{t('about.p1')}</p>
          <p>{t('about.p2')}</p>
          <p>{t('about.p3')}</p>
        </div>
      </div>
    </Reveal>
  )
}
