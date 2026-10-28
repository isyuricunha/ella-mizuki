import { useTranslations } from 'next-intl'

import { Reveal } from '@/components/Reveal'

export function WhereILive() {
  const t = useTranslations()

  return (
    <Reveal as="section" className="section" id="where-i-live" delayMs={0}>
      <div className="container editorial">
        <div className="editorial-head">
          <h2 className="section-title">{t('whereILive.title')}</h2>
        </div>

        <div className="editorial-body prose">
          <p>{t('whereILive.p1')}</p>
          <p>{t('whereILive.p2')}</p>
          <p>{t('whereILive.p3')}</p>

          <p className="where-tags label-mono">{t('whereILive.tags')}</p>
        </div>
      </div>
    </Reveal>
  )
}
