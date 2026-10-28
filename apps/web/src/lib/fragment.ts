/** Decode a URL fragment for getElementById lookups; null when malformed. */
export function decodeFragment(hash: string): string | null {
  if (!hash) return null
  try {
    return decodeURIComponent(hash)
  } catch {
    return null
  }
}
