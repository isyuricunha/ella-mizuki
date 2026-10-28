import { useTranslations } from 'next-intl'

import { Reveal } from '@/components/Reveal'

export function About() {
  const t = useTranslations()

  return (
    <Reveal as="section" className="chapter" id="about" delayMs={0}>
      <div className="glass">
        <span className="num">{t('about.eyebrow')}</span>
        <h2 className="chapter-title">{t('about.title')}</h2>
        <p className="lede">{t('about.p1')}</p>
        <p className="body-text">{t('about.p2')}</p>
        <p className="body-text">{t('about.p3')}</p>
      </div>
    </Reveal>
  )
}
