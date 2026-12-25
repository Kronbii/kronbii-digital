'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'

import type { BuildCard as Item } from '@/content/vneo/builds'

import { CardClip } from './card-clip'
import { ahead } from './line'
import { playIn, restIn } from './play'
import { useTouchPlay } from './touch-play'
import { Eye } from './go'
import './builds.css'

const at = (name: string, widths: number[], ext: string) =>
  widths.map((w) => `/images/cards/${name}-${w}.${ext} ${w}w`).join(', ')

/*
 * One project as a card: its picture, its name, and a line that is always
 * read whole. A blurred preview of the picture is in the page itself, so on a
 * slow connection a card is never an empty box. The picture rests in the page's Sage, and comes to its own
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
  const { cover, figure, picture: pic } = item
  const sizes = lead
    ? '(max-width: 999px) 100vw, 66vw'
    : '(max-width: 639px) 36vw, (max-width: 999px) 50vw, 33vw'
  return (
    <li
      className="vn-bd vn-has-eye"
      data-lead={lead ? '' : undefined}
      onPointerEnter={(e) => playIn(e.currentTarget)}
      onPointerLeave={(e) => !lead && restIn(e.currentTarget)}
      onFocusCapture={(e) => playIn(e.currentTarget)}
      onBlurCapture={(e) => !lead && restIn(e.currentTarget)}
    >
      <div
        className="vn-bd-pic"
        aria-hidden="true"
        style={{ objectPosition: cover?.position }}
      >
        {pic ? (
          <>
            <i
              className="vn-bd-pre"
              style={{
                backgroundImage: `url(${pic.preview})`,
                backgroundPosition: cover?.position,
              }}
            />
            <picture>
              <source
                type="image/avif"
                srcSet={at(pic.name, pic.widths, 'avif')}
                sizes={sizes}
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/images/cards/${pic.name}-${pic.widths.at(-1)}.webp`}
                srcSet={at(pic.name, pic.widths, 'webp')}
                sizes={sizes}
                width={pic.size[0]}
                height={pic.size[1]}
                alt=""
                loading="lazy"
                decoding="async"
              />
            </picture>
            {cover?.clip ? <CardClip src={cover.clip} lead={lead} /> : null}
          </>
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
  useEffect(() => ahead(list.current!), [view])
  return (
    <ul ref={list} className="vn-bds-list">
      {items.map((item) => (
        <BuildCard key={item.slug} item={item} as={as} />
      ))}
    </ul>
  )
}
