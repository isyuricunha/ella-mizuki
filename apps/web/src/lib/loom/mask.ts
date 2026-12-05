export interface GlyphMask {
  /** offscreen canvas holding the glyph alpha mask */
  readonly source: HTMLCanvasElement
  readonly width: number
  readonly height: number
  /** bilinear alpha sample, uv in 0..1 with origin at the top left */
  sample(u: number, v: number): number
  /** canvas-space pixel size of one mask texel, for shader-side derivatives */
  readonly texel: { x: number; y: number }
}

const MAX_MASK_WIDTH = 1024
const MAX_MASK_HEIGHT = 512

/**
 * Rasterize display text into an offscreen alpha mask. The field samples this
 * mask to know where to weave: inside a glyph the strands align with the local
 * stroke direction and brighten.
 *
 * `text` must only contain characters the given CSS font stack can render;
 * the site weaves the latin brand mark, so the display font always covers it.
 */
export function buildGlyphMask(
  text: string,
  box: { width: number; height: number },
  fontFamily: string,
): GlyphMask {
  const aspect = box.width / Math.max(1, box.height)
  const width = Math.min(MAX_MASK_WIDTH, Math.max(64, Math.round(MAX_MASK_HEIGHT * aspect)))
  const height = Math.min(MAX_MASK_HEIGHT, Math.round(width / aspect))
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  if (!ctx) throw new Error('loom: no 2d context for glyph mask')

  // Fit the text inside the box with a small margin, binary search on font size.
  const padding = 0.045
  let size = height
  for (let i = 0; i < 18; i += 1) {
    ctx.font = `400 ${size}px ${fontFamily}`
    const metrics = ctx.measureText(text)
    const tooWide = metrics.width > width * (1 - padding * 2)
    const tooTall =
      metrics.actualBoundingBoxAscent + metrics.actualBoundingBoxDescent >
      height * (1 - padding * 2)
    if (!tooWide && !tooTall) break
    size *= tooWide ? 0.94 : 0.97
  }

  ctx.font = `400 ${size}px ${fontFamily}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'alphabetic'
  ctx.fillStyle = '#fff'
  const metrics = ctx.measureText(text)
  const ascent = metrics.actualBoundingBoxAscent
  const descent = metrics.actualBoundingBoxDescent
  const centerY = height / 2 + (ascent - descent) / 2
  ctx.fillText(text, width / 2, centerY)

  const image = ctx.getImageData(0, 0, width, height)
  const alpha = image.data
  const sample = (u: number, v: number): number => {
    const x = Math.min(width - 1, Math.max(0, u * width))
    const y = Math.min(height - 1, Math.max(0, v * height))
    const x0 = Math.floor(x)
    const y0 = Math.floor(y)
    const x1 = Math.min(width - 1, x0 + 1)
    const y1 = Math.min(height - 1, y0 + 1)
    const fx = x - x0
    const fy = y - y0
    const at = (px: number, py: number) => alpha[(py * width + px) * 4 + 3] ?? 0
    const top = at(x0, y0) * (1 - fx) + at(x1, y0) * fx
    const bottom = at(x0, y1) * (1 - fx) + at(x1, y1) * fx
    return (top * (1 - fy) + bottom * fy) / 255
  }

  return {
    source: canvas,
    width,
    height,
    sample,
    texel: { x: 1 / width, y: 1 / height },
  }
}
