'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'

import { VN } from '@/content/vneo/chrome'
import type { vneo } from '@/content/vneo/site'

import { still, whenSeen } from './arrive'
import { LensImage } from './lens'
import { SlateMark } from './slate'

/*
 * What I build (v3's), as one sentence a visitor reads in a breath; each
 * phrase lights up while you point at it (on a touch screen, while it
 * passes the middle of the screen), and opens the projects it names.
 * Beside it, my portrait, seen through the page's lens, with
 * the ID lock closing on it once, on first sight.
 */
export function Build({
  copy: c,
  photo = 'portrait',
}: {
  copy: typeof vneo.build
  /** which picture of me stands beside the sentence: the studio portrait, or under the cedars */
  photo?: 'portrait' | 'field'
}) {
  const pic = photo === 'field' ? c.field : c.portrait
  const plate = useRef<HTMLDivElement>(null)
  const sentence = useRef<HTMLParagraphElement>(null)

  // a touch screen has nothing to point with: the phrase nearest the middle of the screen lights instead,
  // one after another as the sentence scrolls by
  useEffect(() => {
    const el = sentence.current
    if (!el || !matchMedia('(hover: none)').matches) return
    const phrases = Array.from(el.querySelectorAll<HTMLElement>('.vn-phrase'))
    let raf = 0
    const light = () => {
      raf = 0
      const line = innerHeight / 2
      let near: HTMLElement | null = null
      let best = innerHeight * 0.3
      for (const p of phrases) {
        const r = p.getBoundingClientRect()
        const d = Math.abs((r.top + r.bottom) / 2 - line)
        if (d < best) {
          best = d
          near = p
        }
      }
      phrases.forEach((p) => p.toggleAttribute('data-lit', p === near))
    }
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(light)
    }
    light()
    addEventListener('scroll', queue, { passive: true })
    addEventListener('resize', queue)
    return () => {
      removeEventListener('scroll', queue)
      removeEventListener('resize', queue)
      cancelAnimationFrame(raf)
    }
  }, [])

  // the ID lock closes on it, once
  useEffect(() => {
    const el = plate.current!
    if (still()) return
    const parts = Array.from(
      el.querySelectorAll<HTMLElement>('.vn-plock i, .vn-ptag')
    )
    const show = () => parts.forEach((p) => p.style.removeProperty('opacity'))
    parts.forEach((p) => (p.style.opacity = '0'))
    const stop = whenSeen(
      el,
      () => {
        show()
        parts.forEach((p, i) => {
          const at = [
            [-40, -30],
            [40, -30],
            [-40, 30],
            [40, 30],
          ][i]
          p.animate(
            at
              ? { opacity: [0, 1], translate: [`${at[0]}px ${at[1]}px`, '0 0'] }
              : { opacity: [0, 1, 0, 1] },
            {
              delay: at ? 200 + i * 40 : 300,
              duration: at ? 500 : 240,
              easing: at ? 'cubic-bezier(0.22, 1, 0.36, 1)' : 'steps(1, end)',
              fill: 'backwards',
            }
          )
        })
      },
      '-30%'
    )
    return () => {
      stop()
      show()
    }
  }, [])

  return (
    <section id="build" className="vn-build" aria-labelledby="build-h">
      <SlateMark no={2} label={c.title} />
      <div className="vn-build-top">
        <div className="vn-build-text">
          <h2 id="build-h" className="v7-vh" suppressHydrationWarning>
            {c.title}
          </h2>
          <p
            ref={sentence}
            className="vn-build-sentence"
            data-lens="0.5"
            suppressHydrationWarning
          >
            {c.lead}{' '}
            {c.groups.map((g) => (
              <span key={g.id}>
                <Link
                  className="vn-phrase"
                  href={`${VN}/projects?field=${g.id}`}
                >
                  {g.phrase}
                </Link>
                {g.joiner}{' '}
              </span>
            ))}
          </p>
        </div>

        <figure className="vn-portrait" data-photo={photo}>
          <div ref={plate} className="vn-portrait-plate">
            <LensImage
              src={pic.src}
              alt={pic.alt}
              position="50% 100%"
              className="vn-portrait-img"
            />
            <span className="vn-plock" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </span>
            <span className="vn-ptag" aria-hidden="true">
              {pic.tag}
            </span>
          </div>
        </figure>
      </div>
    </section>
  )
}
