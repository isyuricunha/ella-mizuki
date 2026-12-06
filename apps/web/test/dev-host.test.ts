import { describe, expect, it } from 'vitest'
import { developmentHosts } from '@/lib/dev-host'

describe('development origins', () => {
  it('adds no remote origin unless configured', () => {
    expect(developmentHosts(undefined)).toEqual([])
    expect(developmentHosts('  ')).toEqual([])
  })
  it('normalizes a single development hostname', () => {
    expect(developmentHosts(' Dev.Example.test ')).toEqual(['dev.example.test'])
  })
  it.each([
    '*.example.test',
    'https://example.test',
    'dev.example.test:3000',
    'one.test,two.test',
    'a..test',
  ])('rejects ambiguous origins: %s', (value) => {
    expect(() => developmentHosts(value)).toThrow('ELLA_DEV_HOSTNAME')
  })
})
