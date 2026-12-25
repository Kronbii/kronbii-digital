'use client'

import { useEffect, useRef } from 'react'

/*
 * The pointer. An arrow, exactly where the mouse is: it never lags and never
 * leaves the hand to go and frame something. Moved, it drags a little green and
 * amber behind it, which close up as it stops; over anything you can press it
 * turns to the accent. Fine pointers only, and over a text field the computer's
 * own cursor shows. (It replaced v3's lock-on brackets on 2026-12-22.)
 */

const TARGETS =
  'a[href], button, [role="button"], [role="tab"], summary, [data-lock]:not([data-lock="none"])'
const OWN = 'input, textarea, select, dialog, [contenteditable="true"]'
const ARROW = 'M1 1v16.8l4.7-4.5 7.4-.5z'

export function Cursor() {
  const at = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = at.current
    const root = el?.closest<HTMLElement>('[data-vneo]')
    if (!el || !root || !matchMedia('(pointer: fine)').matches) return
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let x = 0
    let y = 0
    let t = 0
    let vx = 0
    let vy = 0
    let raf = 0
    let on = false

    // only the trail needs frames, and only until it has closed up
    const trail = () => {
      raf = 0
      vx *= 0.82
      vy *= 0.82
      const rest = Math.abs(vx) + Math.abs(vy) < 0.15
      if (rest) vx = vy = 0
      el.style.setProperty('--vx', vx.toFixed(1))
      el.style.setProperty('--vy', vy.toFixed(1))
      if (!rest) raf = requestAnimationFrame(trail)
    }
    const show = (v: boolean) => {
      if (v === on) return
      on = v
      el.toggleAttribute('data-show', v)
      root.dataset.cursor = v ? 'on' : 'off'
    }
    const over = (e: Element | null) => {
      const own = !!e?.closest(OWN)
      show(!own)
      el.toggleAttribute('data-over', !own && !!e?.closest(TARGETS))
    }
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return show(false)
      if (!still && on) {
        const dt = Math.max(4, e.timeStamp - t)
        const cap = (v: number) => Math.max(-5, Math.min(5, v))
        vx += (cap(((e.clientX - x) / dt) * -2.5) - vx) * 0.4
        vy += (cap(((e.clientY - y) / dt) * -2.5) - vy) * 0.4
        if (!raf) raf = requestAnimationFrame(trail)
      }
      t = e.timeStamp
      x = e.clientX
      y = e.clientY
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`
      over(e.target as Element | null)
    }
    // the page moved under a still pointer: asked a few times a second, and once more when it stops,
    // because finding out what is there makes the browser lay the page out on the spot
    let asked = 0
    const ask = () => {
      asked = 0
      if (on) over(document.elementFromPoint(x, y))
    }
    const scroll = () => {
      if (on && !asked) asked = window.setTimeout(ask, 160)
    }
    const press = (e: PointerEvent) =>
      el.toggleAttribute('data-down', e.type === 'pointerdown')
    const leave = (e: PointerEvent) => {
      if (!e.relatedTarget) show(false)
    }
    addEventListener('pointermove', move, { passive: true })
    addEventListener('pointerdown', press, { passive: true })
    addEventListener('pointerup', press, { passive: true })
    addEventListener('scroll', scroll, { passive: true })
    document.addEventListener('pointerout', leave)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(asked)
      removeEventListener('pointermove', move)
      removeEventListener('pointerdown', press)
      removeEventListener('pointerup', press)
      removeEventListener('scroll', scroll)
      document.removeEventListener('pointerout', leave)
      root.dataset.cursor = 'off'
    }
  }, [])

  return (
    <div ref={at} className="vn-ptr" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="24" height="24">
        <path className="vn-ptr-m" d={ARROW} />
        <path className="vn-ptr-g" d={ARROW} />
        <path className="vn-ptr-a" d={ARROW} />
      </svg>
    </div>
  )
}
