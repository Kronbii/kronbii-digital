/*
 * Rami's emblem, Rā': an archer's bird. Two swept wings meet at a point that
 * is a beak and an arrowhead at once (his sketch), and the far wing is
 * written as the Arabic ر that begins رامي. Drawn in currentColor; the
 * standalone files are public/emblem/ra.svg (and swift.svg, the version
 * without the letter, kept for later).
 */

/** Its three strokes, in the box 8 14 108 96: the beak is at 111 54. */
export const RA = [
  'M12 19 C20 36 46 49.5 111 54 C66 57.5 40 56 26 44 C20 38.5 15.5 30 12 19 Z',
  'M12 98 C20 76.6 46 59.7 111 54 C66 49.6 40 51.5 26 66.6 C20 73.5 15.5 84.2 12 98 Z',
  'M44.5 76 L51 79.5 C50 87.5 44 93.5 36 98 C32.5 100 29.5 102.5 26.5 106 C29 98 33 92.5 38.5 87.5 C42.5 84 44.6 80.5 44.5 76 Z',
]

export function RaMark({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="8 14 108 96"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      {RA.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  )
}
