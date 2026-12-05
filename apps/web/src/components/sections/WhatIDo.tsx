import { useTranslations } from 'next-intl'

export function WhatIDo() {
  const t = useTranslations()

  return (
    <section id="what-i-do" data-loom-section="whatido" className="section" data-align="right">
      <div className="section-inner">
        <h2 className="section-title">{t('whatIDo.title')}</h2>
        <p className="section-lead">{t('whatIDo.lead')}</p>
        <ul className="duty-list">
          {[0, 1, 2, 3, 4].map((index) => (
            <li className="duty-row" key={index}>
              <h3 className="duty-name">{t(`whatIDo.items.${index}.title`)}</h3>
              <p className="duty-text">{t(`whatIDo.items.${index}.text`)}</p>
            </li>
          ))}
        </ul>
        <p className="section-note">{t('whatIDo.note')}</p>
      </div>
    </section>
  )
}
