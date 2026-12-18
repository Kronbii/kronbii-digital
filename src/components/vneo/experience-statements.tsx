'use client'

import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { useEffect, useRef, type CSSProperties } from 'react'

import { Optic } from '@/components/v7/optic'
import { B, focusIn } from '@/components/v7/tempo'
import type { BoardMedia, BoardRole } from '@/content/vneo/experience-board'
import { experience as c } from '@/content/vneo/experience'

import { Slate } from './slate'
import { Gallery, type GalleryItem } from './work/gallery'
import { Lens } from './work/lens'
import { Turntable } from './work/turntable'
import { useRun } from './work/use-run'
import './experience-statements.css'
import './work/scenes.css'

if (typeof window !== 'undefined') gsap.registerPlugin(SplitText)

/*
 * Where I work, read in turn. Each place is one block: its number small, the
 * name set huge (it comes into focus letter by letter, once, as v3's names
 * did) with the organization's logo large beside it in the space the name
 * leaves, my job title large under the name,
 * then one statement of the impact with its human word in the sage serif,
 * one short line, and one picture beside them, changing sides from block to
 * block. CNRS-L's picture takes turns between its heroes (the forecast on
 * Lebanon's real relief, turned in 3D, and the lens over Beirut). Nothing
 * else: no tags, lists or captions.
 */

const isNow = (r: BoardRole) => r.to === 'now'
/** A role's dates as printed: the year it started, or just "Now" while that is not settled. */
const since = (r: BoardRole) =>
  isNow(r)
    ? r.from !== undefined
      ? `${c.strip.since} ${Math.floor(r.from)}`
      : c.now
    : r.when

const esc = (t: string) =>
  t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
/**
 * A statement as fixed markup, its human word in the serif and the punctuation
 * after it kept on its line. It is set as HTML so the words animation (which
 * splits the text into masked words) never fights React over these nodes.
 */
function statementHtml(text: string, hot: string) {
  const i = text.indexOf(hot)
  if (i < 0) return esc(text)
  const after = text.slice(i + hot.length)
  const stick = after.match(/^[,.;:!?]+/)?.[0] ?? ''
  return `${esc(text.slice(0, i))}<span class="vn-xs-keep"><em>${esc(hot)}</em>${esc(stick)}</span>${esc(after.slice(stick.length))}`
}

