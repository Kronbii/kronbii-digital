import Link from 'next/link'
import type { ReactNode } from 'react'

import { RaMark } from './emblem'

/*
 * Every link that is drawn as a control, in one system with three kinds:
 *
 *   main  the one thing to do in a view, filled
 *   side  a second choice beside it, outlined
 *   text  words and an arrow, for a way on from what was just read
 *
 * The label is Spline Sans, the sibling of the site's mono; the arrow is his
 * emblem, at the end of a stroke that stretches (go.css). On a card or a row it
 * stands alone, and its direction says where the link goes: right to another
 * page, down on this one, out to another site or a file.
 */

export type Way = 'right' | 'down' | 'out' | 'left'

const PATHS: Record<Way, string> = {
  right: 'M3 8h9.5M8.8 4.2 12.6 8l-3.8 3.8',
  left: 'M13 8H3.5M7.2 4.2 3.4 8l3.8 3.8',
  down: 'M8 3v9.5M4.2 8.8 8 12.6l3.8-3.8',
  out: 'M4.5 11.5l7-7M5.5 4.5h6v6',
}

/** A plain arrow, in a line of text. */
export function Arrow({ way = 'right' }: { way?: Way }) {
  return (
    <svg
      viewBox="0 0 16 16"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={PATHS[way]} />
    </svg>
  )
}

/** The arrow in its tile, on its own: a card's corner, the end of a row. */
export function Eye({
  way = 'right',
  className,
}: {
  way?: Way
  className?: string
}) {
  return (
    <i
      className={`vn-eye ${className ?? ''}`}
      data-way={way}
      aria-hidden="true"
    >
      <RaMark />
    </i>
  )
}

export function Go({
  href,
  kind = 'text',
  way,
  count,
  className,
  children,
}: {
  href: string
  kind?: 'main' | 'side' | 'text'
  /** where it goes; worked out from the address when left out, `null` for no arrow */
  way?: Way | null
  /** how many things are behind it */
  count?: number
  className?: string
  children: ReactNode
}) {
  const away = /^(https?:|mailto:)/.test(href) || href.endsWith('.pdf')
  const here = href.startsWith('#')
  const to = way === undefined ? (away ? 'out' : here ? 'down' : 'right') : way
  const inner = (
    <>
      <span className="vn-go-t">{children}</span>
      {count === undefined ? null : <span className="vn-go-n">{count}</span>}
      {to ? <Eye way={to} /> : null}
    </>
  )
  const props = {
    className: `vn-go ${className ?? ''}`,
    'data-kind': kind,
    'data-bare': to ? undefined : '',
  }
  if (away)
    return (
      <a href={href} target="_blank" rel="noopener" {...props}>
        {inner}
      </a>
    )
  if (here)
    return (
      <a href={href} {...props}>
        {inner}
      </a>
    )
  return (
    <Link href={href} {...props}>
      {inner}
    </Link>
  )
}
