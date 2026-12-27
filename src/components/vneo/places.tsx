'use client'

import dynamic from 'next/dynamic'
import Link from 'next/link'
import { useEffect, useRef, type CSSProperties } from 'react'

import { Optic } from '@/components/v7/optic'
import type { BoardMedia, BoardRole } from '@/content/vneo/experience-board'
import { experience as c } from '@/content/vneo/experience'

import { arrive, type Arrival } from './arrive'
import { copies } from './pictures'
import { Slate } from './slate'
import { Lens } from './work/lens'
import { Turntable } from './work/turntable'
import { Go } from './go'
import './work/scenes.css'
import './places.css'

/*
 * Where I work, the pictures first. The statements stay (the name huge, my
 * title, one bold line, one short one), but no picture sits in a box beside
 * them any more: each job is a scene the width of the screen, set the way the
 * first screen is. A photograph runs off the edge and fades into the page; an
 * object stands on the page itself (the equipment for CNRS-L; the Ishara
 * glove, to be turned); INJAZ, two teams and two awards, is three pictures side by side. The
 * four are composed differently, so going down the page feels like walking
 * from one place to the next, not like reading four rows of a table.
 */

/** A role's dates as printed: the year it started, or just "Now" while that is not settled. */
const since = (r: BoardRole) =>
  r.to === 'now'
    ? r.from !== undefined
      ? `${c.strip.since} ${Math.floor(r.from)}`
      : c.now
    : r.when

const esc = (t: string) =>
  t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
/** A statement as fixed markup (arrive.ts re-wraps its words), its human word in the accent with the punctuation after it. */
function statementHtml(text: string, hot: string) {
  const i = text.indexOf(hot)
  if (i < 0) return esc(text)
  const after = text.slice(i + hot.length)
  const stick = after.match(/^[,.;:!?]+/)?.[0] ?? ''
  return `${esc(text.slice(0, i))}<span class="vn-pl-keep"><em>${esc(hot)}</em>${esc(stick)}</span>${esc(after.slice(stick.length))}`
}

function Photo({ m }: { m: BoardMedia }) {
  return (
    <>
      <Optic
        className="vn-pl-fill"
        src={m.src!}
        {...copies(m.src!, '60vw')}
        position={m.position}
      />
      <span className="v7-vh">{m.alt}</span>
    </>
  )
}

/** A thing cut out of its background: it lies on the page itself, in either look, by its shadow alone. */
function Stand({ m }: { m: BoardMedia }) {
  const at = m.src!.replace(/\.webp$/, '')
  const set = (ext: string) => `${at}-900.${ext} 900w, ${at}.${ext} 1587w`
  const sizes = '(max-width: 960px) 100vw, min(56vw, 880px)'
  return (
    <picture className="vn-pl-stand">
      <source type="image/avif" srcSet={set('avif')} sizes={sizes} />
      <img
        src={`${at}-900.webp`}
        srcSet={set('webp')}
        sizes={sizes}
        width={1587}
        height={1124}
        alt={m.alt}
        loading="lazy"
        decoding="async"
      />
    </picture>
  )
}

/** The job's own pictures, by how its scene is set. */
function Scene({ r }: { r: BoardRole }) {
  // only what is public: the page in development is the page that ships
  const media = r.media.filter((m) => !m.pending)
  const hero = media.find((m) => m.hero) ?? media[0]
  if (!hero) return null

  if (r.look === 'trio')
    return (
      <div className="vn-pl-trio">
        {media.slice(0, 3).map((m) => (
          <figure key={m.src} data-main={m === hero ? '' : undefined}>
            <div className="vn-pl-frame">
              <Photo m={m} />
            </div>
            <figcaption>{m.caption}</figcaption>
          </figure>
        ))}
      </div>
    )
  return (
    <div className="vn-pl-scene">
      {hero.kind === 'turntable' && hero.frames ? (
        <Turntable {...hero.frames} alt={hero.alt} hint={c.scenes.turn} />
      ) : hero.kind === 'stand' ? (
        <Stand m={hero} />
      ) : (
        <Photo m={hero} />
      )}
    </div>
  )
}

