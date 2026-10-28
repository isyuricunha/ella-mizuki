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
    <Reveal as="section" className="chapter" id="selected-work" delayMs={0}>
      <div className="chapter-head">
        <h2 className="chapter-title">{t('selectedWork.title')}</h2>
        <p className="lede">{t('selectedWork.lead')}</p>
      </div>

      <div className="glass-grid work-grid">
        {WORKS.map((work) => (
          <a
            className="glass glass-card work-card"
            href={work.href}
            target="_blank"
            rel="noopener noreferrer"
            key={work.key}
          >
            <span className="work-card-title">
              {t(`selectedWork.items.${work.key}.title`)}
              <Icon name="arrow-up-right" size="sm" />
            </span>
            <p className="svc-text">{t(`selectedWork.items.${work.key}.desc`)}</p>
          </a>
        ))}
      </div>
    </Reveal>
  )
}
