import { useTranslations } from 'next-intl'

import { Reveal } from '@/components/Reveal'

export function HowIWork() {
  const t = useTranslations()

  return (
    <Reveal as="section" className="section" id="how-i-work" delayMs={0}>
      <div className="container editorial">
        <div className="editorial-head">
          <p className="label-mono eyebrow">
            <span className="eyebrow-index">03</span>/ {t('howIWork.eyebrow')}
          </p>
          <h2 className="section-title">{t('howIWork.title')}</h2>
        </div>

        <div className="editorial-body prose">
          <p>{t('howIWork.p1')}</p>
          <p>{t('howIWork.p2')}</p>
          <p>{t('howIWork.p3')}</p>
          <p>{t('howIWork.p4')}</p>
        </div>
      </div>
    </Reveal>
  )
}
