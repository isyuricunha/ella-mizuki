import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import matter from 'gray-matter'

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

async function readDoc(locale: string, slug: string): Promise<Doc | null> {
  try {
    const raw = await readFile(docPath(locale, slug), 'utf8')
    const { data, content } = matter(raw)
    return {
      slug,
      title: String(data.title ?? slug),
      description: String(data.description ?? ''),
      order: Number(data.order ?? 0),
      updated: String(data.updated ?? ''),
      content: content.trim(),
    }
  } catch {
    return null
  }
}

/** List docs for a locale, falling back to English for missing translations. */
export async function listDocs(locale: string): Promise<Doc[]> {
  let available: string[]
  try {
    const entries = await readdir(path.join(DOCS_ROOT, locale))
    available = entries.filter((entry) => entry.endsWith('.md')).map((entry) => entry.slice(0, -3))
  } catch {
    available = [...DOC_SLUGS]
  }

  const docs: Doc[] = []
  for (const slug of DOC_SLUGS) {
    const doc = (await readDoc(locale, slug)) ?? (await readDoc('en', slug))
    if (doc) docs.push(doc)
  }
  void available

  return docs.sort((a, b) => a.order - b.order)
}

/** Get a single doc, falling back to English. */
export async function getDoc(locale: string, slug: string): Promise<Doc | null> {
  const doc = await readDoc(locale, slug)
  if (doc) return doc
  if (locale !== 'en') return readDoc('en', slug)
  return null
}