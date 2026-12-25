/*
 * The colours being compared (compare.tsx, development only). Each is a hue for
 * the accent and a tint for the greys under it, worked out in OKLCH so that
 * every one of them is as light, as dark and as readable as the next; only the
 * colour changes. The page's own values are in theme.css: once one is picked,
 * its numbers go there and this file goes.
 */

export type Pal = {
  id: string
  name: string
  note: string
  /** the accent's hue and strength */
  hue: number
  chroma: number
  /** the greys' hue and strength */
  tint: number
  gray: number
  /** a grey accent is the ink itself, not a mid grey */
  plain?: boolean
}

export const PALETTES: Pal[] = [
  {
    id: 'olive',
    name: 'Olive',
    note: 'Warmer and earthier',
    hue: 112,
    chroma: 0.075,
    tint: 108,
    gray: 0.009,
  },
  {
    id: 'graphite',
    name: 'Graphite',
    note: 'No green: the fringe is the only colour',
    hue: 0,
    chroma: 0,
    tint: 0,
    gray: 0,
    plain: true,
  },
]

type Tone = 'dark' | 'light'

type RGB = [number, number, number]

function rgb(l: number, c: number, h: number): RGB {
  const a = c * Math.cos((h * Math.PI) / 180)
  const b = c * Math.sin((h * Math.PI) / 180)
  const L = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const M = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const S = (l - 0.0894841775 * a - 1.291485548 * b) ** 3
  const g = (x: number) =>
    Math.round(
      255 *
        Math.min(
          1,
          Math.max(
            0,
            x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055
          )
        )
    )
  return [
    g(4.0767416621 * L - 3.3077115913 * M + 0.2309699292 * S),
    g(-1.2684380046 * L + 2.6097574011 * M - 0.3413193965 * S),
    g(-0.0041960863 * L - 0.7034186147 * M + 1.707614701 * S),
  ]
}

/** page, card, raised, well: how light each ground is */
const GROUNDS: Record<Tone, [number, number, number, number]> = {
  dark: [0.212, 0.252, 0.3, 0.182],
  light: [0.905, 0.936, 0.963, 0.868],
}

export function tokens(p: Pal, tone: Tone) {
  const dark = tone === 'dark'
  const k = dark ? 1 : 1.35
  const [bg, surface, raised, sunk] = GROUNDS[tone].map((l) =>
    rgb(l, p.gray * k, p.tint)
  )
  const ink = dark
    ? rgb(0.955, p.gray * 0.7, p.tint)
    : rgb(0.24, p.gray, p.tint)
  const accent = p.plain
    ? dark
      ? rgb(0.93, 0, 0)
      : rgb(0.27, 0, 0)
    : dark
      ? rgb(0.838, p.chroma, p.hue)
      : rgb(0.44, p.chroma * 1.05, p.hue)
  const accent2 = p.plain
    ? dark
      ? rgb(1, 0, 0)
      : rgb(0.18, 0, 0)
    : dark
      ? rgb(0.9, p.chroma * 0.8, p.hue)
      : rgb(0.36, p.chroma * 0.95, p.hue)
  const on = dark ? rgb(0.2, p.gray * 1.5, p.tint) : raised
  // what a resting photograph is multiplied by, and the plate behind the portrait
  const duo = p.plain ? rgb(0.95, 0, 0) : rgb(0.9, p.chroma * 0.85, p.hue)
  const plate = p.plain ? rgb(0.8, 0, 0) : rgb(0.838, p.chroma, p.hue)
  return {
    bg,
    surface,
    raised,
    sunk,
    ink,
    accent,
    accent2,
    on,
    duo,
    plate,
    dark,
  }
}

const css = (c: RGB) => `rgb(${c.join(' ')})`
const raw = (c: RGB) => c.join(', ')

function block(t: ReturnType<typeof tokens>) {
  const a = t.dark ? [0.74, 0.54, 0.13, 0.25] : [0.8, 0.68, 0.16, 0.3]
  const i = raw(t.ink)
  return `--bg:${css(t.bg)};--bg-rgb:${raw(t.bg)};--surface:${css(t.surface)};--raised:${css(t.raised)};--sunk:${css(t.sunk)};--ground:${css(t.surface)};--ground-rgb:${raw(t.surface)};--ink:${css(t.ink)};--ink-rgb:${i};--ink2:rgba(${i},${a[0]});--ink3:rgba(${i},${a[1]});--hair:rgba(${i},${a[2]});--hair2:rgba(${i},${a[3]});--sage:${css(t.accent)};--sage-rgb:${raw(t.accent)};--sage2:${css(t.accent2)};--accent2-rgb:${raw(t.accent2)};--sage-ink:${css(t.on)};--duo:${css(t.duo)};--plate:${css(t.plate)};`
}

/** What stays dark in the light look (the same list as theme.css's). */
const ISLANDS =
  '.v7-frame,.v6-frame,.vn-dark,.vn-h6-lock,.vn-lens,.vn-lens-pick,.vn-turn-hint,.vn-scene-tag,.vn-gal-stage,.vn-gal-arrow,.vn-gal-thumbs,.vn-theater'

/** The page in a palette, as a style sheet over theme.css. */
export function sheet(p: Pal) {
  const d = tokens(p, 'dark')
  const l = tokens(p, 'light')
  const turn = p.plain
    ? 'grayscale(1)'
    : `hue-rotate(${p.hue - 134}deg) saturate(${(p.chroma / 0.068).toFixed(2)})`
  return `:root:root{--page:${css(d.bg)}}:root:root[data-theme='light']{--page:${css(l.bg)}}
:root:root [data-v7]{${block(d)}--plate-turn:${turn}}
:root:root[data-theme='light'] [data-v7]{${block(l)}}
:root:root[data-theme='light'] [data-v7] :is(${ISLANDS}){${block(d)}color:var(--ink)}`
}
