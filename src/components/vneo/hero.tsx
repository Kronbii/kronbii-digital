'use client'

import { useEffect, useRef } from 'react'

import type { vneo } from '@/content/vneo/site'

import { mouse, still } from './arrive'
import { Go } from './go'
import { Signature } from './signature'

import './hero.css'

/*
 * The first screen, "Tree left" (Rami's pick, 2026-12-25; the others are in
 * docs/design-ideas). The cedar frames the page at its left edge, its boughs
 * reach over the top, and my signature stands whole in the open fog between it
 * and me. The trunk and I are two pictures, so each stands where the screen
 * wants it.
 *
 * Four layers, all moved by the graphics chip: far trees, the signature, me and
 * the cedar. The light of the clearing lies on my edges as a layer of its own,
 * so it takes the colour of either look. A mouse shifts them by their depth; nothing else moves once they
 * have arrived.
 */

const IMG = '/images/vneo'
const ALT =
  'Rami Kronbi seen from behind beside a cedar in Lebanon, a tan backpack with a Lebanese flag patch and a drone pilot patch, the forest behind lost in fog.'

const set = (name: string, widths: number[], ext: string) =>
  widths.map((w) => `${IMG}/cedar/${name}-${w}.${ext} ${w}w`).join(', ')
const TREE = [560, 900, 1334]
const ME = [320, 577]

export function Hero({ copy: c }: { copy: typeof vneo.hero }) {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = root.current!
    if (!mouse() || still()) return
    // each layer, and how far it goes across and down as the mouse crosses the screen
    const layers = (
      [
        ['far', 8, 4],
        ['sign', -4, -3],
        ['me', -16, -7],
        ['tree', -30, -11],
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
          <source type="image/avif" srcSet={`${IMG}/cedar/far.avif`} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${IMG}/cedar/far.webp`} alt="" width={700} height={722} />
        </picture>
        <Signature className="vn-cedar-sign" wait={700} />
        <picture className="vn-cedar-tree">
          <source
            type="image/avif"
            srcSet={set('tree', TREE, 'avif')}
            sizes="(max-width: 700px) 95vw, 70vw"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${IMG}/cedar/tree-1334.webp`}
            srcSet={set('tree', TREE, 'webp')}
            sizes="(max-width: 700px) 95vw, 70vw"
            alt=""
            width={1335}
            height={1685}
          />
        </picture>
        <picture className="vn-cedar-me">
          <source
            type="image/avif"
            srcSet={set('him', ME, 'avif')}
            sizes="(max-width: 700px) 45vw, 22vw"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${IMG}/cedar/him-577.webp`}
            srcSet={set('him', ME, 'webp')}
            sizes="(max-width: 700px) 45vw, 22vw"
            alt={ALT}
            width={577}
            height={971}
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
