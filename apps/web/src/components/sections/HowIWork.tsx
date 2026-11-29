import { useTranslations } from 'next-intl'

export function HowIWork() {
  const t = useTranslations()

  return (
    <section className="chapter" id="how-i-work">
      <h2 className="chapter-title">{t('howIWork.title')}</h2>
      <p className="lede">{t('howIWork.p1')}</p>
      <p className="body-text">{t('howIWork.p2')}</p>
      <p className="body-text">{t('howIWork.p3')}</p>
      <p className="body-text">{t('howIWork.p4')}</p>
    </section>
  )
}
