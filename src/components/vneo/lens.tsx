'use client'

import { useEffect } from 'react'

import { copies } from './pictures'

/*
 * The lens (v3's): the page is seen through one piece of glass whose colours
 * part a little away from its middle, green outward and amber in. The middle
 * is your pointer (the frame's centre when there is none), so what you look at
 * is sharp. Headings take it as two coloured shadows; this writes --lx and --ly,
 * in pixels, on each, and vneo.css does the rest. Holding the mouse down on
 * anything that isn't a control pulls focus until you let go.
 *
 * It ran at 0.78 until 2026-12-22, breathed with the scroll and split every
 * photograph too. Rami asked for less of it and for a faster site: now it is a
 * hint at the edges, on type alone, and nothing here runs because the page
 * scrolls except where a heading has crossed into its next step. A touch screen
 * has no pointer to follow, so it gets a still fringe from the CSS and no script.
 */

const GAIN = 0.3
const TARGETS = '#v7-main :is(h1, h2), [data-lens]:not([data-lens-img])'
/** Fringe, in pixels, at the frame's corner at a gain of 1. */
const MAX = 2.9
const CONTROLS =
  'a, button, input, select, textarea, label, summary, canvas, [role="button"], [role="slider"], [data-lock]'
/** The shortest gap, in ms, between two fringes: each one repaints big type. */
const GAP = 30

export function Lens() {
  useEffect(() => {
    if (!matchMedia('(pointer: fine)').matches) return
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches

    // where each target sits on the page, measured only when the layout changes:
    // reading positions inside every frame, right after the last frame's writes,
    // would force a fresh style and layout each time
    type Box = { el: HTMLElement; x: number; y: number; h: number; k: number }
    let boxes: Box[] = []
    let els: HTMLElement[] = []
    let stale = true
    let measured = false
    let vw = innerWidth
    let vh = innerHeight
    let sy = scrollY
    const measure = () => {
      sy = scrollY
      boxes = []
      for (const el of els) {
        const r = el.getBoundingClientRect()
        if (r.width)
          boxes.push({
            el,
            x: r.left + r.width / 2,
            y: r.top + sy + r.height / 2,
            h: r.height,
            k: parseFloat(el.dataset.lens ?? '') || 1,
          })
      }
      measured = true
    }

    const axis = { x: vw / 2, y: vh / 2 }
    const goal = { ...axis }
    let lastMove = -1e9
    let hold = 0
    let holdGoal = 0
    let raf = 0
    let last = 0
    let lastDraw = -1e9
    const prev = new WeakMap<HTMLElement, number>()

    const frame = (now: number) => {
      raf = 0
      if (stale) {
        els = Array.from(document.querySelectorAll<HTMLElement>(TARGETS))
        stale = false
        measured = false
      }
      if (!measured) measure()
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60
      last = now

      // the middle of the glass: the pointer, or the frame's centre when it is idle
      const idle = reduced || now - lastMove > 4500
      const gx = idle ? vw / 2 : goal.x
      const gy = idle ? vh / 2 : goal.y
      const ka = reduced ? 1 : 1 - Math.exp(-dt * 9)
      axis.x += (gx - axis.x) * ka
      axis.y += (gy - axis.y) * ka
      hold +=
        (holdGoal - hold) * (1 - Math.exp(-dt * (holdGoal > hold ? 2.6 : 6)))
      const settling =
        Math.abs(gx - axis.x) + Math.abs(gy - axis.y) > 0.4 ||
        Math.abs(hold - holdGoal) > 0.004 ||
        hold > 0.004

      // the last frame, once it settles, gives everything its final fringe
      if (!settling || now - lastDraw >= GAP) {
        lastDraw = now
        const d = GAIN * (1 + hold * 4)
        const half = Math.hypot(vw, vh) / 2
        for (const b of boxes) {
          const cy = b.y - sy
          if (cy + b.h / 2 < -80 || cy - b.h / 2 > vh + 80) continue
          // quarter-pixel steps: finer than the eye reads a fringe, and type
          // only repaints when a step changes
          const f = (MAX * d * b.k * 4) / half
          const qx = Math.round((b.x - axis.x) * f)
          const qy = Math.round((cy - axis.y) * f)
          const key = qx * 100003 + qy
          if (prev.get(b.el) === key) continue
          prev.set(b.el, key)
          b.el.style.setProperty('--lx', String(qx / 4))
          b.el.style.setProperty('--ly', String(qy / 4))
        }
      }

      if (settling && !document.hidden) raf = requestAnimationFrame(frame)
      else last = 0
    }
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(frame)
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      goal.x = e.clientX
      goal.y = e.clientY
      lastMove = performance.now()
      wake()
    }
    const onDown = (e: PointerEvent) => {
      if (reduced || e.pointerType !== 'mouse' || e.button !== 0) return
      if ((e.target as Element | null)?.closest?.(CONTROLS)) return
      holdGoal = 1
      wake()
    }
    const onUp = () => {
      if (!holdGoal) return
      holdGoal = 0
      wake()
    }
    const onStale = () => {
      stale = true
      wake()
    }
    // scrolling: a heading takes its next step a few times a second, not on every frame
    let later = 0
    const onScroll = () => {
      if (later) return
      later = window.setTimeout(() => {
        later = 0
        sy = scrollY
        wake()
      }, 120)
    }
    const onResize = () => {
      vw = innerWidth
      vh = innerHeight
      measured = false
      wake()
    }

    // a page swap, or a section that changes what it shows, brings new type;
    // live readouts that only rewrite their text do not
    const main = document.getElementById('v7-main')
    const element = (n: Node) => n.nodeType === 1
    const mo = new MutationObserver((records) => {
      if (
        records.some(
          (r) =>
            Array.prototype.some.call(r.addedNodes, element) ||
            Array.prototype.some.call(r.removedNodes, element)
        )
      )
        onStale()
    })
    if (main) mo.observe(main, { childList: true, subtree: true })
    // anything that changes the page's height (a strip opening, a font or a picture
    // arriving) can move the targets: measure again on the next frame
    const ro = new ResizeObserver(() => {
      measured = false
    })
    if (main) ro.observe(main)

    addEventListener('pointermove', onMove, { passive: true })
    addEventListener('pointerdown', onDown, { passive: true })
    addEventListener('pointerup', onUp, { passive: true })
    addEventListener('pointercancel', onUp, { passive: true })
    addEventListener('blur', onUp)
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onResize)
    document.addEventListener('visibilitychange', wake)
    wake()

    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(later)
      mo.disconnect()
      ro.disconnect()
      removeEventListener('pointermove', onMove)
      removeEventListener('pointerdown', onDown)
      removeEventListener('pointerup', onUp)
      removeEventListener('pointercancel', onUp)
      removeEventListener('blur', onUp)
      removeEventListener('scroll', onScroll)
      removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', wake)
    }
  }, [])

  return null
}

/** A photograph that fills its box: one plain picture, in place of the three the lens used to split it into. */
export function LensImage({
  src,
  alt,
  position,
  className,
}: {
  src: string
  alt: string
  position?: string
  className?: string
}) {
  return (
    <span className={`vn-lens-img ${className ?? ''}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        loading="lazy"
        decoding="async"
        className="vn-li-base"
        {...copies(src, '34vw')}
        src={src}
        alt={alt}
        style={{ objectPosition: position ?? '50% 50%' }}
      />
    </span>
  )
}
