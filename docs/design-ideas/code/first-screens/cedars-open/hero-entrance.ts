import { gsap } from 'gsap'

import { decode, driver } from '@/components/v6/armed'
import { B, focusIn } from '@/components/v7/tempo'

import { FROM, LOCK, STACKED } from './hero-photo'

/*
 * The first screen's entrance with a mouse: the clearing finds focus, the name
 * lands, the brackets close on him. On its own so that a phone, whose entrance
 * is a few lines of hero.css, never downloads it or the animation library.
 */
export function enter(el: HTMLElement, title: string): gsap.Context {
  const sub = el.querySelector<HTMLElement>('.vn-h6-sub-shown')!
  const stage = el.querySelector<HTMLElement>('.vn-h6-stage')!
  const lock = el.querySelector<HTMLElement>('.vn-h6-lock')!
  const rack = el.querySelector<HTMLElement>('.vn-h6-rack')!
  return gsap.context(() => {
    build().play(0)
  }, el)

  function build() {
    // the brackets' first box, in pixels from where they land: measured once, before anything moves
    const s = stage.getBoundingClientRect()
    const [l, t, r, b] = matchMedia(STACKED).matches ? FROM.stacked : FROM.open
    const dl = ((l - LOCK.l) * s.width) / 100
    const dr = ((r - LOCK.l - LOCK.w) * s.width) / 100
    const dt = ((t - LOCK.t) * s.height) / 100
    const db = ((b - LOCK.t - LOCK.h) * s.height) / 100
    const start = [
      [dl, dt],
      [dr, dt],
      [dl, db],
      [dr, db],
    ]

    const tl = gsap.timeline({ paused: true })
    // RAMI arrives out of focus and colour fringe, and settles
    tl.fromTo(
      '.vn-h6-n1',
      { opacity: 0, scale: 1.35, filter: 'blur(18px)', '--ca': 14 },
      {
        opacity: 1,
        scale: 1,
        filter: 'blur(0px)',
        '--ca': 0,
        duration: 1.2 * B,
        ease: 'power3.out',
        clearProps: 'filter',
      },
      0
    )
    // the one breath: the whole clearing starts a touch large and settles round him
    tl.fromTo(
      '.vn-h6-air',
      { scale: 1.06 },
      { scale: 1, duration: 3.6 * B, ease: 'power2.out' },
      0
    )
    // the photo finds focus, and the canopy is sharp by the time KRONBI lands
    focusIn(tl, '.vn-h6-veil', 0.15 * B, {
      dur: 1.6 * B,
      blur: 16,
      ca: 0,
      scale: 1,
    })
    // he stays soft a beat longer: a blur over him alone clears after the trees have
    tl.set(rack, { display: 'block', '--rack': 10 }, 0)
    tl.to(
      rack,
      { '--rack': 0, duration: 1.5 * B, ease: 'power2.inOut' },
      1.7 * B
    )
    tl.set(rack, { display: 'none' }, 3.25 * B)
    // KRONBI slides in on the next beat
    tl.fromTo(
      '.vn-h6-n2',
      { opacity: 0, x: '18vw', filter: 'blur(16px)', '--ca': 12 },
      {
        opacity: 1,
        x: 0,
        filter: 'blur(0px)',
        '--ca': 0,
        duration: 1.1 * B,
        ease: 'power3.out',
        clearProps: 'filter',
      },
      B
    )
    tl.fromTo(
      '.vn-h6-n2 > span',
      { opacity: 0, scale: 0 },
      { opacity: 1, scale: 1, duration: 0.6 * B, ease: 'back.out(2.4)' },
      1.5 * B
    )
    // the title decodes out of glyph noise
    let last = ''
    const dec = driver((q) => {
      const shown = decode(title, q, Math.floor(q * 20))
      if (shown !== last) sub.textContent = last = shown
    })
    tl.fromTo(dec, { p: 0 }, { p: 1, duration: 1.2 * B, ease: 'none' }, 2 * B)
    tl.fromTo(
      '.vn-h6-go',
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: 0.7 * B, ease: 'power2.out' },
      2.8 * B
    )
    // the ID lock: the brackets appear where the focus is, in the canopy, then follow it down onto him
    lock.querySelectorAll('i').forEach((br, i) => {
      const [x, y] = start[i]
      tl.fromTo(
        br,
        { opacity: 0, x, y },
        { opacity: 1, x, y, duration: 0.5 * B, ease: 'power1.out' },
        1.4 * B
      )
      tl.to(
        br,
        { x: 0, y: 0, duration: 1.3 * B, ease: 'power3.inOut' },
        2 * B + i * 0.04
      )
    })
    return tl
  }
}
