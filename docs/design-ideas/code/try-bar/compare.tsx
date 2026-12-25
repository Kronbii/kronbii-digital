'use client'

import { useEffect, useState } from 'react'

import './compare.css'
import { pick, useLooks, type Looks } from './heroes/looks'

/*
 * What is still open, tried on the real pages (development only; layout.tsx
 * loads it): the first screen, and the sentence on About and home. Once Rami settles, his pick becomes the site's
 * own and this file goes, with compare.css, heroes/looks.ts and heroes/switch.tsx.
 */

const ROWS: {
  of: 'home' | 'about'
  title: string
  ways: [id: string, name: string, note: string][]
}[] = [
  {
    of: 'home',
    title: 'First screen',
    ways: [
      ['now', 'As it is', 'The cedars, with your name beside them'],
      ['mist', 'Mist', 'Your name stands in the fog between the cedars'],
      ['glass', 'Glass', 'Your emblem in glass, bending your name'],
      ['cedar', 'Cedar', 'Your signature in the fog, behind the cedar'],
      ['written', 'Written', 'Your signature, signing itself once'],
      [
        'carved',
        'Carved',
        'Your signature cut into the page, lit by the mouse',
      ],
    ],
  },
  {
    of: 'about',
    title: 'About',
    ways: [
      ['focus', 'Focus', 'One phrase in full ink, the rest steps back'],
      [
        'line',
        'Line',
        'A fine line under each phrase, filled for the one shown',
      ],
      ['stroke', 'Stroke', 'The marker, thin and low, under one phrase only'],
    ],
  },
]

export function ComparePanel() {
  const looks = useLooks()
  // folded to a pill on a phone, where the open panel would cover the page
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (!matchMedia('(max-width: 720px)').matches) setOpen(true)
  }, [])

  // the ways differ in style alone, and compare.css has them
  useEffect(() => {
    document.documentElement.dataset.about = looks.about
  }, [looks.about])

  const choose = (part: Partial<Looks>) => {
    pick(part)
    if (part.home) scrollTo({ top: 0, behavior: 'instant' })
    if (part.about)
      document
        .querySelector('.vn-say')
        ?.scrollIntoView({ block: 'center', behavior: 'smooth' })
  }
  if (!open)
    return (
      <button
        type="button"
        className="vn-compare-pill"
        onClick={() => setOpen(true)}
        aria-label="Open the options (development only)"
      >
        Options
      </button>
    )
  return (
    <aside
      className="vn-compare"
      aria-label="Try the options (development only)"
    >
      <button
        type="button"
        className="vn-compare-hide"
        onClick={() => setOpen(false)}
      >
        Hide
      </button>
      {ROWS.map((r) => (
        <div key={r.of} role="group" aria-label={r.title}>
          <p>{r.title}</p>
          <div>
            {r.ways.map(([id, name, note]) => (
              <button
                key={id}
                title={note}
                type="button"
                aria-pressed={looks[r.of] === id}
                onClick={() => choose({ [r.of]: id })}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
      ))}
    </aside>
  )
}
