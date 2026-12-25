'use client'

import { useEffect, useRef, useState } from 'react'

import { clearLine } from '../line'
import { turner, type TurnMessage } from './turn-draw'
import { useRun } from './use-run'

/*
 * A turntable: an object rendered from 32 angles, turned by the visitor. A
 * mouse moving across it turns it with the pointer; a finger drags it round;
 * left alone it turns slowly by itself while it is on screen.
 *
 * The angles are drawn on a canvas (turn-draw.ts), away from the page's own
 * thread, so scrolling past it costs nothing: decoding them here took a weak
 * phone from 59 frames a second to about 30 (2026-12-22). Until every angle has
 * arrived the first one shows as a plain image and nothing turns. With reduced
 * motion it holds still (the pointer and a finger still turn it).
 */

export function Turntable({
  base,
  small,
  count,
  ext,
  alt,
  hint,
}: {
  base: string
  /** the same frames, small, for a phone */
  small?: string
  count: number
  ext: string
  alt: string
  hint: string
}) {
  const root = useRef<HTMLDivElement>(null)
  const seen = useRef(false)
  const { on, still } = useRun(root, '200px')
  const name = (i: number) => `${String(i).padStart(3, '0')}${ext}`
  const show = useRef<((n: number) => void) | null>(null)
  const hold = useRef<((on: boolean) => void) | null>(null)
  const [near, setNear] = useState(false)
  useEffect(() => {
    hold.current?.(!on)
    if (!on || seen.current) return
    // the pictures on screen first, then its thirty-two
    let off = false
    void clearLine().then(() => {
      if (off) return
      seen.current = true
      setNear(true)
    })
    return () => {
      off = true
    }
  }, [on])

  // the canvas and its worker, made when it is first near the screen and kept
  useEffect(() => {
    const el = root.current
    if (!el || !near) return
    // a phone takes the small frames, and draws them a little under its own density
    const phone = !!small && matchMedia('(max-width: 640px)').matches
    const urls = Array.from(
      { length: count },
      (_, i) => new URL((phone ? small : base) + name(i), location.href).href
    )
    const size = () => {
      const dpr = Math.min(phone ? 1.5 : 2, devicePixelRatio || 1)
      return {
        w: Math.round(el.clientWidth * dpr) || 1,
        h: Math.round(el.clientHeight * dpr) || 1,
      }
    }
    const cv = document.createElement('canvas')
    cv.setAttribute('aria-hidden', 'true')
    el.querySelector('img')!.after(cv)
    const ready = () => {
      show.current?.(0)
      el.setAttribute('data-ready', '')
    }
    let resize: (s: { w: number; h: number }) => void
    let stop: () => void
    if ('transferControlToOffscreen' in cv && typeof Worker !== 'undefined') {
      const w = new Worker(new URL('./turn-worker.ts', import.meta.url), {
        type: 'module',
      })
      const send = (m: TurnMessage, t: Transferable[] = []) =>
        w.postMessage(m, t)
      w.onmessage = ready
      const off = cv.transferControlToOffscreen()
      send({ canvas: off, urls, ...size() }, [off])
      show.current = (n) => send({ show: n })
      hold.current = (on) => send({ hold: on })
      resize = (s) => send(s)
      stop = () => w.terminate()
    } else {
      Object.assign(cv, { width: size().w, height: size().h })
      const t = turner(cv, urls, ready)
      show.current = (n) => t.show(n)
      hold.current = (on) => t.hold(on)
      resize = (s) => t.size(s.w, s.h)
      stop = () => t.stop()
    }
    let last = size()
    const ro = new ResizeObserver(() => {
      const s = size()
      if (s.w === last.w && s.h === last.h) return
      last = s
      resize(s)
    })
    ro.observe(el)
    return () => {
      ro.disconnect()
      stop()
      show.current = null
      hold.current = null
      cv.remove()
      el.removeAttribute('data-ready')
    }
    // name is derived from ext
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [near, base, small, count, ext])

  // turning it: by hand, or slowly by itself while it is on screen
  const at = useRef(0)
  useEffect(() => {
    const el = root.current
    if (!el || !on) return
    const frame = el.closest('.vn-gal-slide')
    const shown = () => !frame || frame.hasAttribute('data-on')
    const set = (i: number) => {
      const n = ((Math.round(i) % count) + count) % count
      if (n === at.current) return
      at.current = n
      show.current?.(n)
    }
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
      drag = { x: e.clientX, at: at.current }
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

    // one angle every 110 ms: a full turn in about 3.5 seconds
    const turn = still
      ? 0
      : window.setInterval(() => {
          if (
            !drag &&
            performance.now() > held &&
            shown() &&
            el.hasAttribute('data-ready')
          )
            set(at.current + 1)
        }, 110)
    return () => {
      clearInterval(turn)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerdown', down)
      el.removeEventListener('pointerup', up)
      el.removeEventListener('pointercancel', up)
    }
  }, [on, still, count])

  return (
    <div ref={root} className="vn-turn" role="img" aria-label={alt}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        srcSet={
          small ? `${small}${name(0)} 720w, ${base}${name(0)} 1200w` : undefined
        }
        sizes="(max-width: 640px) 66vw, 60vw"
        src={base + name(0)}
        alt=""
        loading="lazy"
        decoding="async"
        draggable={false}
      />
      <span className="vn-scene-tag vn-turn-hint" aria-hidden="true">
        <svg viewBox="0 0 16 16">
          <path d="M3 8a5 5 0 0 1 9-3M13 8a5 5 0 0 1-9 3M12 2v3H9M4 14v-3h3" />
        </svg>
        {hint}
      </span>
    </div>
  )
}
