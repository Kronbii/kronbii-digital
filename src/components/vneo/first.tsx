import { useId, type CSSProperties, type ReactNode } from 'react'

import type { vneo } from '@/content/vneo/site'

import { Go } from './go'
import { SIGNATURE } from './signature-strokes'
import './first.css'

/*
 * The first screen (Rami's pick, 2026-12-30): my name in both scripts, drawn as
 * land on a map. Level lines run round the two of them, evenly apart, and fade;
 * what I stand for is written on one of the lines, in a gap, as a map writes a
 * height. Flat and still: nothing on it moves. The others that were tried are in
 * docs/design-ideas.
 */

/** My name as long as my signature, in the signature's own units. */
const SIZE = 0.2165 * SIGNATURE.wide
const Name = ({ y, children }: { y: number; children: ReactNode }) => (
  <text x={-0.045 * SIZE} y={y} fontSize={SIZE} className="vn-first-name">
    {children}
  </text>
)

function Levels({
  gap,
  last,
  hair,
  size,
  at,
  motto,
  around,
  land,
}: {
  /** between two lines, how many of them, and how thick they are */
  gap: number
  last: number
  hair: number
  /** the words' size, and the height of the line they stand on */
  size: number
  at: number
  motto: string
  /** what the lines run round, and what is drawn there */
  around: ReactNode
  land: ReactNode
}) {
  const id = useId()
  const use = <use href={`#${id}`} />
  return (
    <>
      <defs>
        <g id={id}>{around}</g>
      </defs>
      {/* each line is the edge of a wide stroke, laid on each other from the outside in */}
      {Array.from({ length: last }, (_, i) => last - i).map((n) => (
        <g key={n}>
          <g
            className="vn-first-line"
            style={
              {
                '--much': `${(56 * (1 - n / (last + 1))).toFixed(1)}%`,
              } as CSSProperties
            }
            strokeWidth={2 * gap * n}
          >
            {use}
          </g>
          <g className="vn-first-inside" strokeWidth={2 * (gap * n - hair)}>
            {use}
          </g>
        </g>
      ))}
      <g className="vn-first-land">{land}</g>
      {/* the gap first, whole, then the words */}
      {['vn-first-gap', 'vn-first-motto'].map((c) => (
        <text
          key={c}
          y={at}
          dy=".34em"
          fontSize={size}
          strokeWidth={gap * 0.8}
          className={c}
        >
          {motto}
        </text>
      ))}
    </>
  )
}

export function First({ copy: c }: { copy: typeof vneo.hero }) {
  const name = `${c.first} ${c.last}`
  const id = useId()
  const signature = <use href={`#${id}`} />
  return (
    <section id="top" className="vn-first" aria-labelledby="first-h">
      <h1 id="first-h" className="v7-vh">
        {name}
      </h1>
      <p className="v7-vh">{c.motto}.</p>
      <svg className="vn-first-map" viewBox="0 0 10064 986" aria-hidden="true">
        <defs>
          <g id={id}>
            {SIGNATURE.strokes.map((s) => (
              <path key={s.d.slice(0, 12)} d={s.d} />
            ))}
          </g>
        </defs>
        <Levels
          gap={196}
          last={15}
          hair={9}
          size={178}
          at={884 + 196 * 3}
          motto={c.motto}
          around={
            <>
              {/* round my name as one block, so that the lines stay calm */}
              <path d="M0 190H4540V884H0Z" />
              <g transform="translate(5485 0)">
                {signature}
                {/* and no small pocket between the ي and its dots */}
                <path d="M420 380L1760 420V860L1387 960H895Z" />
              </g>
            </>
          }
          land={
            <>
              <Name y={884}>{name}</Name>
              <g transform="translate(5485 0)">{signature}</g>
            </>
          }
        />
      </svg>
      {/* upright, the one above the other */}
      <svg
        className="vn-first-map is-tall"
        viewBox="0 0 4579 2520"
        aria-hidden="true"
      >
        <Levels
          gap={270}
          last={10}
          hair={15}
          size={262}
          at={2520 + 270 * 3}
          motto={c.motto}
          around={
            <>
              {signature}
              <path d="M0 1826H4579V2520H0Z" />
            </>
          }
          land={
            <>
              {signature}
              <Name y={2520}>{name}</Name>
            </>
          }
        />
      </svg>
      <p className="vn-first-does">{c.sub}</p>
      <Go href={c.go.href} way="down" className="vn-first-go">
        {c.go.label}
      </Go>
    </section>
  )
}
