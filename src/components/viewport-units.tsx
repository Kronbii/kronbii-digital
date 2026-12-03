'use client'

import { useEffect } from 'react'

/*
 * Screen-height units that hold still while you scroll. The stylesheets size
 * the first screen, the type on it and the space between sections from the
 * screen's height (vh, svh), through var(--vh, 1vh) and var(--svh, 1svh).
 * Safari keeps those units fixed while its toolbar comes and goes; Chrome and
 * the other browsers on an iPad or iPhone let them follow their toolbar as it
 * slides away, so everything sized from them grows and shrinks mid-scroll and
 * the page under your finger jumps. When this sees the units move while the
 * width stays the same, on a touch screen, it pins them to their size when
 * the page opened. Where they never move (Safari, any desktop) it does
 * nothing, and the units stay the browser's own.
 */
export function ViewportUnits() {
  useEffect(() => {
    if (!matchMedia('(pointer: coarse)').matches) return
    const root = document.documentElement
    const probe = (unit: string) => {
      const el = document.createElement('div')
      el.setAttribute('aria-hidden', 'true')
      el.style.cssText = `position:fixed;left:0;top:0;width:0;height:100${unit};visibility:hidden;pointer-events:none`
      document.body.appendChild(el)
      return el
    }
    const pv = probe('vh')
    const ps = probe('svh')
    let w = innerWidth
    let base = { vh: pv.offsetHeight, svh: ps.offsetHeight }
    let pinned = false
    const pin = () => {
      root.style.setProperty('--vh', `${base.vh / 100}px`)
      root.style.setProperty('--svh', `${base.svh / 100}px`)
    }
    // the probes themselves are always the browser's own units, pinned or not
    const read = () => ({ vh: pv.offsetHeight, svh: ps.offsetHeight })

    let raf = 0
    const check = () => {
      raf = 0
      const now = read()
      // a new width (a turn of the device, a resized window) or a much taller or
      // shorter one is a new screen: start again from it
      const big = Math.abs(now.svh - base.svh) > base.svh * 0.3
      if (innerWidth !== w || big) {
        w = innerWidth
        base = now
        if (pinned) pin()
        return
      }
      if (!pinned && (now.vh !== base.vh || now.svh !== base.svh)) {
        pinned = true
        pin()
      }
    }
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(check)
    }
    addEventListener('resize', queue)
    visualViewport?.addEventListener('resize', queue)
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('resize', queue)
      visualViewport?.removeEventListener('resize', queue)
      pv.remove()
      ps.remove()
      root.style.removeProperty('--vh')
      root.style.removeProperty('--svh')
    }
  }, [])
  return null
}
