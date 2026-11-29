import { useTranslations } from 'next-intl'

export function About() {
  const t = useTranslations()

  return (
    <section className="chapter" id="about">
      <h2 className="chapter-title">{t('about.title')}</h2>
      <p className="lede">{t('about.p1')}</p>
      <p className="body-text">{t('about.p2')}</p>
      <p className="body-text">{t('about.p3')}</p>
    </section>
  )
}
