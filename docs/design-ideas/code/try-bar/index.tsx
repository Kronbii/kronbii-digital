import type { ReactNode } from 'react'

import type { vneo } from '@/content/vneo/site'

import { Carved } from './carved'
import { Glass } from './glass'
import { Mist } from './mist'
import { Switch } from './switch'
import { WrittenHero } from './written'

/* First screens being tried, in development only: the home page imports this behind that check. */

export type HeroCopy = Pick<typeof vneo.hero, 'first' | 'last' | 'sub' | 'go'>

export function TryHeroes({
  now,
  copy: { first, last, sub, go },
}: {
  now: ReactNode
  copy: typeof vneo.hero
}) {
  const copy = { first, last, sub, go }
  return (
    <Switch
      of="home"
      now={now}
      tries={{
        mist: <Mist copy={copy} />,
        glass: <Glass copy={copy} />,
        cedar: <Mist copy={copy} arabic />,
        written: <WrittenHero copy={copy} />,
        carved: <Carved copy={copy} />,
      }}
    />
  )
}
