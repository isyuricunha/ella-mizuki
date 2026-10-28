import { describe, expect, it } from 'vitest'

import { renderMarkdown } from '@/lib/docs'

describe('docs pipeline anchor integrity', () => {
  it('keeps in-document fragment links pointing at the heading id they name', async () => {
    const html = await renderMarkdown(
      'See the [fragment](#alpha-heading).\n\n## Alpha heading\n',
      'en',
    )
    expect(html).toContain('href="#alpha-heading"')
    expect(html).toContain('id="alpha-heading"')
    expect(html).not.toContain('user-content-')
  })

  it('keeps GFM footnote references and backrefs matched to their targets', async () => {
    const html = await renderMarkdown('A footnote[^1].\n\n[^1]: The footnote body.\n', 'en')
    // Reference href and definition id must resolve to the same anchor.
    expect(html).toMatch(/href="#user-content-fn-1"/)
    expect(html).toContain('id="user-content-fn-1"')
    expect(html).toMatch(/href="#user-content-fnref-1"/)
    expect(html).toContain('id="user-content-fnref-1"')
  })
})
