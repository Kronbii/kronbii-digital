'use client'

import { useEffect, useState } from 'react'

import './neat.css'

/**
 * The Neat trial's switch (2026-12-25): the site as it is, or with the order
 * of the Chronos and E-Shara sites (neat.css). Development only: the layout
 * renders neither this nor FEEL_SCRIPT in a production build, so the live
 * site never carries data-feel and the trial's rules never apply there.
 */
const KEY = 'vn-feel'
type Feel = 'neat' | 'now'

/** Sets the look before anything is painted; Neat unless the visitor chose otherwise. */
export const FEEL_SCRIPT = `try{document.documentElement.dataset.feel=localStorage.getItem('${KEY}')==='now'?'now':'neat'}catch(e){document.documentElement.dataset.feel='neat'}`

export function FeelSwitch() {
  const [feel, setFeel] = useState<Feel>('neat')
  useEffect(() => {
    setFeel(document.documentElement.dataset.feel === 'now' ? 'now' : 'neat')
  }, [])
  const pick = (next: Feel) => {
    document.documentElement.dataset.feel = next
    try {
      localStorage.setItem(KEY, next)
    } catch {}
    setFeel(next)
  }
  return (
    <div className="vn-feel" role="group" aria-label="Look">
      <button
        type="button"
        aria-pressed={feel === 'neat'}
        onClick={() => pick('neat')}
      >
        Neat
      </button>
      <button
        type="button"
        aria-pressed={feel === 'now'}
        onClick={() => pick('now')}
      >
        Live look
      </button>
    </div>
  )
}
