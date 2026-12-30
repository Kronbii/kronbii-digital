'use client'

import { useEffect, useRef } from 'react'

import { SCENES } from '../sun/scenes'

/*
 * Sunlight and shadows beside the posters (Rami, 2026-12-30: "choosing how to
 * integrate posters and shadows"). One window, one cedar's branch in the wind,
 * and one canvas over the walls (.sun-wall) and under the words. page.tsx has the ways:
 *
 * first:  every poster is the shadow of itself on a sunlit wall, until the light
 *         inside it (its sun, its planet, its lamp) brings its colours (data-dawn)
 * all:    the whole page is the wall; posters and photographs hang on it (data-hang)
 * inside: behind each job stands a wall in the sun, with that job's shadow (data-shade)
 * both:   first and inside
 */
export type SunKind = 'none' | 'first' | 'all' | 'inside' | 'both'

const VERT = `#version 300 es
in vec2 a;out vec2 p;void main(){p=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0,1);}`
const FRAG = `#version 300 es
precision highp float;in vec2 p;out vec4 O;
uniform sampler2D a,b,l;uniform vec2 r,sun,wall;uniform vec4 ra,rb,hang[4];uniform vec2 how[4];uniform float T,port,top,cover,pr,rim;uniform int kind;uniform vec2 from;uniform vec2 clear_;uniform vec3 shade,bg,lit,f1,f2;
float h(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
float ns(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
const vec2 K[12]=vec2[](vec2(-.326,-.406),vec2(-.840,-.074),vec2(-.696,.457),vec2(-.203,.621),vec2(.962,-.195),vec2(.473,-.480),vec2(.519,.767),vec2(.185,-.893),vec2(.507,.064),vec2(.896,.412),vec2(-.322,-.933),vec2(-.792,-.598));
float soft(sampler2D t,vec2 u,vec2 w,float lod){float s=0.;float g=h(gl_FragCoord.xy)*6.28;mat2 m=mat2(cos(g),-sin(g),sin(g),cos(g));for(int i=0;i<12;i++){vec2 q=u+m*K[i]*w;s+=(q.x<0.||q.y<0.||q.x>1.||q.y>1.)?0.:textureLod(t,q,lod).r;}return s/12.;}
float win(vec2 p,float as){vec2 w=(p-.5)*vec2(as,1.);w+=sun*vec2(.26,.13);w.x+=w.y*(.34+sun.x*.25);float e=.02+.022*(1.-p.y);vec2 f=port>.5?vec2(.27,.56):vec2(.80,.47),c=port>.5?vec2(0.,.02):vec2(.10,.02),d=abs(w-c)-f;float v=smoothstep(e,-e,max(d.x,d.y)),n=port>.5?2.:3.;float gx=abs(fract((w.x-c.x+f.x)/(2.*f.x)*n+.5)-.5)*(2.*f.x)/n,gy=abs(w.y-c.y+.1);v*=1.-.6*smoothstep(.010+e*.6,.010-e*.3,gx)*step(abs(w.x-c.x),f.x-.03);v*=1.-.6*smoothstep(.010+e*.6,.010-e*.3,gy);return v;}
// how far a point is from the poster's own light: 0 at the light, 1 at the far end
float way(vec2 q,vec4 b){vec2 v=q-from;vec2 e=max(abs(b.xy-from),abs(b.xy+b.zw-from));float R=length(e);
 if(kind==1)return abs(atan(v.x,-v.y))/3.1416;
 if(kind==2){float dy=max(v.y,0.),o=abs(v.x)/(dy*.62+b.z*.05);return v.y<0.?.62+.38*-v.y/e.y:min(1.,clamp(o-.75,0.,2.2)/2.2*.72+dy/e.y*.28);}
 if(kind==3)return abs(v.y)/e.y;
 if(kind==4)return abs(length(v)-rim)/(R-rim*.4);
 return length(v)/R;}
void main(){vec2 q=p*r;if(q.y<wall.x||q.y>wall.y)discard;float as=r.x/r.y;
 float w=win(p,as),s=0.;vec2 off=sun*min(r.x,r.y)*.05;
 vec2 u=(q-off-ra.xy)/ra.zw;float far=min(r.x,r.y)*(.0022+.004*clamp(1.-p.y,0.,1.));
 if(ra.z>1.)s=soft(a,u,vec2(far)/ra.zw*1.4,1.);if(rb.z>1.)s=max(s,soft(b,(q-off-rb.xy)/rb.zw,vec2(far)/rb.zw*1.4,1.));
 if(cover<.5&&s>0.){float z0=ra.z>1.?(q.y-ra.y)/ra.w:0.,z1=rb.z>1.?(q.y-rb.y)/rb.w:0.;s*=1.-smoothstep(.8,.99,z0>0.&&z0<1.07?z0:z1);}
 float sw=sin(T*.7+p.y*2.)*.006+sin(T*1.7+p.x*5.)*.0022;vec2 lf=port>.5?vec2(p.x*.62+.38,p.y*.62*r.y/r.x*.62):vec2(p.x*as*.62+(1.-as*.62),p.y*.78);lf+=vec2(sw,sw*.6)-sun*.13;float g=soft(l,lf,vec2(.011),2.6)*.8*mix(.12,1.,max(smoothstep(-.12,.3,(q.y-clear_.y)/r.y),smoothstep(-.12,.3,(clear_.x-q.y)/r.y)));
 float light=w*(1.-s*.97)*(1.-g);
 float k=1.;for(int i=0;i<4;i++){vec4 b_=hang[i];if(b_.z<1.)continue;vec2 v=(q-b_.xy)/b_.zw;if(v.x>=0.&&v.x<=1.&&v.y>=0.&&v.y<=1.)k=min(k,mix(how[i].x,1.,how[i].y>0.?smoothstep(1.-how[i].y,1.,v.y):0.));}
 float e=mix(smoothstep(0.,r.y*.22,q.y-wall.x),1.,top)*smoothstep(0.,r.y*.26,wall.y-q.y);
 vec2 z=vec2(q.x,q.y-wall.x)/r.y*900.;float pl=ns(z*.012)*.5+ns(z*.035+7.)*.3+ns(z*vec2(.25,.09))*.2;
 float al=mix(1.,clamp((1.-light)*.97+(.5-pl)*.10*step(.99,k),0.,1.)*k,e);
 // the site's fringe: leaf on one side of the light, amber on the other
 float d=(win(p+vec2(.0045/as,0.),as)-win(p-vec2(.0045/as,0.),as))*e*(1.-g)*(1.-s)*k;vec3 fr=(d>0.?f1:f2)*abs(d)*.34;
 vec3 col=mix(bg,shade,e);al+=(h(gl_FragCoord.xy)-.5)/200.;
 if(cover>.5){float d=way(q,ra)+(pl-.5)*.05,s0=.3,P=pr*(1.+s0)+.0001,on=pr<=0.?0.:1.-smoothstep(P-s0,P,d);
  float edge=on*(1.-on)*4.;vec3 all=lit*(1.-al)+col*al+fr;all=mix(all,f2,edge*.16*e);O=vec4(min(all,1.)*(1.-on),1.-on);return;}
 O=vec4(min(col*al+fr,1.),clamp(al,0.,1.));}`

