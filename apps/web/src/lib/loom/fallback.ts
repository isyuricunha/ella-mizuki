import { PULSE_SPEED, type Pulse } from './engine'
import type { GlyphMask } from './mask'
import type { FlowState } from './states'

const MAX_PULSES = 6

function hash(x: number, y: number): number {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123
  return s - Math.floor(s)
}

function vnoise(x: number, y: number): number {
  const ix = Math.floor(x)
  const iy = Math.floor(y)
  const fx = x - ix
  const fy = y - iy
  const ux = fx * fx * (3 - 2 * fx)
  const uy = fy * fy * (3 - 2 * fy)
  const a = hash(ix, iy) * (1 - ux) + hash(ix + 1, iy) * ux
  const b = hash(ix, iy + 1) * (1 - ux) + hash(ix + 1, iy + 1) * ux
  return a * (1 - uy) + b * uy
}

function shortestArc(from: number, to: number): number {
  let d = (to - from) % (Math.PI * 2)
  if (d > Math.PI) d -= Math.PI * 2
  if (d < -Math.PI) d += Math.PI * 2
  return d
}

interface Strand {
  x: number
  y: number
  seed: number
  /** mask-space anchor for woven strands; u < 0 means free-floating */
  u: number
  v: number
}

const LEVELS = 10

interface Bucket {
  color: string
  points: Array<[number, number, number, number, number, number]>
}

/**
 * Canvas2D twin of the WebGL2 loom: fewer strands, one stroke per brightness
 * bucket, same behavior contract. Used when WebGL2 is unavailable.
 */
export class LoomCpu {
  private ctx: CanvasRenderingContext2D
  private strands: Strand[] = []
  private pulses: Pulse[] = []
  private mask: GlyphMask | null = null
  private deviceWidth = 0
  private deviceHeight = 0

  constructor(canvas: HTMLCanvasElement) {
    const ctx = canvas.getContext('2d')
    if (!ctx) throw new Error('loom: no 2d context')
    this.ctx = ctx
  }

  resize(cssWidth: number, cssHeight: number, dpr: number): void {
    this.deviceWidth = cssWidth * dpr
    this.deviceHeight = cssHeight * dpr
    this.buildStrands(Math.min(4200, Math.max(900, Math.round((cssWidth * cssHeight) / 650))))
  }

  /** Reseed part of the field inside the glyph mask; mirrors the GPU path. */
  biasSeeds(mask: GlyphMask): void {
    if (this.strands.length === 0) return
    for (let i = 0; i < this.strands.length; i += 1) {
      const strand = this.strands[i]
      if (!strand || i % 100 >= 70) continue
      for (let attempt = 0; attempt < 10; attempt += 1) {
        const u = Math.random()
        const v = Math.random()
        if (mask.sample(u, v) > 0.25) {
          strand.u = u
          strand.v = v
          break
        }
      }
    }
  }

  /** Adaptive quality twin of the GPU path; floor is far lower in 2D. */
  scaleStrands(factor: number): void {
    if (this.strands.length <= 300) return
    this.buildStrands(Math.max(300, Math.round(this.strands.length * factor)))
  }

  private buildStrands(target: number): void {
    this.strands = Array.from({ length: target }, () => ({
      x: Math.random() * this.deviceWidth,
      y: Math.random() * this.deviceHeight,
      seed: Math.random(),
      u: -1,
      v: -1,
    }))
  }

  setMask(mask: GlyphMask | null): void {
    this.mask = mask
  }

  addPulse(pulse: Pulse): void {
    this.pulses.push(pulse)
    if (this.pulses.length > MAX_PULSES) this.pulses.shift()
  }

