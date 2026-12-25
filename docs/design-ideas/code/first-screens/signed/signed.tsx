'use client'

import { useEffect, useRef, useState } from 'react'

import type { vneo } from '@/content/vneo/site'

import { mouse, still } from '../arrive'
import { Go } from '../go'
import { Signature } from '../signature'

import { flight, type Inks, type Place, type RGB } from './flight'

import './signed.css'

/*
 * The first screen made of my signature alone. It is a path through the air: it
 * is first seen from the side, a line with no meaning, and as it is signed the
 * view comes round to the one place where it lines up and reads رامي. A mouse
 * leans the view a little, and leaving the page takes it apart again; its shadow
 * on the ground is always the path. Without WebGL the signature signs itself flat.
 */

/** the side it is first seen from */
const FROM = { az: -1.02, el: 0.34 }
const SIGNS = 2600
const TURNS = 3600

const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2)
const clamp = (v: number) => Math.min(1, Math.max(0, v))

/** Reads a colour the page's style sheet mixed, as three numbers. */
function readInks(el: HTMLElement): Inks {
  const g = document.createElement('canvas').getContext('2d', {
    willReadFrequently: true,
  })!
  const s = getComputedStyle(el)
  const rgb = (name: string): RGB => {
    g.fillStyle = s.getPropertyValue(name)
    g.fillRect(0, 0, 1, 1)
    const [r, gr, b] = g.getImageData(0, 0, 1, 1).data
    return [r / 255, gr / 255, b / 255]
  }
  return {
    ink: rgb('--c-ink'),
    fog: rgb('--c-fog'),
    shade: rgb('--c-shade'),
    edges: [rgb('--c-leaf'), rgb('--c-amber')],
    shadow: Number(s.getPropertyValue('--c-shadow')),
  }
}

export function Signed({ copy: c }: { copy: typeof vneo.hero }) {
  const root = useRef<HTMLElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const [flat, setFlat] = useState(false)

  useEffect(() => {
    const el = root.current!
    const cv = canvas.current!
    const fly = flight(cv)
    if (!fly) {
      setFlat(true)
      return
    }
    let inks = readInks(el)
    let box: Place = { wide: 0, cx: 0, cy: 0, bold: 1, ground: 0.56 }
    const size = () => {
      const d = Math.min(devicePixelRatio, 2)
      const { width: w, height: h } = el.getBoundingClientRect()
      fly.size(Math.round(w * d), Math.round(h * d))
      const mark = el.querySelector('.vn-signed-place')!.getBoundingClientRect()
      const top = el.getBoundingClientRect().top
      box = {
        wide: mark.width * d,
        cx: (mark.left + mark.width / 2) * d,
        cy: (mark.top - top + mark.height / 2) * d,
        bold: mark.width < 560 ? 1.3 : 1,
        ground: h > w * 1.2 ? 0.95 : 0.56,
      }
    }
    size()

    const calm = still()
    const start = performance.now() + 250
    let arrived = calm
    let raf = 0
    let mx = 0
    let my = 0
    let x = 0
    let y = 0
    let seen = true
    const frame = (now: number) => {
      raf = 0
      const t = arrived ? 1 : clamp((now - start) / TURNS)
      const signed = arrived ? 1 : clamp((now - start) / SIGNS)
      if (t >= 1) arrived = true
      x += (mx - x) * 0.06
      y += (my - y) * 0.06
      const left = calm ? 0 : clamp(scrollY / (el.offsetHeight * 0.9))
      const k = 1 - ease(t)
      fly.draw(
        {
          az: FROM.az * k + x * 0.34 + left * left * 0.95,
          el: FROM.el * k + y * 0.14 + left * left * 0.3,
          drawn: signed >= 1 ? 2 : 1 - (1 - signed) ** 1.7,
          glow: signed >= 1 ? 0 : 1,
        },
        inks,
        box
      )
      if (seen && (!arrived || Math.abs(mx - x) + Math.abs(my - y) > 0.002))
        ask()
    }
    const ask = () => {
      raf ||= requestAnimationFrame(frame)
    }
    ask()

    const lean = (e: PointerEvent) => {
      mx = e.clientX / innerWidth - 0.5
      my = e.clientY / innerHeight - 0.5
      ask()
    }
    const go = () => {
      mx = my = 0
      ask()
    }
    const resized = () => {
      size()
      ask()
    }
    const themed = () => {
      inks = readInks(el)
      ask()
    }
    const scrolled = () => seen && !calm && ask()
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting
      if (seen) ask()
    })
    io.observe(el)
    const ro = new ResizeObserver(resized)
    ro.observe(el)
    if (mouse() && !calm) {
      el.addEventListener('pointermove', lean, { passive: true })
      el.addEventListener('pointerleave', go)
    }
    addEventListener('scroll', scrolled, { passive: true })
    addEventListener('v3-theme', themed)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      el.removeEventListener('pointermove', lean)
      el.removeEventListener('pointerleave', go)
      removeEventListener('scroll', scrolled)
      removeEventListener('v3-theme', themed)
    }
  }, [])

  return (
    <section
      ref={root}
      id="top"
      className="vn-signed"
      aria-labelledby="vneo-name"
    >
      <div className="vn-signed-fog" />
      <div
        className="vn-signed-place"
        role={flat ? undefined : 'img'}
        aria-label={flat ? undefined : 'Rami, signed in Arabic'}
      >
        {flat ? <Signature /> : null}
      </div>
      {flat ? null : <canvas ref={canvas} aria-hidden="true" />}
      <div className="vn-signed-words">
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
