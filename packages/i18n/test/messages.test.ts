import { readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'

import { locales } from '../src/index'

const MESSAGES_DIR = path.join(import.meta.dirname, '..', 'messages')

type UnknownRecord = Record<string, unknown>

function load(locale: string): UnknownRecord {
  return JSON.parse(readFileSync(path.join(MESSAGES_DIR, `${locale}.json`), 'utf8'))
}

function flatten(obj: UnknownRecord, prefix = ''): string[] {
  return Object.entries(obj).flatMap(([key, value]) => {
    const fullKey = prefix ? `${prefix}.${key}` : key
    if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
      return flatten(value as UnknownRecord, fullKey)
    }
    if (Array.isArray(value)) {
      return value.flatMap((item, index) => flatten(item as UnknownRecord, `${fullKey}.${index}`))
    }
    return [fullKey]
  })
}

describe('i18n messages', () => {
  it('declares exactly the seven locales', () => {
    expect(locales).toEqual(['en', 'pt', 'es', 'fr', 'de', 'ja', 'zh-CN'])
  })

  it('every locale has the exact same key structure as English', () => {
    const enKeys = flatten(load('en')).sort()
    for (const locale of locales) {
      expect(flatten(load(locale)).sort(), `key mismatch in ${locale}`).toEqual(enKeys)
    }
  })

  it('has no empty or placeholder values', () => {
    const en = load('en')
    const walk = (obj: UnknownRecord, prefix: string) => {
      for (const [key, value] of Object.entries(obj)) {
        const fullKey = prefix ? `${prefix}.${key}` : key
        if (value !== null && typeof value === 'object') {
          walk(value as UnknownRecord, fullKey)
        } else {
          expect(typeof value, `${fullKey} is not a string`).toBe('string')
          expect((value as string).trim().length, `${fullKey} is empty`).toBeGreaterThan(0)
          expect(value as string, `${fullKey} contains a template placeholder`).not.toMatch(
            /\{\{\w+\}\}/,
          )
        }
      }
    }
    void en
    for (const locale of locales) {
      walk(load(locale), '')
    }
  })
})
