'use client'

import { gsap } from 'gsap'
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'

import { Optic } from '@/components/v7/optic'
import { B } from '@/components/v7/tempo'

import { useRun } from './use-run'

/*
 * A chapter's pictures: real photographs and footage of the work, one at a
 * time on a large screen, with a filmstrip under it. Each picture comes into
 * focus the way the site's type does, out of blur and a green and magenta
 * fringe (a real split of its colour channels, v7's Optic), and settles into
 * a slow drift while it is shown. While the gallery is on screen it steps on
 * by itself every few bars, the active frame's bar filling as it goes; a
 * pointer or focus resting on it holds it, and picking a frame, an arrow or a
 * swipe hands it over to the visitor for good. With reduced motion it never
 * steps on its own and frames swap without the pull.
 */

export interface GalleryItem {
  kind: 'photo' | 'video' | 'custom'
  src?: string
  poster?: string
  alt: string
  caption: string
  credit?: string
  position?: string
  fit?: 'cover' | 'contain'
  /** a still for the filmstrip, when the frame itself isn't one */
  thumb?: string
  /** not public yet: renders only in development or a review preview */
  pending?: boolean
  /** what a `custom` frame draws: the CNRS-L lens, a turntable */
  node?: ReactNode
}

const STEP = 3 * 2.5 // three bars a frame