/** The light in each poster: how it spreads (way() above), where it is in the drawing, and how large. */
const LIGHT: Record<string, [kind: number, x: number, y: number, r: number]> = {
  beirut: [0, 1130, 250, 168],
  medals: [1, 800, 400, 0],
  workshop: [2, 836, 196, 0],
  ahla: [3, 800, 486, 0],
  night: [4, 800, 640, 420],
}
/** What of the page stands on or hangs on the wall. The parts themselves stay as they are on the site. */
const MARKS: Record<
  Exclude<SunKind, 'both'>,
  [where: string, data: Record<string, string>][]
> = {
  none: [],
  first: [],
  all: [
    ['.bp-open', { hang: '0.62 0' }],
    [
      '[data-look="photo"] .vn-pl-scene, .vn-pl-trio, .vn-rm-hall, .vn-aw-pic',
      { hang: '0.36 0' },
    ],
    ['.bp-cups img, .vn-bds-home, .vn-rm-over', { hang: '0.36 0' }],
  ],
  inside: [
    ['[data-id="oreyeon"]', { shade: 'runway', shift: '-0.42' }],
    ['[data-id="cnrs-l"]', { shade: 'satellite' }],
    ['[data-id="chronos"]', { shade: 'workshop' }],
    ['.vn-rm-lead', { shade: 'night', shift: '0.1' }],
    ['.vn-aw-body', { shade: 'medals', shift: '-0.46' }],
  ],
}

