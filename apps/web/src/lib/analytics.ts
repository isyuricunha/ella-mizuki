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

/**
 * CSP script/connect origins to allowlist for the analytics host, derived
 * from the same env var that selects the script, so enabling analytics can
 * never conflict with the CSP. Empty when analytics is off or the URL is
 * not a valid https origin.
 */
export function analyticsCspOrigins(src: string | undefined): string[] {
  if (!src) return []
  try {
    const url = new URL(src)
    if (url.protocol !== 'https:') return []
    return [url.origin]
  } catch {
    return []
  }
}
