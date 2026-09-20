export function Analytics() {
  const umamiSrc = process.env.NEXT_PUBLIC_UMAMI_SRC
  const umamiId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID

  if (!umamiSrc || !umamiId) return null

  return <script defer src={umamiSrc} data-website-id={umamiId} data-do-not-track="true" />
}
