'use client'

import { useEffect, useRef } from 'react'

import { useRun } from './use-run'

/*
 * A turntable: an object rendered from 32 angles, turned by the visitor. A
 * mouse moving across it turns it with the pointer; a finger drags it round;
 * left alone it turns slowly by itself while it is shown and on screen.
 *
 * The angles are drawn on a canvas, and only once each is decoded: swapping
 * an <img>'s source flashes blank whenever the next frame isn't decoded yet,
 * which made the turn stutter now and then. Until every angle is ready the
 * first one shows as a plain image and nothing turns. With reduced motion it
 * holds still (the pointer and a finger still turn it).
 */

export function Turntable({
  base,
  count,
  ext,
  alt,
  hint,
}: {
  base: string
  count: number
  ext: string
  alt: string
  hint: string
}) {
  const root = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const { on, still } = useRun(root, '200px')
  const src = (i: number) => `${base}${String(i).padStart(3, '0')}${ext}`

  useEffect(() => {
    const el = root.current
    const cv = canvas.current
    if (!el || !cv || !on) return
    const ctx = cv.getContext('2d')
    if (!ctx) return
    const frame = el.closest('.vn-gal-slide')
    const shown = () => !frame || frame.hasAttribute('data-on')

    let alive = true
    let ready = false
    let at = 0
    let drawn = -1
    const imgs: HTMLImageElement[] = []

    const fit = () => {
      const b = el.getBoundingClientRect()
      const dpr = Math.min(2, devicePixelRatio || 1)
      cv.width = Math.round(b.width * dpr)
      cv.height = Math.round(b.height * dpr)
      drawn = -1
      if (ready) draw(at)
    }
    const draw = (n: number) => {
      const im = imgs[n]
      if (!im || !im.naturalWidth || n === drawn) return
      const s = Math.min(
        cv.width / im.naturalWidth,
        cv.height / im.naturalHeight
      )
      const w = im.naturalWidth * s
      const h = im.naturalHeight * s
      ctx.clearRect(0, 0, cv.width, cv.height)
      ctx.drawImage(im, (cv.width - w) / 2, (cv.height - h) / 2, w, h)
      drawn = n
    }
    const set = (i: number) => {
      at = ((Math.round(i) % count) + count) % count
      if (ready) draw(at)
    }

    // load and decode every angle, then show the canvas in place of the still
    Promise.all(
      Array.from({ length: count }, (_, i) => {
        const im = new Image()
        im.decoding = 'async'
        im.src = src(i)
        imgs[i] = im
        return im.decode().catch(() => undefined)
      })
    ).then(() => {
      if (!alive) return
      ready = true
      fit()
      el.setAttribute('data-ready', '')
    })

    const ro = new ResizeObserver(fit)
    ro.observe(el)

    let held = 0
    let drag: { x: number; at: number } | null = null
    const move = (e: PointerEvent) => {
      const b = el.getBoundingClientRect()
      if (drag) {
        set(drag.at - ((e.clientX - drag.x) / b.width) * count * 1.2)
        held = performance.now() + 4000
      } else if (e.pointerType === 'mouse') {
        set(((e.clientX - b.left) / b.width) * (count - 1))
        held = performance.now() + 1500
      }
    }
    const down = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') return
      drag = { x: e.clientX, at }
    }
    const up = (e: PointerEvent) => {
      // a drag here turns the object; it is not a swipe to the next picture
      if (drag && Math.abs(e.clientX - drag.x) > 8) e.stopPropagation()
      drag = null
    }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerdown', down)
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', up)

    let raf = 0
    let last = performance.now()
    let acc = 0
    const tick = (now: number) => {
      const dt = now - last
      last = now
      if (ready && !still && shown() && now > held && !drag) {
        acc += dt
        // one angle every 110 ms: a full turn in about 3.5 seconds
        if (acc > 110) {
          acc %= 110
          set(at + 1)
        }
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      alive = false
      cancelAnimationFrame(raf)
      ro.disconnect()
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerdown', down)
      el.removeEventListener('pointerup', up)
      el.removeEventListener('pointercancel', up)
    }
    // src is derived from base/ext/count
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [on, still, base, count, ext])

  return (
    <div ref={root} className="vn-turn" role="img" aria-label={alt}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src(0)} alt="" decoding="async" draggable={false} />
      <canvas ref={canvas} aria-hidden="true" />
      <span className="vn-scene-tag vn-turn-hint" aria-hidden="true">
        <svg viewBox="0 0 16 16">
          <path d="M3 8a5 5 0 0 1 9-3M13 8a5 5 0 0 1-9 3M12 2v3H9M4 14v-3h3" />
        </svg>
        {hint}
      </span>
    </div>
  )
}