const colour = (v: string) => {
  const m = v.trim().match(/^#(..)(..)(..)$/)
  return m ? m.slice(1).map((x) => parseInt(x, 16) / 255) : [0.1, 0.1, 0.08]
}
const load = (src: string) =>
  new Promise<HTMLImageElement>((done) => {
    const i = new Image()
    i.onload = () => done(i)
    i.src = src
  })
const red = (
  im: HTMLImageElement,
  w = im.naturalWidth,
  h = im.naturalHeight
) => {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const g = c.getContext('2d')!
  g.drawImage(im, 0, 0, w, h)
  g.globalCompositeOperation = 'source-in'
  g.fillStyle = '#f00'
  g.fillRect(0, 0, w, h)
  return c
}

export function Sun({ kind }: { kind: SunKind }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const cv = ref.current!
    const root = cv.closest<HTMLElement>('.bp')!
    for (const [where, data] of MARKS[kind === 'both' ? 'inside' : kind])
      root
        .querySelectorAll<HTMLElement>(where)
        .forEach((e) => Object.assign(e.dataset, data))
    const gl = cv.getContext('webgl2', {
      antialias: false,
      powerPreference: 'low-power',
    })
    if (!gl) {
      root.dataset.sun = 'none'
      return
    }
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    const make = (type: number, src: string) => {
      const s = gl.createShader(type)!
      gl.shaderSource(s, src)
      gl.compileShader(s)
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS))
        console.error(gl.getShaderInfoLog(s))
      return s
    }
    const pr = gl.createProgram()!
    gl.attachShader(pr, make(gl.VERTEX_SHADER, VERT))
    gl.attachShader(pr, make(gl.FRAGMENT_SHADER, FRAG))
    gl.linkProgram(pr)
    gl.useProgram(pr)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    )
    const at = gl.getAttribLocation(pr, 'a')
    gl.enableVertexAttribArray(at)
    gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0)
    const names = new Map<string, WebGLUniformLocation | null>()
    const un = (n: string) => {
      if (!names.has(n)) names.set(n, gl.getUniformLocation(pr, n))
      return names.get(n)!
    }
    const texture = (src: HTMLCanvasElement) => {
      const t = gl.createTexture()
      gl.bindTexture(gl.TEXTURE_2D, t)
      // half-clear needles count for half
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, src)
      gl.generateMipmap(gl.TEXTURE_2D)
      gl.texParameteri(
        gl.TEXTURE_2D,
        gl.TEXTURE_MIN_FILTER,
        gl.LINEAR_MIPMAP_LINEAR
      )
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
      return t
    }

    const walls = [...root.querySelectorAll<HTMLElement>('.sun-wall')]
    const panels = [...root.querySelectorAll<HTMLElement>('[data-shade]')]
    const hangs = [...root.querySelectorAll<HTMLElement>('[data-hang]')]
    const sheets = new Map<HTMLElement, WebGLTexture | null>()
    const none = texture(
      Object.assign(document.createElement('canvas'), { width: 1, height: 1 })
    )
    let [W, H, port] = [0, 0, false]
    let branch: WebGLTexture | null = null
    let ahla: HTMLCanvasElement | null = null
    let [raf, last, gone] = [0, 0, false]
    let [sx, sy, tx, ty] = [0, 0, 0, 0]
    let ink: Record<string, number[]> = {}

    const read = () => {
      const s = getComputedStyle(root)
      const v = (n: string) => colour(s.getPropertyValue(n))
      ink = {
        shade: v('--sun-shade'),
        bg: v('--bg'),
        lit: v('--sun-lit'),
        f1: v('--sun-leaf'),
        f2: v('--sun-amber'),
      }
    }
    /** The shadow of a poster: what stands in front in it, in the same place. */
    const poster = async (el: HTMLElement) => {
      const svg = el
        .querySelector<SVGSVGElement>('.ps-shade')!
        .cloneNode(true) as SVGSVGElement
      const w = port ? 1024 : 2048
      const h = Math.min(
        2048,
        Math.round((w * el.offsetHeight) / el.offsetWidth)
      )
      svg.setAttribute('width', `${w}`)
      svg.setAttribute('height', `${h}`)
      const word = svg.querySelector('image')
      word?.remove()
      const art = svg.querySelector('.ps-art')!
      const v = (n: string) => parseFloat(svg.style.getPropertyValue(n))
      if (port)
        art.setAttribute(
          'transform',
          `translate(${v('--tx')} ${v('--ty')}) scale(${v('--k')})`
        )
      const url = URL.createObjectURL(
        new Blob([new XMLSerializer().serializeToString(svg)], {
          type: 'image/svg+xml',
        })
      )
      const c = red(await load(url), w, h)
      URL.revokeObjectURL(url)
      if (word && ahla) {
        // a picture inside a picture is not loaded: the word is drawn by hand
        const [, , vw, vh] = svg.getAttribute('viewBox')!.split(' ').map(Number)
        const k = Math.max(w / vw, h / vh)
        const g = c.getContext('2d')!
        g.globalCompositeOperation = 'source-over'
        g.setTransform(k, 0, 0, k, (w - vw * k) / 2, (h - vh * k) / 2)
        if (port) g.transform(v('--k'), 0, 0, v('--k'), v('--tx'), v('--ty'))
        const n = (a: string) => Number(word.getAttribute(a))
        g.clearRect(-2000, -2000, 6000, 6000)
        g.drawImage(ahla, n('x'), n('y'), n('width'), n('height'))
      }
      return c
    }
    const sheet = (el: HTMLElement) => {
      const name = el.dataset.shade!
      sheets.set(el, none)
      if (name === 'poster') {
        void poster(el).then((c) => {
          if (!gone) sheets.set(el, texture(c))
        })
        return
      }
      const [w, h] = [el.offsetWidth, el.offsetHeight]
      const c = document.createElement('canvas')
      c.width = port ? 1024 : 2048
      c.height = Math.min(2048, Math.round((c.width * h) / w))
      const g = c.getContext('2d')!
      g.fillStyle = '#f00'
      const wide = port ? 800 : 1600
      g.scale(c.width / wide, c.width / wide)
      const high = (wide * h) / w
      // a scene is drawn on the right; its words stand where the picture is not
      if (el.dataset.shift && !port)
        g.translate(Number(el.dataset.shift) * wide, 0)
      ;(SCENES as unknown as Record<string, (...v: unknown[]) => void>)[name]?.(
        g,
        port,
        (v: number) => (v / 1000) * high
      )
      sheets.set(el, texture(c))
    }
    const size = () => {
      W = innerWidth
      H = cv.clientHeight
      port = W / H < 0.9
      const d = Math.min(1.5, devicePixelRatio)
      cv.width = W * d
      cv.height = H * d
      gl.viewport(0, 0, cv.width, cv.height)
      sheets.forEach((t) => t !== none && gl.deleteTexture(t))
      sheets.clear()
    }
    const rect = (el: HTMLElement) => {
      const r = el.getBoundingClientRect()
      return [r.left, r.top, r.width, r.height] as const
    }
    const inView = (el: HTMLElement) => [el, rect(el)] as const
    const seen = ([, r]: readonly [HTMLElement, readonly number[]]) =>
      r[1] < H && r[1] + r[3] > 0

    /** How far a poster's own light has come: with the page, while the poster stands still. */
    const dawn = (el: HTMLElement) => {
      const stage = el.parentElement!.getBoundingClientRect()
      const room = stage.height - el.offsetHeight
      return calm || room < 40
        ? 1
        : Math.min(1, Math.max(0, (-stage.top / room - 0.06) / 0.74))
    }
    const wall = (
      el: HTMLElement,
      box: readonly [number, number, number, number]
    ) => {
      gl.uniform2f(un('wall'), box[1], box[1] + box[3])
      const cover = el.hasAttribute('data-dawn')
      gl.uniform1f(un('cover'), cover ? 1 : 0)
      if (!cover) return true
      const p = dawn(el)
      if (p >= 1) return false
      const svg = el.querySelector<SVGSVGElement>('.ps')!
      const [k, x, y, r] = LIGHT[el.dataset.dawn!] ?? LIGHT.beirut
      const m = svg.querySelector<SVGGElement>('.ps-art')!.getScreenCTM()!
      gl.uniform1f(un('pr'), p)
      gl.uniform1i(un('kind'), k)
      gl.uniform2f(un('from'), m.a * x + m.e, m.d * y + m.f)
      gl.uniform1f(un('rim'), r * m.a)
      return true
    }
    const draw = (now: number) => {
      raf = requestAnimationFrame(draw)
      if (document.hidden || !branch) return
      const on = walls.map(inView).filter(seen)
      if (!on.length) {
        cv.style.visibility = 'hidden'
        return
      }
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      sx += (tx - sx) * Math.min(1, dt * 3)
      sy += (ty - sy) * Math.min(1, dt * 3)
      const shown = panels.map(inView).filter(seen).slice(0, 2)
      for (let i = 0; i < 2; i++) {
        const [el, r] = shown[i] ?? []
        if (el && !sheets.has(el)) sheet(el)
        gl.activeTexture(gl.TEXTURE0 + i)
        gl.bindTexture(gl.TEXTURE_2D, el ? sheets.get(el)! : none)
        gl.uniform4f(un(i ? 'rb' : 'ra'), ...(r ?? ([0, 0, 0, 0] as const)))
      }
      gl.activeTexture(gl.TEXTURE2)
      gl.bindTexture(gl.TEXTURE_2D, branch)
      ;['a', 'b', 'l'].forEach((n, i) => gl.uniform1i(un(n), i))
      const up = hangs.map(inView).filter(seen)
      for (let i = 0; i < 4; i++) {
        const [el, r] = up[i] ?? []
        const [dark, soft] = (el?.dataset.hang ?? '1 0').split(' ').map(Number)
        gl.uniform4f(un(`hang[${i}]`), ...(r ?? ([0, 0, 0, 0] as const)))
        gl.uniform2f(un(`how[${i}]`), dark, soft)
      }
      gl.uniform2f(un('r'), W, H)
      gl.uniform2f(un('sun'), sx, sy)
      gl.uniform1f(un('top'), 0)
      // where something casts its own shadow, the branch keeps away
      const own = shown[0]
      if (own) gl.uniform2f(un('clear_'), own[1][1], own[1][1] + own[1][3])
      else gl.uniform2f(un('clear_'), -9 * H, -8 * H)
      gl.uniform1f(un('T'), calm ? 0 : now / 1000)
      gl.uniform1f(un('port'), port ? 1 : 0)
      for (const [n, v] of Object.entries(ink))
        gl.uniform3f(un(n), v[0], v[1], v[2])
      let drawn = 0
      for (const [el, r] of on)
        if (wall(el, r)) {
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
          drawn++
        }
      // a canvas nothing is drawn on keeps its last picture
      cv.style.visibility = drawn ? 'visible' : 'hidden'
    }
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || calm) return
      tx = (e.clientX / W) * 2 - 1
      ty = (e.clientY / H) * 2 - 1
    }
    const mo = new MutationObserver(read)
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })
    void Promise.all([
      load('/images/vneo/cedar/tree-1334.webp'),
      load('/images/vneo/ahla.webp'),
    ]).then(([tree, word]) => {
      if (gone) return
      ahla = red(word)
      const t = red(tree)
      const c = document.createElement('canvas')
      c.width = c.height = 1024
      const g = c.getContext('2d')!
      g.translate(1024, 0)
      g.scale(-1, 1)
      g.drawImage(t, -330, -260, 1150, (1150 * t.height) / t.width)
      branch = texture(c)
      read()
      size()
      raf = requestAnimationFrame(draw)
    })
    addEventListener('resize', size)
    addEventListener('pointermove', move, { passive: true })
    return () => {
      gone = true
      cancelAnimationFrame(raf)
      mo.disconnect()
      removeEventListener('resize', size)
      removeEventListener('pointermove', move)
      // gone for good, not only for React's second look in development
      setTimeout(() => {
        if (!cv.isConnected)
          gl.getExtension('WEBGL_lose_context')?.loseContext()
      }, 500)
    }
  }, [kind])
  return <canvas ref={ref} className="sun-light" aria-hidden="true" />
}
