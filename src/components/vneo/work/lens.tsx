'use client'

import { gsap } from 'gsap'
import { useEffect, useRef, useState } from 'react'

import { B } from '@/components/v7/tempo'

import { finePointer, useRun } from './use-run'

/*
 * CNRS-L, through a lens (one frame of the chapter's gallery, filling it):
 * a real 50 cm satellite picture, resting in the
 * site's Sage duotone, and a lens that shows the same ground through my
 * super-resolution model, sharp and in colour, its rim fringed green and
 * magenta. A mouse carries the lens; a finger taps where to look; left alone
 * it drifts slowly over the picture while it is on screen. A survey grid and
 * a scale bar sit over it, for the surveying side of the work. Two scenes:
 * North Carolina after Hurricane Helene, and Los Angeles after the January
 * 2025 fires.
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
    if (!el) return
    const b = () => el.getBoundingClientRect()
    const place = (nx: number, ny: number, now?: boolean) => {
      const r = b()
      if (now) {
        xTo(nx * r.width, nx * r.width)
        yTo(ny * r.height, ny * r.height)
      } else {
        xTo(nx * r.width)
        yTo(ny * r.height)
      }
    }
    const xTo = gsap.quickTo(el, '--lx', {
      duration: still ? 0.001 : 0.9 * B,
      ease: 'power3.out',
    })
    const yTo = gsap.quickTo(el, '--ly', {
      duration: still ? 0.001 : 0.9 * B,
      ease: 'power3.out',
    })
    const vTo = gsap.quickTo(el, '--lv', {
      duration: 0.6 * B,
      ease: 'power2.out',
    })
    place(0.62, 0.48, true)
    if (!on) return

    let held = 0 // until when the visitor's own placing holds
    let last = { x: 0, y: 0, t: 0 }
    let calm = 0
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const r = b()
      place((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height)
      held = Infinity
      // a fast pointer disperses the rim into its two colours
      if (!still && last.t) {
        const dt = Math.max(8, e.timeStamp - last.t)
        vTo(
          Math.min(
            6,
            (Math.hypot(e.clientX - last.x, e.clientY - last.y) / dt) * 3
          )
        )
        window.clearTimeout(calm)
        calm = window.setTimeout(() => vTo(0), 90)
      }
      last = { x: e.clientX, y: e.clientY, t: e.timeStamp }
    }
    const leave = () => {
      held = performance.now() + 2500
      last = { x: 0, y: 0, t: 0 }
    }
    const tap = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') return
      const r = b()
      place((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height)
      held = performance.now() + 6000
    }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    el.addEventListener('pointerdown', tap)

    // left alone: a slow figure of eight over the picture
    let raf = 0
    let t0 = performance.now()
    let wasHeld = false
    const frame = el.closest('.vn-gal-slide')
    const drift = (now: number) => {
      if (frame && !frame.hasAttribute('data-on')) {
        raf = requestAnimationFrame(drift)
        return
      }
      if (now < held) wasHeld = true
      else {
        if (wasHeld) {
          t0 = now
          wasHeld = false
        }
        const t = (now - t0) / 1000
        place(
          0.5 + 0.26 * Math.sin(t * 0.31 + 0.5),
          0.5 + 0.22 * Math.sin(t * 0.62)
        )
      }
      raf = requestAnimationFrame(drift)
    }
    if (!still) raf = requestAnimationFrame(drift)
    return () => {
      cancelAnimationFrame(raf)
      window.clearTimeout(calm)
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
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="vn-lens-out"
              src={s.output}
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
