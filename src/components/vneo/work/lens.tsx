'use client'

import { useEffect, useRef, useState } from 'react'

import { finePointer, useRun } from './use-run'

/*
 * CNRS-L, through a lens (one frame of the chapter's gallery, filling it):
 * a real 50 cm satellite picture, resting in the
 * site's Sage duotone, and a lens that shows the same ground through my
 * super-resolution model, sharp and in colour, its rim fringed green and
 * amber. A mouse carries the lens; a finger taps where to look; left alone
 * it drifts slowly over the picture while it is on screen. A survey grid and
 * a scale bar sit over it, for the surveying side of the work. Two scenes:
 * North Carolina after Hurricane Helene, and Los Angeles after the January
 * 2025 fires.
 *
 * The glass is a round window with the sharp picture behind it, and it moves by
 * transform alone: the window one way, the picture the other, so the graphics
 * chip slides two finished pictures. As a clip path it repainted both of them
 * on every frame it drifted, the slowest thing on the page (2026-12-22).
 */

export interface LensScene {
  id: string
  label: string
  input: string
  output: string
  alt: string
}

const SCENES: LensScene[] = [
  {
    id: 'helene',
    label: 'North Carolina, after Hurricane Helene',
    input: '/images/authority/aerial-super-resolution/lens-helene-in.webp',
    output: '/images/authority/aerial-super-resolution/lens-helene-out.webp',
    alt: 'Mobile homes and a road in North Carolina after Hurricane Helene, from a 50 cm satellite picture; inside the lens, the same ground at 20 cm through my model.',
  },
  {
    id: 'fires',
    label: 'Los Angeles, after the 2025 fires',
    input: '/images/authority/aerial-super-resolution/lens-fires-in.webp',
    output: '/images/authority/aerial-super-resolution/lens-fires-out.webp',
    alt: 'A tiled roof in Los Angeles after the January 2025 fires, from a 50 cm satellite picture; inside the lens, the same ground at 20 cm through my model.',
  },
]

/* each tile is 336 pixels of 20 cm ground: 67.2 m across, so 10 m is this share of its width */
const TEN_M = 10 / 67.2

export function Lens({
  inLabel,
  outLabel,
  hint,
  scene: only,
  quiet,
}: {
  inLabel: string
  outLabel: string
  hint: { mouse: string; touch: string }
  /** one picture pair instead of the two default ones (no picker then) */
  scene?: LensScene
  /** no survey grid, no scale bar, no hint: the lens and its two labels only */
  quiet?: boolean
}) {
  const root = useRef<HTMLDivElement>(null)
  const [at, setAt] = useState(0)
  const [touch, setTouch] = useState(false)
  const { on, still } = useRun(root)
  const scenes = only ? [only] : SCENES
  const scene = scenes[at] ?? scenes[0]

  useEffect(() => setTouch(!finePointer()), [])

  // the lens: follows a mouse a beat behind, goes where a finger taps, and drifts when left alone
  useEffect(() => {
    const el = root.current
    const glass = el?.querySelector<HTMLElement>('.vn-lens-glass')
    const see = el?.querySelector<HTMLElement>('.vn-lens-see')
    const ring = el?.querySelector<HTMLElement>('.vn-lens-ring')
    if (!el || !glass || !see || !ring) return
    let w = 0
    let h = 0
    let r = 0
    // where it is and where it is going, as shares of the picture
    const now = { x: 0.62, y: 0.48 }
    const goal = { ...now }
    const draw = () => {
      const x = now.x * w - r
      const y = now.y * h - r
      glass.style.transform =
        ring.style.transform = `translate3d(${x}px, ${y}px, 0)`
      see.style.transform = `translate3d(${-x}px, ${-y}px, 0)`
    }
    const fit = () => {
      w = el.clientWidth
      h = el.clientHeight
      r = ring.offsetWidth / 2
      see.style.width = `${w}px`
      see.style.height = `${h}px`
      draw()
    }
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    fit()
    if (!on) return () => ro.disconnect()

    const aim = (e: PointerEvent) => {
      const b = el.getBoundingClientRect()
      goal.x = (e.clientX - b.left) / b.width
      goal.y = (e.clientY - b.top) / b.height
      if (still) {
        Object.assign(now, goal)
        draw()
      }
    }
    let held = 0 // until when the visitor's own placing holds
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      aim(e)
      held = Infinity
    }
    const leave = () => {
      held = performance.now() + 2500
    }
    const tap = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') return
      aim(e)
      held = performance.now() + 6000
    }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    el.addEventListener('pointerdown', tap)

    // left alone: a slow figure of eight over the picture
    let raf = 0
    let t0 = performance.now()
    let last = t0
    let wasHeld = false
    const frame = el.closest('.vn-gal-slide')
    const drift = (t: number) => {
      raf = requestAnimationFrame(drift)
      const dt = Math.min(0.05, (t - last) / 1000)
      last = t
      if (frame && !frame.hasAttribute('data-on')) return
      if (t < held) wasHeld = true
      else {
        if (wasHeld) {
          t0 = t
          wasHeld = false
        }
        const s = (t - t0) / 1000
        goal.x = 0.5 + 0.26 * Math.sin(s * 0.31 + 0.5)
        goal.y = 0.5 + 0.22 * Math.sin(s * 0.62)
      }
      const k = 1 - Math.exp(-dt * 7)
      now.x += (goal.x - now.x) * k
      now.y += (goal.y - now.y) * k
      draw()
    }
    if (!still) raf = requestAnimationFrame(drift)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
      el.removeEventListener('pointerdown', tap)
    }
  }, [on, still])

  return (
    <div className="vn-lens-wrap">
      <div ref={root} className="vn-lens" role="img" aria-label={scene.alt}>
        {scenes.map((s, i) => (
          <div
            key={s.id}
            className="vn-lens-pair"
            data-on={i === at ? '' : undefined}
            aria-hidden="true"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="vn-lens-in"
              src={s.input}
              alt=""
              loading="lazy"
              decoding="async"
            />
          </div>
        ))}
        {quiet ? null : (
          <svg
            className="vn-lens-grid"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {[20, 40, 60, 80].map((v) => (
              <g key={v}>
                <line x1={v} x2={v} y1="0" y2="100" />
                <line y1={v} y2={v} x1="0" x2="100" />
              </g>
            ))}
          </svg>
        )}
        <span className="vn-lens-glass" aria-hidden="true">
          <span className="vn-lens-see">
            {scenes.map((s, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={s.id}
                data-on={i === at ? '' : undefined}
                src={s.output}
                alt=""
                loading="lazy"
                decoding="async"
              />
            ))}
          </span>
        </span>
        <span className="vn-lens-ring" aria-hidden="true">
          <i />
          <b>{outLabel}</b>
        </span>
        <span className="vn-scene-tag vn-lens-tag" aria-hidden="true">
          {inLabel}
        </span>
        {quiet ? null : (
          <span
            className="vn-lens-scale"
            style={{ width: `${TEN_M * 100}%` }}
            aria-hidden="true"
          >
            10 m
          </span>
        )}
      </div>
      {quiet ? null : (
        <div className="vn-lens-bar">
          <span className="vn-scene-tag vn-lens-hint">
            {touch ? hint.touch : hint.mouse}
          </span>
          <span className="vn-lens-pick" role="group" aria-label="Picture">
            {scenes.length > 1
              ? scenes.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-pressed={i === at}
                    onClick={() => setAt(i)}
                  >
                    {s.label}
                  </button>
                ))
              : null}
          </span>
        </div>
      )}
    </div>
  )
}
