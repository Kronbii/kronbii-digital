'use client'

import { useEffect, useId, useRef, useState, type ReactNode } from 'react'

import { Go } from '@/components/vneo/go'
import { Signature } from '@/components/vneo/signature'
import { SIGNATURE } from '@/components/vneo/signature-strokes'
import { vneo } from '@/content/vneo/site'

import { PAPER, screen, SUN } from './gl'
import type { CalmKind } from './kinds'
import { level, PIECES, topAt } from './pieces'
import { sunAt } from './sun'
import './calm.css'

/*
 * First screens that are calm (Rami, 2026-12-30): "something neat, something
 * calm, something professional [...] not a serious vibe that's typical", and "I
 * don't like too much text". Each is one quiet idea that the signature carries,
 * my name, and what I do. They speak of engineering for society, not of one
 * employer's field.
 */
const h = vneo.hero
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches

const Title = () => (
  <div className="cs-title">
    <h1 id="cs-h">
      {h.first} {h.last}
    </h1>
    <p>{h.sub}</p>
  </div>
)
const More = () => (
  <Go href="#part-beirut" way="down" className="cs-go">
    {h.go.label}
  </Go>
)
const Signed = () => <span className="v7-vh">Rami, signed in Arabic</span>

/** Runs only while it is on the screen. */
function whileSeen(
  el: Element,
  step: (now: number, dt: number) => boolean | void
) {
  let raf = 0
  let last = 0
  let seen = false
  const loop = (now: number) => {
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016)
    last = now
    raf = step(now, dt) === false || !seen ? 0 : requestAnimationFrame(loop)
  }
  const wake = () => {
    if (!raf && seen) {
      last = 0
      raf = requestAnimationFrame(loop)
    }
  }
  const io = new IntersectionObserver(([e]) => {
    seen = e.isIntersecting
    wake()
  })
  io.observe(el)
  return {
    wake,
    end: () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    },
  }
}

// ---------------------------------------------------------------- 1. paper
/** The signature pressed into heavy paper, no ink: the page is blank until the light comes from the side. */
function Paper() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const cv = ref.current!
    const s = screen(
      cv,
      PAPER,
      (w, high) => {
        const tall = w / high < 0.9
        const width = tall ? w * 0.72 : Math.min(w * 0.52, high * 0.94)
        return [(w - width) / 2, high * (tall ? 0.42 : 0.455), width]
      },
      1.75
    )
    if (!s) return
    const calm = still()
    const from = performance.now()
    let [x, y, tx, ty] = [0, 0, 0, 0]
    const run = whileSeen(cv, (now) => {
      const t = calm ? 9 : (now - from) / 1000
      x += (tx - x) * 0.045
      y += (ty - y) * 0.045
      s.draw(t, x, y)
      return t < 4.2 || Math.abs(tx - x) + Math.abs(ty - y) > 0.002
    })
    const size = () => {
      s.size()
      s.draw(calm ? 9 : (performance.now() - from) / 1000, x, y)
    }
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || calm) return
      tx = (e.clientX / innerWidth) * 2 - 1
      ty = (e.clientY / innerHeight) * 2 - 1
      run.wake()
    }
    const mo = new MutationObserver(size)
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })
    size()
    addEventListener('resize', size)
    addEventListener('pointermove', move, { passive: true })
    return () => {
      run.end()
      mo.disconnect()
      removeEventListener('resize', size)
      removeEventListener('pointermove', move)
      s.end()
    }
  }, [])
  return (
    <>
      <canvas ref={ref} className="cs-canvas" aria-hidden="true" />
      <Signed />
      <Title />
      <More />
    </>
  )
}

// ---------------------------------------------------------------- 2. one line
/**
 * One line: the pen leaves the signature, goes on across the page and down its
 * margin, past every part, to the signature at the end (Thread, page.tsx).
 */
const Line = () => (
  <>
    <Signature className="cs-sign" wait={400} />
    <i className="cs-on" aria-hidden="true" />
    <p className="cs-rides">Engineering for society</p>
    <Title />
    <More />
  </>
)

