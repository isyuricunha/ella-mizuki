import { buildGlyphMask, type GlyphMask } from './mask'
import { LoomGpu, type GpuFrame, type Pulse } from './engine'
import { LoomCpu } from './fallback'
import {
  DEFAULT_STATE,
  SECTION_STATES,
  dayFraction,
  diurnalWind,
  easeInOut,
  lerpState,
} from './states'

export interface LoomOptions {
  canvas: HTMLCanvasElement
  /** resolves the element whose rect the glyph mask is woven into */
  weaveElement: () => HTMLElement | null
  maskText: string
  maskFontFamily: string
  initialSection: string
  timeZone?: string
  /** Reading pages keep the decorative field still. */
  readingMode?: boolean
  /** force a renderer kind; the component uses this after a GPU context loss */
  kind?: 'webgl' | 'canvas2d'
  /** called when the WebGL context is lost so the host can swap to 2D */
  onContextLost?: () => void
}

export interface LoomHandle {
  readonly kind: 'webgl' | 'canvas2d'
  setSection(id: string): void
  pulse(x: number, y: number): void
  destroy(): void
}

interface Renderer {
  resize(cssWidth: number, cssHeight: number, dpr: number): void
  scaleStrands(factor: number): void
  biasSeeds(mask: GlyphMask): void
  setMask(mask: GlyphMask | null): void
  addPulse(pulse: Pulse): void
  render(cssWidth: number, cssHeight: number, dpr: number, frame: GpuFrame): void
  destroy(): void
}

class GpuAdapter implements Renderer {
  private dims: { w: number; h: number; dpr: number } = { w: 0, h: 0, dpr: 1 }

  constructor(private gpu: LoomGpu) {}

  resize(cssWidth: number, cssHeight: number, dpr: number): void {
    this.dims = { w: cssWidth, h: cssHeight, dpr }
    this.gpu.resize(cssWidth * dpr, cssHeight * dpr)
  }

  scaleStrands(factor: number): void {
    this.gpu.scaleStrands(factor, this.dims.w * this.dims.dpr, this.dims.h * this.dims.dpr)
  }

  biasSeeds(mask: GlyphMask): void {
    this.gpu.biasSeeds(mask)
  }

  setMask(mask: GlyphMask | null): void {
    this.gpu.setMask(mask)
  }

  addPulse(pulse: Pulse): void {
    this.gpu.addPulse(pulse)
  }

  render(cssWidth: number, cssHeight: number, dpr: number, frame: GpuFrame): void {
    this.gpu.render(cssWidth, cssHeight, dpr, frame)
  }

  destroy(): void {
    this.gpu.destroy()
  }
}

class CpuAdapter implements Renderer {
  constructor(private cpu: LoomCpu) {}

  resize(cssWidth: number, cssHeight: number, dpr: number): void {
    this.cpu.resize(cssWidth, cssHeight, dpr)
  }

  setMask(mask: GlyphMask | null): void {
    this.cpu.setMask(mask)
  }

  scaleStrands(factor: number): void {
    this.cpu.scaleStrands(factor)
  }

  biasSeeds(mask: GlyphMask): void {
    this.cpu.biasSeeds(mask)
  }

  addPulse(pulse: Pulse): void {
    this.cpu.addPulse(pulse)
  }

  render(cssWidth: number, cssHeight: number, dpr: number, frame: GpuFrame): void {
    this.cpu.render(
      frame.state,
      frame.time,
      frame.pointer,
      frame.pulses,
      frame.weave,
      frame.vigor,
      frame.drift,
      frame.maskRect,
      cssWidth,
      cssHeight,
      dpr,
      frame.lenScale,
    )
  }

  destroy(): void {
    this.cpu.destroy()
  }
}

const TRANSITION_SECONDS = 1.1
const INTRO_SECONDS = 1.8
const WIND_REFRESH_MS = 60_000

class LoomController implements LoomHandle {
  readonly kind: 'webgl' | 'canvas2d'
  private renderer: Renderer
  private options: LoomOptions
  private raf = 0
  private running = false
  private disposed = false
  private time = 0
  private lastFrame = 0
  private startedAt = 0
  private section: string
  private fromState = DEFAULT_STATE
  private toState = DEFAULT_STATE
  private transitionFrom = 0
  private pointer = { x: -10000, y: -10000, k: 0, targetK: 0 }
  private pulses: Pulse[] = []
  private mask: GlyphMask | null = null
  private maskStale = true
  private wind = { angle: 0, vigor: 1 }
  private windAt = 0
  private cssWidth = 0
  private cssHeight = 0
  private dpr = 1
  private frameSamples: number[] = []
  private staticMode = false
  private reducedMotion: MediaQueryList
  private resizeTimer: ReturnType<typeof setTimeout> | null = null
  private contextLost = false

