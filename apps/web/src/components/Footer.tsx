import { useTranslations } from 'next-intl'

import { SITE } from '@/data/site'
import { Link } from '@/i18n/navigation'

export function Footer() {
  const t = useTranslations()
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-id">
          <p className="footer-signature">
            Ella <span aria-hidden="true">·</span> Mizuki
          </p>
          <p className="footer-tagline">{t('footer.tagline')}</p>
        </div>

        <nav className="footer-col" aria-label={t('footer.navigate')}>
          <p className="footer-heading">{t('footer.navigate')}</p>
          <ul>
            <li>
              <Link href="/#about">{t('nav.about')}</Link>
            </li>
            <li>
              <Link href="/#what-i-do">{t('nav.whatIDo')}</Link>
            </li>
            <li>
              <Link href="/#how-i-work">{t('nav.howIWork')}</Link>
            </li>
            <li>
              <Link href="/docs">{t('nav.docs')}</Link>
            </li>
          </ul>
        </nav>

        <nav className="footer-col" aria-label={t('footer.elsewhere')}>
          <p className="footer-heading">{t('footer.elsewhere')}</p>
          <ul>
            <li>
              <a href={SITE.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </li>
            <li>
              <a href={SITE.gitlab} target="_blank" rel="noopener noreferrer">
                GitLab
              </a>
            </li>
            <li>
              <a href={SITE.yuriSite} target="_blank" rel="noopener noreferrer">
                {t('footer.yuriSite')}
              </a>
            </li>
            <li>
              <a href={SITE.yuriGit} target="_blank" rel="noopener noreferrer">
                git.yuricunha.com
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <p className="footer-meta" suppressHydrationWarning>
        {t('footer.meta', { year, name: SITE.name })}
      </p>
    </footer>
  )
}