// ---------------------------------------------------------------- 3. the drawing
const Dim = ({ d, i = 0, ends }: { d: string; i?: number; ends?: boolean }) => (
  <path
    d={d}
    pathLength={1}
    className="cs-dim"
    style={{ '--i': i } as React.CSSProperties}
    markerStart={ends ? 'url(#cs-a)' : undefined}
    markerEnd={ends ? 'url(#cs-a)' : undefined}
  />
)

/** The signature as a drawing for the workshop, with its real measures; the mouse reads off any point. */
function Sheet() {
  const root = useRef<HTMLDivElement>(null)
  const svg = useRef<SVGSVGElement>(null)
  const near = useRef<SVGSVGElement>(null)
  const [scale, set] = useState(['', ''])
  const at = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const el = root.current!
    const read = () =>
      set(
        [svg, near].map((v) => {
          const m = v.current!.getScreenCTM()
          return m?.a ? `1 : ${(1 / m.a).toFixed(1)}` : ''
        })
      )
    read()
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const r = el.getBoundingClientRect()
      const [x, y] = [e.clientX - r.left, e.clientY - r.top]
      const on = x > 0 && y > 0 && x < r.width && y < r.height
      el.toggleAttribute('data-read', on)
      if (!on) return
      el.style.setProperty('--x', `${x}px`)
      el.style.setProperty('--y', `${y}px`)
      const m = svg.current!.getScreenCTM()!.inverse()
      const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m)
      at.current!.textContent = `${Math.round(p.x)}, ${Math.round(p.y)}`
    }
    addEventListener('resize', read)
    addEventListener('pointermove', move, { passive: true })
    return () => {
      removeEventListener('resize', read)
      removeEventListener('pointermove', move)
    }
  }, [])
  return (
    <div className="cs-sheet" ref={root}>
      <div className="cs-frame" aria-hidden="true">
        {['A', 'B', 'C', 'D'].map((x) => (
          <b key={x}>{x}</b>
        ))}
        {[1, 2, 3, 4, 5, 6].map((x) => (
          <u key={x}>{x}</u>
        ))}
      </div>
      <svg
        ref={svg}
        className="cs-drawing"
        viewBox="-330 -330 5400 1760"
        role="img"
        aria-label="Rami, signed in Arabic, drawn with its measures"
      >
        <defs>
          <marker
            id="cs-a"
            viewBox="0 0 12 6"
            refX="12"
            refY="3"
            markerWidth="12"
            markerHeight="6"
            orient="auto-start-reverse"
            markerUnits="userSpaceOnUse"
            className="cs-arrow"
          >
            <path d="M0 1 12 3 0 5Z" />
          </marker>
          <pattern
            id="cs-h"
            width="34"
            height="34"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <path d="M0 0V34" className="cs-hatch" />
          </pattern>
        </defs>
        <g className="cs-body">
          {SIGNATURE.strokes.map((s) => (
            <path key={s.d.slice(0, 12)} d={s.d} className="cs-fill" />
          ))}
        </g>
        {SIGNATURE.strokes.map((s, i) => (
          <path
            key={s.d.slice(0, 12)}
            d={s.d}
            pathLength={1}
            className="cs-outline"
            style={{ '--i': i } as React.CSSProperties}
          />
        ))}
        <g className="cs-axes">
          {SIGNATURE.strokes.map((s) => (
            <path key={s.pen.slice(0, 12)} d={s.pen} className="cs-centre" />
          ))}
        </g>
        {/* its length, its height, the round of the loop, the lean of the ا, and where each piece balances */}
        <Dim d="M6 540V1300" i={1} />
        <Dim d="M4573 560V1300" i={1} />
        <Dim d="M6 1240H4573" i={3} ends />
        <Dim d="M4180 6H4930" i={2} />
        <Dim d="M1430 986H4930" i={2} />
        <Dim d="M4870 6V986" i={4} ends />
        <g className="cs-round">
          <Dim d="M3410 264L3190 -100H2960" i={5} />
        </g>
        <g className="cs-spot">
          <circle cx="3440" cy="330" r="330" />
        </g>
        <Dim d="M4048 194V-210" i={5} />
        <Dim d="M4048 -120A314 314 0 0 1 4178 -92" i={6} />
        {PIECES.slice(0, 2).map(({ centre: [x, y] }) => (
          <g key={x} className="cs-mass" transform={`translate(${x} ${y})`}>
            <circle r="30" />
            <path d="M0-30A30 30 0 0 1 30 0H-30A30 30 0 0 0 0 30Z" />
          </g>
        ))}
        <g className="cs-figures">
          <text x="2290" y="1240" dy=".34em" textAnchor="middle" data-gap="">
            4567
          </text>
          <text x="4870" y="496" dy=".34em" textAnchor="middle" data-gap="">
            980
          </text>
          <text
            x="2930"
            y="-100"
            dy=".34em"
            textAnchor="end"
            className="cs-round"
          >
            R 78
          </text>
          <text
            x="3030"
            y="-20"
            dy=".34em"
            textAnchor="end"
            className="cs-spot"
          >
            A
          </text>
          <text x="4210" y="-140">
            24°
          </text>
        </g>
      </svg>
      <svg
        ref={near}
        className="cs-near"
        viewBox="3110 0 660 660"
        aria-hidden="true"
      >
        <clipPath id="cs-lens">
          <circle cx="3440" cy="330" r="330" />
        </clipPath>
        <g clipPath="url(#cs-lens)">
          <path d={SIGNATURE.strokes[1].d} className="cs-fill" />
          <path
            d={SIGNATURE.strokes[1].d}
            pathLength={1}
            className="cs-outline"
            style={{ '--i': 1 } as React.CSSProperties}
          />
          <path d="M3488 120V430M3330 279H3646" className="cs-centre" />
        </g>
        <circle cx="3440" cy="330" r="330" className="cs-rim" />
        <path d="M3543 224L3602 164H3640" className="cs-dim" />
        <text x="3560" y="150">
          R 78
        </text>
      </svg>
      <p className="cs-near-name" aria-hidden="true">
        A <span>{scale[1]}</span>
      </p>
      <i className="cs-cross" aria-hidden="true" />
      <More />
      <dl className="cs-block">
        <div>
          <dt>Name</dt>
          <dd>
            <h1 id="cs-h">
              {h.first} {h.last}
            </h1>
          </dd>
        </div>
        <div>
          <dt>Works on</dt>
          <dd>Robotics, vision & embedded systems</dd>
        </div>
        <div>
          <dt>Works for</dt>
          <dd>Society</dd>
        </div>
        <div>
          <dt>Scale</dt>
          <dd>{scale[0] || '\u00a0'}</dd>
        </div>
        <div>
          <dt>
            <span className="cs-if-mouse">Point</span>
            <span className="cs-if-touch">In</span>
          </dt>
          <dd>
            <span className="cs-if-mouse" ref={at}>
              0, 0
            </span>
            <span className="cs-if-touch">Beirut</span>
          </dd>
        </div>
      </dl>
    </div>
  )
}

