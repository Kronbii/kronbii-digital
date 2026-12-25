'use client'

import { useEffect, useRef } from 'react'

import { still, whenSeen } from '../arrive'
import { RA } from '../emblem'
import { Go } from '../go'

import type { HeroCopy } from '.'
import { ARABIC, STROKE } from './letters'

import './archer.css'

/*
 * Archer: Rami is Arabic for archer. رامي is written across the whole screen,
 * and the stroke that Arabic lets a writer stretch between two letters is
 * stretched into a bowstring, with my emblem, the archer's bird, sitting on it.
 *
 * Move across the string and it comes with you; pull it far enough and it lets
 * go, sings, and sends the bird off. It draws itself once when it is first seen.
 *
 * The string is a real plucked one: its shape is the sum of the first twelve
 * ways a string held at both ends can move, each with its own pitch and its own
 * dying away. Green and amber part where it bends, by how far it bends.
 */

/** the letters' size, as a share of a thousand */
const K = 0.32
const THICK = STROKE * K
const MODES = 12
/** how far it can be pulled down before it lets go, and up */
const DOWN = 150
const UP = -76
const TOP = 340
const FOOT = 178

/** Where the letters stand when the word is `wide`: written from the right. */
function layout(wide: number) {
  const { reh, alef, meem, yeh } = ARABIC
  const start = wide + 85 * K
  const xReh = start - reh.w * K
  const xAlef = xReh - alef.w * K
  const xMeem = xAlef - meem.w * K
  const xYeh = -65 * K
  return { xReh, xAlef, xMeem, xYeh, from: xYeh + yeh.w * K - 1, to: xMeem + 1 }
}

const soft = (u: number) => {
  const v = Math.min(1, u / 0.07)
  return v * v * (3 - 2 * v)
}

