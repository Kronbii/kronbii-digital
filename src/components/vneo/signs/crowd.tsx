'use client'

import { useEffect, useRef, type CSSProperties } from 'react'

import { still, whenSeen } from '../arrive'
import { sign } from './copy'
import { AT, Ways } from './parts'
import './signs.css'

/*
 * A small hall: somebody has signed on the stage, and the people in front of us
 * answer. One arm after another goes up and the hands turn in the air, which is
 * how one claps in sign language. Point at somebody and they clap again.
 *
 * Each person is one picture of seven drawings, shown twelve a second like the
 * other posters: 0 arm down, 1 to 3 on the way, 4 up, 5 and 6 turned.
 */
const RAISE = [0, 1, 2, 3, 4]
const CLAP = [5, 4, 6, 4, 5, 4, 6, 4]
const FRAME = 84

interface Person {
  who: number
  /** the spine, in hundredths of the width: on a wide poster, and on a phone */
  x: number
  px?: number
  /** how tall, against the others; how far lower */
  k: number
  low: number
  flip?: boolean
  /** when the arm goes up, in frames */
  at: number
}
// from the back to the front
const PEOPLE: Person[] = [
  { who: 2, x: 48.5, px: 52, k: 1, low: 0, at: 0 },
  { who: 0, x: 15.5, k: 0.98, low: 3, at: 10 },
  { who: 4, x: 84.6, k: 0.96, low: 3.9, flip: true, at: 13 },
  { who: 1, x: 30.5, px: 26.5, k: 1.04, low: 3.5, at: 7 },
  { who: 3, x: 71.5, px: 75, k: 1.02, low: 2, flip: true, at: 4 },
]

/** Resolves once the whole picture of somebody is here; on a phone two of them stay away. */
async function whole(p: HTMLElement) {
  const { display, backgroundImage } = getComputedStyle(p)
  const src = /url\("?([^")]+)/.exec(backgroundImage)?.[1]
  if (display === 'none' || !src) return
  const img = new Image()
  img.src = src
  await img.decode().catch(() => {})
}

export function Crowd() {
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = box.current!
    const all = Array.from(el.querySelectorAll<HTMLElement>('.vn-sg-one'))
    const calm = still()
    let seen = false
    let gone = false
    // nobody is shown in halves: on a slow connection they come in one by one
    const fetch = () => {
      if (gone || 'near' in el.dataset) return
      el.dataset.near = ''
      all.forEach(async (p, i) => {
        await whole(p)
        if (gone) return
        p.dataset.there = ''
        if (seen && !calm) raise(i, 5)
      })
    }
    // the drawings are fetched while somebody is still on the first screen, so
    // that nobody who jumps here finds an empty hall, or else on the way
    const ahead = whenSeen(el, fetch, '200%')
    const quiet = () => window.setTimeout(fetch, 1200)
    if (document.readyState === 'complete') quiet()
    else window.addEventListener('load', quiet, { once: true })
    const set = (p: HTMLElement, f: number) =>
      p.style.setProperty('--f', `${f}`)
    const busy = new Map<HTMLElement, number>()
    const play = (p: HTMLElement, frames: number[], wait = 0) => {
      if (busy.has(p)) return
      let i = -wait
      const id = window.setInterval(() => {
        if (i >= 0) set(p, frames[i])
        if (++i >= frames.length) {
          clearInterval(id)
          busy.delete(p)
        }
      }, FRAME)
      busy.set(p, id)
    }
    const raise = (i: number, wait: number) =>
      play(all[i], [...RAISE, 4, 4, ...CLAP], wait)
    if (!calm) all.forEach((p) => set(p, 0))
    const stop = whenSeen(
      el,
      () => {
        seen = true
        if (calm) return
        all.forEach((p, i) => 'there' in p.dataset && raise(i, PEOPLE[i].at))
      },
      '-42%'
    )
    // whoever is pointed at, or touched, claps again
    const near = (e: PointerEvent) => {
      let best: HTMLElement | null = null
      let d = Infinity
      for (const p of all) {
        const r = p.getBoundingClientRect()
        if (!r.width) continue
        const q = Math.abs(r.left + r.width / 2 - e.clientX)
        if (q < d) {
          d = q
          best = p
        }
      }
      // an arm that is still down goes up first, by itself
      if (!best || best.style.getPropertyValue('--f') === '0') return
      if (d < best.offsetWidth * 0.3) play(best, CLAP)
    }
    if (!calm) {
      el.addEventListener('pointermove', near)
      el.addEventListener('pointerdown', near)
    }
    return () => {
      gone = true
      ahead()
      window.removeEventListener('load', quiet)
      stop()
      busy.forEach((id) => clearInterval(id))
      el.removeEventListener('pointermove', near)
      el.removeEventListener('pointerdown', near)
    }
  }, [])
  return (
    <article id="omnisign" className="vn-sg">
      <div className="vn-sg-poster" ref={box}>
        <div
          role="img"
          aria-label="A small hall, seen from the back: somebody signs on the stage, and the people watching raise their hands in applause."
        >
          {PEOPLE.map((p) => (
            <div
              key={p.who}
              className="vn-sg-one"
              data-wide={p.px === undefined || undefined}
              style={
                {
                  '--x': p.x,
                  '--px': p.px ?? p.x,
                  '--k': p.k,
                  '--low': p.low,
                  '--flip': p.flip ? -1 : 1,
                  '--pic': `url(${AT}/person-${p.who}.webp)`,
                  '--pic2': `url(${AT}/person-${p.who}-2x.webp)`,
                } as CSSProperties
              }
            />
          ))}
        </div>
        <h3>{sign.title}</h3>
      </div>
      <div className="vn-sg-under">
        <div>
          <p className="vn-sg-line">{sign.line}</p>
          <p className="vn-sg-who">{sign.text}</p>
          <Ways />
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={sign.photo.src}
          alt={sign.photo.alt}
          width={960}
          height={544}
          loading="lazy"
          decoding="async"
        />
      </div>
    </article>
  )
}
