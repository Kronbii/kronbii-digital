'use client'

import { useEffect, useRef } from 'react'

import { mouse, still } from '../arrive'
import { RA } from '../emblem'
import { Go } from '../go'

import type { HeroCopy } from '.'
import { CAP, LATIN } from './letters'

import './glass.css'

/*
 * Glass: my name, and my emblem as a cut piece of glass passing over it. What
 * is under the glass is bent, and split into green and amber at its edges:
 * chromatic aberration, the thing in nature I like most, done by an optic.
 *
 * The name is an ordinary drawing in the page. The canvas is only as large as
 * the bird and its shadow and moves with it, so a small patch of screen is
 * worked out for each frame. The glass is the emblem blown up like a balloon
 * held at its edges, so it is round everywhere: its slope says where the light
 * under each point comes from, a little differently for each colour. Without
 * WebGL the name simply stands there.
 */

/** the emblem's box and how finely its height map is drawn */
const BOX = { x: 8, y: 14, w: 108, h: 96 }
const PAD = 16
const FINE = 3

const letters = (word: string) => {
  let x = 0
  const out = word
    .toUpperCase()
    .split('')
    .map((c) => {
      const at = x
      x += LATIN[c].w - 22
      return { c, at }
    })
  const first = LATIN[out[0].c]
  const last = out[out.length - 1]
  return { out, from: first.l, to: last.at + LATIN[last.c].r }
}

/**
 * The emblem's shape as glass, for the shader: how far each point is from the
 * edge, and how full it is there. Fullness is what a film held at the edge
 * does under even pressure (Poisson's equation, relaxed until it settles), and
 * its square root is the height of a round piece of glass.
 */
function blown() {
  const w = (BOX.w + PAD * 2) * FINE
  const h = (BOX.h + PAD * 2) * FINE
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const g = c.getContext('2d', { willReadFrequently: true })!
  g.scale(FINE, FINE)
  g.translate(PAD - BOX.x, PAD - BOX.y)
  RA.forEach((d) => g.fill(new Path2D(d)))
  const px = g.getImageData(0, 0, w, h).data
  const full = new Float32Array(w * h)
  const cells: number[] = []
  for (let y = 1; y < h - 1; y++)
    for (let x = 1; x < w - 1; x++)
      if (px[(y * w + x) * 4 + 3] > 127) cells.push(y * w + x)
  const push = 2 / (FINE * FINE)
  for (let pass = 0; pass < 110; pass++)
    for (const i of cells) {
      const to =
        (full[i - 1] + full[i + 1] + full[i - w] + full[i + w] + push) / 4
      full[i] += (to - full[i]) * 1.88
    }
  // smoothed a little, or the cells it was worked out on show along the edge
  for (let pass = 0; pass < 5; pass++) {
    const was = full.slice()
    for (let y = 1; y < h - 1; y++)
      for (let i = y * w + 1; i < y * w + w - 1; i++)
        full[i] =
          was[i] * 0.4 +
          (was[i - 1] + was[i + 1] + was[i - w] + was[i + w]) * 0.15
  }
  // a soft copy of the outline, for its edge and for the shadow under it
  const soft = (r: number) => {
    const s = document.createElement('canvas')
    s.width = w
    s.height = h
    const k = s.getContext('2d', { willReadFrequently: true })!
    k.filter = `blur(${r * FINE}px)`
    k.drawImage(c, 0, 0)
    return k.getImageData(0, 0, w, h).data
  }
  const near = soft(0.35)
  const far = soft(3.4)
  const out = new Float32Array(w * h * 4)
  for (let i = 0; i < w * h; i++) {
    out[i * 4] = near[i * 4 + 3] / 255
    out[i * 4 + 1] = full[i]
    out[i * 4 + 2] = far[i * 4 + 3] / 255
  }
  return { w, h, out }
}

const VERT = `#version 300 es
in vec2 p; out vec2 v; void main(){ v = p*.5+.5; v.y = 1.-v.y; gl_Position = vec4(p,0,1); }`

