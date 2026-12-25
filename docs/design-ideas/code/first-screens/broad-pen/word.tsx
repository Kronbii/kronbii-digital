'use client'

import { useEffect, useRef } from 'react'

import { still } from '../arrive'

import { RAMI, type Written } from './rami'

import './word.css'

/*
 * رامي, written with a broad pen. The page holds its finished outline; the
 * first time it is seen a small script writes it: the pen's edge is dragged
 * along each stroke, right to left, slower where the stroke turns, and the last
 * one runs back under the word and off like an arrow. Then the canvas goes and
 * the outline is left, so nothing runs at rest.
 */

const STEPS = 40
type Edge = [ax: number, ay: number, bx: number, by: number]

/** A smooth line through a stroke's points (centripetal Catmull-Rom), as the pen's two ends along it. */
function sweep(stroke: Written['strokes'][number]) {
  const p = stroke as number[][]
  const past = (a: number[], b: number[]) => a.map((v, i) => 2 * v - b[i])
  const q = [past(p[0], p[1]), ...p, past(p[p.length - 1], p[p.length - 2])]
  const far = (a: number[], b: number[]) =>
    Math.max(Math.hypot(a[0] - b[0], a[1] - b[1]) ** 0.5, 1e-3)
  const mix = (a: number[], b: number[], ta: number, tb: number, t: number) =>
    a.map((v, i) => (v * (tb - t) + b[i] * (t - ta)) / (tb - ta))
  const at: number[][] = []
  for (let i = 1; i < p.length; i++) {
    const [a, b, c, d] = q.slice(i - 1, i + 3)
    const t1 = far(a, b)
    const t2 = t1 + far(b, c)
    const t3 = t2 + far(c, d)
    for (let k = 0; k < STEPS + (i === p.length - 1 ? 1 : 0); k++) {
      const t = t1 + ((t2 - t1) * k) / STEPS
      const m = mix(b, c, t1, t2, t)
      at.push(
        mix(
          mix(mix(a, b, 0, t1, t), m, 0, t2, t),
          mix(m, mix(c, d, t2, t3, t), t1, t3, t),
          t1,
          t2,
          t
        )
      )
    }
  }
  const edges = at.map(([x, y, w, deg]): Edge => {
    const r = (deg * Math.PI) / 180
    const u = (Math.cos(r) * w) / 2
    const v = (-Math.sin(r) * w) / 2
    return [x - u, y - v, x + u, y + v]
  })
  // when the pen gets to each point: slower the harder it turns
  const when = [0]
  for (let i = 1; i < at.length; i++) {
    const [x, y] = at[i - 1]
    const [x1, y1] = at[i]
    const [x2, y2] = at[Math.min(i + 4, at.length - 1)]
    const [x0, y0] = at[Math.max(i - 5, 0)]
    const turn = Math.abs(
      Math.atan2(
        (x1 - x0) * (y2 - y1) - (y1 - y0) * (x2 - x1),
        (x1 - x0) * (x2 - x1) + (y1 - y0) * (y2 - y1)
      )
    )
    const long = Math.hypot(x1 - x, y1 - y)
    when.push(when[i - 1] + long * 0.34 + Math.min(turn, 0.5) * 9)
  }
  return { edges, when }
}

/** Writes it on a canvas over the outline; `done` once the last dot is down. */
function write(el: HTMLElement, w: Written, wait: number, done: () => void) {
  const svg = el.querySelector('svg')!
  const [x, y, wide] = w.box.split(' ').map(Number)
  const r = svg.getBoundingClientRect()
  const dpr = Math.min(devicePixelRatio || 1, 2)
  const c = document.createElement('canvas')
  c.width = Math.round(r.width * dpr)
  c.height = Math.round(r.height * dpr)
  const g = c.getContext('2d')!
  const k = c.width / wide
  g.setTransform(k, 0, 0, k, -x * k, -y * k)
  el.append(c)
  const [ink, dot] = [...svg.querySelectorAll('path')].map(
    (p) => getComputedStyle(p).fill
  )
  // each stroke starts a moment after the one before it; a dot is one press
  let clock = wait
  const strokes = w.strokes.map((s, i) => {
    const isDot = i >= w.strokes.length - 2
    const { edges, when } = sweep(s)
    const whole = when[when.length - 1]
    const takes = isDot ? 90 : 260 + whole * 0.92
    const from = clock
    clock += takes + (isDot ? 130 : 110)
    return { edges, when, whole, takes, from, at: 0, fill: isDot ? dot : ink }
  })
  let raf = 0
  let t0 = 0
  const frame = (now: number) => {
    t0 ||= now
    const t = now - t0
    for (const s of strokes) {
      if (t < s.from || s.at >= s.edges.length - 1) continue
      const u = Math.min(1, (t - s.from) / s.takes)
      const gone = s.whole * (1 - (1 - u) ** 1.7)
      let to = s.at
      while (to < s.edges.length - 1 && s.when[to] < gone) to++
      if (u === 1) to = s.edges.length - 1
      g.fillStyle = s.fill
      // two steps back, so no seam shows between one frame's ink and the next
      for (let i = Math.max(0, s.at - 2); i < to; i++) {
        const [ax, ay, bx, by] = s.edges[i]
        const [cx, cy, dx, dy] = s.edges[Math.min(i + 2, s.edges.length - 1)]
        g.beginPath()
        g.moveTo(ax, ay)
        g.lineTo(bx, by)
        g.lineTo(dx, dy)
        g.lineTo(cx, cy)
        g.fill()
      }
      s.at = to
    }
    if (t < clock) raf = requestAnimationFrame(frame)
    else done()
  }
  raf = requestAnimationFrame(frame)
  return () => {
    cancelAnimationFrame(raf)
    c.remove()
  }
}

export function Word({
  shape,
  className = '',
  wait = 200,
}: {
  shape: keyof typeof RAMI
  className?: string
  /** milliseconds before the pen comes down */
  wait?: number
}) {
  const root = useRef<HTMLDivElement>(null)
  const w = RAMI[shape]
  useEffect(() => {
    const el = root.current!
    const shown = () => {
      el.dataset.done = ''
    }
    if (still() || !el.getClientRects().length) return shown()
    delete el.dataset.done
    const stop = write(el, w, wait, () => {
      shown()
      requestAnimationFrame(() => stop())
    })
    return () => {
      stop()
      shown()
    }
  }, [w, wait])
  return (
    <div
      ref={root}
      className={`hr-word ${className}`}
      role="img"
      aria-label="Rami, written in Arabic"
    >
      <svg viewBox={w.box} aria-hidden="true" focusable="false">
        <path d={w.d} />
        <path className="hr-word-dots" d={w.dots} />
      </svg>
    </div>
  )
}
