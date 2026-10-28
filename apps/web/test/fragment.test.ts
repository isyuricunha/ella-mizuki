import { describe, expect, it } from 'vitest'

import { decodeFragment } from '@/lib/fragment'

describe('decodeFragment', () => {
  it('decodes percent-encoded fragments (CJK heading anchors)', () => {
    expect(decodeFragment('%E3%82%B5%E3%82%A4%E3%83%88%E3%81%A8%E3%81%AF')).toBe('サイトとは')
  })

  it('passes plain fragments through unchanged', () => {
    expect(decodeFragment('alpha-heading')).toBe('alpha-heading')
  })

  it('returns null for invalid percent sequences instead of throwing', () => {
    expect(decodeFragment('%E3%82')).toBeNull()
  })

  it('returns null for empty fragments', () => {
    expect(decodeFragment('')).toBeNull()
  })
})
