import type { GlyphMask } from './mask'
import type { FlowState } from './states'

const VERT = `#version 300 es
precision highp float;

layout(location = 0) in vec2 aPos;
layout(location = 1) in float aSeed;
// mask-space anchor for woven strands: u >= 0 means "place me inside the
// glyph rect each frame" so the weave follows the name while scrolling
layout(location = 2) in vec2 aUv;

uniform vec2 uRes;
uniform float uTime;
uniform vec2 uPointer;
uniform float uPointerK;
uniform float uPointerRadius;
uniform sampler2D uMask;
uniform vec4 uMaskRect;
uniform vec2 uMaskTexel;
uniform float uWeave;
uniform float uFlowScale;
uniform float uFlowSpeed;
uniform float uCurl;
uniform float uDrift;
uniform float uRadial;
uniform vec2 uCenter;
uniform float uLenScale;
uniform float uWidth;
uniform vec4 uPulses[6];
uniform float uVigor;

out float vGlow;
out float vCopper;
out float vFade;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float flowAngle(vec2 p, float t) {
  vec2 q = p * uFlowScale * 0.0018;
  float n1 = vnoise(q + vec2(t * 0.05 * uFlowSpeed, -t * 0.031 * uFlowSpeed));
  float n2 = vnoise(q * 2.7 - vec2(t * 0.017 * uFlowSpeed, t * 0.043 * uFlowSpeed));
  float a = (n1 - 0.5) * 6.2831 * (0.9 + uCurl * 2.4);
  a += (n2 - 0.5) * 6.2831 * 0.4;
  return a + uDrift;
}

float shortestArc(float from, float to) {
  float d = to - from;
  return atan(sin(d), cos(d));
}

void main() {
  float t = uTime;
  vec2 p = (aUv.x >= 0.0 && uMaskRect.z > 1.0 && uMaskRect.w > 1.0)
    ? uMaskRect.xy + aUv * uMaskRect.zw
    : aPos;

  // base flow angle at the strand midpoint
  float angle = flowAngle(p, t);

  // glyph weave: sample the mask and its gradient to find the stroke direction
  vec2 uv = (p - uMaskRect.xy) / max(uMaskRect.zw, vec2(1.0));
  float glyph = 0.0;
  float glyphAngle = 0.0;
  if (uv.x > 0.0 && uv.x < 1.0 && uv.y > 0.0 && uv.y < 1.0) {
    float a0 = texture(uMask, uv).r;
    if (a0 > 0.01) {
      float ax = texture(uMask, uv + vec2(uMaskTexel.x * 1.5, 0.0)).r
               - texture(uMask, uv - vec2(uMaskTexel.x * 1.5, 0.0)).r;
      float ay = texture(uMask, uv + vec2(0.0, uMaskTexel.y * 1.5)).r
               - texture(uMask, uv - vec2(0.0, uMaskTexel.y * 1.5)).r;
      vec2 grad = vec2(ax, ay);
      float gradLen = length(grad);
      if (gradLen > 0.0001) {
        vec2 stroke = vec2(-grad.y, grad.x) / gradLen;
        glyphAngle = atan(stroke.y, stroke.x);
      } else {
        glyphAngle = hash(vec2(aSeed, 3.0)) * 6.2831;
      }
      glyph = smoothstep(0.05, 0.55, a0) * uWeave;
      angle += shortestArc(angle, glyphAngle) * glyph * 0.98;
      angle += (hash(vec2(aSeed, 11.0)) - 0.5) * 0.5 * glyph * (1.0 - glyph * 0.8);
    }
  }

  // radial temperament: strands orbit the viewport center
  if (uRadial > 0.001) {
    vec2 dc = p - uCenter;
    float tangential = atan(dc.y, dc.x) + 1.5707963;
    angle += shortestArc(angle, tangential) * uRadial * 0.85;
  }

  // pointer comb: strands part around the cursor and catch copper light
  float pointer = 0.0;
  if (uPointerK > 0.001) {
    vec2 dp = p - uPointer;
    float pr = length(dp);
    float fall = max(0.0, 1.0 - pr / uPointerRadius);
    pointer = fall * fall * uPointerK;
    if (pointer > 0.001) {
      float comb = atan(dp.y, dp.x) + 1.5707963;
      angle += shortestArc(angle, comb) * pointer * 0.7;
    }
  }

  // pulses: waves sweep through the field as tangent-aligned fronts
  float wave = 0.0;
  for (int i = 0; i < 6; i++) {
    vec4 pulse = uPulses[i];
    if (pulse.w <= 0.0) continue;
    float r = distance(p, pulse.xy);
    // pow(x, 2.0) is undefined for negative x in GLSL: use d*d
    float d = (r - pulse.z) / 70.0;
    float band = exp(-d * d);
    float tang = atan(p.y - pulse.y, p.x - pulse.x) + 1.5707963;
    angle += shortestArc(angle, tang) * band * pulse.w * 0.75;
    wave += band * pulse.w;
  }

  // per-strand curvature so fibers bend like thread, not like filings;
  // inside glyphs the curve fades so the letters stay legible
  float len = mix(9.0, 26.0, aSeed * aSeed) * uLenScale * (1.0 - glyph * 0.35);
  float curve = ((vnoise(p * 0.004 + vec2(t * 0.06 * uFlowSpeed)) - 0.5) * (0.5 + uCurl * 1.6)
    + (hash(vec2(aSeed, 5.0)) - 0.5) * 0.3) * (1.0 - glyph * 0.85);

  vec2 dir0 = vec2(cos(angle), sin(angle));
  vec2 p0 = p - dir0 * (len * 0.5);
  float ang1 = angle + curve;
  vec2 p1 = p + vec2(cos(ang1), sin(ang1)) * (len * 0.5);

  // one thin quad (two triangles, six vertices) per fiber: triangle
  // rasterization is universal, unlike instanced GL lines.
  // corners: 0/5 = p0+nrm, 1/2 = p1+nrm, 3 = p1-nrm, 4 = p0-nrm
  vec2 axis = p1 - p0;
  vec2 nrm = normalize(vec2(-axis.y, axis.x) + vec2(1e-6, 0.0)) * (uWidth * 0.5);
  vec2 pos;
  if (gl_VertexID == 0 || gl_VertexID == 5) {
    pos = p0 + nrm;
  } else if (gl_VertexID == 1 || gl_VertexID == 2) {
    pos = p1 + nrm;
  } else if (gl_VertexID == 3) {
    pos = p1 - nrm;
  } else {
    pos = p0 - nrm;
  }
  // taper the p0 end so fibers look like thread, not bars
  vFade = (gl_VertexID == 0 || gl_VertexID == 4 || gl_VertexID == 5) ? 0.55 : 1.0;

  vGlow = glyph * 1.35 + pointer * 0.85 + wave * 0.7
    + (vnoise(p * 0.002 + vec2(t * 0.021 * uVigor)) - 0.5) * 0.28;
  vCopper = clamp(pointer * 1.2 + wave * 0.9, 0.0, 1.0);

  gl_Position = vec4(
    (pos.x / uRes.x) * 2.0 - 1.0,
    1.0 - (pos.y / uRes.y) * 2.0,
    0.0,
    1.0
  );
}
`

