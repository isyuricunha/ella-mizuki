import { useTranslations } from 'next-intl'

export function About() {
  const t = useTranslations()

  return (
    <section id="about" data-loom-section="about" className="section" data-align="left">
      <div className="section-inner">
        <h2 className="section-title">{t('about.title')}</h2>
        <div className="prose">
          <p>{t('about.p1')}</p>
          <p>{t('about.p2')}</p>
          <p>{t('about.p3')}</p>
        </div>
      </div>
    </section>
  )
}