export function Gallery({
  items,
  label,
  copy,
  bare,
}: {
  items: GalleryItem[]
  label: string
  copy: { prev: string; next: string; show: string; of: string }
  /** frames only: a small label on the picture and thin segments that fill as they take turns; no caption, filmstrip or arrows */
  bare?: boolean
}) {
  const root = useRef<HTMLDivElement>(null)
  const [at, setAt] = useState(0)
  const [auto, setAuto] = useState(true)
  const [held, setHeld] = useState(false)
  const prog = useRef<gsap.core.Tween | null>(null)
  const last = useRef(0)
  const { on, seen, still } = useRun(root)
  const n = items.length

  const go = useCallback(
    (i: number, byHand = true) => {
      if (byHand) setAuto(false)
      setAt(((i % n) + n) % n)
    },
    [n]
  )

  // a frame comes into focus; the one before gives way
  useEffect(() => {
    const el = root.current
    if (!el) return
    const slides = Array.from(el.querySelectorAll<HTMLElement>('.vn-gal-slide'))
    const now = slides[at]
    const before = slides[last.current]
    last.current = at
    if (still || !seen || before === now) {
      slides.forEach((s, i) =>
        gsap.set(s, {
          opacity: i === at ? 1 : 0,
          filter: 'none',
          '--ca': 0,
          scale: 1,
        })
      )
      return
    }
    const tl = gsap.timeline()
    tl.to(
      before,
      { opacity: 0, filter: 'blur(8px)', duration: 0.8 * B, ease: 'power1.in' },
      0
    )
    tl.fromTo(
      now,
      { opacity: 0, filter: 'blur(14px)', '--ca': 12, scale: 1.035 },
      {
        opacity: 1,
        filter: 'blur(0px)',
        '--ca': 0,
        scale: 1,
        duration: 1.5 * B,
        ease: 'power2.out',
        clearProps: 'filter',
      },
      0.2 * B
    )
    return () => {
      tl.kill()
    }
  }, [at, seen, still])

  // footage plays only while it is the frame shown and on screen
  useEffect(() => {
    const el = root.current
    if (!el) return
    el.querySelectorAll<HTMLVideoElement>('video').forEach((v) => {
      const mine = Number(v.dataset.i) === at
      if (mine && on && !still) v.play().catch(() => {})
      else v.pause()
    })
  }, [at, on, still])

  // the turn: the active frame's bar fills, then the next frame
  useEffect(() => {
    const el = root.current
    if (!el || !auto || still || !seen || n < 2) return
    const bar = el.querySelector<HTMLElement>(`[data-gbar="${at}"]`)
    const tw = gsap.fromTo(
      bar,
      { '--p': 0 },
      {
        '--p': 1,
        duration: STEP,
        ease: 'none',
        onComplete: () => go(at + 1, false),
      }
    )
    prog.current = tw
    return () => {
      tw.kill()
      gsap.set(bar, { '--p': 0 })
    }
  }, [at, auto, still, seen, n, go])

  useEffect(() => {
    const tw = prog.current
    if (!tw) return
    if (on && !held) tw.play()
    else tw.pause()
  }, [on, held, at])

  // a swipe on the screen, for a finger
  useEffect(() => {
    const el = root.current?.querySelector<HTMLElement>('.vn-gal-stage')
    if (!el) return
    let x0 = NaN
    let y0 = NaN
    const down = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') return
      x0 = e.clientX
      y0 = e.clientY
    }
    const up = (e: PointerEvent) => {
      if (Number.isNaN(x0)) return
      const dx = e.clientX - x0
      const dy = e.clientY - y0
      x0 = NaN
      if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.4)
        go(at + (dx < 0 ? 1 : -1))
    }
    el.addEventListener('pointerdown', down)
    el.addEventListener('pointerup', up)
    return () => {
      el.removeEventListener('pointerdown', down)
      el.removeEventListener('pointerup', up)
    }
  }, [at, go])

  const cur = items[at]
  const isCustom = cur?.kind === 'custom'

  return (
    <div
      ref={root}
      className={`vn-gal${bare ? ' is-bare' : ''}`}
      data-run={on && !still ? '' : undefined}
      data-manual={auto ? undefined : ''}
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setHeld(false)
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(at + 1)
        else if (e.key === 'ArrowLeft') go(at - 1)
      }}
    >
      <div className="vn-gal-stage" data-custom={isCustom ? '' : undefined}>
        {items.map((it, i) => (
          <div
            key={`${it.kind}-${it.src ?? i}`}
            className={`vn-gal-slide${it.pending ? ' is-pending' : ''}`}
            data-on={i === at ? '' : undefined}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} ${copy.of} ${n}`}
            aria-hidden={i === at ? undefined : true}
            style={{ opacity: i === 0 ? 1 : 0 }}
          >
            {it.kind === 'custom' ? (
              it.node
            ) : it.kind === 'video' ? (
              <video
                data-i={i}
                className="vn-gal-media"
                src={it.src}
                poster={it.poster}
                muted
                loop
                playsInline
                preload="none"
                aria-label={it.alt}
                style={{
                  objectPosition: it.position,
                  objectFit: it.fit ?? 'cover',
                }}
              />
            ) : (
              <>
                <Optic
                  className="vn-gal-media"
                  src={it.src!}
                  position={it.position}
                  fit={it.fit ?? 'cover'}
                />
                <span className="v7-vh">{it.alt}</span>
              </>
            )}
          </div>
        ))}
        {n > 1 && !bare ? (
          <>
            <button
              type="button"
              className="vn-gal-arrow is-prev"
              onClick={() => go(at - 1)}
              aria-label={copy.prev}
            >
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M10 3 5 8l5 5" />
              </svg>
            </button>
            <button
              type="button"
              className="vn-gal-arrow is-next"
              onClick={() => go(at + 1)}
              aria-label={copy.next}
            >
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="m6 3 5 5-5 5" />
              </svg>
            </button>
          </>
        ) : null}
        {bare ? (
          <div className="vn-gal-bare">
            <span className="vn-scene-tag vn-gal-label">
              {cur?.caption}
              {cur?.credit ? <small>{cur.credit}</small> : null}
            </span>
            {n > 1 ? (
              <span className="vn-gal-segs">
                {items.map((it, i) => (
                  <button
                    key={`${it.kind}-${it.src ?? i}`}
                    type="button"
                    data-gbar={i}
                    aria-current={i === at ? 'true' : undefined}
                    aria-label={`${copy.show}: ${it.caption}`}
                    onClick={() => go(i)}
                  >
                    <i aria-hidden="true" />
                  </button>
                ))}
              </span>
            ) : null}
          </div>
        ) : null}
      </div>

      {bare ? null : (
        <p className="vn-gal-cap">
          <span className="vn-gal-count">
            {String(at + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
          </span>
          <span className="vn-gal-says">
            {cur?.caption}
            {cur?.credit ? <em> {cur.credit}</em> : null}
          </span>
        </p>
      )}

      {n > 1 && !bare ? (
        <ol className="vn-gal-thumbs">
          {items.map((it, i) => (
            <li key={`${it.kind}-${it.src ?? i}`}>
              <button
                type="button"
                data-gbar={i}
                aria-current={i === at ? 'true' : undefined}
                aria-label={`${copy.show}: ${it.caption}`}
                onClick={() => go(i)}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={it.thumb ?? it.poster ?? it.src}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: it.position }}
                />
                <i aria-hidden="true" />
              </button>
            </li>
          ))}
        </ol>
      ) : null}
    </div>
  )
}
