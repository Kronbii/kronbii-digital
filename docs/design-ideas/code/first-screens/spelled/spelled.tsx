'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

import { VN, writingHref } from '@/content/vneo/chrome'

import { mouse, still } from '../arrive'
import { Go } from '../go'

import type { HeroCopy } from '.'
import { CAP, LATIN } from './letters'

import './spelled.css'

/*
 * Spelled: my name fills the screen, and each of its ten letters is the first
 * letter of something I have done. At rest the name is solid, with one letter
 * open at a time: a window, in the letter's own shape, onto the thing itself,
 * with one line under the name that says what it is. Point at a letter and it
 * opens; on a touch screen, tap it.
 */

const A = '/images/authority'
const S = '/images/vneo/say'
interface Thing {
  letter: string
  what: string
  rest: string
  href: string
  still: string
  film?: string
  /** drawn on black, so it is lifted off it */
  dim?: true
  /** which part of the picture the letter shows */
  at?: string
}
const work = (slug: string) => `${VN}/projects/${slug}`
const FIRST: Thing[] = [
  {
    letter: 'R',
    what: 'Rover',
    rest: 'finds landmines and clears its own path',
    href: work('landmine-detection-extraction-robot'),
    still: `${S}/arm.webp`,
    film: `${S}/arm.mp4`,
    at: '30% 50%',
  },
  {
    letter: 'A',
    what: 'Autonomous race car',
    rest: 'reads traffic signs and steers itself',
    href: work('brainiacs-autonomous-race-car'),
    still: `${A}/race-car/front.jpeg`,
    at: '50% 60%',
  },
  {
    letter: 'M',
    what: 'Mentoring',
    rest: 'two student teams through INJAZ',
    href: writingHref('mentoring-two-healthcare-teams-at-injaz'),
    still: `${A}/injaz/lumiscan-team-1200.webp`,
    at: '62% 80%',
  },
  {
    letter: 'I',
    what: 'Ishara',
    rest: 'a glove that translates sign language, at Chronos',
    href: 'https://chronosleb.com/',
    still: `${A}/chronos/glove/004.avif`,
    at: '50% 40%',
  },
]
const LAST: Thing[] = [
  {
    letter: 'K',
    what: 'Keeping runways safe',
    rest: 'at Oreyeon, from a patrol truck’s roof',
    href: 'https://www.oreyeon.com/',
    still: `${S}/jet.webp`,
    at: '62% 50%',
  },
  {
    letter: 'R',
    what: 'Rotor loss',
    rest: 'a drone that loses one and keeps flying, in simulation',
    href: work('quadrotor-rotor-fault-recovery'),
    still: `${A}/quadrotor-rotor-fault-recovery/rotor-tile-poster.webp`,
    film: `${A}/quadrotor-rotor-fault-recovery/rotor-tile.mp4`,
    dim: true,
  },
  {
    letter: 'O',
    what: 'OmniSign',
    rest: 'turns Lebanese Sign Language into text, live',
    href: work('omnisign-lebanese-sign-language'),
    still: `${S}/hands.webp`,
  },
  {
    letter: 'N',
    what: 'NASA Space Apps',
    rest: 'four years as its lead technical organizer in Beirut',
    href: `${VN}/about#about-community`,
    still: `${S}/hall.webp`,
    at: '70% 60%',
  },
  {
    letter: 'B',
    what: 'BEMO',
    rest: 'a desk that sees how you sit and adjusts itself',
    href: work('posture-aware-classroom-desk'),
    still: `${S}/desk.webp`,
    film: `${S}/desk.mp4`,
    at: '55% 60%',
  },
  {
    letter: 'I',
    what: 'IMU dashboard',
    rest: 'shows any motion sensor live, in 3D',
    href: work('imu-bench'),
    still: `${A}/imu-bench/tile-poster.jpg`,
    film: `${A}/imu-bench/tile.mp4`,
    dim: true,
  },
]
const ALL = [...FIRST, ...LAST]
/** how long a letter stays open while they take turns, in milliseconds */
const TURN = 2600
/** the space between letters, in thousandths of the type size */
const GAP = 34

