'use client'

import { useEffect, useRef } from 'react'

import { mouse, still } from '../arrive'
import { Go } from '../go'

import type { HeroCopy } from '.'
import { SIGNATURE } from './rami'

import './carved.css'

/*
 * Carved: my signature, cut into the page in a V the way a name is cut into
 * metal, with the light coming from the pointer. It has no colour of its own: it
 * is the page, lit on one side and in shade on the other.
 *
 * A picture (cut.avif) says, for every point of the letters, which way the
 * nearest edge lies (red, green) and how deep the cut is (blue); the shader
 * turns that into light. The outline is an ordinary drawing in the page, which
 * is what stands there without WebGL. A frame is drawn only while the light moves.
 */

const MAP = '/images/vneo/rami/cut.avif'

const VERT = `#version 300 es
in vec2 p; out vec2 v; void main(){ v = p*.5+.5; v.y = 1.-v.y; gl_Position = vec4(p,0,1); }`
const FRAG = `#version 300 es
precision highp float;
in vec2 v; out vec4 o;
uniform sampler2D uMap;
uniform vec2 uSize; uniform vec3 uLight; uniform float uCut, uDark;
uniform vec3 uBg, uLit, uShade, uG, uM;
float light(vec2 n, vec3 l){ vec3 s = normalize(vec3(n*uCut, 1.)); return dot(s,l)/l.z; }
void main(){
  vec4 m = texture(uMap, v);
  if (m.a < .004) { o = vec4(0); return; }
  vec2 n = (m.rg*2.-1.); float len = length(n); n *= min(1., 1./max(len,.001))*smoothstep(0.,.5,len);
  // the light stands over the page, so each part of the word is lit from its own side
  vec2 to = uLight.xy - v*uSize;
  float away = length(to), r = uSize.x*.3;
  vec3 l = normalize(vec3(to/(away*.62+r*.5), .74));
  float lit = light(n, l) - 1.;
  // a little sooner for one colour and later for the other: the fringe, in the turn of a facet
  float c = .9689, s = .2474;
  float a = light(n, normalize(vec3(c*l.x-s*l.y, s*l.x+c*l.y, l.z))) - 1.;
  float b = light(n, normalize(vec3(c*l.x+s*l.y, -s*l.x+c*l.y, l.z))) - 1.;
  float up = smoothstep(.0, .62, lit), down = smoothstep(.0, .95, -lit);
  vec3 col = mix(uBg, uLit, up*mix(1.,.93,uDark));
  col = mix(col, uShade, down);
  // the floor of the cut keeps a little shade
  col = mix(col, uShade, m.b*.20*uCut*mix(.7,1.,uDark));
  float part = (a-b)*.5;
  col = mix(col, part > 0. ? uG : uM, min(abs(part)*.3, .16)*uCut*mix(1., .15+.85*up, uDark));
  o = vec4(col*m.a, m.a);
}`

