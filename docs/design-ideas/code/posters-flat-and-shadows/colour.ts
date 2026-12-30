/*
 * The posters in the site's own colours. Every colour of a drawing is taken
 * apart in OKLCH and moved toward olive: `site` keeps a dusk of olive, amber,
 * clay and deep green; `olive` keeps the light and dark alone, with a little
 * amber where the drawing was warmest; `full` leaves it as it was drawn.
 */
export type Ink = 'olive' | 'site' | 'full' | 'brand'

const lin = (v: number) =>
  v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
const gam = (v: number) =>
  v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055

function toLch(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) =>
    lin(parseInt(hex.slice(i, i + 2), 16) / 255)
  )
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b)
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b)
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s
  return [L, Math.hypot(A, B), ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360]
}
function toHex(L: number, c: number, h: number): string {
  const a = c * Math.cos((h * Math.PI) / 180)
  const b = c * Math.sin((h * Math.PI) / 180)
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3
  const rgb = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ]
  // out of what a screen can show: a little less colour, not a clipped one
  if (c > 0.002 && rgb.some((v) => v < -0.0005 || v > 1.0005))
    return toHex(L, c * 0.94, h)
  return (
    '#' +
    rgb
      .map((v) =>
        Math.round(gam(Math.min(1, Math.max(0, v))) * 255)
          .toString(16)
          .padStart(2, '0')
      )
      .join('')
  )
}

/** Where a hue of the drawing lands, and how much of its colour it keeps. */
const SITE: [number, number, number][] = [
  // from hue, to hue, chroma kept
  [0, 36, 0.72],
  [30, 44, 0.8],
  [50, 56, 0.82],
  [75, 76, 0.8],
  [95, 98, 0.78],
  [125, 118, 0.8],
  [150, 132, 0.72],
  [190, 152, 0.62],
  [225, 158, 0.55],
  [265, 150, 0.32],
  [300, 40, 0.3],
  [345, 34, 0.6],
  [360, 36, 0.72],
]
function site(L: number, c: number, h: number) {
  const i = Math.max(
    1,
    SITE.findIndex(([f]) => f >= h)
  )
  const [a, b] = [SITE[i - 1], SITE[i]]
  const k = (h - a[0]) / (b[0] - a[0] || 1)
  const near =
    Math.abs(a[1] - b[1]) > 60
      ? k < 0.5
        ? a[1]
        : b[1]
      : a[1] + (b[1] - a[1]) * k
  return toHex(0.965 * L + 0.01, c * (a[2] + (b[2] - a[2]) * k), near)
}
function olive(L: number, c: number, h: number) {
  const warm = h < 85 || h > 340 ? Math.min(1, c / 0.16) : 0
  return toHex(
    0.13 + 0.76 * L,
    0.018 + 0.052 * Math.sin(Math.PI * Math.min(1, L)) + 0.03 * warm,
    112 - 30 * warm * (L > 0.6 ? 1 : 0.4)
  )
}

/**
 * The brand's own colours and nothing else: olive for the ground, the sky and
 * the sea, the amber of the fringe for what was red, its leaf green for what was
 * green. Light and dark stay as they were drawn.
 */
function brand(L: number, c: number, h: number) {
  const l = 0.955 * L + 0.012
  if (c < 0.025) return toHex(l, 0.016, 108)
  if (h > 335 || h < 62) {
    if (L < 0.48) return toHex(l, 0.03 + 0.12 * Math.max(0, c - 0.1), 104)
    return c > 0.115 ? toHex(l, 0.118, 69) : toHex(l, 0.055, 88)
  }
  if (h < 113) return toHex(l, L > 0.9 ? 0.045 : 0.078, 110)
  if (h < 172) return toHex(l, 0.072, 126)
  return toHex(l, L < 0.4 ? 0.026 : 0.045, 122)
}

export const recolour = (art: string, ink: Ink) =>
  ink === 'full'
    ? art
    : art.replace(/#[0-9a-f]{6}\b/gi, (hex) => {
        const [L, c, h] = toLch(hex)
        return ink === 'site'
          ? site(L, c, h)
          : ink === 'brand'
            ? brand(L, c, h)
            : olive(L, c, h)
      })