const FRAG = `#version 300 es
precision highp float;

in float vGlow;
in float vCopper;
in float vFade;

uniform vec3 uFog;
uniform vec3 uInk;
uniform vec3 uRust;
uniform float uDim;

out vec4 frag;

void main() {
  float glow = clamp(vGlow * 0.5 + 0.5, 0.0, 1.0);
  // base color/alpha mirror the Canvas2D twin exactly: fog rgb(140,127,112)
  // at glow 0, bone rgb(237,227,212) at glow 1, alpha 0.1..0.6
  vec3 color = mix(uFog, uInk, glow);
  color = mix(color, uRust, vCopper * 0.9);
  float alpha = clamp((0.1 + glow * 0.5) * vFade * uDim, 0.0, 0.6);
  if (vCopper > 0.25) alpha *= 0.4 + vCopper * 0.6;
  frag = vec4(color, alpha);
}
`

export interface Pulse {
  x: number
  y: number
  born: number
  strength: number
}

const MAX_PULSES = 6
const PULSE_SPEED = 900 // px per second

export interface GpuFrame {
  state: FlowState
  time: number
  pointer: { x: number; y: number; k: number }
  pulses: Pulse[]
  weave: number
  vigor: number
  /** diurnal drift angle in radians (one full turn per day) */
  drift: number
  maskRect: { x: number; y: number; width: number; height: number } | null
  dim: number
  /** fiber length scale relative to the desktop reference (1 at >= 245px glyph) */
  lenScale: number
}

