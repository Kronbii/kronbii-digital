/*
 * The large photographs, with the smaller copies that sit beside them
 * (name-800.webp, name-1200.webp): a phone or a card takes the one it needs.
 */

const m = '/images/authority'
/** the file, how wide it is, and the widths of its smaller copies */
const COPIES: Record<string, [full: number, ...copies: number[]]> = {
  [`${m}/oreyeon/patrol-takeoff.webp`]: [1920, 800, 1200],
  [`${m}/space-apps/hackathon-hall.jpg`]: [1600, 800, 1200],
  [`${m}/fpv-drone/build.jpg`]: [1200, 800],
  [`${m}/fpv-drone/finished.jpg`]: [1600, 800, 1200],
  [`${m}/aerial-super-resolution/real-compare.webp`]: [1780, 800, 1200],
  [`${m}/aerial-super-resolution/card.webp`]: [1600, 800, 1200],
  [`${m}/injaz/dosely-booth.jpg`]: [1396, 800, 1200],
  [`${m}/injaz/lumiscan-team.jpg`]: [1396, 800, 1200],
  [`${m}/injaz/award.jpg`]: [1571, 800, 1200],
  [`${m}/awards/with-trophy.jpg`]: [1280, 800, 1200],
  [`${m}/talks/devfest-title.jpg`]: [1100, 800],
  '/images/vneo/portrait-sage.webp': [1200, 800],
}

/**
 * The `srcSet` and `sizes` of a picture that has smaller copies, and nothing
 * for one that hasn't. A phone's screen is three times as dense as the eye can
 * tell in a photograph, so there `sizes` asks for two thirds of its width.
 */
export function copies(src: string, desktop = '50vw') {
  const c = COPIES[src]
  if (!c) return {}
  const [full, ...small] = c
  return {
    srcSet: [
      ...small.map((w) => `${src.replace(/\.\w+$/, `-${w}.webp`)} ${w}w`),
      `${src} ${full}w`,
    ].join(', '),
    sizes: `(max-width: 640px) 66vw, ${desktop}`,
  }
}
