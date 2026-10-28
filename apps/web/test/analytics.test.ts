import { describe, expect, it } from 'vitest'

import { resolveAnalyticsScript } from '@/lib/analytics'

describe('resolveAnalyticsScript', () => {
  it('normalizes a valid https URL', () => {
    expect(resolveAnalyticsScript('https://umami.example.com/script.js')).toBe(
      'https://umami.example.com/script.js',
    )
  })

  it('rejects plain http', () => {
    expect(resolveAnalyticsScript('http://umami.example.com/script.js')).toBeNull()
  })

  it('rejects javascript and data URLs', () => {
    expect(resolveAnalyticsScript('javascript:alert(1)')).toBeNull()
    expect(resolveAnalyticsScript('data:text/javascript,alert(1)')).toBeNull()
  })

  it('rejects values that are not URLs and missing values', () => {
    expect(resolveAnalyticsScript('not a url')).toBeNull()
    expect(resolveAnalyticsScript(undefined)).toBeNull()
    expect(resolveAnalyticsScript('')).toBeNull()
  })
})
