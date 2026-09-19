import { Link } from '@/i18n/navigation'

export default function NotFound() {
  return (
    <div className="doc-page">
      <div className="container" style={{ maxWidth: '44rem' }}>
        <p className="label-mono eyebrow">
          <span className="eyebrow-index">404</span>
        </p>
        <h1 className="docs-title" style={{ marginTop: '1rem' }}>
          Page not found.
        </h1>
        <p className="docs-lead">This page does not exist, or it moved.</p>
        <p style={{ marginTop: '2rem' }}>
          <Link className="btn btn-primary" href="/">
            Back to home
          </Link>
        </p>
      </div>
    </div>
  )
}