/** A second thing from the same job, small in the corner of its scene: CNRS-L's lens over real satellite pictures, opening the project behind it. */
function Aside({ r }: { r: BoardRole }) {
  const lens = r.media.find((m) => m.kind === 'lens' && !m.pending)
  const work = r.threads.find((t) => !t.pending && t.href)
  if (!lens || !work?.href) return null
  return (
    <aside className="vn-pl-aside" aria-label={work.title}>
      <div className="vn-pl-frame">
        <Lens
          inLabel={c.scenes.lens.in}
          outLabel={c.scenes.lens.out}
          hint={c.scenes.lens.hint}
          quiet
        />
      </div>
      <Go href={work.href} className="vn-pl-go">
        {work.title}
      </Go>
    </aside>
  )
}

function Place({ r }: { r: BoardRole }) {
  const more = r.writing[0]
  const credit =
    r.look === 'trio'
      ? undefined
      : r.media.find((m) => !m.pending && m.kind !== 'lens')?.credit
  return (
    <li
      className="vn-pl-job"
      data-look={r.look ?? 'photo'}
      data-side={r.pictureSide}
      data-id={r.id}
    >
      <Scene r={r} />
      <div className="vn-pl-head">
        <h3
          className="vn-pl-org"
          data-lens=""
          // the lens may set its offsets here before React arrives
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: esc(r.org) }}
        />
        <p className="vn-pl-role">
          {r.role}
          <span>{since(r)}</span>
        </p>
      </div>
      {r.logo ? (
        <a
          className="vn-pl-logo"
          href={r.href}
          target="_blank"
          rel="noopener"
          data-lock={c.strip.site}
          aria-label={`${c.strip.site} ${r.org}`}
        >
          <span
            aria-hidden="true"
            style={
              {
                '--logo': `url(${r.logo.src})`,
                '--ratio': r.logo.ratio,
                '--size': r.logo.size,
              } as CSSProperties
            }
          />
        </a>
      ) : null}
      <div className="vn-pl-say">
        <p
          className="vn-pl-statement"
          dangerouslySetInnerHTML={{
            __html: r.statement
              ? statementHtml(r.statement.text, r.statement.hot)
              : esc(r.lineShown),
          }}
        />
        <div className="vn-pl-more">
          {r.support ? <p className="vn-pl-support">{r.support}</p> : null}
          {more ? (
            <Go href={more.href} className="vn-pl-go">
              {c.strip.how}
            </Go>
          ) : null}
        </div>
      </div>
      <Aside r={r} />
      {credit ? <p className="vn-pl-credit">{credit}</p> : null}
    </li>
  )
}

const ARRIVAL: Arrival[] = [
  { who: '.vn-pl-scene, .vn-pl-trio figure', every: 0.25, takes: 2, y: 14 },
  { who: '.vn-pl-org', at: 0.2, takes: 1.5, y: 12, blur: 14 },
  { who: '.vn-pl-role, .vn-pl-logo', at: 0.7, y: 10 },
  {
    who: '.vn-pl-statement',
    at: 0.8,
    every: 0.07,
    takes: 1.3,
    y: 18,
    words: true,
  },
  {
    who: '.vn-pl-more, .vn-pl-aside, .vn-pl-credit',
    at: 1.4,
    every: 0.2,
    y: 8,
  },
]

export function Places({ roles }: { roles: BoardRole[] }) {
  const lead = roles.filter((r) => r.kept && r.lead && !r.side)
  const root = useRef<HTMLElement>(null)

  // once per job, as it comes into view: the scene first, then the name into focus, then the statement
  useEffect(() => {
    const jobs = root.current!.querySelectorAll<HTMLElement>('.vn-pl-job')
    const undo = Array.from(jobs, (job) =>
      arrive(job, ARRIVAL, { margin: '-18%' })
    )
    return () => undo.forEach((f) => f())
  }, [])

  return (
    <section
      ref={root}
      id="experience"
      className="vn-pl"
      aria-labelledby="exp-h"
    >
      <Slate no={c.no} label={c.label} title={c.title} hot={c.hot} id="exp-h" />
      <ol className="vn-pl-list">
        {lead.map((r) => (
          <Place key={r.id} r={r} />
        ))}
      </ol>
    </section>
  )
}