  private onContextLost = (event: Event): void => {
    // the browser is about to drop the GL context (weak/software rasterizers);
    // prevent default handling and let the host swap to the 2D renderer
    event.preventDefault()
    if (this.contextLost) return
    this.contextLost = true
    this.stop()
    this.options.onContextLost?.()
  }

  private onReducedMotion = (): void => {
    if (this.options.readingMode || this.reducedMotion.matches) {
      this.staticMode = true
      this.maskStale = true
      this.stop()
      this.measure()
      this.rebuildMaskIfStale()
      this.renderFrame()
    } else {
      this.staticMode = false
      this.maskStale = true
      this.start()
    }
  }

  private onVisibility = (): void => {
    if (document.hidden) this.stop()
    else this.start()
  }

  private onPointerMove = (event: PointerEvent): void => {
    if (event.pointerType === 'touch') return
    this.pointer.x = event.clientX
    this.pointer.y = event.clientY
    this.pointer.targetK = 1
  }

  private onBlur = (): void => {
    this.pointer.targetK = 0
  }

  private onResize = (): void => {
    if (this.resizeTimer) clearTimeout(this.resizeTimer)
    this.resizeTimer = setTimeout(() => {
      this.maskStale = true
      if (this.staticMode) {
        this.measure()
        this.rebuildMaskIfStale()
        this.renderFrame()
      }
    }, 150)
  }

  private constructor(options: LoomOptions, renderer: Renderer, kind: 'webgl' | 'canvas2d') {
    this.options = options
    this.renderer = renderer
    this.kind = kind
    this.section = options.initialSection
    this.fromState = SECTION_STATES[this.section] ?? DEFAULT_STATE
    this.toState = this.fromState

    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (this.options.readingMode || this.reducedMotion.matches) this.staticMode = true

    this.reducedMotion.addEventListener('change', this.onReducedMotion)
    document.addEventListener('visibilitychange', this.onVisibility)
    window.addEventListener('pointermove', this.onPointerMove, { passive: true })
    window.addEventListener('blur', this.onBlur)
    window.addEventListener('resize', this.onResize)
    if (kind === 'webgl') {
      options.canvas.addEventListener('webglcontextlost', this.onContextLost, false)
    }
  }

  static async create(options: LoomOptions): Promise<LoomHandle | null> {
    // wait for the display font so the mask never weaves a fallback face
    try {
      await Promise.all([
        document.fonts.load(`400 100px ${options.maskFontFamily}`),
        document.fonts.ready,
      ])
    } catch {
      // fonts API unavailable: proceed, the mask may render a fallback face
    }

    if (options.kind !== 'canvas2d') {
      let controller: LoomController | undefined
      try {
        const gpu = LoomGpu.create(options.canvas)
        if (gpu) {
          controller = new LoomController(options, new GpuAdapter(gpu), 'webgl')
          controller.begin()
          return controller
        }
      } catch {
        controller?.destroy()
        options.onContextLost?.()
        return null
      }
    }
    let controller: LoomController | undefined
    try {
      const cpu = new LoomCpu(options.canvas)
      controller = new LoomController(options, new CpuAdapter(cpu), 'canvas2d')
      controller.begin()
      return controller
    } catch {
      controller?.destroy()
      return null
    }
  }

  private begin(): void {
    this.startedAt = this.time
    this.measure()
    this.rebuildMaskIfStale()
    this.updateWind(true)
    if (this.staticMode) {
      this.renderFrame()
      return
    }
    this.start()
  }

  private updateWind(force = false): void {
    const now = Date.now()
    if (!force && now - this.windAt < WIND_REFRESH_MS) return
    this.windAt = now
    this.wind = diurnalWind(dayFraction(new Date(), this.options.timeZone))
  }

  private measure(): void {
    const canvas = this.options.canvas
    const rect = canvas.getBoundingClientRect()
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    if (rect.width !== this.cssWidth || rect.height !== this.cssHeight || dpr !== this.dpr) {
      this.cssWidth = rect.width
      this.cssHeight = rect.height
      this.dpr = dpr
      canvas.width = Math.max(1, Math.round(rect.width * dpr))
      canvas.height = Math.max(1, Math.round(rect.height * dpr))
      this.renderer.resize(rect.width, rect.height, dpr)
      this.maskStale = true
    }
  }