const FRAG = `#version 300 es
precision highp float;
in vec2 v; out vec4 o;
uniform sampler2D uH, uT;
uniform vec2 uSize, uAt, uName, uNameAt, uLight;
uniform float uTurn, uScale, uFlap, uDark, uPx;
uniform vec3 uInk, uBg, uG, uM;
const vec2 BOX = vec2(${BOX.w + PAD * 2}., ${BOX.h + PAD * 2}.);
vec2 toBird(vec2 q){ float c=cos(uTurn), s=sin(uTurn); q = vec2(c*q.x+s*q.y, -s*q.x+c*q.y); q.y /= uFlap; return q/uScale; }
vec3 bird(vec2 b){ vec2 t=(b+BOX*.5)/BOX; if(t.x<0.||t.y<0.||t.x>1.||t.y>1.) return vec3(0); return texture(uH,t).rgb; }
float name(vec2 page, float blur){ vec2 t=(page-uNameAt)/uName; if(t.x<0.||t.y<0.||t.x>1.||t.y>1.) return 0.; return textureLod(uT,t,blur).r; }
void main(){
  vec2 q = (v-.5)*uSize;
  vec2 page = uAt + q;
  vec2 b = toBird(q);
  vec3 h = bird(b);
  float px = max(uPx/uScale, .12);
  float cover = smoothstep(.5-px*.55, .5+px*.55, h.r);

  // its shadow, and the light it gathers into it, parted a little by colour
  vec2 off = -uLight*uScale*6.;
  float shade = bird(toBird(q-off)).b*mix(.26,.5,uDark);
  float a = bird(toBird(q-off*1.5)).g, m = bird(toBird(q-off*1.3)).g;
  a = smoothstep(4.,26.,a); m = smoothstep(4.,26.,m);
  vec3 thrown = (uG*max(a-m*.6,0.)+uM*max(m-a*.6,0.)+vec3(.5)*a*m)*mix(.3,.24,uDark);
  if (cover < .003) { o = vec4(thrown, shade*(1.-.5*a)); return; }

  // which way it faces: the slope of its fullness against its height
  float e = .5;
  vec2 g = vec2(bird(b+vec2(e,0)).g-bird(b-vec2(e,0)).g, bird(b+vec2(0,e)).g-bird(b-vec2(0,e)).g)/(2.*e);
  g.y /= uFlap;
  float c=cos(uTurn), s=sin(uTurn);
  g = vec2(c*g.x-s*g.y, s*g.x+c*g.y);
  float high = sqrt(max(h.g,0.));
  vec3 n = normalize(vec3(-g*.5*.92, high+.55));
  float slope = 1.-n.z;

  // twelve looks through it, each bent a little more than the last; where the first ones
  // see the name and the last do not, or the other way round, the edge takes the fringe's colour
  float deep = (high*.7+3.4)*uScale;
  float blur = clamp(slope*2.6,.0,2.);
  float lo = 0., hi = 0.;
  float jit = fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))));
  for (int i=0;i<12;i++){
    float t = (float(i)+jit)/12.;
    vec3 r = refract(vec3(0,0,-1), n, 1./(1.1+.68*t));
    float there = name(page + r.xy/max(-r.z,.35)*deep, blur);
    lo += there*(1.-t); hi += there*t;
  }
  lo /= 6.; hi /= 6.;
  vec3 col = mix(uBg, uInk, clamp((lo+hi)*.5,0.,1.));
  float part = lo-hi;
  vec3 edge = mix(part > 0. ? uM : uG, mix(uM, uG, .5), .28);
  col = mix(col, edge, smoothstep(.04, .5, abs(part))*.78);
  // a body of its own: lighter than the dark page, darker than the light one
  vec3 glass = mix(vec3(.80,.83,.80), vec3(.44,.47,.44), uDark);
  col = mix(col, glass, .10+.30*smoothstep(.25,.85,slope));
  col *= 1.-.16*smoothstep(.1,.6,slope);

  // what it mirrors: a wide window above, a thin one behind, the sky at its rim
  vec3 r = reflect(vec3(0,0,-1), n);
  vec3 L = normalize(vec3(uLight, .72));
  float w1 = smoothstep(.93,.985,dot(r,L));
  float w2 = smoothstep(.962,.992,dot(r,normalize(vec3(-uLight*.9,.5))))*.45;
  float glow = pow(max(dot(r,L),0.),5.)*.22;
  float rim = pow(slope,2.)*.85;
  vec3 sky = mix(vec3(1.), uInk, uDark*.4);
  col += sky*(w1*.85+w2+glow) + sky*rim*mix(.42,.5,uDark);
  vec3 e1 = uG*smoothstep(.90,.95,dot(r,normalize(L+vec3(.14,.05,0))))+uM*smoothstep(.90,.95,dot(r,normalize(L-vec3(.14,.05,0))));
  col += e1*(1.-w1)*.2;
  o = mix(vec4(thrown, shade*(1.-.5*a)), vec4(min(col,1.),1.), cover);
}`

