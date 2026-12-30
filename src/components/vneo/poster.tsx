import type { CSSProperties } from 'react'

import { FIRST_LIGHT } from './poster-light'
import './poster.css'

/*
 * The printed posters (Rami, 2026-12-30: "magnificent"): one opens every part of
 * the home page, with the part's heading on its dark foot, and the last says
 * hello. Real things under one light, printed in nine tones of olive or amber;
 * they are drawn by docs/design-ideas/code/posters, which also says how.
 */
const AT = '/images/vneo/posters'
const ALT = {
  beirut:
    'Printed poster of the Raouche rocks in Beirut, Mount Lebanon in snow behind the city.',
  night:
    'Printed poster of people on a hill at night with a telescope, looking at Saturn.',
  medals: 'Printed poster of five trophies on a shelf.',
  workshop:
    'Printed poster of my landmine rover on a workbench under a lamp, its arm over a target.',
  ahla: 'Ahla, hello in Arabic, sailing on the sea at sunset.',
}
export type Art = keyof typeof ALT

const light = (v: string) => `url(data:image/webp;base64,${v})`

export function Poster({ art }: { art: Art }) {
  return (
    <picture
      className="vn-poster-print"
      style={
        {
          '--wide': light(FIRST_LIGHT[art].wide),
          '--tall': light(FIRST_LIGHT[art].tall),
        } as CSSProperties
      }
    >
      {/* an upright screen has a print of its own */}
      <source
        media="(max-aspect-ratio: 9/10)"
        srcSet={`${AT}/${art}-tall.webp`}
      />
      <img
        src={`${AT}/${art}-1600.webp`}
        srcSet={`${AT}/${art}-1600.webp 1600w, ${AT}/${art}-2400.webp 2400w`}
        sizes="100vw"
        alt={ALT[art]}
        // the page is made of them: they come right after the first screen, not when they are reached
        fetchPriority="low"
        decoding="async"
      />
    </picture>
  )
}

/** A part of the page opens with its poster; its heading is the part's own. */
export function Opening({
  art,
  title,
  hot,
  id,
}: {
  art: Art
  title: string
  /** the title's one word in the accent */
  hot: string
  id: string
}) {
  const [a, b] = title.split(hot)
  return (
    <header className="vn-poster">
      <Poster art={art} />
      <h2 id={id}>
        {a}
        <em>{hot}</em>
        {b}
      </h2>
    </header>
  )
}