const UNIFORM_NAMES = [
  'uRes',
  'uTime',
  'uPointer',
  'uPointerK',
  'uPointerRadius',
  'uMask',
  'uMaskRect',
  'uMaskTexel',
  'uWeave',
  'uFlowScale',
  'uFlowSpeed',
  'uCurl',
  'uDrift',
  'uRadial',
  'uCenter',
  'uLenScale',
  'uWidth',
  'uPulses',
  'uVigor',
  'uFog',
  'uInk',
  'uRust',
  'uDim',
] as const

type UniformName = (typeof UNIFORM_NAMES)[number]

export class LoomGpu {
  private gl: WebGL2RenderingContext
  private program: WebGLProgram
  private software = false
  private maskTex: WebGLTexture | null = null
  private maskTexel: { x: number; y: number } = { x: 1 / 1024, y: 1 / 512 }
  private strandCount = 0
  private vao: WebGLVertexArrayObject | null = null
  private posBuf: WebGLBuffer | null = null
  private seedBuf: WebGLBuffer | null = null
  private anchorBuf: WebGLBuffer | null = null
  private pulseData = new Float32Array(MAX_PULSES * 4)
  private uniforms: Record<UniformName, WebGLUniformLocation | null>
  private pulses: Pulse[] = []

  constructor(canvas: HTMLCanvasElement, gl: WebGL2RenderingContext) {
    this.gl = gl
    this.program = this.build(VERT, FRAG)
    // Software rasterizers (SwiftShader, llvmpipe) choke on thousands of
    // instanced lines; detect them once and start with a modest budget.
    try {
      const dbg = gl.getExtension('WEBGL_debug_renderer_info')
      const renderer = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : ''
      this.software = /swiftshader|llvmpipe|software|basic render/i.test(renderer)
    } catch {
      this.software = false
    }
    this.uniforms = {} as Record<UniformName, WebGLUniformLocation | null>
    for (const name of UNIFORM_NAMES) {
      this.uniforms[name] = gl.getUniformLocation(this.program, name)
    }
    this.vao = gl.createVertexArray()
  }