/** Draws the glass over `name`; gives back how to stop. */
function shine(root: HTMLElement, name: SVGElement) {
  const canvas = document.createElement('canvas')
  canvas.className = 'hr-glass-bird'
  canvas.setAttribute('aria-hidden', 'true')
  const gl = canvas.getContext('webgl2', {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
  })
  if (!gl) return () => {}
  const build = (type: number, src: string) => {
    const s = gl.createShader(type)!
    gl.shaderSource(s, src)
    gl.compileShader(s)
    return s
  }
  const prog = gl.createProgram()!
  gl.attachShader(prog, build(gl.VERTEX_SHADER, VERT))
  gl.attachShader(prog, build(gl.FRAGMENT_SHADER, FRAG))
  gl.linkProgram(prog)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    if (process.env.NODE_ENV === 'development')
      console.error('glass:', gl.getProgramInfoLog(prog))
    return () => {}
  }
  gl.useProgram(prog)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW
  )
  gl.enableVertexAttribArray(gl.getAttribLocation(prog, 'p'))
  gl.vertexAttribPointer(
    gl.getAttribLocation(prog, 'p'),
    2,
    gl.FLOAT,
    false,
    0,
    0
  )
  const u = (n: string) => gl.getUniformLocation(prog, n)
  const texture = (unit: number, min: number) => {
    gl.activeTexture(gl.TEXTURE0 + unit)
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, min)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  }
  const H = blown()
  texture(0, gl.LINEAR)
  gl.texImage2D(
    gl.TEXTURE_2D,
    0,
    gl.RGBA16F,
    H.w,
    H.h,
    0,
    gl.RGBA,
    gl.FLOAT,
    H.out
  )
  gl.uniform1i(u('uH'), 0)
  texture(1, gl.LINEAR_MIPMAP_LINEAR)
  gl.uniform1i(u('uT'), 1)

  const dpr = Math.min(devicePixelRatio || 1, mouse() ? 1.75 : 2)
  let W = 0
  let slim = false
  let hgt = 0
  let scale = 1
  let side = 0
  /** the name's place in the section, and its picture for the glass to look at */
  const measure = () => {
    const r = root.getBoundingClientRect()
    const n = name.getBoundingClientRect()
    W = r.width
    slim = W < 760
    hgt = r.height
    scale = Math.min(n.width * (slim ? 0.8 : 0.46), hgt * 0.62) / BOX.w
    side = Math.ceil((BOX.w + PAD * 2) * scale * 1.24)
    canvas.width = canvas.height = Math.round(side * dpr)
    canvas.style.width = canvas.style.height = `${side}px`
    gl.viewport(0, 0, canvas.width, canvas.height)
    const c = document.createElement('canvas')
    const box = name.getAttribute('viewBox')!.split(' ').map(Number)
    const k = (n.width / box[2]) * dpr
    c.width = Math.round(n.width * dpr)
    c.height = Math.round(n.height * dpr)
    const g = c.getContext('2d')!
    g.fillStyle = '#fff'
    g.scale(k, k)
    g.translate(-box[0], -box[1])
    name.querySelectorAll('path').forEach((p) => {
      g.save()
      const [x, y] = p.dataset.at!.split(' ').map(Number)
      g.translate(x, y)
      g.fill(new Path2D(p.getAttribute('d')!))
      g.restore()
    })
    gl.activeTexture(gl.TEXTURE1)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, c)
    gl.generateMipmap(gl.TEXTURE_2D)
    gl.uniform2f(u('uName'), n.width, n.height)
    gl.uniform2f(u('uNameAt'), n.left - r.left, n.top - r.top)
    gl.uniform2f(u('uSize'), side, side)
    gl.uniform1f(u('uScale'), scale)
    gl.uniform1f(u('uPx'), 1 / dpr)
  }
  const colours = () => {
    const s = getComputedStyle(root)
    const rgb = (v: string): [number, number, number] => {
      const m = v.match(/[\d.]+/g)!.map(Number)
      return [m[0] / 255, m[1] / 255, m[2] / 255]
    }
    const ink = rgb(s.color)
    const bg = rgb(s.getPropertyValue('--bg-rgb'))
    gl.uniform3f(u('uInk'), ...ink)
    gl.uniform3f(u('uBg'), ...bg)
    gl.uniform3f(u('uG'), ...rgb(s.getPropertyValue('--fr-g')))
    gl.uniform3f(u('uM'), ...rgb(s.getPropertyValue('--fr-m')))
    gl.uniform1f(u('uDark'), bg[0] < 0.5 ? 1 : 0)
  }
  measure()
  colours()

  const quiet = still()
  let x = quiet ? W * 0.62 : side * 0.06
  let y = hgt * (quiet ? 0.42 : 0.72)
  let vx = quiet ? 0 : 260
  let vy = 0
  let turn = -0.2
  let raf = 0
  let last = 0
  let clock = 0
  /** where the pointer is, while it is here */
  let to: [number, number] | null = null
  const [aAt, aTurn, aFlap, aLight] = ['uAt', 'uTurn', 'uFlap', 'uLight'].map(u)
  const paint = () => {
    canvas.style.transform = `translate3d(${(x - side / 2).toFixed(1)}px, ${(y - side / 2).toFixed(1)}px, 0)`
    gl.uniform2f(aAt, x, y)
    gl.uniform1f(aTurn, turn)
    gl.uniform1f(aFlap, 1 - 0.07 * (1 + Math.sin(clock * 2.1)))
    gl.uniform2f(aLight, -0.42, -0.56)
    gl.clearColor(0, 0, 0, 0)
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }
  const frame = (now: number) => {
    const dt = Math.min(0.04, (now - last) / 1000)
    last = now
    clock += dt
    // left alone it glides slowly round over the name; a pointer leads it
    const goal = to ?? [
      W * (0.5 + (slim ? 0.14 : 0.3) * Math.cos(clock * 0.24 + 3.9)),
      hgt * (0.44 + (slim ? 0.05 : 0.12) * Math.sin(clock * 0.42 + 0.4)),
    ]
    const pull = to ? 5 : 2.2
    vx += ((goal[0] - x) * pull - vx * 2.6) * dt
    vy += ((goal[1] - y) * pull - vy * 2.6) * dt
    x += vx * dt
    y += vy * dt
    // it leans into a climb or a dive, and never turns over: it stays my emblem
    const lean = -0.16 + Math.max(-0.5, Math.min(0.5, vy / 420))
    turn += (lean - turn) * Math.min(1, dt * 3)
    paint()
    raf = requestAnimationFrame(frame)
  }
  const go = () => {
    if (raf || quiet) return
    last = performance.now()
    raf = requestAnimationFrame(frame)
  }
  const rest = () => {
    cancelAnimationFrame(raf)
    raf = 0
  }
  paint()
  root.append(canvas)
  const io = new IntersectionObserver(([e]) =>
    e.isIntersecting && !document.hidden ? go() : rest()
  )
  io.observe(root)
  const seen = () => (document.hidden ? rest() : go())
  const size = new ResizeObserver(() => {
    measure()
    paint()
  })
  size.observe(root)
  const theme = () => {
    colours()
    paint()
  }
  const move = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    const r = root.getBoundingClientRect()
    to = [e.clientX - r.left, e.clientY - r.top]
  }
  const leave = () => (to = null)
  document.addEventListener('visibilitychange', seen)
  addEventListener('v3-theme', theme)
  const look = new MutationObserver(theme)
  look.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  })
  root.addEventListener('pointermove', move, { passive: true })
  root.addEventListener('pointerleave', leave)
  return () => {
    rest()
    io.disconnect()
    size.disconnect()
    look.disconnect()
    document.removeEventListener('visibilitychange', seen)
    removeEventListener('v3-theme', theme)
    root.removeEventListener('pointermove', move)
    root.removeEventListener('pointerleave', leave)
    canvas.remove()
    gl.getExtension('WEBGL_lose_context')?.loseContext()
  }
}

