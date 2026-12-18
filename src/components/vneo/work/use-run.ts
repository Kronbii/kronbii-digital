'use client'

import { useEffect, useState, type RefObject } from 'react'

/**
 * Whether a scene should be moving: it is on screen now (`on`), it has been
 * seen at least once (`seen`, for a one-time entrance), and whether the
 * visitor asked for less motion (`still`: draw the finished frame and stop).
 * Scenes run their loops only while `on`, so nothing ticks off screen.
 */
export function useRun(ref: RefObject<HTMLElement | null>, margin = '0px') {
  const [on, setOn] = useState(false)
  const [seen, setSeen] = useState(false)
  const [still, setStill] = useState(false)

  useEffect(() => {
    const mq = matchMedia('(prefers-reduced-motion: reduce)')
    const set = () => setStill(mq.matches)
    set()
    mq.addEventListener('change', set)
    return () => mq.removeEventListener('change', set)
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        setOn(e.isIntersecting)
        if (e.isIntersecting) setSeen(true)
      },
      { rootMargin: margin }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [ref, margin])

  return { on, seen, still }
}

/** A mouse, not a finger: hovering means something. */
export const finePointer = () =>
  typeof window !== 'undefined' &&
  matchMedia('(hover: hover) and (pointer: fine)').matches
