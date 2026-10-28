import { useTranslations } from 'next-intl'

import { Reveal } from '@/components/Reveal'

export function WhereILive() {
  const t = useTranslations()

  return (
    <Reveal as="section" className="chapter" id="where-i-live" delayMs={0}>
      <div className="glass">
        <span className="num">{t('whereILive.eyebrow')}</span>
        <h2 className="chapter-title">{t('whereILive.title')}</h2>
        <p className="lede">{t('whereILive.p1')}</p>
        <p className="body-text">{t('whereILive.p2')}</p>
        <p className="body-text">{t('whereILive.p3')}</p>
        <p className="where-tags label-mono">{t('whereILive.tags')}</p>
      </div>
    </Reveal>
  )
}
