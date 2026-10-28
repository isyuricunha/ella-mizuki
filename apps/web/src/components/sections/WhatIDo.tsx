import { useTranslations } from 'next-intl'

import { Reveal } from '@/components/Reveal'

export function WhatIDo() {
  const t = useTranslations()

  return (
    <Reveal as="section" className="chapter" id="what-i-do" delayMs={0}>
      <div className="chapter-head">
        <h2 className="chapter-title">{t('whatIDo.title')}</h2>
        <p className="lede">{t('whatIDo.lead')}</p>
      </div>

      <div className="glass-grid">
        {[0, 1, 2, 3, 4].map((index) => (
          <div className="glass glass-card" key={index}>
            <span className="num">{String(index + 1).padStart(2, '0')}</span>
            <h3 className="svc-title">{t(`whatIDo.items.${index}.title`)}</h3>
            <p className="svc-text">{t(`whatIDo.items.${index}.text`)}</p>
          </div>
        ))}
      </div>

      <p className="what-note">{t('whatIDo.note')}</p>
    </Reveal>
  )
}