// ---------------------------------------------------------------- 4. the sun over Beirut
/** The signature stands on paper, and its shadow is where the sun has it in Beirut at this minute. */
function Sun() {
  const ref = useRef<HTMLCanvasElement>(null)
  const clock = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const cv = ref.current!
    const s = screen(
      cv,
      SUN,
      (w, high) => {
        const tall = w / high < 0.9
        const width = tall ? w * 0.8 : Math.min(w * 0.58, high * 1.04)
        return [(w - width) / 2, high * (tall ? 0.42 : 0.47), width]
      },
      1.25
    )
    if (!s) return
    const calm = still()
    const zone = { timeZone: 'Asia/Beirut' } as const
    const hour = new Intl.DateTimeFormat('en-GB', {
      ...zone,
      hour: '2-digit',
      minute: '2-digit',
    })
    // how the light falls at a moment: the way of the shadow, how strong, how low
    const light = (when: number) => {
      const [az, high] = sunAt(new Date(when))
      const up = Math.min(1, Math.max(0, (high + 0.015) / 0.16))
      // at night a lamp stands where the last sun was, dim
      const long = Math.min(5.2, 1 / Math.tan(Math.max(high, 0.19)))
      const tall = Math.min(cv.clientWidth, cv.clientHeight) * 0.052
      const day = [-Math.sin(az) * tall * long, Math.cos(az) * tall * long]
      const night = [tall * 1.5, tall * 1.9]
      return [
        night[0] + (day[0] - night[0]) * up,
        night[1] + (day[1] - night[1]) * up,
        0.35 + 0.65 * up,
        1 - Math.min(1, Math.max(0, high) / 0.75),
      ]
    }
    let now = light(Date.now())
    let shown = ''
    let pull: number | null = null
    let back: ReturnType<typeof setTimeout>
    const start = performance.now()
    const run = whileSeen(cv, (t) => {
      const real = Date.now()
      let when = real
      if (pull !== null) {
        // the mouse goes through the day, from before sunrise to after sunset
        const day = new Date(real)
        day.setUTCHours(4, 10, 0, 0)
        when = day.getTime() + pull * 11.1 * 36e5
      }
      const to = light(when)
      const k = calm ? 1 : 0.07
      now = now.map((v, i) => v + (to[i] - v) * k)
      const grown = calm ? 1 : 1 - (1 - Math.min(1, (t - start) / 2600)) ** 3
      s.draw(9, now[0] * grown, now[1] * grown, [now[2], now[3]])
      const text = hour.format(when)
      if (text !== shown && clock.current) {
        clock.current.textContent = shown = text
        // once the sun is down a lamp takes its place
        const up = sunAt(new Date(when))[1] > -0.012
        clock.current.nextElementSibling!.textContent = up
          ? 'by the sun'
          : 'by lamplight'
      }
      return (
        pull !== null ||
        grown < 1 ||
        to.some((v, i) => Math.abs(v - now[i]) > 0.02)
      )
    })
    const each = setInterval(run.wake, 20000)
    const size = () => {
      s.size()
      run.wake()
    }
    const el = cv.parentElement!
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const r = el.getBoundingClientRect()
      pull = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width))
      clearTimeout(back)
      back = setTimeout(() => (pull = null), 2600)
      run.wake()
    }
    const leave = () => {
      pull = null
      run.wake()
    }
    const mo = new MutationObserver(size)
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })
    size()
    addEventListener('resize', size)
    el.addEventListener('pointermove', move, { passive: true })
    el.addEventListener('pointerleave', leave)
    return () => {
      run.end()
      clearInterval(each)
      clearTimeout(back)
      mo.disconnect()
      removeEventListener('resize', size)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
      s.end()
    }
  }, [])
  return (
    <>
      <canvas ref={ref} className="cs-canvas" aria-hidden="true" />
      <Signed />
      <Title />
      <p className="cs-clock">
        <span ref={clock}>&nbsp;</span> in Beirut, <i>by the sun</i>
      </p>
      <More />
    </>
  )
}

