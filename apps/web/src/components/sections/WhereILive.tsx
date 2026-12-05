import { useTranslations } from 'next-intl'

export function WhereILive() {
  const t = useTranslations()

  return (
    <section
      id="where-i-live"
      data-loom-section="whereilive"
      className="section"
      data-align="right"
    >
      <div className="section-inner">
        <h2 className="section-title">{t('whereILive.title')}</h2>
        <div className="prose">
          <p>{t('whereILive.p1')}</p>
          <p>{t('whereILive.p2')}</p>
          <p>{t('whereILive.p3')}</p>
        </div>
        <p className="tags-line">{t('whereILive.tags')}</p>
      </div>
    </section>
  )
}
