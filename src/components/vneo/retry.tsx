'use client'

import { useEffect } from 'react'

import { coming } from './line'

/*
 * Pictures that never came. A browser asks for a picture once: when a weak
 * connection drops it, its place stays empty for the rest of the visit. This
 * asks again, a few times and further and further apart, and again when the
 * connection comes back. Clips the same.
 */

const TRIES = 5
/** nothing at all has arrived for this long while a picture waits: the line is dead */
const DEAD = 15000

type Media = HTMLImageElement | HTMLVideoElement

/** Asks for it again: the same address, from the start. */
function ask(el: Media) {
  if (el instanceof HTMLVideoElement) {
    const wanted = !!el.closest('[data-live], [data-lead]')
    el.load()
    if (wanted) void el.play().catch(() => {})
    return
  }
  // for a <picture> too: the browser picks its source again
  const { src } = el
  el.src = src
}

export function Retry() {
  useEffect(() => {
    const tries = new WeakMap<Media, number>()
    const timers = new Set<ReturnType<typeof setTimeout>>()
    const lost = new Set<Media>()
    const again = (el: Media) => {
      const n = tries.get(el) ?? 0
      lost.add(el)
      if (n >= TRIES) return
      tries.set(el, n + 1)
      const t = setTimeout(
        () => {
          timers.delete(t)
          if (el.isConnected && navigator.onLine) ask(el)
        },
        900 * 2 ** n
      )
      timers.add(t)
    }
    const failed = (e: Event) => {
      const el = e.target
      if (el instanceof HTMLImageElement || el instanceof HTMLVideoElement)
        again(el)
    }
    const came = (e: Event) => lost.delete(e.target as Media)
    document.addEventListener('error', failed, true)
    document.addEventListener('load', came, true)
    document.addEventListener('loadeddata', came, true)
    // the ones that failed before this was listening
    for (const i of document.images)
      if (i.complete && !i.naturalWidth && i.currentSrc) again(i)

    // back on a connection, or back on the page: all of them, from the first try
    const back = () => {
      if (document.hidden || !navigator.onLine) return
      lost.forEach((el) => {
        tries.delete(el)
        if (el.isConnected) again(el)
        else lost.delete(el)
      })
    }
    addEventListener('online', back)
    document.addEventListener('visibilitychange', back)

    // waiting on a line that has gone quiet
    let last = performance.now()
    const seen = new PerformanceObserver(() => (last = performance.now()))
    seen.observe({ type: 'resource' })
    const watch = setInterval(() => {
      if (document.hidden || performance.now() - last < DEAD) return
      const waiting = coming()
      if (!waiting.length) return
      last = performance.now()
      waiting.forEach((i) => (tries.get(i) ?? 0) < TRIES && again(i))
    }, 3000)

    return () => {
      document.removeEventListener('error', failed, true)
      document.removeEventListener('load', came, true)
      document.removeEventListener('loadeddata', came, true)
      removeEventListener('online', back)
      document.removeEventListener('visibilitychange', back)
      seen.disconnect()
      clearInterval(watch)
      timers.forEach(clearTimeout)
    }
  }, [])
  return null
}
