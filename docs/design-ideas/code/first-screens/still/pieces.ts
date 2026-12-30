import { SIGNATURE } from '../signature-strokes'

export type Point = [x: number, y: number]

/** A stroke's outline as rings of points: its edge, and the hole of the loop (drawn with M, l and z only). */
function rings(d: string): Point[][] {
  const out: Point[][] = []
  let [x, y] = [0, 0]
  for (const [, op, rest] of d.matchAll(/([Ml])([^Mlz]*)/g)) {
    const n = rest.match(/-?\d*\.?\d+/g)!.map(Number)
    if (op === 'M') out.push([])
    for (let i = 0; i < n.length; i += 2) {
      ;[x, y] = op === 'M' ? [n[i], n[i + 1]] : [x + n[i], y + n[i + 1]]
      out.at(-1)!.push([x, y])
    }
  }
  return out
}
/** Twice the area, and the sums that give the middle; a hole counts against its edge. */
function weigh(p: Point[]) {
  let [a, x, y] = [0, 0, 0]
  p.forEach(([x0, y0], i) => {
    const [x1, y1] = p[(i + 1) % p.length]
    const c = x0 * y1 - x1 * y0
    a += c
    x += (x0 + x1) * c
    y += (y0 + y1) * c
  })
  const s = Math.sign(a)
  return [a * s, x * s, y * s]
}
/** Where a piece of even thickness balances. */
function centre(all: Point[][]): Point {
  const [a, x, y] = all.map(weigh).reduce((t, w) => t.map((v, i) => v - w[i]))
  return [x / (3 * a), y / (3 * a)]
}

export const PIECES = SIGNATURE.strokes.map((s) => {
  const r = rings(s.d)
  return { d: s.d, rings: r, edge: r[0], centre: centre(r) }
})
/** The upper edge of a piece at x. */
export const topAt = (p: Point[], x: number) =>
  Math.min(...p.filter(([a]) => Math.abs(a - x) < 24).map(([, b]) => b))

/** The level line at a distance from the signature, on its upper or lower side, from one x to another. */
export function level(far: number, side: 1 | -1, from: number, to: number) {
  const all = PIECES.flatMap((p) => p.edge)
  const out: string[] = []
  for (let x = from; x <= to; x += 30) {
    let y = -Infinity
    for (const [a, b] of all) {
      const d = far * far - (x - a) ** 2
      if (d > 0) y = Math.max(y, b * side + Math.sqrt(d))
    }
    out.push(`${x} ${(y * side).toFixed(1)}`)
  }
  return `M${out.join('L')}`
}
