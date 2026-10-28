import { resolveAnalyticsScript } from '@/lib/analytics'

export function Analytics() {
  const src = resolveAnalyticsScript(process.env.NEXT_PUBLIC_UMAMI_SRC)
  const umamiId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID

  if (!src || !umamiId) return null

  return <script defer src={src} data-website-id={umamiId} data-do-not-track="true" />
}
