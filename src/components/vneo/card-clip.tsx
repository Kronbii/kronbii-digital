'use client'

import { useEffect, useRef } from 'react'

import { clearLine, sparing } from './line'

/*
 * A card's footage, over its picture. Nothing of it is asked for until it is
 * played (playIn, or by itself on the `lead` card once the pictures round it
 * have come in), and it shows only when it is really moving: until then, and
 * wherever it cannot play, the picture stays.
 */
export function CardClip({ src, lead }: { src: string; lead: boolean }) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const v = ref.current!
    if (!lead || sparing()) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let seen = false
    const io = new IntersectionObserver(
      ([e]) => {
        seen = e.isIntersecting
        if (!seen) v.pause()
        else
          void clearLine().then(() => {
            if (seen && v.isConnected) v.play().catch(() => {})
          })
      },
      { threshold: 0.2 }
    )
    io.observe(v)
    return () => {
      seen = false
      io.disconnect()
    }
  }, [lead])
  return (
    <video
      ref={ref}
      src={src}
      muted
      loop
      playsInline
      preload="none"
      onPlaying={(e) => (e.currentTarget.dataset.on = '')}
    />
  )
}
