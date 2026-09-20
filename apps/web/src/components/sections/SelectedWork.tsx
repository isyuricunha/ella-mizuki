import { useTranslations } from 'next-intl'

import { Icon } from '@/components/Icon'
import { Reveal } from '@/components/Reveal'
import { SITE } from '@/data/site'

const WORKS = [
  { href: SITE.yuriSite, key: 0 },
  { href: 'https://gitlab.com/isyuricunha/yue-discord-bot', key: 1 },
  { href: SITE.yuriGit, key: 2 },
] as const

export function SelectedWork() {
  const t = useTranslations()

  return (
    <Reveal as="section" className="section" id="selected-work" delayMs={0}>
      <div className="container editorial">
        <div className="editorial-head">
          <p className="label-mono eyebrow">
            <span className="eyebrow-index">05</span>/ {t('selectedWork.eyebrow')}
          </p>
          <h2 className="section-title">{t('selectedWork.title')}</h2>
          <p className="lead">{t('selectedWork.lead')}</p>
        </div>

        <div className="editorial-body">
          <div className="work-list">
            {WORKS.map((work) => (
              <div className="work-item" key={work.key}>
                <a href={work.href} target="_blank" rel="noopener noreferrer">
                  <span className="work-title">{t(`selectedWork.items.${work.key}.title`)}</span>
                  <Icon name="arrow-up-right" size="sm" />
                </a>
                <p className="work-desc">{t(`selectedWork.items.${work.key}.desc`)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Reveal>
  )
}
