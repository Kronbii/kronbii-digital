'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

import type { BuildCard as Item } from '@/content/vneo/builds'

import { CardClip } from './card-clip'
import { CardPoster } from './card-poster'
import { ahead } from './line'
import { playIn, restIn } from './play'
import { Eye } from './go'
import './builds.css'

const at = (name: string, widths: number[], ext: string) =>
  widths.map((w) => `/images/cards/${name}-${w}.${ext} ${w}w`).join(', ')

/*
 * One project as a card: its poster, its name, and a line that is always read
 * whole. The poster moves once, when it is first seen, and then stands still.
 * Under it is the real thing: pointed at, or reached with the keyboard, the
 * poster gives way to the project's own photograph or footage. That is asked
 * for only then, and the poster stays until it is there.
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
  const li = useRef<HTMLLIElement>(null)
  const [near, setNear] = useState(false)
  const { cover, figure, picture: pic } = item
  const sizes = lead
    ? '(max-width: 999px) 100vw, 66vw'
    : '(max-width: 639px) 36vw, (max-width: 999px) 50vw, 33vw'
  const come = () => {
    setNear(true)
    playIn(li.current)
  }
  // the first time, its footage is in the page only after this
  useEffect(() => {
    const el = li.current
    if (!near || !el) return
    if (!pic) el.dataset.real = ''
    if (el.dataset.live === '') playIn(el)
  }, [near, pic])

  return (
    <li
      ref={li}
      className="vn-bd vn-has-eye"
      data-lead={lead ? '' : undefined}
      onPointerEnter={(e) => e.pointerType === 'mouse' && come()}
      onPointerLeave={() => restIn(li.current)}
      onFocusCapture={(e) => e.target.matches(':focus-visible') && come()}
      onBlurCapture={() => restIn(li.current)}
    >
      <div className="vn-bd-pic" aria-hidden="true">
        {!near ? null : pic ? (
          <div
            className="vn-bd-real"
            style={{ objectPosition: cover?.position }}
          >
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
                alt=""
                decoding="async"
                onLoad={() => li.current && (li.current.dataset.real = '')}
              />
            </picture>
            {cover?.clip ? <CardClip src={cover.clip} /> : null}
          </div>
        ) : figure ? (
          <p className="vn-bd-fig">
            <b>{figure.big}</b>
            <span>{figure.small}</span>
          </p>
        ) : null}
        {item.poster ? (
          <CardPoster name={item.poster} at={item.at} sizes={sizes} />
        ) : null}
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
  useEffect(() => ahead(list.current!), [view])
  return (
    <ul ref={list} className="vn-bds-list">
      {items.map((item) => (
        <BuildCard key={item.slug} item={item} as={as} />
      ))}
    </ul>
  )
}
