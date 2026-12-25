/*
 * How a section arrives, once, when it is first seen: its parts come up one
 * after another, a little below where they rest, and with a mouse the names
 * also come into focus.
 *
 * Only opacity, position and blur move, and the browser is given each move
 * whole (Element.animate), so it plays on the graphics chip and scrolling never
 * waits for it. Until 2026-12-22 a script wrote blur and colour fringe on every
 * letter of every frame: on a weak phone that took scrolling from 59 frames a
 * second to 26. Under reduced motion everything is simply there.
 */

/** One beat of the site's clock (96 a minute, v7/tempo.ts), in milliseconds. */
const BEAT = 625
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)'

export const still = () =>
  matchMedia('(prefers-reduced-motion: reduce)').matches
export const mouse = () =>
  matchMedia('(hover: hover) and (pointer: fine)').matches

/** All of these are in beats, except the distances. */
export interface Arrival {
  /** which parts, as a selector inside the section */
  who: string
  at?: number
  /** between one of them and the next */
  every?: number
  takes?: number
  /** how far below its place it starts, in pixels */
  y?: number
  /** how far out of focus it starts, in pixels: with a mouse only */
  blur?: number
  /** a rule: drawn across from its left end */
  drawn?: boolean
  /** a sentence: with a mouse, word by word out of a mask */
  words?: boolean
}

/** Runs `then` once, when `el` first comes into view, `margin` of the screen above its bottom edge. */
export function whenSeen(el: Element, then: () => void, margin = '-15%') {
  const io = new IntersectionObserver(
    (es) => {
      if (!es.some((e) => e.isIntersecting)) return
      io.disconnect()
      then()
    },
    { rootMargin: `0px 0px ${margin} 0px` }
  )
  io.observe(el)
  return () => io.disconnect()
}

/** Hides the parts now, and brings them in when `mark` (the section itself, if none) is seen. */
export function arrive(
  root: HTMLElement,
  steps: Arrival[],
  { mark, margin }: { mark?: string; margin?: string } = {}
) {
  if (still()) return () => {}
  const fine = mouse()
  const parts = steps.map((step) => ({
    step,
    els: Array.from(root.querySelectorAll<HTMLElement>(step.who)),
  }))
  const all = parts.flatMap((p) => p.els)
  const show = (el: HTMLElement) => el.style.removeProperty('opacity')
  all.forEach((el) => (el.style.opacity = '0'))

  let Split: typeof import('gsap/SplitText').SplitText | null = null
  if (fine && steps.some((s) => s.words))
    import('gsap/SplitText').then(
      (m) => (Split = m.SplitText),
      () => {}
    )

  const undo: (() => void)[] = []
  const play = (el: HTMLElement, step: Arrival, i: number, whole = true) => {
    const { at = 0, every = 0, takes = 1.2, y = 0, blur = 0, drawn } = step
    const from: Keyframe = {}
    if (whole && !drawn) from.opacity = 0
    if (drawn) from.scale = '0 1'
    if (!whole) from.translate = '0 110%'
    else if (y) from.translate = `0 ${y}px`
    if (blur && fine) from.filter = `blur(${blur}px)`
    const to: Keyframe = {}
    if ('opacity' in from) to.opacity = 1
    if ('scale' in from) to.scale = '1 1'
    if ('translate' in from) to.translate = '0 0'
    if ('filter' in from) to.filter = 'blur(0px)'
    const a = el.animate([from, to], {
      delay: (at + i * every) * BEAT,
      duration: takes * BEAT,
      easing: EASE,
      fill: 'backwards',
    })
    undo.push(() => a.cancel())
    return a
  }
  const sight = whenSeen(
    (mark && root.querySelector(mark)) || root,
    () =>
      parts.forEach(({ step, els }) =>
        els.forEach((el, i) => {
          show(el)
          if (!step.words || !Split) {
            play(el, step, i)
            return
          }
          const split = Split.create(el, { type: 'words', mask: 'words' })
          const moves = split.words.map((w, n) =>
            play(w as HTMLElement, step, n, false)
          )
          // the sentence goes back to being one piece of text once it has landed
          const whole = () => split.revert()
          Promise.all(moves.map((m) => m.finished)).then(whole, () => {})
          undo.push(whole)
        })
      ),
    margin
  )
  return () => {
    sight()
    undo.forEach((f) => f())
    all.forEach(show)
  }
}
