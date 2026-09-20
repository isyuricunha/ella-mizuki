import { unified } from 'unified'
import remarkParse from 'remark-parse'
import remarkGfm from 'remark-gfm'
import remarkRehype from 'remark-rehype'
import rehypeSlug from 'rehype-slug'
import rehypeSanitize from 'rehype-sanitize'
import rehypeAutolinkHeadings from 'rehype-autolink-headings'
import rehypeStringify from 'rehype-stringify'

import { getDoc, listDocs, type Doc } from '@ellamizuki/content'

export type { Doc }

export async function listDocsFor(locale: string): Promise<Doc[]> {
  return listDocs(locale)
}

export async function getDocHtml(
  locale: string,
  slug: string,
): Promise<{ doc: Doc; html: string } | null> {
  const doc = await getDoc(locale, slug)
  if (!doc) return null

  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeSlug)
    // Content is authored first-party Markdown in this repo; still sanitized
    // before inserting as HTML so no raw/unsafe markup can ever reach the page.
    .use(rehypeSanitize)
    .use(rehypeAutolinkHeadings, {
      behavior: 'wrap',
      properties: { 'aria-hidden': 'true', tabIndex: -1 },
    })
    .use(() => (tree: unknown) => prefixDocLinks(tree, locale))
    .use(rehypeStringify)
    .process(doc.content)

  return { doc, html: String(file) }
}

/**
 * Rewrites internal `/docs/<slug>` hrefs to include the current locale prefix
 * (e.g. `/de/docs/design`), so cross-doc links keep the reader in their
 * language. English is the default locale and stays unprefixed.
 */
function prefixDocLinks(tree: unknown, locale: string): void {
  if (locale === 'en') return
  const prefix = `/${locale}`
  const visit = (node: unknown): void => {
    if (!node || typeof node !== 'object') return
    const n = node as {
      type?: unknown
      tagName?: unknown
      properties?: Record<string, unknown>
      children?: unknown[]
    }
    if (n.type === 'element' && n.tagName === 'a' && n.properties) {
      const href = n.properties.href
      if (typeof href === 'string' && href.startsWith('/docs/')) {
        n.properties.href = `${prefix}${href}`
      }
    }
    for (const child of n.children ?? []) visit(child)
  }
  visit(tree)
}
