import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import matter from 'gray-matter'

import { locales } from '@ellamizuki/i18n'

const DOCS_ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'docs')

export interface DocMeta {
  title: string
  description: string
  order: number
  updated: string
}

export interface Doc extends DocMeta {
  slug: string
  content: string
}

export const DOC_SLUGS = [
  'overview',
  'architecture',
  'content',
  'design',
  'development',
  'deployment',
] as const

export type DocSlug = (typeof DOC_SLUGS)[number]

function docPath(locale: string, slug: string): string {
  return path.join(DOCS_ROOT, locale, `${slug}.md`)
}

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/

function isRealDate(value: string): boolean {
  const parts = value.split('-')
  if (parts.length !== 3) return false
  const year = Number(parts[0])
  const month = Number(parts[1])
  const day = Number(parts[2])
  const date = new Date(Date.UTC(year, month - 1, day))
  return (
    date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day
  )
}

/**
 * Parse and validate one doc file. Invalid frontmatter returns null so the
 * caller falls back to English instead of rendering garbage: unquoted YAML
 * dates auto-convert to Date objects, impossible dates like 2026-99-99 match
 * the ISO shape, and a non-numeric order would silently scramble doc order.
 */
export function parseDocMeta(slug: string, raw: string): Doc | null {
  let data: Record<string, unknown>
  let content: string
  try {
    const parsed = matter(raw)
    data = (parsed.data ?? {}) as Record<string, unknown>
    content = parsed.content
  } catch {
    return null
  }

  const { title, description, order, updated } = data
  if (typeof title !== 'string' || title.trim().length === 0) return null
  if (typeof updated !== 'string' || !ISO_DATE.test(updated) || !isRealDate(updated)) return null
  const orderNum =
    typeof order === 'number' ? order : typeof order === 'string' ? Number(order) : Number.NaN
  if (!Number.isInteger(orderNum) || orderNum < 0) return null

  return {
    slug,
    title,
    description: typeof description === 'string' ? description : '',
    order: orderNum,
    updated,
    content: content.trim(),
  }
}

async function readDoc(locale: string, slug: string): Promise<Doc | null> {
  // Path allowlists: locale and slug reach the filesystem unsanitized, so a
  // traversal value must never reach docPath.
  if (!(locales as readonly string[]).includes(locale)) return null
  if (!(DOC_SLUGS as readonly string[]).includes(slug)) return null
  let raw: string
  try {
    raw = await readFile(docPath(locale, slug), 'utf8')
  } catch {
    return null
  }
  return parseDocMeta(slug, raw)
}

/** List docs for a locale, falling back to English for missing translations. */
export async function listDocs(locale: string): Promise<Doc[]> {
  const docs: Doc[] = []
  for (const slug of DOC_SLUGS) {
    const doc = (await readDoc(locale, slug)) ?? (await readDoc('en', slug))
    if (doc) docs.push(doc)
  }

  return docs.sort((a, b) => a.order - b.order)
}

/** Get a single doc, falling back to English. Traversal values return null. */
export async function getDoc(locale: string, slug: string): Promise<Doc | null> {
  // Allowlist before the English fallback: an invalid locale must not be
  // rescued by re-reading the English doc.
  if (!(locales as readonly string[]).includes(locale)) return null
  if (!(DOC_SLUGS as readonly string[]).includes(slug)) return null
  const doc = await readDoc(locale, slug)
  if (doc) return doc
  if (locale !== 'en') return readDoc('en', slug)
  return null
}
