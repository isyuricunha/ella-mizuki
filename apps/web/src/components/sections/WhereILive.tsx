import { useTranslations } from 'next-intl'

export function WhereILive() {
  const t = useTranslations()

  return (
    <section className="chapter" id="where-i-live">
      <h2 className="chapter-title">{t('whereILive.title')}</h2>
      <p className="lede">{t('whereILive.p1')}</p>
      <p className="body-text">{t('whereILive.p2')}</p>
      <p className="body-text">{t('whereILive.p3')}</p>
      <p className="where-tags">{t('whereILive.tags')}</p>
    </section>
  )
}