// ---------------------------------------------------------------- 5. in balance
/** The four strokes hang by threads over their real centres of mass. They sway when touched, and come to rest. */
const HANG = [
  { at: [2284, 4001], long: 1 },
  { at: [718, 2660], long: 0.86 },
  { at: [PIECES[2].centre[0]], long: 0.64 },
  { at: [PIECES[3].centre[0]], long: 1.12 },
]
function Mobile() {
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = box.current!
    const calm = still()
    const parts = [...el.querySelectorAll<HTMLElement>('[data-piece]')]
    const threads = [...el.querySelectorAll<SVGLineElement>('line')]
    // aside, its speed, and the turn about its own thread
    const st = HANG.map(() => ({ u: 0, v: 0, a: 0, w: 0 }))
    const from = performance.now() + 250
    let [mx, my, px, py] = [-1e4, -1e4, -1e4, -1e4]
    const run = whileSeen(el, (now, dt) => {
      const k = el.clientWidth / SIGNATURE.wide
      const t = (now - from) / 1000
      let busy = t < 3.4
      const r = el.getBoundingClientRect()
      const [dx, dy] = [mx - px, my - py]
      ;[px, py] = [mx, my]
      HANG.forEach((q, i) => {
        const s = st[i]
        const e = calm
          ? 1
          : 1 - (1 - Math.min(1, Math.max(0, (t - i * 0.16) / 1.9))) ** 3
        const down = (1 - e) * -innerHeight * 0.8
        // the hand's wind, near a piece
        const p = PIECES[i].edge
        const [cx, cy] = [
          r.left + PIECES[i].centre[0] * k,
          r.top + PIECES[i].centre[1] * k,
        ]
        const wide =
          (Math.max(...p.map((a) => a[0])) - Math.min(...p.map((a) => a[0]))) *
          k *
          0.5
        const near = Math.max(
          0,
          1 - Math.hypot(Math.max(0, Math.abs(mx - cx) - wide), my - cy) / 110
        )
        if (near && Math.abs(dx) < 200) {
          s.v += dx * near * 2.2
          if (q.at.length === 1) s.w += (dx + dy) * near * 0.05
        }
        const breeze = calm ? 0 : Math.sin(now / 2300 + i * 2.1) * 1.1
        s.v += (-(s.u - breeze) * (5.2 / q.long) - s.v * 0.85) * dt
        s.u += s.v * dt
        s.w += (-s.a * 3.4 - s.w * 0.7) * dt
        s.a += s.w * dt
        const lift = (s.u * s.u) / 2600
        parts[i].style.transform =
          `translate3d(${s.u.toFixed(2)}px, ${(down - lift).toFixed(2)}px, 0) scaleX(${Math.cos(s.a).toFixed(4)})`
        threads
          .filter((l) => Number(l.dataset.of) === i)
          .forEach((l) => {
            l.setAttribute('x2', String(Number(l.dataset.x) + s.u / k))
            l.setAttribute(
              'y2',
              String(Number(l.dataset.y) + (down - lift) / k)
            )
          })
        if (Math.abs(s.u) + Math.abs(s.v) * 0.1 + Math.abs(s.a) > 0.02)
          busy = true
      })
      return calm ? false : busy
    })
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || calm) return
      ;[mx, my] = [e.clientX, e.clientY]
      run.wake()
    }
    const size = () => run.wake()
    addEventListener('pointermove', move, { passive: true })
    addEventListener('resize', size)
    return () => {
      run.end()
      removeEventListener('pointermove', move)
      removeEventListener('resize', size)
    }
  }, [])
  const view = `0 0 ${SIGNATURE.wide} ${SIGNATURE.high}`
  return (
    <>
      <div className="cs-mobile" ref={box}>
        <svg viewBox={view} aria-hidden="true">
          {HANG.flatMap((q, i) =>
            q.at.map((x) => {
              const y = topAt(PIECES[i].edge, x) + 14
              return (
                <line
                  key={`${i}-${x}`}
                  data-of={i}
                  data-x={x}
                  data-y={y}
                  x1={x}
                  y1={-9000}
                  x2={x}
                  y2={y}
                />
              )
            })
          )}
        </svg>
        {[0, 2, 3, 1].map((i) => (
          <div
            key={i}
            data-piece={i}
            style={{
              order: i,
              transformOrigin: `${(PIECES[i].centre[0] / SIGNATURE.wide) * 100}% 0`,
            }}
          >
            <svg viewBox={view} aria-hidden="true" className="cs-behind">
              <path d={PIECES[i].d} />
            </svg>
            <svg viewBox={view} aria-hidden="true">
              <path d={PIECES[i].d} />
            </svg>
          </div>
        ))}
      </div>
      <Signed />
      <Title />
      <More />
    </>
  )
}

