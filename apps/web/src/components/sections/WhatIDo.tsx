import { useTranslations } from 'next-intl'

import { Reveal } from '@/components/Reveal'

export function WhatIDo() {
  const t = useTranslations()

  return (
    <Reveal as="section" className="section" id="what-i-do" delayMs={0}>
      <div className="container editorial">
        <div className="editorial-head">
          <h2 className="section-title">{t('whatIDo.title')}</h2>
          <p className="lead">{t('whatIDo.lead')}</p>
        </div>

        <div className="editorial-body">
          <dl className="service-list">
            {[0, 1, 2, 3, 4].map((index) => (
              <div className="service-row" key={index}>
                <dt className="service-term">{t(`whatIDo.items.${index}.title`)}</dt>
                <dd className="service-text">{t(`whatIDo.items.${index}.text`)}</dd>
              </div>
            ))}
          </dl>

          <p className="what-note">{t('whatIDo.note')}</p>
        </div>
      </div>
    </Reveal>
  )
}
