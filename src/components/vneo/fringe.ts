/**
 * The chromatic aberration (leaf green on one side of things, amber on the other)
 * is off everywhere since 2026-12-30: "Remove the chromatic aberration from the
 * website. Don't remove the code." `true` brings all of it back: the lens on the
 * headings (lens.tsx), the split of the photographs (v7's optic.tsx), and what
 * fringe.css takes away.
 */
export const FRINGE: boolean = false