// ---------------------------------------------------------------- 6. from the right side
/** Four bent strips, each at its own depth: they are my signature from one place only, and the page turns to it. */
function Wire() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const cv = ref.current!
    const g = cv.getContext('2d')!
    const calm = still()
    const from = performance.now()
    let [W, H, d] = [0, 0, 1]
    let [x, tx, y, ty] = [0, 0, 0, 0]
    let ink = '#fff'
    let ground = '#000'
    // each strip swings through the room behind the page
    const deep = [
      (u: number) => 900 * Math.sin(u * 2.1 + 0.4) + 500,
      (u: number) => -1100 * Math.sin(u * 1.7 + 0.9) - 200,
      (u: number) => 1500 + u * 900,
      (u: number) => -1700 + u * 1400,
    ]
    const strips = PIECES.map(({ rings }, i) =>
      rings.map((r) =>
        r.map(
          ([a, b]) =>
            [
              a - SIGNATURE.wide / 2,
              b - SIGNATURE.high / 2,
              deep[i](a / SIGNATURE.wide),
            ] as const
        )
      )
    )
    const draw = (turn: number, tip: number) => {
      const tall = W / H < 0.9
      const width = tall ? W * 0.86 : Math.min(W * 0.66, H * 1.18)
      const k = width / SIGNATURE.wide
      const [cx, cy] = [W / 2, H * (tall ? 0.4 : 0.43)]
      const [c, s, ct, st] = [
        Math.cos(turn),
        Math.sin(turn),
        Math.cos(tip),
        Math.sin(tip),
      ]
      g.setTransform(d, 0, 0, d, 0, 0)
      g.clearRect(0, 0, W, H)
      const far = 9000
      const turned = Math.min(1, Math.abs(turn) * 1.5)
      strips
        .map((rings) => {
          let z = 0
          const seen = rings.map((r) =>
            r.map(([a, b, e]) => {
              const x1 = a * c + e * s
              const z1 = e * c - a * s
              const y1 = b * ct - z1 * st
              // at rest there is no perspective: it is exactly as I wrote it
              const v = 1 + (far / (far + z1) - 1) * turned
              z += z1
              return [cx + x1 * k * v, cy + y1 * k * v] as const
            })
          )
          return { seen, z: z / rings.flat().length }
        })
        .sort((a, b) => b.z - a.z)
        .forEach(({ seen, z }) => {
          g.beginPath()
          for (const r of seen) {
            r.forEach(([a, b], i) => (i ? g.lineTo(a, b) : g.moveTo(a, b)))
            g.closePath()
          }
          // further back, a little nearer to the ground's colour, but only while it is turned
          const away = Math.min(46, Math.max(0, (z + 1200) / 60)) * turned
          g.fillStyle = `color-mix(in oklab, ${ink} ${(100 - away).toFixed(1)}%, ${ground})`
          g.fill('evenodd')
        })
    }
    const run = whileSeen(cv, (now) => {
      const t = calm ? 1 : Math.min(1, Math.max(0, (now - from - 350) / 3800))
      const e = 1 - (1 - t) ** 3.4
      x += (tx - x) * 0.05
      y += (ty - y) * 0.05
      const gone = Math.min(1, Math.max(0, scrollY / (H * 0.9)))
      draw((1 - e) * -1.32 + x * 0.42 + gone * 0.9, (1 - e) * 0.3 + y * 0.16)
      return t < 1 || Math.abs(tx - x) + Math.abs(ty - y) > 0.001 || gone > 0
    })
    const size = () => {
      const c = getComputedStyle(cv)
      ink = c.getPropertyValue('--ink').trim()
      ground = c.getPropertyValue('--bg').trim()
      ;[W, H, d] = [
        cv.clientWidth,
        cv.clientHeight,
        Math.min(2, devicePixelRatio),
      ]
      cv.width = W * d
      cv.height = H * d
      run.wake()
    }
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || calm) return
      // near the middle it holds still, so that the signature is read
      const q = (v: number) => Math.sign(v) * Math.max(0, Math.abs(v) - 0.12)
      tx = q((e.clientX / innerWidth) * 2 - 1)
      ty = q((e.clientY / innerHeight) * 2 - 1)
      run.wake()
    }
    const rest = () => {
      tx = ty = 0
      run.wake()
    }
    const mo = new MutationObserver(size)
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })
    size()
    const wake = () => run.wake()
    addEventListener('resize', size)
    addEventListener('scroll', wake, { passive: true })
    addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerleave', rest)
    return () => {
      run.end()
      mo.disconnect()
      removeEventListener('resize', size)
      removeEventListener('scroll', wake)
      removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', rest)
    }
  }, [])
  return (
    <>
      <canvas ref={ref} className="cs-canvas" aria-hidden="true" />
      <Signed />
      <Title />
      <More />
    </>
  )
}

