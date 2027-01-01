'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'

import { Optic } from '@/components/v7/optic'
import type { rooms } from '@/content/vneo/rooms'

import { arrive } from './arrive'
import { copies } from './pictures'
import { Opening } from './poster'
import { Eye, Go } from './go'
import { Crowd } from './signs/crowd'
import './rooms.css'

/*
 * In the community, people first. OmniSign opens it (signs/crowd.tsx), then four
 * years of NASA Space Apps Beirut: the hall behind me, edge to edge, with the
 * scale of it said once, beside the picture it belongs to. Then the talk, with its slide, next to the other
 * rooms as three plain lines, large enough to read in passing.
 */

const external = (href: string) => /^https?:\/\//.test(href)

export function Rooms({ copy: c }: { copy: typeof rooms }) {
  const root = useRef<HTMLElement>(null)
  const { lead, talk, others } = c

  // once each, on first sight
  useEffect(() => {
    const el = root.current!
    const lead = arrive(
      el,
      [
        { who: '.vn-rm-hall', takes: 2 },
        { who: '.vn-rm-name', at: 0.4, takes: 1.4, y: 14, blur: 12 },
        { who: '.vn-rm-role', at: 0.8, y: 8 },
        { who: '.vn-rm-figs b', at: 0.9, every: 0.3, y: 12, blur: 8 },
        { who: '.vn-rm-figs span, .vn-rm-foot', at: 1.2, every: 0.25, y: 8 },
      ],
      { mark: '.vn-rm-lead', margin: '-22%' }
    )
    const rest = arrive(
      el,
      [
        { who: '.vn-rm-talk', y: 16 },
        { who: '.vn-rm-lines li', at: 0.3, every: 0.25, y: 14 },
      ],
      { mark: '.vn-rm-rest' }
    )
    return () => {
      lead()
      rest()
    }
  }, [])

  return (
    <section
      ref={root}
      id="community"
      className="vn-rm"
      aria-labelledby="community-h"
    >
      <Opening art="night" title={c.title} hot={c.hot} id="community-h" />

      <Crowd />

      <article className="vn-rm-lead">
        <div className="vn-rm-hall">
          <Optic
            className="vn-rm-fill"
            {...copies(lead.image.src, '70vw')}
            src={lead.image.src}
            position="50% 62%"
          />
          <span className="v7-vh">{lead.image.alt}</span>
        </div>
        <div className="vn-rm-text">
          <h3
            className="vn-rm-name fx"
            data-lens="0.5"
            suppressHydrationWarning
          >
            {lead.title}
          </h3>
          <p className="vn-rm-role">
            {lead.role} <span>{lead.when}</span>
          </p>
          <ul className="vn-rm-figs">
            {lead.figures.map((f) => (
              <li key={f.label}>
                <b className="fx">{f.value}</b>
                <span>{f.label}</span>
              </li>
            ))}
          </ul>
          <div className="vn-rm-foot">
            <p>{lead.note}</p>
            <Go href={lead.href} className="vn-rm-go">
              {lead.go}
            </Go>
          </div>
        </div>
      </article>

      <div className="vn-rm-rest">
        <article className="vn-rm-talk vn-has-eye">
          <Eye className="is-corner" />
          <Link
            href={talk.href}
            className="vn-rm-over"
            aria-label={`${talk.event}: ${talk.title}`}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            {...copies(talk.image.src, '36vw')}
            src={talk.image.src}
            alt={talk.image.alt}
            width={1100}
            height={619}
            loading="lazy"
            decoding="async"
          />
          <p className="vn-rm-when">{talk.when}</p>
          <h3>{talk.event}</h3>
          <p>{talk.note}</p>
        </article>
        <ul className="vn-rm-lines">
          {others.map((o) => {
            const inner = (
              <>
                <span className="vn-rm-when">{o.when}</span>
                <h3>
                  {o.title}
                  <Eye way={external(o.href) ? 'out' : 'right'} />
                </h3>
                <p>{o.note}</p>
              </>
            )
            return (
              <li key={o.title}>
                {external(o.href) ? (
                  <a
                    className="vn-has-eye"
                    href={o.href}
                    target="_blank"
                    rel="noopener"
                  >
                    {inner}
                  </a>
                ) : (
                  <Link className="vn-has-eye" href={o.href}>
                    {inner}
                  </Link>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
