import { useTranslations } from 'next-intl'

export function HowIWork() {
  const t = useTranslations()

  return (
    <section id="how-i-work" data-loom-section="howiwork" className="section" data-align="left">
      <div className="section-inner">
        <h2 className="section-title">{t('howIWork.title')}</h2>
        <div className="prose">
          <p>{t('howIWork.p1')}</p>
          <p>{t('howIWork.p2')}</p>
          <p>{t('howIWork.p3')}</p>
          <p>{t('howIWork.p4')}</p>
        </div>
      </div>
    </section>
  )
}
