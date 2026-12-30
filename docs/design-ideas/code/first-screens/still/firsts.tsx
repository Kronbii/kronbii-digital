'use client'

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, type ReactNode } from 'react'

import { Go } from '@/components/vneo/go'
import { Signature } from '@/components/vneo/signature'
import { SIGNATURE } from '@/components/vneo/signature-strokes'
import { vneo } from '@/content/vneo/site'

import { LINES, PLATE, screen } from './gl'

/*
 * New first screens (Rami, 2026-12-30): "I like my signature, but I don't like
 * that I'm present and that the tree is present [...] think outside the box".
 * In each the signature is the picture; only what it is made of changes.
 */
export type FirstKind =
  | 'light'
  | 'lines'
  | 'plate'
  | 'things'
  | 'film'
  | 'words'

const h = vneo.hero
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches

const Name = ({ children }: { children?: ReactNode }) => (
  <div className="fs-name">
    <div>
      <h1 id="fs-h">
        {h.first} {h.last}
      </h1>
      <p>{h.sub}</p>
    </div>
    {children}
    <Go href={h.go.href} kind="main" way="down">
      {h.go.label}
    </Go>
  </div>
)
const Frame = ({
  kind,
  children,
}: {
  kind: FirstKind
  children: ReactNode
}) => (
  <section id="top" className="fs" data-kind={kind} aria-labelledby="fs-h">
    {children}
  </section>
)

/** lines, plate: drawn by the graphics chip, only while it is on the screen */
function Drawn({ kind }: { kind: 'lines' | 'plate' }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const cv = ref.current!
    const s = screen(cv, kind === 'lines' ? LINES : PLATE, (w, high) => {
      const tall = w / high < 0.9
      const width = tall ? w * 0.88 : Math.min(w * 0.8, high * 1.42)
      return [(w - width) / 2, high * (tall ? 0.36 : 0.4), width]
    })
    if (!s) return
    const calm = still()
    const from = performance.now()
    let raf = 0
    let seen = true
    const rest = () => [cv.clientWidth * 0.68, cv.clientHeight * 0.16] as const
    let [x, y] = kind === 'plate' ? [cv.clientWidth * 0.1, 0] : [-400, -400]
    let to: readonly [number, number] | null = null
    const draw = (now: number) => {
      raf = seen ? requestAnimationFrame(draw) : 0
      const t = calm ? 9 : (now - from) / 1000
      const drift = rest()
      const [a, b] =
        to ??
        (kind === 'plate'
          ? [
              drift[0] + Math.sin(t * 0.35) * cv.clientWidth * 0.24,
              drift[1] + Math.cos(t * 0.27) * cv.clientHeight * 0.12,
            ]
          : [x, y])
      x += (a - x) * (calm ? 1 : 0.06)
      y += (b - y) * (calm ? 1 : 0.06)
      s.draw(t, x, y)
      if (calm) {
        cancelAnimationFrame(raf)
        raf = 0
      }
    }
    const start = () => {
      if (!raf) raf = requestAnimationFrame(draw)
    }
    const size = () => {
      s.size()
      start()
    }
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || calm) return
      const r = cv.getBoundingClientRect()
      if (!to && kind === 'lines')
        [x, y] = [e.clientX - r.left, e.clientY - r.top]
      to = [e.clientX - r.left, e.clientY - r.top]
    }
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting
      if (seen) start()
    })
    io.observe(cv)
    size()
    addEventListener('resize', size)
    addEventListener('pointermove', move, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      removeEventListener('resize', size)
      removeEventListener('pointermove', move)
      s.end()
    }
  }, [kind])
  return (
    <>
      <canvas ref={ref} className="fs-canvas" aria-hidden="true" />
      <span className="v7-vh">Rami, signed in Arabic</span>
    </>
  )
}