/** The letter as a mask, stretched over its own box. */
const shape = (c: string) => {
  const { d, l, r } = LATIN[c]
  const top = c === 'O' ? -14 : 0
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='${l} ${top} ${r - l} ${CAP - top * 2}' preserveAspectRatio='none'><path d='${d}'/></svg>`
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
}
const wide = (c: string) => LATIN[c].r - LATIN[c].l

function Letter({
  t,
  on,
  open,
}: {
  t: Thing
  on: boolean
  open: (touched: boolean) => void
}) {
  const film = useRef<HTMLVideoElement>(null)
  /** its picture is fetched the first time it is wanted, and its film where the letter is large */
  const [seen, setSeen] = useState<'' | 'still' | 'film'>('')
  useEffect(() => {
    if (on) setSeen(innerWidth < 900 || still() ? 'still' : 'film')
    const v = film.current
    if (!v || still()) return
    if (on) v.play().catch(() => {})
    else v.pause()
  }, [on, seen])
  const inside = (
    <>
      <span className="v7-vh">{`${t.what}: ${t.rest}`}</span>
      <span
        className="hr-letter-in"
        style={{ maskImage: shape(t.letter), WebkitMaskImage: shape(t.letter) }}
      >
        {seen ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={t.still} alt="" style={{ objectPosition: t.at }} />
            {t.film && seen === 'film' ? (
              <video
                ref={film}
                src={t.film}
                style={{ objectPosition: t.at }}
                muted
                loop
                playsInline
              />
            ) : null}
          </>
        ) : null}
      </span>
    </>
  )
  const props = {
    className: 'hr-letter',
    'data-on': on ? '' : undefined,
    'data-dim': t.dim ? '' : undefined,
    'data-round': t.letter === 'O' ? '' : undefined,
    style: { flexGrow: wide(t.letter) },
    onPointerEnter: (e: React.PointerEvent) =>
      e.pointerType === 'mouse' && open(true),
    onFocus: () => open(true),
    // on a touch screen the first tap opens the letter, the second follows it
    onClick: (e: React.MouseEvent) => {
      if (!mouse() && !on) {
        e.preventDefault()
        open(true)
      }
    },
  }
  return t.href.startsWith('http') ? (
    <a href={t.href} target="_blank" rel="noopener" {...props}>
      {inside}
    </a>
  ) : (
    <Link href={t.href} {...props}>
      {inside}
    </Link>
  )
}

export function Spelled({ copy: c }: { copy: HeroCopy }) {
  const root = useRef<HTMLElement>(null)
  const [on, setOn] = useState(0)
  /** the visitor has taken over: the letters stop taking turns */
  const [mine, setMine] = useState(false)

  useEffect(() => {
    if (mine || still()) return
    let id = 0
    const io = new IntersectionObserver(([e]) => {
      clearInterval(id)
      if (e.isIntersecting)
        id = window.setInterval(
          () => setOn((i) => (document.hidden ? i : (i + 1) % ALL.length)),
          TURN
        )
    })
    io.observe(root.current!)
    return () => {
      io.disconnect()
      clearInterval(id)
    }
  }, [mine])

  const t = ALL[on]
  const row = (things: Thing[], from: number) => {
    const ink = things.reduce((n, x) => n + wide(x.letter), 0)
    return (
      <div
        className="hr-row"
        style={
          {
            '--ratio': (ink + GAP * (things.length - 1)) / CAP,
            '--gap': `${(100 * GAP) / (ink + GAP * (things.length - 1))}%`,
          } as React.CSSProperties
        }
      >
        {things.map((x, i) => (
          <Letter
            key={i}
            t={x}
            on={on === from + i}
            open={(touched) => {
              setOn(from + i)
              if (touched) setMine(true)
            }}
          />
        ))}
      </div>
    )
  }
  return (
    <section
      ref={root}
      id="top"
      className="hr-spelled"
      aria-labelledby="hr-name"
    >
      <h1 id="hr-name" className="v7-vh">
        {c.first} {c.last}
      </h1>
      <div className="hr-name-block">
        {row(FIRST, 0)}
        {row(LAST, FIRST.length)}
      </div>
      <figure className="hr-spelled-seen" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img key={on} src={t.still} alt="" style={{ objectPosition: t.at }} />
      </figure>
      <div className="hr-spelled-foot">
        <p className="hr-spelled-sub">{c.sub}</p>
        <p key={on} className="hr-spelled-line" aria-hidden="true">
          <b>{t.what}</b> {t.rest}
        </p>
        <Go href={c.go.href} kind="main">
          {c.go.label}
        </Go>
      </div>
    </section>
  )
}