  render(
    state: FlowState,
    time: number,
    pointer: { x: number; y: number; k: number },
    pulses: Pulse[],
    weave: number,
    vigor: number,
    drift: number,
    maskRect: { x: number; y: number; width: number; height: number } | null,
    cssWidth: number,
    cssHeight: number,
    dpr: number,
    lenScale: number,
  ): void {
    const ctx = this.ctx
    if (this.strands.length === 0) return
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    // opaque void background, token #0b0907
    ctx.fillStyle = '#0b0907'
    ctx.fillRect(0, 0, this.deviceWidth, this.deviceHeight)
    const activePulses = pulses.filter((pulse) => time - pulse.born < 2.2)

    const buckets: Bucket[] = Array.from({ length: LEVELS }, () => ({ color: '', points: [] }))
    for (const strand of this.strands) {
      // woven strands follow the glyph rect each frame (page-scroll safe)
      let px = strand.x / dpr
      let py = strand.y / dpr
      if (strand.u >= 0 && maskRect && maskRect.width > 1 && maskRect.height > 1) {
        px = maskRect.x + strand.u * maskRect.width
        py = maskRect.y + strand.v * maskRect.height
      }
      const n1 = vnoise(
        px * state.scale * 0.0018 + time * 0.05 * state.speed,
        py * state.scale * 0.0018 - time * 0.031 * state.speed,
      )
      const n2 = vnoise(
        px * state.scale * 0.0049 - time * 0.017 * state.speed,
        py * state.scale * 0.0049 + time * 0.043 * state.speed,
      )
      let angle =
        (n1 - 0.5) * Math.PI * 2 * (0.9 + state.curl * 2.4) +
        (n2 - 0.5) * Math.PI * 2 * 0.4 +
        state.drift +
        drift

      let glyph = 0
      if (this.mask && maskRect && maskRect.width > 1 && maskRect.height > 1) {
        const u = (px - maskRect.x) / maskRect.width
        const v = (py - maskRect.y) / maskRect.height
        if (u > 0 && u < 1 && v > 0 && v < 1) {
          const a0 = this.mask.sample(u, v)
          if (a0 > 0.01) {
            const e = this.mask.texel
            const dx = this.mask.sample(u + e.x * 1.5, v) - this.mask.sample(u - e.x * 1.5, v)
            const dy = this.mask.sample(u, v + e.y * 1.5) - this.mask.sample(u, v - e.y * 1.5)
            let glyphAngle: number
            if (dx === 0 && dy === 0) {
              glyphAngle = hash(strand.seed, 3) * Math.PI * 2
            } else {
              // mirrors the GPU stroke direction: perpendicular to the mask
              // gradient, i.e. along the letter's stroke
              glyphAngle = Math.atan2(-dy, dx)
            }
            glyph = Math.min(1, Math.max(0, (a0 - 0.05) / 0.5)) * weave
            angle += shortestArc(angle, glyphAngle) * glyph * 0.98
            angle += (hash(strand.seed, 11) - 0.5) * 0.5 * glyph * (1 - glyph * 0.8)
          }
        }
      }

      if (state.radial > 0.001) {
        const tangential = Math.atan2(py - cssHeight / 2, px - cssWidth / 2) + Math.PI / 2
        angle += shortestArc(angle, tangential) * state.radial * 0.85
      }

      let comb = 0
      if (pointer.k > 0.001) {
        const dx = px - pointer.x
        const dy = py - pointer.y
        const r = Math.hypot(dx, dy)
        const fall = Math.max(0, 1 - r / 190)
        comb = fall * fall * pointer.k
        if (comb > 0.001) {
          angle += shortestArc(angle, Math.atan2(dy, dx) + Math.PI / 2) * comb * 0.7
        }
      }

      let wave = 0
      for (const pulse of activePulses) {
        const r = Math.hypot(px - pulse.x, py - pulse.y)
        const front = (time - pulse.born) * PULSE_SPEED
        const band = Math.exp(-(((r - front) / 70) ** 2))
        const strength = pulse.strength * Math.max(0, 1 - (time - pulse.born) / 2.2)
        wave += band * strength
        angle +=
          shortestArc(angle, Math.atan2(py - pulse.y, px - pulse.x) + Math.PI / 2) *
          band *
          strength *
          0.75
      }

      const len = (9 + 17 * strand.seed * strand.seed) * dpr * lenScale * (1 - glyph * 0.35)
      const curve =
        (vnoise(px * 0.004 + time * 0.06 * state.speed, py * 0.004) - 0.5) *
          (0.5 + state.curl * 1.6) *
          (1 - glyph * 0.85) +
        (hash(strand.seed, 5) - 0.5) * 0.3 * (1 - glyph * 0.85)
      const glow =
        glyph * 1.35 +
        comb * 0.85 +
        wave * 0.7 +
        (vnoise(px * 0.002 + time * 0.021 * vigor, py * 0.002) - 0.5) * 0.28
      const copper = Math.min(1, comb * 1.2 + wave * 0.9)

      const level = Math.min(LEVELS - 1, Math.max(0, Math.round((glow * 0.5 + 0.5) * (LEVELS - 1))))
      const alpha = 0.1 + (level / (LEVELS - 1)) * 0.5
      const bucket = buckets[level]
      if (!bucket) continue
      if (!bucket.color) {
        bucket.color =
          copper > 0.25
            ? `rgba(209,119,56,${(alpha * (0.4 + copper * 0.6)).toFixed(3)})`
            : `rgba(${Math.round(140 + glow * 97)},${Math.round(127 + glow * 100)},${Math.round(112 + glow * 100)},${alpha.toFixed(3)})`
      }

      // anchored strands draw at their per-frame position, not their stale
      // random coordinates
      const sx = px * dpr
      const sy = py * dpr
      const a0 = angle
      const a1 = angle + curve * 0.5
      const a2 = angle + curve
      bucket.points.push([
        sx - Math.cos(a0) * len * 0.5,
        sy - Math.sin(a0) * len * 0.5,
        sx + Math.cos(a1) * len * 0.5,
        sy + Math.sin(a1) * len * 0.5,
        sx + Math.cos(a2) * len,
        sy + Math.sin(a2) * len,
      ])
    }

    ctx.lineWidth = Math.max(1, dpr * 0.75)
    ctx.lineCap = 'round'
    for (const bucket of buckets) {
      if (bucket.points.length === 0 || !bucket.color) continue
      ctx.strokeStyle = bucket.color
      ctx.beginPath()
      for (const [x0, y0, x1, y1, x2, y2] of bucket.points) {
        ctx.moveTo(x0, y0)
        ctx.lineTo(x1, y1)
        ctx.lineTo(x2, y2)
      }
      ctx.stroke()
    }
  }

  destroy(): void {
    this.strands = []
    this.pulses = []
    this.mask = null
  }
}
