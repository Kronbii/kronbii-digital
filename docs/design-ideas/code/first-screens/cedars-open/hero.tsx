'use client'

import { useEffect, useRef } from 'react'

import type { vneo } from '@/content/vneo/site'

import { Go } from './go'
import { LOCK, STACKED } from './hero-photo'

import './hero.css'

/*
 * Hero v6, "Cedars, open": v2's name column and ID lock, without the plate.
 * The photograph has no frame. It comes in from the right edge, runs off the
 * top under the header and fades into the page's dark toward the name, so
 * the first screen is one clearing under the cedars with Rami standing at its
 * lower right. The big trunk at the photo's left edge is where it melts into
 * the page, so the dark beside the name reads as that tree's shade.
 *
 * It arrives in one slow breath: a touch large, settling, the way a camera
 * finds focus. The canopy sharpens first and he does a beat later, and the
 * ID-lock brackets ride that focus from the trees down onto him. After that
 * nothing moves unless the visitor does. On a phone (or any portrait screen
 * up to a tablet) the photo is a full-bleed backdrop across the top, with the
 * name over its darkened canopy.
 *
 * Nothing else is written on it (Rami, 2026-12-22: "too much clutter"): his
 * name, what he does, and one way on. The bar has the other links, the place is
 * in the sign-off and the degree in the awards.
 */

const PHOTO = {
  /** WebP for browsers without AVIF */
  src: '/images/vneo/rami-cedars-1.webp',
  /** 600 × 800, for phones */
  small: '/images/vneo/rami-cedars-1-sm.webp',
  /** AVIF at 600, 1050 and 1500 wide: sharp on a retina laptop at a fraction of the size */
  avif: (w: 600 | 1050 | 1500) => `/images/vneo/rami-cedars-1-${w}.avif`,
  alt: 'Rami Kronbi seen from behind under the cedars in Lebanon, a tan backpack with a Lebanese flag patch and a drone pilot patch.',
}
const PHONE = '(max-width: 640px)'
const pc = (n: number) => `${n}%`

/** The photograph, with a phone-sized file and the page's first loading priority. */
function Cedars() {
  return (
    <picture>
      <source media={PHONE} type="image/avif" srcSet={PHOTO.avif(600)} />
      <source media={PHONE} srcSet={PHOTO.small} />
      <source
        type="image/avif"
        srcSet={`${PHOTO.avif(1050)} 1050w, ${PHOTO.avif(1500)} 1500w`}
        sizes={`${STACKED} 100vw, 62vw`}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="vn-li-base"
        src={PHOTO.src}
        alt={PHOTO.alt}
        width={1050}
        height={1400}
        loading="eager"
        fetchPriority="high"
        decoding="async"
      />
    </picture>
  )
}

export function Hero({ copy: c }: { copy: typeof vneo.hero }) {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = root.current
    if (!el) return
    // a touch screen's entrance is in hero.css and runs from the first paint, so a slow phone never
    // waits for a script to see it; and where the script came too late, what is already there stays
    const name = el.querySelector<HTMLElement>('.vn-h6-n1')!
    if (
      matchMedia('(hover: none), (prefers-reduced-motion: reduce)').matches ||
      +getComputedStyle(name).opacity > 0
    ) {
      el.dataset.rolled = ''
      return
    }
    const photo = el.querySelector<HTMLImageElement>('.vn-h6-photo img')
    let dead = false
    let wait = 0
    let ctx: { revert: () => void } | undefined
    // the photo is the moment: wait (briefly) for it to be decoded, so the breath isn't spent on an empty box
    const ready = photo?.decode().catch(() => {})
    const late = new Promise((ok) => {
      wait = window.setTimeout(ok, 700)
    })
    Promise.all([import('./hero-entrance'), Promise.race([ready, late])]).then(
      ([{ enter }]) => {
        if (dead) return
        // by now it may have shown itself (hero.css, for a slow connection): then it stays
        if (+getComputedStyle(name).opacity === 0) ctx = enter(el, c.sub)
        el.dataset.rolled = ''
      },
      () => {
        el.dataset.rolled = ''
      }
    )
    return () => {
      dead = true
      clearTimeout(wait)
      ctx?.revert()
      delete el.dataset.rolled
    }
  }, [c.sub])

  return (
    <section ref={root} id="top" className="vn-h6" aria-labelledby="vneo-name">
      <div className="vn-h6-text">
        <div className="vn-h6-head">
          <h1 id="vneo-name" className="vn-h6-name" data-lens="">
            <span className="vn-h6-n1 fx">{c.first}</span>
            <span className="vn-h6-n2 fx">
              {c.last}
              <span>.</span>
            </span>
          </h1>
        </div>
        <div className="vn-h6-more">
          <p className="vn-h6-sub">
            <span className="vn-h6-sub-shown" aria-hidden="true">
              {c.sub}
            </span>
            <span className="v7-vh">{c.sub}</span>
          </p>
          <Go className="vn-h6-go" href={c.go.href} kind="main">
            {c.go.label}
          </Go>
        </div>
      </div>
      <div className="vn-h6-bleed">
        <figure className="vn-h6-fig">
          {/* the photo at its own 3:4, so everything on it is placed in the photo's percent */}
          <div className="vn-h6-stage">
            <div className="vn-h6-air">
              <div className="vn-h6-veil">
                <span className="vn-lens-img vn-h6-photo">
                  <Cedars />
                </span>
                <span className="vn-h6-rack" aria-hidden="true" />
              </div>

              <span
                className="vn-h6-lock"
                aria-hidden="true"
                style={{
                  left: pc(LOCK.l),
                  top: pc(LOCK.t),
                  width: pc(LOCK.w),
                  height: pc(LOCK.h),
                }}
              >
                <i />
                <i />
                <i />
                <i />
              </span>
            </div>
          </div>
        </figure>
      </div>
    </section>
  )
}
