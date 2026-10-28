/** Resolve the analytics script URL: https-only, normalized, or null. */
export function resolveAnalyticsScript(src: string | undefined): string | null {
  if (!src) return null
  try {
    const url = new URL(src)
    if (url.protocol !== 'https:') return null
    return url.toString()
  } catch {
    return null
  }
}
