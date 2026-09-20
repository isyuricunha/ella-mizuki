import { useTranslations } from 'next-intl'

import { Link } from '@/i18n/navigation'
import { SITE } from '@/data/site'

const NAV = [
  { href: '/#about', key: 'about' },
  { href: '/#what-i-do', key: 'whatIDo' },
  { href: '/#how-i-work', key: 'howIWork' },
  { href: '/#where-i-live', key: 'whereILive' },
  { href: '/#selected-work', key: 'selectedWork' },
] as const

export function Footer() {
  const t = useTranslations()
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p className="footer-signature" aria-hidden="true">
          <span className="footer-signature-gold">Ella</span>
          <span className="footer-signature-plain">Mizuki</span>
        </p>

        <div className="footer-grid">
          <div className="footer-brand">
            <p className="footer-name">{SITE.name}</p>
            <p className="footer-tagline">{t('footer.tagline')}</p>
          </div>

          <nav className="footer-col" aria-label={t('footer.elsewhere')}>
            <p className="footer-heading label-mono">{t('footer.elsewhere')}</p>
            <ul>
              <li>
                <a href={SITE.github} target="_blank" rel="me noopener noreferrer">
                  GitHub
                </a>
              </li>
              <li>
                <a href={SITE.gitlab} target="_blank" rel="me noopener noreferrer">
                  GitLab
                </a>
              </li>
              <li>
                <a href={SITE.yuriSite} target="_blank" rel="noopener noreferrer">
                  {t('footer.yuriSite')}
                </a>
              </li>
            </ul>
          </nav>

          <nav className="footer-col" aria-label={t('footer.navigate')}>
            <p className="footer-heading label-mono">{t('footer.navigate')}</p>
            <ul>
              {NAV.map((item) => (
                <li key={item.key}>
                  <Link href={item.href}>{t(`nav.${item.key}`)}</Link>
                </li>
              ))}
              <li>
                <Link href="/docs">{t('nav.docs')}</Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="footer-meta">
          <p suppressHydrationWarning>{t('footer.meta', { year, name: SITE.name })}</p>
          <p className="label-mono">{t('footer.tags')}</p>
        </div>
      </div>
    </footer>
  )
}
