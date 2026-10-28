import { describe, expect, it } from 'vitest'

import { analyticsCspOrigins, resolveAnalyticsScript } from '@/lib/analytics'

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

describe('analyticsCspOrigins', () => {
  it('returns the origin of a valid https analytics URL', () => {
    expect(analyticsCspOrigins('https://umami.example.com/script.js')).toEqual([
      'https://umami.example.com',
    ])
  })

  it('returns no origins when analytics is off or the URL is not https', () => {
    expect(analyticsCspOrigins(undefined)).toEqual([])
    expect(analyticsCspOrigins('http://umami.example.com/script.js')).toEqual([])
    expect(analyticsCspOrigins('javascript:alert(1)')).toEqual([])
    expect(analyticsCspOrigins('not a url')).toEqual([])
  })
})