// ---------------------------------------------------------------- flat and still
/** The signature, already there. */
const Still = ({ box = `0 0 ${SIGNATURE.wide} ${SIGNATURE.high}` }) => (
  <svg
    className="cs-still"
    viewBox={box}
    role="img"
    aria-label="Rami, signed in Arabic"
  >
    {SIGNATURE.strokes.map((s) => (
      <path key={s.d.slice(0, 12)} d={s.d} />
    ))}
  </svg>
)

const MOTTO = 'Engineering for society'
const Motto = () => <p className="cs-for">{MOTTO}</p>

/** My name in both scripts, one from the left and one from the right, on the same line. */
const Pair = () => (
  <div className="cs-pair">
    <h1 id="cs-h">
      {h.first} {h.last}
    </h1>
    {/* it stands on the line; its two dots hang under it, as they do in writing */}
    <Still box="0 0 4579 884" />
  </div>
)
const Both = () => (
  <>
    <Pair />
    <div className="cs-under">
      <Motto />
      <p className="cs-does">{h.sub}</p>
    </div>
    <More />
  </>
)

/**
 * Level lines round a drawing, evenly apart, until they fade: widths of one
 * stroke, laid on each other from the outside in. The motto is written on one of
 * them, in a gap in the line, as a map writes a height.
 */
