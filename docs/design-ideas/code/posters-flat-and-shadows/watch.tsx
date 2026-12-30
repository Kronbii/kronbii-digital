'use client'

import { useEffect } from 'react'

/** One thing moves in each poster, once, and only while it is on the screen. */
export function WatchPosters() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (seen) =>
        seen.forEach((e) => e.target.classList.toggle('on', e.isIntersecting)),
      { threshold: 0.25 }
    )
    document.querySelectorAll('[data-ps]').forEach((e) => io.observe(e))
    return () => io.disconnect()
  }, [])
  return null
}
