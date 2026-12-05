export interface FlowState {
  /** spatial scale of the noise field; higher = tighter filaments */
  scale: number
  /** temporal speed of the flow */
  speed: number
  /** angular turbulence, 0 = laminar, 1 = storm */
  curl: number
  /** global drift angle in radians */
  drift: number
  /** blend toward radial flow around the viewport center, 0..1 */
  radial: number
  /** glyph weave strength, 0..1 */
  weave: number
}

/**
 * Per-section behavior of the loom. Each section of the site gives the field a
 * different temperament: the hero weaves, "what I do" streams, "where I live"
 * radiates from the center.
 */
export const SECTION_STATES: Record<string, FlowState> = {
  hero: { scale: 1.5, speed: 0.55, curl: 0.25, drift: 0, radial: 0, weave: 1 },
  about: { scale: 2.4, speed: 0.3, curl: 0.55, drift: 1.1, radial: 0.15, weave: 0.15 },
  whatido: { scale: 1.1, speed: 1.05, curl: 0.15, drift: 0, radial: 0, weave: 0.1 },
  howiwork: { scale: 2.1, speed: 0.45, curl: 0.85, drift: 2.4, radial: 0.35, weave: 0.1 },
  whereilive: { scale: 1.8, speed: 0.5, curl: 0.3, drift: 0, radial: 1, weave: 0.1 },
  work: { scale: 0.9, speed: 0.8, curl: 0.35, drift: -0.6, radial: 0.1, weave: 0.1 },
  rest: { scale: 2, speed: 0.3, curl: 0.2, drift: 0.4, radial: 0, weave: 0 },
}

export const DEFAULT_STATE: FlowState = SECTION_STATES.rest ?? {
  scale: 2,
  speed: 0.3,
  curl: 0.2,
  drift: 0.4,
  radial: 0,
  weave: 0,
}

/**
 * Fraction of the day elapsed in the given time zone, 0..1. The loom is seeded
 * with the real hour at the infrastructure it runs from, so the field never
 * moves the same way twice a day.
 */
export function dayFraction(date: Date, timeZone = 'America/Sao_Paulo'): number {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(date)
  const value = (type: string) => Number(parts.find((part) => part.type === type)?.value ?? 0)
  const hours = (value('hour') % 24) + value('minute') / 60
  return hours / 24
}

/**
 * Wind mood from the local hour: the drift angle makes one full turn per day
 * and the field is calmer in the small hours than in the afternoon.
 */
export function diurnalWind(fraction: number): { angle: number; vigor: number } {
  const angle = fraction * Math.PI * 2
  const peak = 14 / 24
  const vigor = 0.7 + 0.3 * Math.cos((fraction - peak) * Math.PI * 2)
  return { angle, vigor }
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t
}

export function lerpState(from: FlowState, to: FlowState, t: number): FlowState {
  return {
    scale: lerp(from.scale, to.scale, t),
    speed: lerp(from.speed, to.speed, t),
    curl: lerp(from.curl, to.curl, t),
    drift: lerp(from.drift, to.drift, t),
    radial: lerp(from.radial, to.radial, t),
    weave: lerp(from.weave, to.weave, t),
  }
}

export function easeInOut(t: number): number {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2
}
