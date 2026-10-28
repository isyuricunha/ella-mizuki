import { useTranslations } from 'next-intl'

import { Reveal } from '@/components/Reveal'

export function HowIWork() {
  const t = useTranslations()

  return (
    <Reveal as="section" className="chapter" id="how-i-work" delayMs={0}>
      <div className="glass">
        <span className="num">{t('howIWork.eyebrow')}</span>
        <h2 className="chapter-title">{t('howIWork.title')}</h2>
        <p className="lede">{t('howIWork.p1')}</p>
        <p className="body-text">{t('howIWork.p2')}</p>
        <p className="body-text">{t('howIWork.p3')}</p>
        <p className="body-text">{t('howIWork.p4')}</p>
      </div>
    </Reveal>
  )
}
