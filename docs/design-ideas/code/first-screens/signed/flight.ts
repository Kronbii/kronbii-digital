import { RIBBON } from './signature-ribbon'

/*
 * The signature as a path flown through the air. Every point of it is pushed
 * nearer or further along the line it is seen on, so from one place, straight
 * ahead, it is my signature to the pixel, and from anywhere else it comes apart
 * into the path. Drawn with plain WebGL: a few hundred points, no library.
 */

/** how far away the one right place is, in half-widths of the signature */
const EYE = 3.1
const WIDE = 4579
const HIGH = 992
const HALF = WIDE / 2

/** How near (+) or far (-) each stroke flies, along its length. */
const DEPTH: ((t: number) => number)[] = [
  (t) => 0.78 * Math.cos(Math.PI * t * 0.96),
  (t) =>
    t < 0.88
      ? -0.7 * Math.cos((Math.PI * (t - 0.04)) / 0.84)
      : 0.7 - 1.1 * ((t - 0.88) / 0.12) ** 1.4,
  (t) => -0.65 + 0.9 * t,
  (t) => 0.95 - 0.35 * t,
]
/** when each stroke is drawn, from 0 to 1 of the signing */
const WHEN = [
  [0, 0.36],
  [0.36, 0.86],
  [0.86, 0.93],
  [0.93, 1],
]

const VERT = `
attribute vec3 at;      // the middle of the ink, seen from the right place: x, y, half width
attribute vec4 way;     // across the stroke: x, y; which side; when it is drawn
attribute float deep;   // how near
uniform mat4 view;
uniform vec4 lens;      // focal x, focal y, centre x, centre y
uniform vec2 px;        // pixels, half the canvas
uniform float eye, blur, base, least, bold;
varying float side, half_, soft, when, far;
void main() {
  float k = (eye - deep) / eye;
  vec3 p = vec3(at.xy * k, deep);
  vec3 q = vec3((at.xy + way.xy * at.z * bold) * k, deep);
  vec4 a = view * vec4(p, 1.0), b = view * vec4(q, 1.0);
  vec2 sa = lens.zw + lens.xy * a.xy / -a.z, sb = lens.zw + lens.xy * b.xy / -b.z;
  vec2 d = (sb - sa) * px;
  float w = max(length(d), 1e-4);
  soft = base + blur * abs(-a.z - eye);
  half_ = max(w, least);
  float reach = half_ + soft;
  side = way.z * reach;
  when = way.w;
  far = -a.z - eye;
  gl_Position = vec4(sa + d / w * way.z * reach / px, 0.0, 1.0);
}`
/** the shadow: a soft round of dark under every point, the darkest of them kept, so it is one smooth line */
const SHADE_VERT = `
attribute vec3 at;
attribute vec4 way;
attribute float deep;
uniform mat4 view;
uniform vec4 lens;
uniform float eye, ground, round_, drawn;
varying float on;
void main() {
  vec3 p = vec3(at.xy * (eye - deep) / eye, deep);
  // the higher it hangs, the softer and fainter what it throws
  float high = p.y - ground;
  p.y = ground;
  vec4 a = view * vec4(p, 1.0);
  gl_Position = vec4(lens.zw + lens.xy * a.xy / -a.z, 0.0, 1.0);
  gl_PointSize = min(round_ * eye / -a.z * (0.55 + high * 0.75), 500.0);
  on = way.w > drawn ? 0.0 : clamp(1.25 - high * 0.75, 0.25, 1.0) * smoothstep(0.0, 0.012, at.z);
}`
const SHADE_FRAG = `
precision mediump float;
uniform vec4 ink;
uniform float flat_;
varying float on;
void main() {
  vec2 q = (gl_PointCoord - 0.5) * 2.0;
  q.y /= flat_;
  float a = exp(-3.6 * dot(q, q)) - 0.027;
  if (a <= 0.0) discard;
  a *= ink.a * on;
  gl_FragColor = vec4(ink.rgb * a, a);
}`
const FRAG = `
precision mediump float;
uniform vec4 ink;
uniform vec3 fog, lit;
uniform float drawn, mist, glow;
varying float side, half_, soft, when, far;
void main() {
  if (when > drawn) discard;
  float a = smoothstep(half_ + soft, half_ - soft, abs(side));
  // a line thinner than the blur is fainter, not wider
  a *= min(1.0, half_ / soft + 0.3);
  vec3 c = mix(ink.rgb, fog, clamp(far * mist, 0.0, 0.7));
  float tip = glow * exp((when - drawn) * 34.0);
  c = mix(c, lit, tip);
  float al = a * ink.a;
  gl_FragColor = vec4(c * al, al);
}`

