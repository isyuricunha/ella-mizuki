import { expect, it } from 'vitest'
import { readingMargin } from '@/lib/reading-section'

it('keeps a nonempty reading band in short landscape viewports', () => {
  expect(readingMargin(500)).toBe('-200px 0px -200px 0px')
  expect(readingMargin(820)).toBe('-328px 0px -328px 0px')
})