function Footage({ m }: { m: BoardMedia }) {
  const ref = useRef<HTMLDivElement>(null)
  const { on, still } = useRun(ref)
  useEffect(() => {
    const v = ref.current?.querySelector('video')
    if (!v) return
    if (on && !still) v.play().catch(() => {})
    else v.pause()
  }, [on, still])
  return (
    <div ref={ref} className="vn-xs-fill">
      <video
        src={m.src}
        poster={m.poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={m.alt}
      />
    </div>
  )
}

/** One picture, whatever it is. */
function Hero({ m }: { m: BoardMedia }) {
  if (m.kind === 'lens')
    return (
      <Lens
        inLabel={m.lens?.inLabel ?? c.scenes.lens.in}
        outLabel={m.lens?.outLabel ?? c.scenes.lens.out}
        hint={c.scenes.lens.hint}
        quiet
        scene={
          m.lens
            ? {
                id: 'one',
                label: m.caption,
                input: m.lens.input,
                output: m.lens.output,
                alt: m.alt,
              }
            : undefined
        }
      />
    )
  if (m.kind === 'turntable' && m.frames)
    return <Turntable {...m.frames} alt={m.alt} hint={c.scenes.turn} />
  if (m.kind === 'video' && m.src) return <Footage m={m} />
  if (!m.src) return null
  return (
    <>
      <Optic
        className="vn-xs-fill"
        src={m.src}
        position={m.position}
        fit={m.fit ?? 'cover'}
      />
      <span className="v7-vh">{m.alt}</span>
    </>
  )
}

/** A job's picture: its one hero, or its heroes taking turns. */
function Visual({ r }: { r: BoardRole }) {
  // one lens at most: the first shown (the Beirut pair once approved, the Helene pair standing in until then)
  const heroes = r.media
    .filter((m) => m.hero)
    .filter(
      (m, i, all) =>
        m.kind !== 'lens' || all.findIndex((x) => x.kind === 'lens') === i
    )
  const list = heroes.length ? heroes : r.media.slice(0, 1)
  if (!list.length) return null
  const one = list.length === 1 ? list[0] : null
  return (
    <figure
      className={`vn-xs-visual${list.some((m) => m.pending) ? ' is-pending' : ''}`}
    >
      <div className="vn-xs-frame">
        {one ? (
          <Hero m={one} />
        ) : (
          <Gallery
            bare
            label={`${c.chapter.gallery} ${r.org}`}
            copy={c.gallery}
            items={list.map(
              (m): GalleryItem => ({
                kind: 'custom',
                alt: m.alt,
                caption: m.caption,
                credit: m.credit,
                pending: m.pending,
                node: <Hero m={m} />,
              })
            )}
          />
        )}
      </div>
      {one?.credit ? <figcaption>{one.credit}</figcaption> : null}
    </figure>
  )
}

function Job({ r, i, n }: { r: BoardRole; i: number; n: number }) {
  return (
    <li className="vn-xs-job" data-flip={i % 2 ? '' : undefined}>
      <div className="vn-xs-head">
        <span className="vn-xs-no">
          {String(i + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
        </span>
        <h3
          className="vn-xs-org"
          data-lens=""
          dangerouslySetInnerHTML={{ __html: esc(r.org) }}
        />
        <p className="vn-xs-role">
          {r.role}
          <span>{since(r)}</span>
        </p>
        {r.logo ? (
          <a
            className="vn-xs-logo"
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
      </div>
      <div className="vn-xs-text">
        <p
          className="vn-xs-statement"
          dangerouslySetInnerHTML={{
            __html: r.statement
              ? statementHtml(r.statement.text, r.statement.hot)
              : esc(r.lineShown),
          }}
        />
        {r.support ? <p className="vn-xs-support">{r.support}</p> : null}
      </div>
      <Visual r={r} />
    </li>
  )
}

export function ExperienceStatements({
  roles,
}: {
  roles: BoardRole[]
  now: number
}) {
  const lead = roles.filter((r) => r.kept && r.lead && !r.side)
  const root = useRef<HTMLElement>(null)

  // once per job, as it comes into view: the name letter by letter out of blur and fringe, the statement's
  // words out of a mask, the picture into focus
  useEffect(() => {
    const el = root.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const splits: SplitText[] = []
    const ios: IntersectionObserver[] = []
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.vn-xs-job', el).forEach((job) => {
        const name = job.querySelector<HTMLElement>('.vn-xs-org')!
        const st = job.querySelector<HTMLElement>('.vn-xs-statement')!
        const quiet = job.querySelectorAll(
          '.vn-xs-no, .vn-xs-logo, .vn-xs-role, .vn-xs-support'
        )
        const pic = job.querySelector('.vn-xs-visual')
        const chars = SplitText.create(name, {
          type: 'chars',
          charsClass: 'fx',
        })
        const words = SplitText.create(st, { type: 'words', mask: 'words' })
        splits.push(chars, words)
        chars.chars.forEach(
          (x) => ((x as HTMLElement).style.display = 'inline')
        )
        gsap.set(chars.chars, { opacity: 0 })
        gsap.set(words.words, { yPercent: 110 })
        gsap.set(quiet, { opacity: 0 })
        if (pic) gsap.set(pic, { opacity: 0 })
        const io = new IntersectionObserver(
          ([e]) => {
            if (!e.isIntersecting) return
            io.disconnect()
            ctx.add(() => {
              const tl = gsap.timeline()
              focusIn(tl, job.querySelectorAll('.vn-xs-no, .vn-xs-logo'), 0, {
                blur: 6,
                ca: 0,
                y: 6,
                scale: 1,
              })
              tl.fromTo(
                chars.chars,
                { opacity: 0, filter: 'blur(16px)', '--ca': 18 },
                {
                  opacity: 1,
                  filter: 'blur(0px)',
                  '--ca': 0,
                  duration: 1.5 * B,
                  ease: 'power2.out',
                  stagger: 0.06 * B,
                  clearProps: 'filter',
                },
                0.1 * B
              )
              focusIn(tl, job.querySelector('.vn-xs-role'), 0.6 * B, {
                blur: 8,
                ca: 6,
                y: 10,
                scale: 1,
              })
              tl.to(
                words.words,
                {
                  yPercent: 0,
                  duration: 1.3 * B,
                  ease: 'power3.out',
                  stagger: 0.07 * B,
                },
                0.9 * B
              )
              if (pic)
                focusIn(tl, pic, 0.7 * B, {
                  blur: 16,
                  ca: 12,
                  scale: 1.03,
                  dur: 1.8 * B,
                })
              focusIn(tl, job.querySelector('.vn-xs-support'), 1.5 * B, {
                blur: 6,
                ca: 0,
                y: 8,
                scale: 1,
              })
            })
          },
          { rootMargin: '0px 0px -18% 0px' }
        )
        io.observe(job)
        ios.push(io)
      })
    }, el)
    return () => {
      ios.forEach((io) => io.disconnect())
      splits.forEach((s) => s.revert())
      ctx.revert()
    }
  }, [])

  return (
    <section
      ref={root}
      id="experience"
      className="vn-xs"
      aria-labelledby="exp-h"
    >
      <Slate no={c.no} label={c.label} title={c.title} hot={c.hot} id="exp-h" />
      <ol className="vn-xs-jobs">
        {lead.map((r, i) => (
          <Job key={r.id} r={r} i={i} n={lead.length} />
        ))}
      </ol>
    </section>
  )
}
