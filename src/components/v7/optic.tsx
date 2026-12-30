'use client'

import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'

import { FRINGE } from '@/components/vneo/fringe'

/*
 * A photograph that comes into focus out of the page's own fringe, without
 * filters: over the plain picture it is drawn twice more, once in amber and once
 * in leaf green, each showing only where it is lighter than the picture. They
 * start --ca pixels apart, which lights the picture's edges in the two, and
 * slide home as it is first seen; there they are never lighter, so they are
 * taken away and one
 * plain image is left to scroll. A touch screen, or reduced motion, only ever has that one.
 */

export function Optic({
  src,
  className,
  srcSet,
  sizes,
  position,
  fit = 'cover',
  style,
}: {
  src: string
  /** smaller copies of it, for a phone */
  srcSet?: string
  sizes?: string
  className?: string
  position?: string
  fit?: 'cover' | 'contain'
  style?: CSSProperties
}) {
  const root = useRef<HTMLSpanElement>(null)
  const [split, setSplit] = useState('')
  useEffect(() => {
    const el = root.current
    if (
      !FRINGE ||
      !el ||
      !matchMedia('(pointer: fine)').matches ||
      matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return
    let live = true
    let slides: Animation[] = []
    // ready a little before it is seen, gone once it has come together
    const near = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        near.disconnect()
        const plain = el.querySelector('img')
        plain?.decode().then(
          () => live && setSplit(plain.currentSrc),
          () => {}
        )
      },
      { rootMargin: '60% 0px' }
    )
    const seen = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        seen.disconnect()
        near.disconnect()
        // too late for it: the plain picture is already there
        live = false
        slides = Array.from(el.querySelectorAll('.v7-chan'), (c) =>
          c.animate(
            { transform: [getComputedStyle(c).transform, 'none'] },
            {
              duration: 1250,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
              fill: 'forwards',
            }
          )
        )
        Promise.all(slides.map((a) => a.finished)).then(
          () => setSplit(''),
          () => {}
        )
      },
      { threshold: 0.3 }
    )
    near.observe(el)
    seen.observe(el)
    return () => {
      live = false
      near.disconnect()
      seen.disconnect()
      slides.forEach((a) => a.cancel())
    }
  }, [src])
  const img: CSSProperties = { objectPosition: position, objectFit: fit }
  return (
    <span
      ref={root}
      className={`v7-optic ${className ?? ''}`}
      style={style}
      aria-hidden="true"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        loading="lazy"
        sizes={sizes}
        srcSet={srcSet}
        src={src}
        alt=""
        style={img}
        decoding="async"
      />
      {split
        ? (['m', 'g'] as const).map((c) => (
            <span
              key={c}
              className={`v7-chan v7-chan-${c}`}
              style={{ '--ca': 14 } as CSSProperties}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={split} alt="" style={img} decoding="sync" />
            </span>
          ))
        : null}
    </span>
  )
}

/**
 * A line with an aberration: the stroke three times, amber and green copies
 * either side of the sage one, all drawn on by --draw (1 to 0) and pulled
 * together by --ca.
 */
export function FringePath({
  d,
  className,
  width = 4,
}: {
  d: string
  className?: string
  width?: number
}) {
  return (
    <g
      className={`v7-fl ${className ?? ''}`}
      style={{ '--w': width } as CSSProperties}
    >
      <path className="v7-fl-m" d={d} pathLength={1} />
      <path className="v7-fl-g" d={d} pathLength={1} />
      <path className="v7-fl-c" d={d} pathLength={1} />
    </g>
  )
}

/** A label that can fringe: text-shadow from --ca. */
export function Fx({
  as: Tag = 'div',
  className,
  children,
  style,
}: {
  as?: 'div' | 'span' | 'p'
  className?: string
  children: ReactNode
  style?: CSSProperties
}) {
  return (
    <Tag className={`fx ${className ?? ''}`} style={style}>
      {children}
    </Tag>
  )
}
