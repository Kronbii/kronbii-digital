'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

import type { Seen, Sentence } from '@/content/vneo/say'

import { mouse, still, whenSeen } from './arrive'

import './say.css'

/*
 * One sentence and the work behind it. It is there whole; a moment after it is
 * seen the rest steps back, and the phrase whose picture is beside it stays in
 * full ink, with a thin stroke of the marker under it. Then nothing moves until it
 * is asked to: point at another phrase and that one comes forward, with its
 * picture. Pointing away leaves both there.
 *
 * On a touch screen the phrase nearest the reader's eye does the pointing. Under
 * reduced motion nothing fades and the films are stills.
 */

/** A photograph, or a film over its own still: it plays while it is the one shown. */
function Shown({ seen, on }: { seen: Seen; on: boolean }) {
  const film = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const v = film.current
    if (!v || !on || still()) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {})
      else v.pause()
    })
    io.observe(v)
    return () => {
      io.disconnect()
      v.pause()
    }
  }, [on])
  return (
    <div data-on={on ? '' : undefined}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={seen.still} alt={seen.alt} loading="lazy" decoding="async" />
      {seen.film ? (
        <video
          ref={film}
          src={seen.film}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
        />
      ) : null}
    </div>
  )
}

export function Say({
  sentence: s,
  title,
  id,
  page = false,
  foot,
}: {
  sentence: Sentence
  title: string
  id?: string
  /** it opens a page, so its title is the page's */
  page?: boolean
  /** what comes after it */
  foot?: ReactNode
}) {
  const root = useRef<HTMLElement>(null)
  /** the phrase whose picture is shown: there is always one */
  const [on, setOn] = useState(0)
  /** the rest steps back once the sentence has been seen */
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const phrases = Array.from(
      root.current!.querySelectorAll<HTMLElement>('.vn-say-phrase')
    )
    // long enough to read it as one sentence first
    let timer = 0
    const unseen = whenSeen(
      phrases[0],
      () => (timer = window.setTimeout(() => setSeen(true), 900)),
      '-25%'
    )

    const off: (() => void)[] = []
    const hear = (t: EventTarget, e: string, f: () => void) => {
      t.addEventListener(e, f, { passive: true })
      off.push(() => t.removeEventListener(e, f))
    }
    phrases.forEach((p, i) => {
      const show = () => {
        setSeen(true)
        setOn(i)
      }
      if (mouse()) hear(p, 'pointerenter', show)
      hear(p, 'focus', show)
    })
    let raf = 0
    if (!mouse()) {
      const nearest = () => {
        raf = 0
        const line = innerHeight * 0.4
        const away = phrases.map((p) => {
          const r = p.getBoundingClientRect()
          return Math.abs((r.top + r.bottom) / 2 - line)
        })
        const best = away.indexOf(Math.min(...away))
        if (away[best] < innerHeight * 0.3) setOn(best)
      }
      hear(window, 'scroll', () => {
        if (!raf) raf = requestAnimationFrame(nearest)
      })
    }
    return () => {
      unseen()
      clearTimeout(timer)
      cancelAnimationFrame(raf)
      off.forEach((f) => f())
    }
  }, [s])

  const Title = page ? 'h1' : 'h2'
  return (
    <section
      ref={root}
      id={id}
      className="vn-say"
      data-page={page ? '' : undefined}
      data-seen={seen ? '' : undefined}
      aria-label={title}
    >
      <div className="vn-say-page">
        <Title className="v7-vh" suppressHydrationWarning>
          {title}
        </Title>
        <p className="vn-say-words">
          {s.lead}{' '}
          {s.phrases.map((p, i) => (
            <span key={p.id}>
              <a
                className="vn-say-phrase"
                href={p.href}
                data-on={i === on ? '' : undefined}
              >
                {p.phrase}
              </a>
              {p.joiner}{' '}
            </span>
          ))}
        </p>
        {foot ? <div className="vn-say-foot">{foot}</div> : null}
      </div>
      <figure className="vn-say-seen">
        {s.phrases.map((p, i) => (
          <Shown key={p.id} seen={p.seen} on={i === on} />
        ))}
      </figure>
    </section>
  )
}