/** Everything the graphics chip needs, once: a strip per stroke, joined into one. */
function build() {
  const out: number[] = []
  const strips: [number, number][] = []
  RIBBON.forEach((flat, s) => {
    const n = flat.length / 3
    const pts = Array.from({ length: n }, (_, i) => ({
      x: (flat[i * 3] - HALF) / HALF,
      y: (HIGH / 2 - flat[i * 3 + 1]) / HALF,
      w: flat[i * 3 + 2] / HALF,
    }))
    const long = [0]
    for (let i = 1; i < n; i++)
      long.push(
        long[i - 1] +
          Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y)
      )
    const all = long[n - 1]
    const dir = (i: number) => {
      const a = pts[Math.max(0, i - 1)]
      const b = pts[Math.min(n - 1, i + 1)]
      return Math.atan2(b.y - a.y, b.x - a.x)
    }
    const start = out.length / 8
    const [from, to] = WHEN[s]
    const put = (x: number, y: number, w: number, ang: number, t: number) => {
      const nx = -Math.sin(ang)
      const ny = Math.cos(ang)
      const z = DEPTH[s](Math.min(1, Math.max(0, t)))
      const when = from + (to - from) * t
      out.push(x, y, w, nx, ny, 1, when, z, x, y, w, nx, ny, -1, when, z)
    }
    const cap = (i: number, sign: 1 | -1) => {
      const { x, y, w } = pts[i]
      const a = dir(i)
      const steps = [1, 0.92, 0.75, 0.5, 0.25]
      for (const k of sign < 0 ? steps : [...steps].reverse())
        put(
          x + Math.cos(a) * w * k * sign,
          y + Math.sin(a) * w * k * sign,
          w * Math.sqrt(1 - k * k),
          a,
          i ? 1 : 0
        )
    }
    cap(0, -1)
    let was = dir(0)
    for (let i = 0; i < n; i++) {
      const { x, y, w } = pts[i]
      let to_ = dir(i)
      while (to_ - was > Math.PI) to_ -= 2 * Math.PI
      while (to_ - was < -Math.PI) to_ += 2 * Math.PI
      // a sharp turn (the tail of the ي) is rounded, as a pen rounds it
      const turns = Math.ceil(Math.abs(to_ - was) / 0.25)
      for (let j = 1; j < turns; j++)
        put(x, y, w, was + ((to_ - was) * j) / turns, long[i] / all)
      put(x, y, w, to_, long[i] / all)
      was = to_
    }
    cap(n - 1, 1)
    strips.push([start, out.length / 8 - start])
  })
  return { data: new Float32Array(out), strips }
}

export interface Look {
  /** round it, and above it, in radians: 0, 0 is the one right place */
  az: number
  el: number
  /** how much of it is drawn */
  drawn: number
  /** the light at the pen's point */
  glow: number
}
/** Where on the canvas, in its own pixels. */
export interface Place {
  /** how wide the signature is, and its middle from the top left */
  wide: number
  cx: number
  cy: number
  /** a heavier hand, where it is small */
  bold: number
  /** how far under it the ground is */
  ground: number
}
export type RGB = [number, number, number]
export interface Inks {
  ink: RGB
  fog: RGB
  shade: RGB
  /** the two edges the colours part into */
  edges: [RGB, RGB]
  shadow: number
}