function Bow({ wide, className }: { wide: number; className: string }) {
  const root = useRef<SVGSVGElement>(null)
  const at = layout(wide)

  useEffect(() => {
    const svg = root.current!
    if (!svg.getClientRects().length) return
    const { from, to } = layout(wide)
    const q = (s: string) => svg.querySelector<SVGElement>(s)!
    const paths = [q('.g'), q('.m'), q('.s')]
    const bird = q('.hr-bow-bird')
    const quiet = still()
    /** how strongly each way of moving is excited */
    const amp = new Float32Array(MODES)
    let held = false
    let pull = 0
    let where = 0.5
    let t0 = 0
    let raf = 0
    let last = 0
    /** the bird: on the string, or this far into its flight, in seconds */
    let flight = -1
    let speed = 0

    const excite = (h: number, p: number) => {
      for (let n = 1; n <= MODES; n++)
        amp[n - 1] =
          ((2 * h) / (n * n * Math.PI * Math.PI * p * (1 - p))) *
          Math.sin(n * Math.PI * p)
    }
    const bend = (u: number, t: number) => {
      let y = 0
      for (let n = 1; n <= MODES; n++)
        y +=
          amp[n - 1] *
          Math.sin(n * Math.PI * u) *
          (t < 0 ? 1 : Math.cos(n * 23 * t) * Math.exp(-(1.5 + n * 0.55) * t))
      return y * soft(u) * soft(1 - u)
    }
    const N = 90
    const draw = (t: number) => {
      const ys = Array.from({ length: N + 1 }, (_, i) => bend(i / N, t))
      const line = (gain: number) => {
        let top = ''
        let foot = ''
        for (let i = 0; i <= N; i++) {
          const x = (from + ((to - from) * i) / N).toFixed(1)
          const y = ys[i] * gain
          top += `${i ? 'L' : 'M'}${x} ${(y - THICK).toFixed(1)}`
          foot = `L${x} ${y.toFixed(1)}${foot}`
        }
        return `${top}${foot}Z`
      }
      paths[0].setAttribute('d', line(1.075))
      paths[1].setAttribute('d', line(0.925))
      paths[2].setAttribute('d', line(1))
      return Math.max(...ys.map(Math.abs))
    }
    const place = (x: number, y: number, deg: number, seen = 1) => {
      bird.setAttribute(
        'transform',
        `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${deg.toFixed(1)})`
      )
      bird.style.opacity = String(seen)
    }
    /** the bird follows the string where it sits, and leans with it */
    const mid = (t: number) => {
      const x = (from + to) / 2
      const lean =
        ((bend(0.53, t) - bend(0.47, t)) / ((to - from) * 0.06)) * 57.3
      place(x, bend(0.5, t) - THICK, lean)
    }

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const t = held ? -1 : (now - t0) / 1000
      const most = draw(t)
      let busy = held || most > 0.25
      if (flight < 0) mid(t)
      else {
        flight += dt
        const x = (from + to) / 2
        if (flight < 0.85) {
          // away: straight up, and gone
          const y = -THICK - speed * flight
          place(x, y, 0, y < -TOP - 260 ? 0 : 1)
        } else if (flight < 2.25) {
          // and back: in from the side, round, and down onto the string
          const u = Math.min(1, (flight - 0.85) / 1.4)
          const e = 1 - (1 - u) ** 3
          const p = [
            [wide + 90, -250],
            [x + 330, -150],
            [x - 6, 44],
            [x, -THICK],
          ]
          const b = (i: 0 | 1) =>
            (1 - e) ** 3 * p[0][i] +
            3 * (1 - e) ** 2 * e * p[1][i] +
            3 * (1 - e) * e * e * p[2][i] +
            e ** 3 * p[3][i]
          const d = (i: 0 | 1) =>
            3 * (1 - e) ** 2 * (p[1][i] - p[0][i]) +
            6 * (1 - e) * e * (p[2][i] - p[1][i]) +
            3 * e * e * (p[3][i] - p[2][i])
          let deg = (Math.atan2(d(1), d(0)) * 180) / Math.PI + 90
          if (deg > 180) deg -= 360
          place(b(0), b(1), deg)
        } else {
          flight = -1
          excite(13, 0.5)
          t0 = now
        }
        busy = true
      }
      raf = busy ? requestAnimationFrame(frame) : 0
      if (!busy) {
        amp.fill(0)
        draw(-1)
        mid(-1)
      }
    }
    const wake = () => {
      if (raf) return
      last = performance.now()
      raf = requestAnimationFrame(frame)
    }
    const hold = (h: number, p: number) => {
      held = true
      pull = Math.max(UP, Math.min(DOWN, h))
      where = Math.max(0.07, Math.min(0.93, p))
      excite(pull, where)
      wake()
    }
    const loose = () => {
      if (!held) return
      held = false
      t0 = performance.now()
      if (flight < 0 && pull > 55) {
        flight = 0
        speed = 420 + pull * 6
      }
      wake()
    }

    draw(-1)
    mid(-1)
    if (quiet) return

    // it draws itself, once
    let timer = 0
    let own = 0
    const unseen = whenSeen(svg, () => {
      timer = window.setTimeout(() => {
        const start = performance.now()
        const draws = (now: number) => {
          const u = Math.min(1, (now - start) / 820)
          hold(118 * (1 - (1 - u) ** 2.4), 0.5)
          if (u < 1) own = requestAnimationFrame(draws)
          else {
            own = 0
            loose()
          }
        }
        own = requestAnimationFrame(draws)
      }, 900)
    })

    /** the pointer, in the drawing's own units */
    const spot = (e: PointerEvent) => {
      const r = svg.getBoundingClientRect()
      const k = wide / r.width
      return {
        y: (e.clientY - r.top) * k - TOP + THICK / 2,
        u: ((e.clientX - r.left) * k - from) / (to - from),
      }
    }
    let before: number | null = null
    const move = (e: PointerEvent) => {
      if (own || (e.pointerType !== 'mouse' && !held)) return
      const { y, u } = spot(e)
      const on = u > 0.03 && u < 0.97
      if (held) {
        if (!on || y > DOWN + 14 || y < UP - 10) loose()
        else hold(y, u)
      } else if (
        on &&
        before !== null &&
        (Math.abs(y) < 12 || before < 0 !== y < 0) &&
        Math.abs(y) < 90
      )
        hold(y, u)
      before = y
    }
    const down = (e: PointerEvent) => {
      if (own || e.pointerType === 'mouse') return
      const { y, u } = spot(e)
      hold(y, u)
      ;(e.target as Element).setPointerCapture?.(e.pointerId)
    }
    // a tap is a pull too
    const up = () => {
      if (held && Math.abs(pull) < 40) excite((pull = 90), where)
      loose()
    }
    const away = () => {
      before = null
      loose()
    }
    const band = q('.hr-bow-band')
    svg.addEventListener('pointermove', move)
    svg.addEventListener('pointerleave', away)
    band.addEventListener('pointerdown', down as EventListener)
    svg.addEventListener('pointerup', up)
    svg.addEventListener('pointercancel', away)
    return () => {
      unseen()
      clearTimeout(timer)
      cancelAnimationFrame(own)
      cancelAnimationFrame(raf)
      svg.removeEventListener('pointermove', move)
      svg.removeEventListener('pointerleave', away)
      band.removeEventListener('pointerdown', down as EventListener)
      svg.removeEventListener('pointerup', up)
      svg.removeEventListener('pointercancel', away)
    }
  }, [wide])

  const rest = `M${at.from} ${-THICK}H${at.to}V0H${at.from}Z`
  const glyph = (d: string, x: number) => (
    <path d={d} transform={`translate(${x} 0) scale(${K})`} />
  )
  return (
    <svg
      ref={root}
      className={`hr-bow ${className}`}
      viewBox={`0 ${-TOP} ${wide} ${TOP + FOOT}`}
      aria-hidden="true"
      focusable="false"
    >
      <path className="g" d={rest} />
      <path className="m" d={rest} />
      <path className="s" d={rest} />
      {glyph(ARABIC.reh.d, at.xReh)}
      {glyph(ARABIC.alef.d, at.xAlef)}
      {glyph(ARABIC.meem.d, at.xMeem)}
      {glyph(ARABIC.yeh.d, at.xYeh)}
      <g
        className="hr-bow-bird"
        transform={`translate(${(at.from + at.to) / 2} ${-THICK})`}
      >
        {/* standing on its tail, its beak up */}
        <g transform="translate(-86 22) scale(1.6) rotate(-90)">
          {RA.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
      </g>
      <rect
        className="hr-bow-band"
        x={at.from}
        y={-THICK - 50}
        width={at.to - at.from}
        height={THICK + 120}
      />
    </svg>
  )
}

export function Archer({ copy: c }: { copy: HeroCopy }) {
  return (
    <section id="top" className="hr-archer" aria-labelledby="hr-name">
      <Bow wide={1360} className="hr-bow-wide" />
      <Bow wide={1010} className="hr-bow-slim" />
      <div className="hr-archer-foot">
        <h1 id="hr-name">
          {c.first} {c.last}
        </h1>
        <div>
          <p>{c.sub}</p>
          <p className="hr-archer-hint">
            <span lang="ar" dir="rtl">
              رامي
            </span>
            , Rami, is Arabic for archer. Pull the string.
          </p>
        </div>
        <Go href={c.go.href} kind="main">
          {c.go.label}
        </Go>
      </div>
    </section>
  )
}