  static create(canvas: HTMLCanvasElement): LoomGpu | null {
    // alpha: false keeps the canvas an opaque layer of the void color; the
    // transparent-premultiplied path composites as white in some software
    // rasterizers, so the field always paints its own background.
    const gl = canvas.getContext('webgl2', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: true,
    })
    if (!gl) return null
    // Once a canvas owns a WebGL context, browsers prohibit opening 2D on
    // that same element. Let the host remount if shader initialization fails.
    return new LoomGpu(canvas, gl)
  }

  private build(vertSrc: string, fragSrc: string): WebGLProgram {
    const gl = this.gl
    const compile = (type: number, src: string) => {
      const shader = gl.createShader(type)
      if (!shader) throw new Error('loom: shader alloc failed')
      gl.shaderSource(shader, src)
      gl.compileShader(shader)
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        const log = gl.getShaderInfoLog(shader)
        gl.deleteShader(shader)
        throw new Error(`loom: shader compile failed: ${log}`)
      }
      return shader
    }
    const vert = compile(gl.VERTEX_SHADER, vertSrc)
    const frag = compile(gl.FRAGMENT_SHADER, fragSrc)
    const program = gl.createProgram()
    if (!program) throw new Error('loom: program alloc failed')
    gl.attachShader(program, vert)
    gl.attachShader(program, frag)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      throw new Error(`loom: program link failed: ${gl.getProgramInfoLog(program)}`)
    }
    gl.deleteShader(vert)
    gl.deleteShader(frag)
    return program
  }

  /** Rebuild the strand field for the given viewport size in DEVICE pixels
   * (CSS size multiplied by devicePixelRatio). All other render inputs are
   * in CSS pixels and are scaled by dpr inside render().
   */
  resize(width: number, height: number): void {
    const target = this.software
      ? Math.min(4000, Math.max(2200, Math.round((width * height) / 900)))
      : Math.min(16000, Math.max(4000, Math.round((width * height) / 220)))
    this.buildStrands(target, width, height)
  }

  /**
   * Adaptive quality: rebuild the field with a fraction of the current
   * strands so software-rendered environments stay above ~45fps.
   */
  scaleStrands(factor: number, width: number, height: number): void {
    if (this.strandCount <= 3000) return
    this.buildStrands(Math.max(3000, Math.round(this.strandCount * factor)), width, height)
  }

  private buildStrands(count: number, width: number, height: number): void {
    this.strandCount = count
    const positions = new Float32Array(count * 2)
    const seeds = new Float32Array(count)
    const anchors = new Float32Array(count * 2)
    for (let i = 0; i < count; i += 1) {
      positions[i * 2] = Math.random() * width
      positions[i * 2 + 1] = Math.random() * height
      seeds[i] = Math.random()
      anchors[i * 2] = -1
      anchors[i * 2 + 1] = -1
    }
    // anchors are re-uploaded with every rebuild so attribute 2 always reads
    // a buffer sized exactly to the current strand count: a stale buffer from
    // a larger field would make out-of-range attribute reads return garbage
    // (giant triangles instead of fibers)
    this.uploadStrands(positions, seeds, anchors)
  }

  /**
   * Mark a fraction of the strands as woven: their mask-space anchor (u, v)
   * is sampled inside the glyph so they place themselves inside the name
   * rect every frame, following it while the page scrolls.
   */
  biasSeeds(mask: GlyphMask): void {
    if (this.strandCount === 0) return
    const anchors = new Float32Array(this.strandCount * 2)
    anchors.fill(-1)
    for (let i = 0; i < this.strandCount; i += 1) {
      if (i % 100 >= 70) continue
      for (let attempt = 0; attempt < 10; attempt += 1) {
        const u = Math.random()
        const v = Math.random()
        if (mask.sample(u, v) > 0.25) {
          anchors[i * 2] = u
          anchors[i * 2 + 1] = v
          break
        }
      }
    }
    this.applyAnchors(anchors)
  }

  private applyAnchors(anchors: Float32Array): void {
    const gl = this.gl
    gl.bindVertexArray(this.vao)
    if (this.anchorBuf) gl.deleteBuffer(this.anchorBuf)
    this.anchorBuf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, this.anchorBuf)
    gl.bufferData(gl.ARRAY_BUFFER, anchors, gl.STATIC_DRAW)
    gl.enableVertexAttribArray(2)
    gl.vertexAttribPointer(2, 2, gl.FLOAT, false, 0, 0)
    gl.vertexAttribDivisor(2, 1)
    gl.bindVertexArray(null)
  }

  private uploadStrands(positions: Float32Array, seeds: Float32Array, anchors: Float32Array): void {
    const gl = this.gl
    gl.bindVertexArray(this.vao)
    if (this.posBuf) gl.deleteBuffer(this.posBuf)
    if (this.seedBuf) gl.deleteBuffer(this.seedBuf)
    if (this.anchorBuf) gl.deleteBuffer(this.anchorBuf)
    this.posBuf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, this.posBuf)
    gl.bufferData(gl.ARRAY_BUFFER, positions, gl.STATIC_DRAW)
    gl.enableVertexAttribArray(0)
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
    gl.vertexAttribDivisor(0, 1)
    this.seedBuf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, this.seedBuf)
    gl.bufferData(gl.ARRAY_BUFFER, seeds, gl.STATIC_DRAW)
    gl.enableVertexAttribArray(1)
    gl.vertexAttribPointer(1, 1, gl.FLOAT, false, 0, 0)
    gl.vertexAttribDivisor(1, 1)
    this.anchorBuf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, this.anchorBuf)
    gl.bufferData(gl.ARRAY_BUFFER, anchors, gl.STATIC_DRAW)
    gl.enableVertexAttribArray(2)
    gl.vertexAttribPointer(2, 2, gl.FLOAT, false, 0, 0)
    gl.vertexAttribDivisor(2, 1)
    gl.bindVertexArray(null)
  }

  setMask(mask: GlyphMask | null): void {
    const gl = this.gl
    if (this.maskTex) gl.deleteTexture(this.maskTex)
    this.maskTex = null
    if (!mask) return
    const tex = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, tex)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, mask.source)
    this.maskTex = tex
    this.maskTexel = { ...mask.texel }
  }

  addPulse(pulse: Pulse): void {
    this.pulses.push(pulse)
    if (this.pulses.length > MAX_PULSES) this.pulses.shift()
  }

  render(width: number, height: number, dpr: number, frame: GpuFrame): void {
    const gl = this.gl
    if (this.strandCount === 0) return
    gl.viewport(0, 0, width * dpr, height * dpr)
    // opaque void background, token #0b0907
    gl.clearColor(11 / 255, 9 / 255, 7 / 255, 1)
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA)
    gl.useProgram(this.program)
    gl.bindVertexArray(this.vao)

    const u = this.uniforms
    gl.uniform2f(u.uRes, width * dpr, height * dpr)
    gl.uniform1f(u.uTime, frame.time)
    gl.uniform2f(u.uPointer, frame.pointer.x * dpr, frame.pointer.y * dpr)
    gl.uniform1f(u.uPointerK, frame.pointer.k)
    gl.uniform1f(u.uPointerRadius, 190 * dpr)
    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, this.maskTex)
    gl.uniform1i(u.uMask, 0)
    const rect = frame.maskRect
    if (rect) {
      gl.uniform4f(
        u.uMaskRect,
        rect.x * dpr,
        rect.y * dpr,
        Math.max(1, rect.width * dpr),
        Math.max(1, rect.height * dpr),
      )
    } else {
      gl.uniform4f(u.uMaskRect, 0, 0, 1, 1)
    }
    gl.uniform2f(u.uMaskTexel, this.maskTexel.x, this.maskTexel.y)
    gl.uniform1f(u.uWeave, frame.weave)
    gl.uniform1f(u.uFlowScale, frame.state.scale)
    gl.uniform1f(u.uFlowSpeed, frame.state.speed)
    gl.uniform1f(u.uCurl, frame.state.curl)
    gl.uniform1f(u.uDrift, frame.state.drift + frame.drift)
    gl.uniform1f(u.uRadial, frame.state.radial)
    gl.uniform2f(u.uCenter, (width * dpr) / 2, (height * dpr) / 2)
    gl.uniform1f(u.uLenScale, dpr * frame.lenScale)
    gl.uniform1f(u.uWidth, Math.max(1.0, dpr * 0.85))
    gl.uniform1f(u.uVigor, frame.vigor)
    gl.uniform1f(u.uDim, frame.dim)

    const pulses = u.uPulses
    if (pulses) {
      const data = this.pulseData
      for (let i = 0; i < MAX_PULSES; i += 1) {
        const pulse = frame.pulses[i]
        if (!pulse) continue
        const age = frame.time - pulse.born
        data[i * 4] = pulse.x * dpr
        data[i * 4 + 1] = pulse.y * dpr
        data[i * 4 + 2] = age * PULSE_SPEED * dpr
        data[i * 4 + 3] = pulse.strength * Math.max(0, 1 - age / 2.2)
      }
      gl.uniform4fv(pulses, data)
    }

    const ink = [0.93, 0.89, 0.83] as const
    const fog = [0.549, 0.498, 0.439] as const
    const rust = [0.82, 0.47, 0.22] as const
    gl.uniform3f(u.uFog, fog[0], fog[1], fog[2])
    gl.uniform3f(u.uInk, ink[0], ink[1], ink[2])
    gl.uniform3f(u.uRust, rust[0], rust[1], rust[2])

    gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, this.strandCount)
    gl.bindVertexArray(null)
  }

  destroy(): void {
    const gl = this.gl
    if (this.maskTex) gl.deleteTexture(this.maskTex)
    if (this.vao) gl.deleteVertexArray(this.vao)
    if (this.posBuf) gl.deleteBuffer(this.posBuf)
    if (this.seedBuf) gl.deleteBuffer(this.seedBuf)
    if (this.anchorBuf) gl.deleteBuffer(this.anchorBuf)
    gl.deleteProgram(this.program)
  }
}

export { PULSE_SPEED }
