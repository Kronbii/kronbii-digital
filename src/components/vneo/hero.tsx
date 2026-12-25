'use client'

import { useEffect, useRef } from 'react'

import type { vneo } from '@/content/vneo/site'

import { mouse, still } from './arrive'
import { Go } from './go'
import { Signature } from './signature'

import './hero.css'

/*
 * The first screen, "Cedar" (Rami's pick, 2026-12-24; the others are in
 * docs/design-ideas). My two photographs under Lebanon's cedars, joined into one
 * forest inside the trunk they share, with fog in the page's own colour between
 * the trees. My signature stands in the fog: its two long strokes pass behind the
 * big cedar and its boughs, and I look up at it.
 *
 * Four layers, all moved by the graphics chip: far trees, the signature, the fog
 * that gathers round what is near, and what is near. A mouse shifts them by
 * their depth; nothing else moves once they have arrived.
 */

const IMG = '/images/vneo/mist'
/** a phone, or a tablet held upright, has its own picture (hero.css has the same line) */
const TALL =
  '(orientation: portrait) and (max-width: 1100px), (max-width: 700px)'
const ALT =
  'Rami Kronbi seen from behind under the cedars in Lebanon, a tan backpack with a Lebanese flag patch and a drone pilot patch, the forest behind lost in fog.'

export function Hero({ copy: c }: { copy: typeof vneo.hero }) {
  const root = useRef<HTMLElement>(null)

  // the fog round what is near: a soft outline of it, filled with the fog's own
  // colour. A CSS mask would do it in a line, and costs a third of the frames.
  useEffect(() => {
    const el = root.current!.querySelector<HTMLCanvasElement>('.vn-cedar-halo')!
    const g = el.getContext('2d')!
    const tall = matchMedia(TALL)
    const outline = new Image()
    const fill = () => {
      if (!outline.naturalWidth) return
      g.globalCompositeOperation = 'copy'
      g.drawImage(outline, 0, 0, el.width, el.height)
      g.globalCompositeOperation = 'source-in'
      g.fillStyle = getComputedStyle(el).color
      g.fillRect(0, 0, el.width, el.height)
    }
    // upright, the signature is above the boughs and there is nothing to gather round
    const load = () => {
      if (!tall.matches && !outline.src) outline.src = `${IMG}/halo-wide.webp`
    }
    outline.addEventListener('load', fill)
    tall.addEventListener('change', load)
    window.addEventListener('v3-theme', fill)
    load()
    return () => {
      outline.removeEventListener('load', fill)
      tall.removeEventListener('change', load)
      window.removeEventListener('v3-theme', fill)
    }
  }, [])

  useEffect(() => {
    const el = root.current!
    if (!mouse() || still()) return
    // each layer, and how far it goes across and down as the mouse crosses the screen
    const layers = (
      [
        ['far', 7, 4],
        ['sign', -5, -3],
        ['halo', -20, -9],
        ['near', -20, -9],
      ] as const
    ).map(
      ([n, w, h]) =>
        [el.querySelector<HTMLElement>(`.vn-cedar-${n}`)!, w, h] as const
    )
    let raf = 0
    let x = 0
    let y = 0
    let tx = 0
    let ty = 0
    const step = () => {
      x += (tx - x) * 0.07
      y += (ty - y) * 0.07
      for (const [layer, w, h] of layers)
        layer.style.transform = `translate3d(${(x * w).toFixed(2)}px, ${(y * h).toFixed(2)}px, 0)`
      raf =
        Math.abs(tx - x) + Math.abs(ty - y) > 0.002
          ? requestAnimationFrame(step)
          : 0
    }
    const move = (e: PointerEvent) => {
      tx = e.clientX / innerWidth - 0.5
      ty = e.clientY / innerHeight - 0.5
      if (!raf) raf = requestAnimationFrame(step)
    }
    el.addEventListener('pointermove', move, { passive: true })
    return () => {
      el.removeEventListener('pointermove', move)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section
      ref={root}
      id="top"
      className="vn-cedar"
      aria-labelledby="vneo-name"
    >
      <div className="vn-cedar-scene">
        <div className="vn-cedar-fog" />
        <picture className="vn-cedar-far">
          <source type="image/avif" srcSet={`${IMG}/far.avif`} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${IMG}/far.webp`} alt="" width={970} height={1000} />
        </picture>
        <Signature className="vn-cedar-sign" wait={700} />
        <canvas className="vn-cedar-halo" width={242} height={249} />
        <picture className="vn-cedar-near">
          <source
            media={TALL}
            type="image/avif"
            srcSet={`${IMG}/cedar-tall.avif`}
          />
          <source media={TALL} srcSet={`${IMG}/cedar-tall.webp`} />
          <source
            type="image/avif"
            srcSet={`${IMG}/near-wide-970.avif 970w, ${IMG}/near-wide-1500.avif 1500w`}
            sizes="76vw"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${IMG}/near-wide.webp`}
            alt={ALT}
            width={1940}
            height={2000}
            fetchPriority="high"
          />
        </picture>
      </div>
      <div className="vn-cedar-words">
        <div>
          <h1 id="vneo-name">
            {c.first} {c.last}
          </h1>
          <p>{c.sub}</p>
        </div>
        <Go href={c.go.href} kind="main">
          {c.go.label}
        </Go>
      </div>
    </section>
  )
}
