import { getTranslations } from 'next-intl/server'

import { Link } from '@/i18n/navigation'

export default async function NotFound() {
  const t = await getTranslations('notFound')

  return (
    <div className="doc-page">
      <div className="container" style={{ maxWidth: '44rem' }}>
        <p className="label-mono eyebrow">
          <span className="eyebrow-index">ERROR</span>
        </p>
        <h1 className="not-found-title" style={{ marginTop: '1rem' }}>
          404
        </h1>
        <p className="docs-lead">{t('text')}</p>
        <p style={{ marginTop: '2rem' }}>
          <Link className="btn btn-primary" href="/">
            {t('cta')}
          </Link>
        </p>
      </div>
    </div>
  )
}
