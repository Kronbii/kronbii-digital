'use client'

import { gsap } from 'gsap'
import Link from 'next/link'
import { useEffect, useRef } from 'react'

import { FringePath } from '@/components/v7/optic'
import { B, drawIn, focusIn } from '@/components/v7/tempo'
import { community } from '@/content/vneo/site'

import { Slate } from './slate'
import { Turntable } from './work/turntable'
import './work/scenes.css'
import './community.css'

/*
 * In the community: the scale of it first, one row of figures the entries
 * already say, then the work grouped by what I do there. Organizing leads,
 * with four years of NASA Space Apps Beirut beside Lebanon's first IEEE
 * Micromouse and National Physics Day; then mentoring at INJAZ, and the talk
 * and workshops. Each tile has one small piece of motion of its own, played
 * once when it comes into view.
 */

function useOnSight(build: (el: HTMLElement, tl: gsap.core.Timeline) => void) {
  const ref = useRef<HTMLLIElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true })
      build(el, tl)
      tl.progress(0)
      const io = new IntersectionObserver(
        ([e]) => {
          if (e.intersectionRatio >= 0.5) {
            io.disconnect()
            tl.play(0)
          }
        },
        { threshold: [0, 0.5] }
      )
      io.observe(el)
      const again = () => {
        if (!tl.isActive() && tl.progress() === 1) tl.play(0)
      }
      el.addEventListener('pointerenter', again)
      return () => {
        io.disconnect()
        el.removeEventListener('pointerenter', again)
      }
    }, el)
    return () => ctx.revert()
    // build is static per tile
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return ref
}

function Talk() {
  const t = community.talk
  const ref = useOnSight((_, tl) => {
    focusIn(tl, '.vn-talk-slide', 0, { ca: 12, blur: 14, scale: 1.04 })
    focusIn(tl, '.vn-talk-title', 0.6 * B, { ca: 8, y: 14 })
    tl.fromTo(
      '.vn-demo',
      { opacity: 0, scale: 0.7 },
      { opacity: 1, scale: 1, duration: 0.6 * B, ease: 'back.out(2)' },
      2 * B
    )
    tl.fromTo(
      '.vn-demo i',
      { opacity: 1 },
      {
        opacity: 0.25,
        duration: B / 2,
        repeat: 5,
        yoyo: true,
        ease: 'sine.inOut',
      },
      2.4 * B
    )
  })
  return (
    <li ref={ref} className="vn-ctile is-talk">
      <Link
        href={t.href}
        className="vn-tile-link"
        aria-label={`${t.label}, ${t.event}: ${t.title}`}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="vn-ctile-photo"
        src={t.image.src}
        alt={t.image.alt}
        loading="lazy"
      />
      <div className="vn-talk-slide" aria-hidden="true">
        <span className="vn-talk-event">
          {t.event} · {t.when}
        </span>
        <span className="vn-talk-title fx">{t.title}</span>
        <span className="vn-demo">
          <i />
          {t.demo}
        </span>
      </div>
      <div className="vn-tile-cap">
        <span className="vn-tile-kind">{t.label}</span>
        <h3>{t.event}</h3>
        <p>{t.note}</p>
      </div>
    </li>
  )
}