/** A small light writes the signature in the dark, as in a photograph with the shutter open. */
function Light() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current!
    const head = el.querySelector<HTMLElement>('.fs-head')!
    const box = el.querySelector<HTMLElement>('.fs-core')!
    const takes = SIGNATURE.strokes.map((s) => Math.round(8 * s.long ** 0.57))
    const from = takes.map(
      (_, i) => takes.slice(0, i).reduce((a, b) => a + b, 0) + i * 90 + 600
    )
    const pens = SIGNATURE.strokes.map((s) => {
      const p = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      p.setAttribute('d', s.pen)
      return [p, p.getTotalLength()] as const
    })
    // the same curve the pen has in signature.css: cubic-bezier(.5, .1, .3, 1)
    const curve = (a: number, b: number, u: number) =>
      3 * a * u * (1 - u) ** 2 + 3 * b * u * u * (1 - u) + u ** 3
    const ease = (x: number) => {
      let [lo, hi] = [0, 1]
      for (let i = 0; i < 16; i++) {
        const u = (lo + hi) / 2
        if (curve(0.5, 0.3, u) < x) lo = u
        else hi = u
      }
      return curve(0.1, 1, lo)
    }
    const end = from.at(-1)! + takes.at(-1)!
    const calm = still()
    let raf = 0
    let [hx, hy] = [0, 0]
    let to: [number, number] | null = null
    const t0 = performance.now()
    const step = (now: number) => {
      raf = requestAnimationFrame(step)
      const t = calm ? end + 1 : now - t0
      const r = box.getBoundingClientRect()
      const o = el.getBoundingClientRect()
      const k = r.width / SIGNATURE.wide
      if (t < end) {
        const i = from.findLastIndex((f) => t >= f)
        if (i < 0) return
        const [p, long] = pens[i]
        const at = p.getPointAtLength(
          long * Math.min(1, Math.max(0, ease((t - from[i]) / takes[i])))
        )
        hx = r.left - o.left + at.x * k
        hy = r.top - o.top + at.y * k
      } else {
        // done: it hangs in the air, and comes when a mouse calls it
        const [a, b] = to ?? [
          r.left - o.left + r.width * 0.955,
          r.top - o.top - r.height * 0.42 + Math.sin(now / 1400) * 6,
        ]
        hx += (a - hx) * (calm ? 1 : 0.045)
        hy += (b - hy) * (calm ? 1 : 0.045)
      }
      head.style.transform = `translate(${hx.toFixed(1)}px, ${hy.toFixed(1)}px)`
      el.style.setProperty('--x', `${hx.toFixed(0)}px`)
      if (calm) cancelAnimationFrame(raf)
    }
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const o = el.getBoundingClientRect()
      to = [e.clientX - o.left, Math.min(e.clientY - o.top, o.height * 0.7)]
    }
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf)
      if (e.isIntersecting) raf = requestAnimationFrame(step)
    })
    io.observe(el)
    addEventListener('pointermove', move, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      removeEventListener('pointermove', move)
    }
  }, [])
  return (
    <div className="fs-night" ref={ref}>
      <div className="fs-floor" aria-hidden="true" />
      <div className="fs-writing">
        <div aria-hidden="true">
          <Signature className="fs-glow is-wide" wait={600} />
          <Signature className="fs-glow is-amber" wait={600} />
          <Signature className="fs-glow is-leaf" wait={600} />
        </div>
        <Signature className="fs-core" wait={600} />
        <div aria-hidden="true">
          <Signature className="fs-mirror" wait={600} />
        </div>
      </div>
      <i className="fs-head" aria-hidden="true" />
    </div>
  )
}

/** The real equipment of the work, laid out on olive, the signature in the room between. */
const THINGS: [
  name: string,
  x: number,
  y: number,
  w: number,
  turn: number,
  px: number,
  py: number,
][] = [
  // name, middle in % of the screen, width in % of it, turn, and where on a phone
  ['drone', 12, 26, 17, -14, 18, 13],
  ['dish', 33, 17, 12, 6, 80, 17],
  ['camera', 61, 18, 9.4, 8, 50, 11],
  ['computer', 86, 24, 13, -9, 88, 29],
  ['glove', 7, 60, 9.6, 14, 24, 29],
  ['board', 90, 60, 16, 11, 84, 55],
  ['station', 40, 74, 20, -5, 34, 60],
  ['batteries', 66, 84, 10.5, -12, 9, 55],
  ['antenna', 78, 81, 6, 0, 62, 54],
  ['patch', 90, 88, 8.2, -5, 66, 62],
]
function Things() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current!
    if (still() || !matchMedia('(hover: hover)').matches) return
    const items = [...el.querySelectorAll<HTMLElement>('span')].map((e) => ({
      e,
      x: 0,
      y: 0,
    }))
    let raf = 0
    let m: [number, number] | null = null
    const step = () => {
      raf = 0
      let more = false
      const r = el.getBoundingClientRect()
      for (const it of items) {
        const cx = r.left + it.e.offsetLeft + it.e.offsetWidth / 2
        const cy = r.top + it.e.offsetTop + it.e.offsetHeight / 2
        // each makes a little room for the hand
        let [tx, ty] = [0, 0]
        if (m) {
          const [dx, dy] = [cx - m[0], cy - m[1]]
          const d = Math.hypot(dx, dy) || 1
          const f = Math.max(0, 1 - d / 300) * 34
          tx = (dx / d) * f
          ty = (dy / d) * f
        }
        it.x += (tx - it.x) * 0.1
        it.y += (ty - it.y) * 0.1
        if (Math.abs(tx - it.x) + Math.abs(ty - it.y) > 0.1) more = true
        it.e.style.translate = `calc(-50% + ${it.x.toFixed(1)}px) calc(-50% + ${it.y.toFixed(1)}px)`
      }
      if (more) raf = requestAnimationFrame(step)
    }
    const ask = () => {
      if (!raf) raf = requestAnimationFrame(step)
    }
    const move = (e: PointerEvent) => {
      m = [e.clientX, e.clientY]
      ask()
    }
    const out = () => {
      m = null
      ask()
    }
    el.addEventListener('pointermove', move, { passive: true })
    el.addEventListener('pointerleave', out)
    return () => {
      cancelAnimationFrame(raf)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', out)
    }
  }, [])
  return (
    <div className="fs-table" ref={ref}>
      {THINGS.map(([n, x, y, w, turn, px, py], i) => (
        <span
          key={n}
          data-thing={n}
          style={
            {
              '--x': `${x}%`,
              '--y': `${y}%`,
              '--w': w,
              '--px': `${px}%`,
              '--py': `${py}%`,
              '--turn': `${turn}deg`,
              '--fx': `${(x - 50) * 0.7}vw`,
              '--fy': `${(y - 50) * 0.7}vh`,
              '--i': i,
            } as React.CSSProperties
          }
        >
          <img src={`/images/vneo/things/${n}.webp`} alt="" />
        </span>
      ))}
      <Signature className="fs-sign" wait={900} />
    </div>
  )
}

