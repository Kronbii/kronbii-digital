/*
 * Plays and rests what is inside a card. On its own, away from motion.tsx, so a
 * card with a film in it does not bring every drawn scene, and the 3D library
 * behind them, to the page.
 */

/** Replays whatever motion is inside `el` (its own replay control, hidden). */
export function replayIn(el: HTMLElement | null) {
  el?.querySelector<HTMLButtonElement>(
    '.v6-replay:not(:disabled), .v7-replay:not(:disabled)'
  )?.click()
}

/** Plays what is inside `el`: its motion from the start, its footage from where it rested. */
export function playIn(el: HTMLElement | null) {
  replayIn(el)
  // a card in play shows its picture in colour (vneo.css, one lens for every picture)
  if (el) el.dataset.live = ''
  // less motion asked for: a still stays one
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  // footage showing its controls (refused on its own) is the visitor's to start
  el?.querySelectorAll('video').forEach((v) => {
    if (!v.controls) v.play().catch(() => {})
  })
}

/** Rests what is inside `el`: footage pauses where it is (motion rests on its last frame by itself). */
export function restIn(el: HTMLElement | null) {
  if (el) delete el.dataset.live
  el?.querySelectorAll('video').forEach((v) => v.pause())
}
