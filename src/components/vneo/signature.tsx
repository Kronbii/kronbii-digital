import type { CSSProperties } from 'react'

import { SIGNATURE } from './signature-strokes'

import './signature.css'

/*
 * رامي, as I sign it, in ink that thins to a point. The page signs by itself,
 * once: each stroke is there whole, behind a mask, and the mask is a line drawn
 * the way the pen went. No script; under reduced motion it is simply there.
 */

/** Milliseconds each stroke takes, a long one going faster, and a breath between them. */
const TAKES = SIGNATURE.strokes.map((s) => Math.round(8 * s.long ** 0.57))
const FROM = TAKES.map(
  (_, i) => TAKES.slice(0, i).reduce((a, b) => a + b, 0) + i * 90
)

export function Signature({
  className = '',
  wait = 300,
}: {
  className?: string
  /** milliseconds before the pen comes down */
  wait?: number
}) {
  const { wide, high, wipe, strokes } = SIGNATURE
  return (
    <div
      className={`vn-sign ${className}`}
      role="img"
      aria-label="Rami, signed in Arabic"
    >
      <svg viewBox={`0 0 ${wide} ${high}`} aria-hidden="true" focusable="false">
        {strokes.map((s, i) => (
          <mask
            key={i}
            id={`vn-sign-${i}`}
            maskUnits="userSpaceOnUse"
            x={-60}
            y={-60}
            width={wide + 120}
            height={high + 120}
          >
            <path
              d={s.pen}
              pathLength={1}
              strokeWidth={wipe}
              style={
                {
                  '--takes': `${TAKES[i]}ms`,
                  '--from': `${wait + FROM[i]}ms`,
                } as CSSProperties
              }
            />
          </mask>
        ))}
        {strokes.map((s, i) => (
          <path
            key={i}
            d={s.d}
            fillRule="evenodd"
            mask={`url(#vn-sign-${i})`}
          />
        ))}
      </svg>
    </div>
  )
}
