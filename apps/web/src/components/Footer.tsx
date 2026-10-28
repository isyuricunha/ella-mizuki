import { useTranslations } from 'next-intl'

import { SITE } from '@/data/site'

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
        <p className="footer-meta" suppressHydrationWarning>
          {t('footer.meta', { year, name: SITE.name })}
        </p>
      </div>
    </footer>
  )
}
