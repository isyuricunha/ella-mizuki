import { getTranslations } from 'next-intl/server'

import { Link } from '@/i18n/navigation'

export default async function NotFound() {
  const t = await getTranslations('notFound')

  return (
    <div className="not-found">
      <p className="not-found-code">404</p>
      <p className="not-found-text">{t('text')}</p>
      <p className="not-found-actions">
        <Link className="btn btn-primary" href="/">
          {t('cta')}
        </Link>
      </p>
    </div>
  )
}