function Levels({
  gap,
  last,
  hair,
  on,
  size,
  start = '50%',
  land,
  children,
}: {
  gap: number
  last: number
  hair: number
  /** the line the motto is written on */
  on: string
  size: number
  start?: string
  /** what is drawn, if the lines go round something simpler */
  land?: ReactNode
  children: ReactNode
}) {
  const id = useId()
  return (
    <>
      {Array.from({ length: last }, (_, i) => last - i).map((n) => (
        <g key={n} style={{ '--part': n / (last + 1) } as React.CSSProperties}>
          <g className="cs-level" strokeWidth={2 * gap * n}>
            {children}
          </g>
          <g className="cs-inside" strokeWidth={2 * (gap * n - hair)}>
            {children}
          </g>
        </g>
      ))}
      <g className="cs-land">{land ?? children}</g>
      <path id={id} d={on} fill="none" />
      {/* the gap first, then the words: a letter must not cut into the one before it */}
      {['cs-gap', 'cs-height'].map((c) => (
        <text key={c} className={c} fontSize={size} strokeWidth={gap * 0.8}>
          <textPath
            href={`#${id}`}
            startOffset={start}
            textAnchor={start === '0%' ? 'start' : 'middle'}
          >
            <tspan dy=".34em">{MOTTO}</tspan>
          </textPath>
        </text>
      ))}
    </>
  )
}
const Strokes = () =>
  SIGNATURE.strokes.map((s) => <path key={s.d.slice(0, 12)} d={s.d} />)

/** The signature as land on a map. */
const Rings = () => (
  <>
    <p className="v7-vh">Rami, signed in Arabic. {MOTTO}.</p>
    <svg
      className="cs-rings cs-wide"
      viewBox={`0 0 ${SIGNATURE.wide} ${SIGNATURE.high}`}
      aria-hidden="true"
    >
      <Levels
        gap={134}
        last={18}
        hair={6.4}
        size={126}
        on={level(134 * 4, 1, 1900, 4000)}
      >
        <Strokes />
      </Levels>
    </svg>
    <svg
      className="cs-rings cs-tall"
      viewBox={`0 0 ${SIGNATURE.wide} ${SIGNATURE.high}`}
      aria-hidden="true"
    >
      <Levels
        gap={270}
        last={11}
        hair={15}
        size={246}
        on={level(270 * 4, 1, 1960, 4600)}
      >
        <Strokes />
      </Levels>
    </svg>
    <Title />
    <More />
  </>
)

