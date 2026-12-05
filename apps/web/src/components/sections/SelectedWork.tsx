import { useTranslations } from 'next-intl'

import { Icon } from '@/components/Icon'
import { SITE } from '@/data/site'

const WORKS = [
  { href: SITE.yuriSite, key: 0 },
  { href: 'https://gitlab.com/isyuricunha/yue-discord-bot', key: 1 },
  { href: SITE.yuriGit, key: 2 },
] as const

export function SelectedWork() {
  const t = useTranslations()

  return (
    <section id="work" data-loom-section="work" className="section" data-align="left">
      <div className="section-inner">
        <h2 className="section-title">{t('selectedWork.title')}</h2>
        <p className="section-lead">{t('selectedWork.lead')}</p>
        <ul className="work-list">
          {WORKS.map((work) => (
            <li className="work-row" key={work.key}>
              <a href={work.href} target="_blank" rel="noopener noreferrer">
                <span className="work-name">
                  {t(`selectedWork.items.${work.key}.title`)}
                  <Icon name="arrow-up-right" size="sm" />
                </span>
                <span className="work-desc">{t(`selectedWork.items.${work.key}.desc`)}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
