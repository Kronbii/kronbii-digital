'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

import { sayNote, type Seen, type Sentence } from '@/content/vneo/say'

import { mouse, still, whenSeen } from './arrive'

import './say.css'

/*
 * One sentence, read with a highlighter. When it is first seen the pen goes over
 * its phrases in the order they are read, once, and the marks stay. Its last
 * stroke is under a short note in the space below, which says the phrases can be
 * pointed at, and it lies down beside it. Pointing at a phrase brings the pen
 * back to mark it again, and beside the sentence is the picture of whatever was marked
 * last: pointing away leaves it there.
 *
 * On a touch screen the phrase nearest the middle of the screen does the
 * pointing. Under reduced motion everything is marked from the start and the
 * films are stills.
 */

/** How long the pen stays with a phrase, in milliseconds. */
const HOLD = 1250
/** It reaches a phrase in the first of these and marks it in the second (say.css waits and draws as long). */
const REACH = 180
const DRAW = 900
const HELD = -50
const LAID = -9

/** How far along a stroke is, `t` of the way through it: say.css's own curve, cubic-bezier(.5, 0, .2, 1). */
function drawn(t: number) {
  let u = t
  for (let i = 0; i < 6; i++) {
    const x = 1.5 * u * (1 - u) ** 2 + 0.6 * u * u * (1 - u) + u ** 3
    const dx = 1.5 * (1 - u) * (1 - 3 * u) + 0.6 * u * (2 - 3 * u) + 3 * u * u
    u -= (x - t) / Math.max(dx, 0.2)
  }
  return 3 * u * u * (1 - u) + u ** 3
}

/** The pen's tip on `el` as the stroke is drawn across its lines, start to end. */
function along(pen: HTMLElement, el: HTMLElement, turn: number, steps = 24) {
  const from = pen.offsetParent!.getBoundingClientRect()
  const lines = Array.from(el.getClientRects())
  const all = lines.reduce((n, r) => n + r.width, 0)
  return Array.from({ length: steps + 1 }, (_, i) => {
    let far = drawn(i / steps) * all
    const line = lines.find((r) => (far -= r.width) <= 0.01) ?? lines.at(-1)!
    const x = line.right + Math.min(far, 0) - from.left
    const y = line.top + line.height * 0.66 - from.top
    return `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${turn}deg)`
  })
}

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

/** A highlighter, lying along the x axis with its tip at 0, 0. */
function Pen() {
  return (
    <svg viewBox="0 -11 96 22" width="96" height="22" focusable="false">
      <path className="vn-pen-ink" d="M0-4.500 15-7V7L2 4.500Q0 4 0 2Z" />
      <path className="vn-pen-body" d="M14-8.500H22V8.500H14Z" opacity=".62" />
      <path
        className="vn-pen-body"
        d="M23-10.500H88Q94-10.500 94-5V5Q94 10.500 88 10.500H23Z"
      />
      <path className="vn-pen-ink" d="M78-10.500H83V10.500H78Z" />
    </svg>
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
  const pen = useRef<HTMLSpanElement>(null)
  const note = useRef<HTMLSpanElement>(null)
  /** the phrase whose picture is shown: there is always one */
  const [on, setOn] = useState(0)
  /** how many of them the marker has gone over */
  const [marked, setMarked] = useState(0)
  /** the note is written once the sentence has been read */
  const [noted, setNoted] = useState(false)

  useEffect(() => {
    const phrases = Array.from(
      root.current!.querySelectorAll<HTMLElement>('.vn-say-phrase')
    )
    const n = phrases.length
    let timer = 0
    let raf = 0
    let running = false

    const nib = pen.current!
    let move: Animation | undefined
    /** the pen goes to `el` and over it; laid down at its end when it is the note */
    const go = (el: HTMLElement, draw = DRAW) => {
      const laid = el === note.current
      const path = along(nib, el, HELD)
      const last = along(nib, el, laid ? LAID : HELD, 1)[1]
      const now = getComputedStyle(nib).transform
      move?.cancel()
      nib.style.transform = last
      nib.dataset.out = ''
      if (still()) return
      const all = REACH + draw + (laid ? 260 : 0)
      move = nib.animate(
        [
          { transform: now === 'none' ? path[0] : now, easing: 'ease-out' },
          ...path.map((transform, i) => ({
            transform,
            offset: (REACH + (draw * i) / (path.length - 1)) / all,
          })),
          { transform: last, offset: 1 },
        ],
        all
      )
    }
    /** back beside its note a moment later, so it never lies over words being read */
    let away = 0
    const rest = () => {
      clearTimeout(away)
      away = window.setTimeout(() => go(note.current!, 0), 950)
    }
    const end = () => {
      running = false
      clearTimeout(timer)
      setMarked(n)
      setNoted(true)
    }
    const step = (i: number) => {
      go(i === n ? note.current! : phrases[i])
      if (i === n) return end()
      setOn(i)
      setMarked(i + 1)
      timer = window.setTimeout(() => step(i + 1), HOLD)
    }
    const unseen = whenSeen(
      phrases[0],
      () => {
        if (still()) {
          go(note.current!)
          return end()
        }
        running = true
        step(0)
      },
      '-25%'
    )

    const off: (() => void)[] = []
    const hear = (t: EventTarget, e: string, f: () => void) => {
      t.addEventListener(e, f, { passive: true })
      off.push(() => t.removeEventListener(e, f))
    }
    phrases.forEach((p, i) => {
      const show = () => {
        end()
        setOn(i)
        go(p, 420)
        rest()
      }
      if (mouse()) hear(p, 'pointerenter', show)
      hear(p, 'focus', show)
    })
    // the words have moved under it
    hear(window, 'resize', () => {
      if (nib.dataset.out === undefined || running) return
      move?.cancel()
      nib.style.transform = along(nib, note.current!, LAID, 1)[1]
    })
    if (!mouse()) {
      const nearest = () => {
        raf = 0
        if (running) return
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
      clearTimeout(away)
      move?.cancel()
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
                data-marked={i < marked ? '' : undefined}
              >
                {p.phrase}
              </a>
              {p.joiner}{' '}
            </span>
          ))}
        </p>
        <p className="vn-say-note" aria-hidden="true">
          <span ref={note} data-marked={noted ? '' : undefined}>
            <span className="vn-say-mouse">{sayNote.mouse}</span>
            <span className="vn-say-touch">{sayNote.touch}</span>
          </span>
        </p>
        {foot ? <div className="vn-say-foot">{foot}</div> : null}
        <span ref={pen} className="vn-say-pen" aria-hidden="true">
          <Pen />
        </span>
      </div>
      <figure className="vn-say-seen">
        {s.phrases.map((p, i) => (
          <Shown key={p.id} seen={p.seen} on={i === on} />
        ))}
      </figure>
    </section>
  )
}
