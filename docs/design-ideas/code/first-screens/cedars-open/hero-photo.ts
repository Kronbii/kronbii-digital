/* Where things sit on the first screen's photograph (hero.tsx, hero-entrance.ts). */

/** the stacked layout, as hero.css switches to it */
export const STACKED = '(orientation: portrait) and (max-width: 1100px)'

/** The ID lock on him, from above his head to under the backpack (x 632–905, y 700–1165), in percent. */
export const LOCK = { l: 60.2, t: 50, w: 26, h: 33.2 }

/**
 * Where the brackets first appear, as [left, top, right, bottom] in percent of
 * the photo: across the canopy above him, where the focus lands first; on the
 * stacked layout the name sits over that canopy, so a looser box round him.
 */
export const FROM = {
  open: [36, 36, 94, 52],
  stacked: [46, 48, 97, 94],
} as const
