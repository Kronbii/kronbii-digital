'use client'

import Link from 'next/link'
import { useRef } from 'react'

import type { BuildCard as Item } from '@/content/vneo/builds'

import { AutoVideo } from './auto-video'
import { copies } from './pictures'
import { playIn, restIn } from './play'
import { useTouchPlay } from './touch-play'
import { Eye } from './go'
import './builds.css'

/*
 * One project as a card: its picture, its name, and a line that is always
 * read whole. The picture rests in the page's Sage, and comes to its own
 * colours (and plays, if it is footage) while it is pointed at, focused, or on
 * a touch screen crossing the middle of the screen. A `lead` card is in colour
 * from the start.
 */
export function BuildCard({
  item,
  lead = false,
  as: H = 'h3',
}: {
  item: Item
  lead?: boolean
  as?: 'h2' | 'h3'
}) {
  const { cover, figure } = item
  const at = cover?.position ? { objectPosition: cover.position } : undefined
  return (
    <li
      className="vn-bd vn-has-eye"
      data-lead={lead ? '' : undefined}
      onPointerEnter={(e) => playIn(e.currentTarget)}
      onPointerLeave={(e) => !lead && restIn(e.currentTarget)}
      onFocusCapture={(e) => playIn(e.currentTarget)}
      onBlurCapture={(e) => !lead && restIn(e.currentTarget)}
    >
      <div className="vn-bd-pic" aria-hidden="true" style={at}>
        {cover?.src.endsWith('.mp4') ? (
          <AutoVideo
            src={cover.src}
            poster={cover.poster ?? ''}
            alt=""
            held={!lead}
            card
          />
        ) : cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            {...copies(cover.src, '34vw')}
            src={cover.src}
            alt=""
            loading="lazy"
            decoding="async"
          />
        ) : (
          <p className="vn-bd-fig">
            <b>{figure?.big ?? item.title}</b>
            {figure ? <span>{figure.small}</span> : null}
          </p>
        )}
        <Eye className="is-corner" />
      </div>
      <div className="vn-bd-cap">
        <H>
          <Link href={item.href}>{item.title}</Link>
        </H>
        <p>{item.line}</p>
      </div>
    </li>
  )
}

/** A plain grid of them; `view` names what is shown when it changes (a filter). */
export function CardList({
  items,
  as,
  view,
}: {
  items: Item[]
  as?: 'h2' | 'h3'
  view?: string
}) {
  const list = useRef<HTMLUListElement>(null)
  useTouchPlay(list, view)
  return (
    <ul ref={list} className="vn-bds-list">
      {items.map((item) => (
        <BuildCard key={item.slug} item={item} as={as} />
      ))}
    </ul>
  )
}