export function flight(cv: HTMLCanvasElement) {
  const gl = cv.getContext('webgl2', {
    alpha: true,
    antialias: false,
    premultipliedAlpha: true,
    powerPreference: 'low-power',
  })
  if (!gl) return null
  const make = (type: number, src: string) => {
    const sh = gl.createShader(type)!
    gl.shaderSource(sh, src)
    gl.compileShader(sh)
    return sh
  }
  const { data, strips } = build()
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW)
  const link = (vert: string, frag: string) => {
    const p = gl.createProgram()!
    gl.attachShader(p, make(gl.VERTEX_SHADER, vert))
    gl.attachShader(p, make(gl.FRAGMENT_SHADER, frag))
    // both read the same buffer, laid out the same way
    PARTS.forEach(([name], i) => gl.bindAttribLocation(p, i, name))
    gl.linkProgram(p)
    return gl.getProgramParameter(p, gl.LINK_STATUS) ? p : null
  }
  const PARTS = [
    ['at', 3, 0],
    ['way', 4, 12],
    ['deep', 1, 28],
  ] as const
  const prog = link(VERT, FRAG)
  const dark = link(SHADE_VERT, SHADE_FRAG)
  if (!prog || !dark) return null
  PARTS.forEach(([, size, at], i) => {
    gl.enableVertexAttribArray(i)
    gl.vertexAttribPointer(i, size, gl.FLOAT, false, 32, at)
  })
  const u = (n: string) => gl.getUniformLocation(prog, n)
  const U = {
    view: u('view'),
    lens: u('lens'),
    px: u('px'),
    eye: u('eye'),
    blur: u('blur'),
    base: u('base'),
    bold: u('bold'),
    least: u('least'),
    ink: u('ink'),
    fog: u('fog'),
    lit: u('lit'),
    drawn: u('drawn'),
    mist: u('mist'),
    glow: u('glow'),
  }
  const v = (n: string) => gl.getUniformLocation(dark, n)
  const D = {
    view: v('view'),
    lens: v('lens'),
    round: v('round_'),
    flat: v('flat_'),
    drawn: v('drawn'),
    ground: v('ground'),
    ink: v('ink'),
  }
  gl.useProgram(dark)
  gl.uniform1f(v('eye'), EYE)
  gl.useProgram(prog)
  gl.uniform1f(U.eye, EYE)
  gl.enable(gl.BLEND)
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)

  /** where it is looked at from, `slip` to one side */
  const view = (az: number, el: number, slip: number) => {
    const ca = Math.cos(az)
    const sa = Math.sin(az)
    const ce = Math.cos(el)
    const se = Math.sin(el)
    // right, up, back: the rows of the turn
    const r = [ca, 0, -sa]
    const up = [-sa * se, ce, -ca * se]
    const b = [sa * ce, se, ca * ce]
    // `slip` leans the eye without moving what is at the middle's depth
    const lean = slip / EYE
    return new Float32Array([
      r[0] + b[0] * lean, up[0], b[0], 0,
      r[1] + b[1] * lean, up[1], b[1], 0,
      r[2] + b[2] * lean, up[2], b[2], 0,
      0, 0, -EYE, 1,
    ]) // prettier-ignore
  }

  return {
    size(w: number, h: number) {
      cv.width = w
      cv.height = h
      gl.viewport(0, 0, w, h)
    },
    draw(look: Look, inks: Inks, { wide, cx, cy, bold, ground }: Place) {
      const W = cv.width
      const H = cv.height
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      const f = (wide / 2) * EYE
      const lens = [
        f / (W / 2),
        f / (H / 2),
        (cx / W) * 2 - 1,
        1 - (cy / H) * 2,
      ] as const
      if (inks.shadow) {
        gl.useProgram(dark)
        gl.blendEquation(gl.MAX)
        gl.uniformMatrix4fv(D.view, false, view(look.az, look.el, 0))
        gl.uniform4f(D.lens, ...lens)
        gl.uniform1f(D.round, wide * 0.092)
        // how flat a round lies, seen from this low
        gl.uniform1f(D.flat, 0.34 + Math.min(0.4, Math.max(0, look.el)))
        gl.uniform1f(D.drawn, look.drawn)
        gl.uniform1f(D.ground, -ground)
        gl.uniform4f(D.ink, ...inks.shade, inks.shadow)
        for (const [s, n] of strips) gl.drawArrays(gl.POINTS, s, n)
        gl.blendEquation(gl.FUNC_ADD)
        gl.useProgram(prog)
      }
      gl.uniform4f(U.lens, ...lens)
      gl.uniform2f(U.px, W / 2, H / 2)
      gl.uniform1f(U.drawn, look.drawn)
      gl.uniform1f(U.bold, bold)
      gl.uniform3fv(U.fog, inks.fog)
      gl.uniform3fv(U.lit, inks.edges[0])
      const off = Math.hypot(look.az, look.el)
      const pass = (
        c: RGB,
        a: number,
        slip: number,
        o: {
          blur: number
          mist: number
          glow?: number
        }
      ) => {
        gl.uniformMatrix4fv(U.view, false, view(look.az, look.el, slip))
        gl.uniform4f(U.ink, ...c, a)
        gl.uniform1f(U.blur, o.blur * (wide / 1000))
        gl.uniform1f(U.base, 0.75)
        gl.uniform1f(U.mist, o.mist)
        gl.uniform1f(U.least, 0.6 * (wide / 1000))
        gl.uniform1f(U.glow, o.glow ?? 0)
        for (const [s, n] of strips) gl.drawArrays(gl.TRIANGLE_STRIP, s, n)
      }
      // out of place, the colours part, more the nearer or further it is; in place they are one
      const slip = Math.min(0.05, 0.004 + off * 0.09)
      const soft = Math.min(4.5, 0.2 + off * 6)
      pass(inks.edges[1], 0.75, slip, { blur: soft, mist: 0.35 })
      pass(inks.edges[0], 0.75, -slip, { blur: soft, mist: 0.35 })
      pass(inks.ink, 1, 0, {
        blur: soft,
        mist: 0.1 + Math.min(0.35, off * 0.5),
        glow: look.glow,
      })
    },
    stop() {
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    },
  }
}