function Name({ words, className }: { words: string[]; className: string }) {
  const rows = words.map(letters)
  const wide = Math.max(...rows.map((r) => r.to - r.from))
  const step = CAP + 118
  return (
    <svg
      className={className}
      viewBox={`0 -14 ${wide} ${step * (rows.length - 1) + CAP + 28}`}
      aria-hidden="true"
      focusable="false"
    >
      {rows.map((r, i) =>
        r.out.map((l, k) => {
          const x = l.at - r.from
          return (
            <path
              key={`${i}${k}`}
              d={LATIN[l.c].d}
              data-at={`${x} ${i * step}`}
              transform={`translate(${x} ${i * step})`}
            />
          )
        })
      )}
    </svg>
  )
}

export function Glass({ copy: c }: { copy: HeroCopy }) {
  const root = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = root.current!
    const name = Array.from(
      el.querySelectorAll<SVGElement>('.hr-glass-name')
    ).find((n) => n.getClientRects().length)
    return name && shine(el, name)
  }, [])
  return (
    <section ref={root} id="top" className="hr-glass" aria-labelledby="hr-name">
      <h1 id="hr-name" className="v7-vh">
        {c.first} {c.last}
      </h1>
      <Name words={[c.first, c.last]} className="hr-glass-name" />
      <div className="hr-glass-foot">
        <p>{c.sub}</p>
        <Go href={c.go.href} kind="main">
          {c.go.label}
        </Go>
      </div>
    </section>
  )
}