/** Real footage of the work, in the brand's olive, one shot after another. */
const A = '/images/authority'
const SHOTS = [
  `${A}/landmine/rover-tile.mp4`,
  `${A}/landmine/arm.mp4`,
  `${A}/drone-control-bootcamp/rig.mp4`,
  `${A}/road-speed-audit/a40-tile.mp4`,
  `${A}/esp32-barn-door-star-tracker/tracker.mp4`,
]
function Film() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const all = [...ref.current!.querySelectorAll('video')]
    if (still()) return
    let i = 0
    let timer: ReturnType<typeof setTimeout>
    const show = (n: number) => {
      i = n % all.length
      const v = all[i]
      v.currentTime = 0
      v.play().catch(() => {})
      all.forEach((o, k) => o.toggleAttribute('data-on', k === i))
      // the next one is ready before it is needed
      const next = all[(i + 1) % all.length]
      next.preload = 'auto'
      timer = setTimeout(() => {
        show(i + 1)
        setTimeout(() => v.pause(), 700)
      }, 2900)
    }
    const io = new IntersectionObserver(([e]) => {
      clearTimeout(timer)
      if (e.isIntersecting) show(i)
      else all.forEach((v) => v.pause())
    })
    io.observe(ref.current!)
    return () => {
      clearTimeout(timer)
      io.disconnect()
    }
  }, [])
  return (
    <div className="fs-film" ref={ref} aria-hidden="true">
      {SHOTS.map((s, i) => (
        <video
          key={s}
          src={s}
          muted
          playsInline
          loop
          preload={i ? 'none' : 'auto'}
          data-on={i ? undefined : ''}
        />
      ))}
      <i />
    </div>
  )
}

export function First({ kind }: { kind: FirstKind }) {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('[data-vneo]')!
    const el = document.querySelector<HTMLElement>('.fs')!
    const io = new IntersectionObserver(
      ([e]) => {
        const letters = { things: 'dark', light: 'light', film: 'light' }[
          kind as string
        ]
        if (letters && e.isIntersecting) root.dataset.over = letters
        else delete root.dataset.over
      },
      { rootMargin: '0px 0px -92%' }
    )
    io.observe(el)
    return () => {
      io.disconnect()
      delete root.dataset.over
    }
  }, [kind])
  return (
    <Frame kind={kind}>
      {kind === 'light' ? <Light /> : null}
      {kind === 'lines' || kind === 'plate' ? <Drawn kind={kind} /> : null}
      {kind === 'things' ? <Things /> : null}
      {kind === 'film' ? (
        <>
          <Film />
          <Signature className="fs-sign" wait={500} />
        </>
      ) : null}
      {kind === 'words' ? (
        <div className="fs-letter">
          <p className="fs-said">
            I build machines that <em>see and move</em>, and I help other people{' '}
            <em>build theirs</em>.
          </p>
          <Signature className="fs-sign" wait={700} />
        </div>
      ) : null}
      <Name />
    </Frame>
  )
}