function Workshops() {
  const w = community.workshops
  const ref = useOnSight((_, tl) => {
    drawIn(tl, '.vn-git-main', 0, 1.4 * B)
    drawIn(tl, '.vn-git-branch', 0.8 * B, 1.2 * B, 0.3 * B)
    tl.fromTo(
      '.vn-git circle',
      { scale: 0, transformOrigin: '50% 50%' },
      { scale: 1, duration: 0.4 * B, ease: 'back.out(2.4)', stagger: 0.2 * B },
      1.2 * B
    )
  })
  return (
    <li ref={ref} className="vn-ctile is-workshops">
      <Link
        href={w.href}
        className="vn-tile-link"
        aria-label={`${w.label}: ${w.title}`}
      />
      <svg className="vn-git" viewBox="0 0 400 160" aria-hidden="true">
        <FringePath className="vn-git-main" d="M 20 110 L 380 110" width={4} />
        <FringePath
          className="vn-git-branch"
          d="M 80 110 C 110 110 110 50 150 50 L 220 50 C 260 50 260 110 290 110"
          width={3}
        />
        <FringePath
          className="vn-git-branch"
          d="M 170 110 C 195 110 195 140 225 140 L 250 140"
          width={3}
        />
        <circle cx="80" cy="110" r="8" />
        <circle cx="150" cy="50" r="7" />
        <circle cx="220" cy="50" r="7" />
        <circle cx="290" cy="110" r="9" />
        <circle cx="250" cy="140" r="7" />
      </svg>
      <div className="vn-tile-cap">
        <span className="vn-tile-kind">{w.label}</span>
        <h3>{w.title}</h3>
        <ul className="vn-tile-list">
          {w.items.map((it) => (
            <li key={it}>{it}</li>
          ))}
        </ul>
      </div>
    </li>
  )
}

function Mentoring() {
  const m = community.mentoring
  const ref = useOnSight((_, tl) => {
    focusIn(tl, '.vn-ctile-photo', 0, { blur: 14, scale: 1.04 })
  })
  return (
    <li ref={ref} className="vn-ctile is-mentoring">
      <Link
        href={m.href}
        className="vn-tile-link"
        aria-label={`${m.label}: ${m.title}`}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="vn-ctile-photo"
        src={m.image.src}
        alt={m.image.alt}
        loading="lazy"
      />
      <div className="vn-tile-cap">
        <span className="vn-tile-kind">{m.label}</span>
        <h3>{m.title}</h3>
        <p>{m.note}</p>
      </div>
    </li>
  )
}

function Organizing() {
  const m = community.organizing
  const ref = useOnSight((_, tl) => {
    focusIn(tl, '.vn-year', 0, { stagger: 0.5 * B, ca: 10, y: 10 })
    tl.fromTo(
      '.vn-years-line',
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 2 * B,
        ease: 'power2.inOut',
        transformOrigin: '0 50%',
      },
      0
    )
  })
  return (
    <li ref={ref} className="vn-ctile is-organizing">
      <Link
        href={m.href}
        className="vn-tile-link"
        aria-label={`${m.label}: ${m.title}`}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="vn-ctile-photo"
        src={m.image.src}
        alt={m.image.alt}
        loading="lazy"
      />
      <div className="vn-ctile-side">
        <div className="vn-years" aria-hidden="true">
          <span className="vn-years-line" />
          {m.years.map((y) => (
            <span key={y} className="vn-year fx">
              {y}
            </span>
          ))}
        </div>
        <div className="vn-tile-cap">
          <span className="vn-tile-kind">{m.label}</span>
          <h3>{m.title}</h3>
          <p>{m.note}</p>
        </div>
      </div>
    </li>
  )
}

/** The Chronos school programme: its rover turning, then the words. Development only for now. */
function PreUni() {
  const t = community.preUni
  return (
    <li className="vn-ctile vn-cturn is-pending">
      <div className="vn-cturn-stage">
        <Turntable {...t.frames} alt={t.alt} hint={t.turn} />
      </div>
      <div className="vn-tile-cap">
        <span className="vn-tile-kind">
          {t.label} · {t.when}
        </span>
        <h3>
          <a href={t.href} target="_blank" rel="noopener">
            {t.title}
          </a>
        </h3>
        <p>{t.note}</p>
      </div>
    </li>
  )
}

