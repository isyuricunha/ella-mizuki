import { useTranslations } from 'next-intl'

export function WhatIDo() {
  const t = useTranslations()

  return (
    <section className="chapter" id="what-i-do">
      <h2 className="chapter-title">{t('whatIDo.title')}</h2>
      <p className="lede">{t('whatIDo.lead')}</p>

      <ul className="duty-list">
        {[0, 1, 2, 3, 4].map((index) => (
          <li className="duty-row" key={index}>
            <h3 className="duty-name">{t(`whatIDo.items.${index}.title`)}</h3>
            <p className="duty-text">{t(`whatIDo.items.${index}.text`)}</p>
          </li>
        ))}
      </ul>

      <p className="duty-note">{t('whatIDo.note')}</p>
    </section>
  )
}
