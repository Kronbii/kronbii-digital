'use client'

import { useEffect, useRef } from 'react'

import { mouse, still } from '../arrive'
import { Go } from '../go'

import type { HeroCopy } from '.'

import './carved.css'

/*
 * Carved: my name in Arabic, cut into the page the way it is cut into stone, in
 * a V, with the light coming from the pointer. It has no colour of its own: it
 * is the page, lit on one side and in shade on the other.
 *
 * A picture (cut.avif) says, for every point of the letters, which way the
 * nearest edge lies (red, green) and how deep the cut is (blue); the shader
 * turns that into light. The outline is an ordinary drawing in the page, which
 * is what stands there without WebGL. A frame is drawn only while the light moves.
 */

/** Noto Kufi Arabic Bold (SIL Open Font License), the م and ي joined into one outline. */
const BOX = '55 -770 2289 1267'
const WORD =
  'M1568-329 1574-301 1577-271 1576-238 1573-210 1567-184 1559-158 1548-134 1534-111 1515-88 1496-69 1473-50 1450-36 1422-23 1396-13 1365-6 1337-2 1304 0 996 0 976-1 958-3 940-7 922-12 900-21 881-32 861-47 842-66 831-77 821-90 771-158 748-188 727-213 716-224 707-231 695-240 685-245 674-249 664-251 655-251 646-249 636-245 627-240 610-229 594-215 580-199 569-184 563-171 561-160 562-147 567-137 572-129 579-122 588-115 599-109 618-100 666-83 699-69 726-55 744-42 755-32 762-24 770-12 775-3 780 7 784 21 787 36 789 51 789 69 788 83 785 96 782 109 778 121 773 133 765 148 757 158 749 168 736 180 725 188 713 196 701 203 682 212 651 223 622 230 590 235 562 238 525 240 263 240 240 238 218 235 203 231 192 226 170 216 150 202 130 185 112 164 97 141 85 116 75 89 69 60 66 33 65 1 67-36 71-74 77-106 86-144 97-181 230-181 219-141 216-121 213-102 211-76 209-45 209-8 210 7 213 21 216 34 221 46 228 59 236 70 245 81 255 91 266 100 280 108 293 114 306 118 319 120 505 120 551 118 586 115 598 112 610 108 620 103 628 98 634 91 638 84 640 75 641 65 640 58 637 52 632 46 626 40 613 31 596 24 579 18 533 5 514-3 501-9 489-15 475-24 463-33 454-43 447-51 440-63 431-83 427-97 425-108 424-121 423-137 424-154 427-172 431-187 439-206 448-225 459-244 471-262 485-279 501-296 516-311 534-326 553-340 572-352 591-362 611-370 628-376 645-380 662-382 679-383 697-381 713-378 729-373 741-367 756-358 768-349 780-338 792-327 806-311 839-269 894-192 912-171 927-154 942-141 952-135 962-130 980-123 1000-120 1113-120 1104-145 1095-174 1090-201 1087-229 1086-258 1087-282 1090-308 1097-338 1106-368 1115-394 1125-417 1137-438 1167-454 1201-468 1230-478 1266-487 1296-492 1326-495 1354-494 1383-491 1410-485 1434-477 1459-466 1483-452 1501-438 1520-419 1537-398 1549-378 1560-356ZM1247-120 1289-120 1307-121 1327-126 1346-133 1366-144 1375-151 1384-159 1393-167 1400-177 1412-196 1417-207 1421-218 1424-230 1426-242 1427-255 1427-271 1425-284 1423-297 1420-309 1415-320 1411-328 1405-338 1398-347 1390-355 1382-361 1375-365 1361-371 1346-374 1329-375 1312-374 1294-370 1276-365 1258-357 1239-347 1232-320 1227-290 1225-259 1224-228 1226-204 1230-179 1238-149ZM344 487 329 486 316 482 305 476 295 468 287 457 282 445 278 431 277 415 278 399 282 385 287 373 295 362 305 354 316 348 329 344 344 343 359 344 372 348 383 354 392 362 400 372 406 385 409 399 410 415 409 429 406 444 401 456 393 467 383 476 371 482 358 486ZM514 487 499 486 486 482 475 476 465 468 457 457 452 445 448 431 447 415 448 399 452 385 457 373 465 362 475 354 486 348 499 344 514 343 529 344 542 348 553 354 562 362 570 373 576 385 579 399 580 415 579 431 576 445 570 457 562 468 552 476 541 482 528 486ZM1732-760 1881-760 1881 0 1732 0ZM1987 211 1964 199 1941 184 2001 87 2015 96 2029 103 2042 108 2055 112 2071 115 2088 116 2105 116 2117 114 2128 110 2137 106 2147 99 2155 92 2163 82 2170 71 2176 59 2180 47 2183 31 2185 12 2185-495 2334-495 2334 27 2332 54 2328 80 2320 108 2311 130 2300 151 2289 166 2274 183 2257 198 2239 211 2223 219 2206 227 2184 233 2161 238 2135 240 2108 240 2081 238 2056 234 2031 228 2009 221Z'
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
        aria-label="Rami, written in Arabic"
      >
        <svg viewBox={BOX} aria-hidden="true" focusable="false">
          <path d={WORD} fillRule="evenodd" />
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