/** A tile led by one big figure: Micromouse and Physics Day. */
function Figure({ t, kind }: { t: typeof community.micromouse; kind: string }) {
  const ref = useOnSight((_, tl) => {
    focusIn(tl, '.vn-cfig-big', 0, {
      ca: 14,
      blur: 14,
      scale: 1.08,
      dur: 1.6 * B,
    })
    focusIn(tl, '.vn-cfig-big small', 0.7 * B, { ca: 6, y: 8, blur: 6 })
  })
  const ext = t.href.startsWith('http')
  return (
    <li ref={ref} className={`vn-ctile vn-cfig is-${kind}`}>
      {ext ? (
        <a
          href={t.href}
          className="vn-tile-link"
          target="_blank"
          rel="noopener"
          aria-label={`${t.title}: ${t.note}`}
        />
      ) : (
        <Link
          href={t.href}
          className="vn-tile-link"
          aria-label={`${t.title}: ${t.note}`}
        />
      )}
      <p className="vn-cfig-big fx" aria-hidden="true">
        {t.big}
        <small>{t.bigNote}</small>
      </p>
      <div className="vn-tile-cap">
        <span className="vn-tile-kind">
          {t.label} · {t.when}
        </span>
        <h3>{t.title}</h3>
        <p>{t.note}</p>
      </div>
    </li>
  )
}

function Figures() {
  const ref = useRef<HTMLUListElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true })
      focusIn(tl, '.vn-cfigs b', 0, {
        stagger: 0.3 * B,
        ca: 12,
        blur: 12,
        y: 10,
      })
      focusIn(tl, '.vn-cfigs span', 0.5 * B, {
        stagger: 0.3 * B,
        blur: 6,
        ca: 0,
        y: 6,
      })
      tl.fromTo(
        el,
        { '--draw': 0 },
        { '--draw': 1, duration: 2.4 * B, ease: 'power3.out' },
        0
      )
      tl.progress(0)
      const io = new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting) {
            io.disconnect()
            tl.play(0)
          }
        },
        { rootMargin: '0px 0px -15% 0px' }
      )
      io.observe(el)
      return () => io.disconnect()
    }, el)
    return () => ctx.revert()
  }, [])
  return (
    <ul ref={ref} className="vn-cfigs">
      {community.figures.map((f) => (
        <li key={f.label}>
          <b className="fx">
            {f.value}
            {'unit' in f && f.unit ? <small> {f.unit}</small> : null}
          </b>
          <span>{f.label}</span>
        </li>
      ))}
    </ul>
  )
}

export function Community() {
  const c = community
  return (
    <section
      id="community"
      className="vn-community"
      aria-labelledby="community-h"
    >
      <Slate
        no={4}
        label={c.label}
        title={c.title}
        hot={c.hot}
        id="community-h"
      >
        <p className="vn-xv3-lede">{c.lede}</p>
      </Slate>
      <Figures />
      <div className="vn-cgroups">
        <section className="vn-cgroup is-organizing" aria-labelledby="cg-org">
          <h3 id="cg-org" className="vn-cgroup-h">
            {c.groups.organizing}
          </h3>
          <ul className="vn-cgrid">
            <Organizing />
            <Figure t={c.micromouse} kind="micromouse" />
            <Figure t={c.physics} kind="physics" />
          </ul>
        </section>
        {/* INJAZ is a main job in the experience section now; the Chronos school programme waits for Rami's word */}
        {process.env.NODE_ENV !== 'production' ? (
          <section className="vn-cgroup is-mentoring" aria-labelledby="cg-men">
            <h3 id="cg-men" className="vn-cgroup-h">
              {c.groups.mentoring}
            </h3>
            <ul className="vn-cgrid">
              <PreUni />
            </ul>
          </section>
        ) : null}
        <section className="vn-cgroup is-speaking" aria-labelledby="cg-spk">
          <h3 id="cg-spk" className="vn-cgroup-h">
            {c.groups.speaking}
          </h3>
          <ul className="vn-cgrid">
            <Talk />
            <Workshops />
          </ul>
        </section>
      </div>
    </section>
  )
}