/** Lights the word; gives back how to stop. */
function shine(root: HTMLElement, box: HTMLElement) {
  const canvas = document.createElement('canvas')
  canvas.setAttribute('aria-hidden', 'true')
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: false })
  if (!gl) return () => {}
  const prog = gl.createProgram()!
  for (const [type, src] of [
    [gl.VERTEX_SHADER, VERT],
    [gl.FRAGMENT_SHADER, FRAG],
  ] as const) {
    const s = gl.createShader(type)!
    gl.shaderSource(s, src)
    gl.compileShader(s)
    gl.attachShader(prog, s)
  }
  gl.linkProgram(prog)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    if (process.env.NODE_ENV === 'development')
      console.error('carved:', gl.getProgramInfoLog(prog))
    return () => {}
  }
  gl.useProgram(prog)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW
  )
  const p = gl.getAttribLocation(prog, 'p')
  gl.enableVertexAttribArray(p)
  gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0)
  const u = (n: string) => gl.getUniformLocation(prog, n)
  const [uLight, uCut, uSize] = ['uLight', 'uCut', 'uSize'].map(u)

  let gone = false
  let ready = false
  let W = 1
  let H = 1
  /** where the light is, in the word's own widths, and where it is going */
  const REST = [0.16, -0.12]
  const quiet = still()
  let x = quiet ? REST[0] : 1.25
  let y = quiet ? REST[1] : 0.5
  let to = [...REST]
  let cut = quiet ? 1 : 0
  let pull = 1.5
  let raf = 0
  let last = 0
  const paint = () => {
    gl.uniform3f(uLight, x * W, y * W, 0)
    gl.uniform1f(uCut, cut * 1.35)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }
  const frame = (now: number) => {
    const dt = Math.min(0.04, (now - last) / 1000)
    last = now
    const k = 1 - Math.exp(-dt * pull)
    x += (to[0] - x) * k
    y += (to[1] - y) * k
    cut += (1 - cut) * (1 - Math.exp(-dt * 2.4))
    paint()
    const still = Math.abs(to[0] - x) + Math.abs(to[1] - y) < 0.0012
    raf = still && cut > 0.995 ? 0 : requestAnimationFrame(frame)
  }
  const go = () => {
    if (raf || !ready || quiet) return
    last = performance.now()
    raf = requestAnimationFrame(frame)
  }
  const measure = () => {
    const r = box.getBoundingClientRect()
    if (!r.width) return
    const dpr = Math.min(devicePixelRatio || 1, mouse() ? 1.6 : 2.5)
    W = r.width
    H = r.height
    canvas.width = Math.round(W * dpr)
    canvas.height = Math.round(H * dpr)
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.uniform2f(uSize, W, H)
    if (ready) paint()
  }
  const colours = () => {
    const s = getComputedStyle(box)
    // whatever way the colour is written, a canvas gives it back as numbers
    const g = document.createElement('canvas').getContext('2d', {
      willReadFrequently: true,
    })!
    const set = (name: string, css: string) => {
      g.clearRect(0, 0, 1, 1)
      g.fillStyle = css
      g.fillRect(0, 0, 1, 1)
      const [r, v, b] = g.getImageData(0, 0, 1, 1).data
      gl.uniform3f(u(name), r / 255, v / 255, b / 255)
      return r / 255
    }
    const bg = set('uBg', s.getPropertyValue('--page'))
    set('uLit', s.getPropertyValue('--lit'))
    set('uShade', s.getPropertyValue('--shade'))
    set('uG', `rgb(${s.getPropertyValue('--fr-g')})`)
    set('uM', `rgb(${s.getPropertyValue('--fr-m')})`)
    gl.uniform1f(u('uDark'), bg < 0.5 ? 1 : 0)
    if (ready) paint()
  }
  const move = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    const r = box.getBoundingClientRect()
    to = [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.width]
    pull = 5
    go()
  }
  const leave = () => {
    to = [...REST]
    pull = 1.8
    go()
  }
  const size = new ResizeObserver(measure)
  const look = new MutationObserver(colours)

  fetch(MAP)
    .then((r) => r.blob())
    // the numbers as they are: not multiplied by the outline, not colour-managed
    .then((b) =>
      createImageBitmap(b, {
        premultiplyAlpha: 'none',
        colorSpaceConversion: 'none',
      })
    )
    .then((map) => {
      if (gone) return
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
      for (const [k, v] of [
        [gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR],
        [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
        [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
        [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
      ])
        gl.texParameteri(gl.TEXTURE_2D, k, v)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, map)
      gl.generateMipmap(gl.TEXTURE_2D)
      ready = true
      measure()
      colours()
      box.append(canvas)
      box.dataset.lit = ''
      size.observe(box)
      go()
    })
    .catch(() => {
      box.dataset.lit = 'no'
    })
  look.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  })
  addEventListener('v3-theme', colours)
  if (mouse() && !quiet) {
    root.addEventListener('pointermove', move, { passive: true })
    root.addEventListener('pointerleave', leave)
  }
  return () => {
    gone = true
    cancelAnimationFrame(raf)
    size.disconnect()
    look.disconnect()
    removeEventListener('v3-theme', colours)
    root.removeEventListener('pointermove', move)
    root.removeEventListener('pointerleave', leave)
    canvas.remove()
    delete box.dataset.lit
    gl.getExtension('WEBGL_lose_context')?.loseContext()
  }
}

export function Carved({ copy: c }: { copy: HeroCopy }) {
  const root = useRef<HTMLElement>(null)
  useEffect(
    () =>
      shine(
        root.current!,
        root.current!.querySelector<HTMLElement>('.hr-carved-word')!
      ),
    []
  )
  return (
    <section
      ref={root}
      id="top"
      className="hr-carved"
      aria-labelledby="hr-name"
    >
      <div
        className="hr-carved-word"
        role="img"
        aria-label="Rami, signed in Arabic"
      >
        <svg
          viewBox={`0 0 ${SIGNATURE.wide} ${SIGNATURE.high}`}
          aria-hidden="true"
          focusable="false"
        >
          {SIGNATURE.strokes.map((s, i) => (
            <path key={i} d={s.d} fillRule="evenodd" />
          ))}
        </svg>
      </div>
      <div className="hr-foot">
        <div>
          <h1 id="hr-name">
            {c.first} {c.last}
          </h1>
          <p>{c.sub}</p>
        </div>
        <Go href={c.go.href} kind="main">
          {c.go.label}
        </Go>
      </div>
    </section>
  )
}
