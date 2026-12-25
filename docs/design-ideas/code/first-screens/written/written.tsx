import { Go } from '../go'

import type { HeroCopy } from '.'
import { Word } from './word'

import './written.css'

/*
 * Written: my signature across the whole screen, signed once as the page opens,
 * and nothing else to look at.
 */
export function WrittenHero({ copy: c }: { copy: HeroCopy }) {
  return (
    <section id="top" className="hr-written" aria-labelledby="hr-name">
      <Word />
      <div className="hr-foot">
        <div>
          <h1 id="hr-name">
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
