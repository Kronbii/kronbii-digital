'use client'

import { useEffect, useRef } from 'react'

import posters from '@/content/vneo/project-posters.json'

import { clearLine, sparing } from './line'

const AT = '/images/vneo/projects'

/** Cards that come into view together start one after another, not all at once. */
const APART = 520
let next = 0
function turn() {
  const now = performance.now()
  const at = Math.max(now, next)
  next = at + APART
  return new Promise<void>((go) => setTimeout(go, at - now))
}

/*
 * A project's poster. Its light and colours are in the page itself, so it is
 * never an empty box; the picture comes over them. Its loop is asked for when
 * the card is really looked at and the pictures round it are in. It runs once
 * and ends on the frame it began with, which is the picture.
 */
export function CardPoster({
  name,
  at,
  sizes,
}: {
  name: keyof typeof posters
  /** the part to keep where the card is narrow */
  at?: string
  sizes: string
}) {
  const ref = useRef<HTMLVideoElement>(null)
  const { widths, size, light } = posters[name]

  useEffect(() => {
    const v = ref.current!
    if (sparing() || matchMedia('(prefers-reduced-motion: reduce)').matches)
      return
    let seen = false
    const io = new IntersectionObserver(
      ([e]) => {
        seen = e.isIntersecting
        if (!seen) return v.pause()
        void clearLine()
          .then(() => (seen && !v.ended ? turn() : undefined))
          .then(() => {
            if (!seen || !v.isConnected || v.ended) return
            v.src ||= `${AT}/${name}.mp4`
            v.play().catch(() => {})
          })
      },
      { threshold: 0.7 }
    )
    const done = () => {
      io.disconnect()
      delete v.dataset.on
    }
    v.addEventListener('ended', done)
    io.observe(v)
    return () => {
      seen = false
      io.disconnect()
      v.removeEventListener('ended', done)
    }
  }, [name])

  return (
    <div
      className="vn-bd-poster"
      style={{ objectPosition: at, backgroundImage: `url(${light})` }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`${AT}/${name}-800.webp`}
        srcSet={widths.map((w) => `${AT}/${name}-${w}.webp ${w}w`).join(', ')}
        sizes={sizes}
        width={size[0]}
        height={size[1]}
        alt=""
        loading="lazy"
        decoding="async"
      />
      <video
        ref={ref}
        muted
        playsInline
        preload="none"
        onPlaying={(e) => (e.currentTarget.dataset.on = '')}
      />
    </div>
  )
}
