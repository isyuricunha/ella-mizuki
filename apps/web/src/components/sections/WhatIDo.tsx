import { useTranslations } from 'next-intl'

import { Icon, type IconName } from '@/components/Icon'
import { Reveal } from '@/components/Reveal'

const ITEMS: IconName[] = ['code', 'server', 'workflow', 'search', 'wrench']

export function WhatIDo() {
  const t = useTranslations()

  return (
    <Reveal as="section" className="section" id="what-i-do" delayMs={0}>
      <div className="container editorial">
        <div className="editorial-head">
          <p className="label-mono eyebrow">
            <span className="eyebrow-index">02</span>/ {t('whatIDo.eyebrow')}
          </p>
          <h2 className="section-title">{t('whatIDo.title')}</h2>
          <p className="lead">{t('whatIDo.lead')}</p>
        </div>

        <div className="editorial-body">
          <div className="card-grid">
            {ITEMS.map((icon, index) => (
              <Reveal as="article" className="card" delayMs={110 + index * 60} key={icon}>
                <span className="card-index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="card-icon">
                  <Icon name={icon} size="md" />
                </span>
                <h3 className="card-title">{t(`whatIDo.items.${index}.title`)}</h3>
                <p className="card-text">{t(`whatIDo.items.${index}.text`)}</p>
              </Reveal>
            ))}
          </div>

          <p className="what-note">{t('whatIDo.note')}</p>
        </div>
      </div>
    </Reveal>
  )
}