/** Both: my two names as land on a map (Rami's pick, 2026-12-30, without a line under them). */
const NAME = 0.2165 * SIGNATURE.wide
const Name = ({ y }: { y: number }) => (
  <text x={-0.045 * NAME} y={y} fontSize={NAME} className="cs-name">
    {h.first} {h.last}
  </text>
)
const BothRings = () => (
  <>
    <h1 id="cs-h" className="v7-vh">
      {h.first} {h.last}
    </h1>
    <p className="v7-vh">{MOTTO}.</p>
    <svg
      className="cs-rings cs-wide"
      viewBox="0 0 10064 986"
      aria-hidden="true"
    >
      <Levels
        gap={196}
        last={15}
        hair={9}
        size={178}
        start="0%"
        on={`M0 ${884 + 196 * 3}H4600`}
        land={
          <>
            <Name y={884} />
            <g transform="translate(5485 0)">
              <Strokes />
            </g>
          </>
        }
      >
        {/* round my name as one block, so that the lines stay calm */}
        <path d="M0 190H4540V884H0Z" />
        <g transform="translate(5485 0)">
          <Strokes />
          {/* no small pocket between the ي and its dots */}
          <path d="M420 380L1760 420V860L1387 960H895Z" />
        </g>
      </Levels>
    </svg>
    <svg
      className="cs-rings cs-tall"
      viewBox="0 0 4579 2520"
      aria-hidden="true"
    >
      <Levels
        gap={270}
        last={10}
        hair={15}
        size={262}
        start="0%"
        on={`M0 ${2520 + 270 * 3}H4579`}
        land={
          <>
            <Strokes />
            <Name y={2520} />
          </>
        }
      >
        <Strokes />
        <path d="M0 1826H4579V2520H0Z" />
      </Levels>
    </svg>
    <p className="cs-does">{h.sub}</p>
    <More />
  </>
)

/** A sheet as it comes off the press, before it is cut: the marks, my colours, and the signature. */
const Target = () => (
  <svg className="cs-target" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="6.5" />
    <path d="M12 0V24M0 12H24" />
  </svg>
)
const Marks = () => (
  <div className="cs-trim" aria-hidden="true">
    <i />
    <i />
    <i />
    <i />
    <Target />
    <Target />
    <Target />
    <div className="cs-inks">
      <b />
      <b />
      <b />
      <b />
      <b />
    </div>
  </div>
)
const Proof = () => (
  <>
    <Marks />
    <div className="cs-print">
      <Still />
      <Motto />
    </div>
    <Title />
    <More />
  </>
)
/** Both: my two names on the sheet; their line runs from mark to mark. */
const BothProof = () => (
  <>
    <Marks />
    <Pair />
    <Motto />
    <p className="cs-does">{h.sub}</p>
    <More />
  </>
)

const ALL: Record<CalmKind, () => ReactNode> = {
  both: Both,
  rings: Rings,
  proof: Proof,
  bothproof: BothProof,
  bothrings: BothRings,
  paper: Paper,
  line: Line,
  sheet: Sheet,
  sun: Sun,
  mobile: Mobile,
  wire: Wire,
}

export function Calm({ kind }: { kind: CalmKind }) {
  const One = ALL[kind]
  return (
    <section id="top" className="cs" data-kind={kind} aria-labelledby="cs-h">
      <One />
    </section>
  )
}

/** The line of "one line" goes on: down the margin past every part, into the card at the end. */
export function Thread() {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current!
    const page = el.parentElement!
    const first = page.querySelector<HTMLElement>('.cs-on')!
    const card = page.querySelector<HTMLElement>('#sign-off')!
    let raf = 0
    const step = () => {
      raf = 0
      const top = page.getBoundingClientRect().top
      const a = first.getBoundingClientRect().bottom - top
      const b = card.getBoundingClientRect().top - top + 90
      el.style.top = `${a}px`
      el.style.height = `${b - a}px`
      const on = still()
        ? 1
        : Math.min(1, Math.max(0, (innerHeight * 0.72 - (a + top)) / (b - a)))
      el.style.setProperty('--on', on.toFixed(4))
    }
    const ask = () => {
      if (!raf) raf = requestAnimationFrame(step)
    }
    const ro = new ResizeObserver(ask)
    ro.observe(page)
    addEventListener('scroll', ask, { passive: true })
    ask()
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      removeEventListener('scroll', ask)
    }
  }, [])
  return <i ref={ref} className="cs-thread" aria-hidden="true" />
}