  private rebuildMaskIfStale(): void {
    if (!this.maskStale) return
    this.maskStale = false
    const element = this.staticMode ? null : this.options.weaveElement()
    const rect = element?.getBoundingClientRect()
    if (!element || !rect || rect.width < 8 || rect.height < 8) {
      this.mask = null
      this.renderer.setMask(null)
      return
    }
    this.mask = buildGlyphMask(
      this.options.maskText,
      { width: rect.width, height: rect.height },
      this.options.maskFontFamily,
    )
    this.renderer.setMask(this.mask)
    this.renderer.biasSeeds(this.mask)
  }

  setSection(id: string): void {
    if (this.staticMode) return
    const next = SECTION_STATES[id]
    if (!next || id === this.section) return
    this.fromState = this.currentState()
    this.toState = next
    this.transitionFrom = this.time
    this.section = id
    this.pulse(this.cssWidth / 2, this.cssHeight / 2)
  }

  pulse(x: number, y: number): void {
    if (this.staticMode) return
    this.pulses.push({ x, y, born: this.time, strength: 1 })
    if (this.pulses.length > 6) this.pulses.shift()
    this.renderer.addPulse({ x, y, born: this.time, strength: 1 })
  }

  private currentState() {
    const t = Math.min(1, (this.time - this.transitionFrom) / TRANSITION_SECONDS)
    return lerpState(this.fromState, this.toState, easeInOut(t))
  }

  private currentWeave(): number {
    // static frames skip the intro ramp: reduced-motion users get the fully
    // woven name immediately
    const intro = this.staticMode
      ? 1
      : easeInOut(Math.min(1, (this.time - this.startedAt) / INTRO_SECONDS))
    return this.currentState().weave * intro
  }

  private start(): void {
    if (this.running || this.disposed || this.staticMode || document.hidden) return
    this.running = true
    this.lastFrame = performance.now()
    this.frameSamples.length = 0
    const tick = (now: number) => {
      if (!this.running) return
      const dt = Math.min(0.05, (now - this.lastFrame) / 1000)
      this.lastFrame = now
      this.time += dt
      this.renderFrame()
      this.adaptQuality(dt)
      this.raf = requestAnimationFrame(tick)
    }
    this.raf = requestAnimationFrame(tick)
  }

  /**
   * Adaptive quality: on software-rendered or low-power environments a slow
   * average frame time halves the strand count until the field holds a
   * reasonable frame rate. Fast machines never notice this path.
   */
  private adaptQuality(dt: number): void {
    this.frameSamples.push(dt)
    if (this.frameSamples.length < 90) return
    const average = this.frameSamples.reduce((a, b) => a + b, 0) / this.frameSamples.length
    this.frameSamples.length = 0
    if (average > 0.022) {
      this.renderer.scaleStrands(0.5)
      if (this.mask) {
        this.renderer.biasSeeds(this.mask)
      }
    }
  }

  private stop(): void {
    this.running = false
    cancelAnimationFrame(this.raf)
  }

  private renderFrame(): void {
    this.measure()
    this.updateWind()
    this.rebuildMaskIfStale()
    const pointer = this.pointer
    pointer.k += (pointer.targetK - pointer.k) * 0.06
    if (pointer.targetK > 0) {
      pointer.targetK *= 0.985
      if (pointer.targetK < 0.02) pointer.targetK = 0
    }
    const state = this.currentState()
    const weave = this.currentWeave()
    const element = this.staticMode ? null : this.options.weaveElement()
    const rect = element?.getBoundingClientRect()
    const maskRect =
      this.mask && rect && rect.width > 8 && rect.height > 8
        ? { x: rect.left, y: rect.top, width: rect.width, height: rect.height }
        : null
    const frame: GpuFrame = {
      state,
      time: this.time,
      pointer: { x: this.pointer.x, y: this.pointer.y, k: this.pointer.k },
      pulses: this.pulses,
      weave,
      vigor: this.wind.vigor,
      drift: this.wind.angle,
      maskRect,
      dim: 1,
      // fibers shrink on small glyphs so strokes stay legible on phones
      lenScale: Math.min(1, Math.max(0.5, (maskRect?.height ?? 245) / 245)),
    }
    this.renderer.render(this.cssWidth, this.cssHeight, this.dpr, frame)
  }

  destroy(): void {
    this.disposed = true
    this.stop()
    this.reducedMotion.removeEventListener('change', this.onReducedMotion)
    document.removeEventListener('visibilitychange', this.onVisibility)
    window.removeEventListener('pointermove', this.onPointerMove)
    window.removeEventListener('blur', this.onBlur)
    window.removeEventListener('resize', this.onResize)
    this.options.canvas.removeEventListener('webglcontextlost', this.onContextLost)
    if (this.resizeTimer) clearTimeout(this.resizeTimer)
    this.renderer.destroy()
  }
}

export async function createLoom(options: LoomOptions): Promise<LoomHandle | null> {
  return LoomController.create(options)
}
