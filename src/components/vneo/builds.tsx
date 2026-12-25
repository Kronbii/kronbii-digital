'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'

import type { builds } from '@/content/vneo/builds'
import { VN } from '@/content/vneo/chrome'

import { arrive } from './arrive'
import { BuildCard } from './build-card'
import { ahead } from './line'
import { useTouchPlay } from './touch-play'
import { Slate } from './slate'
import { Go } from './go'

/*
 * The projects on the home page: the landmine rover large and in colour, five
 * more around it. No carousel on a phone: the large one, then five rows, so
 * all six are seen by scrolling the page.
 */
export function Builds({ copy: c }: { copy: typeof builds }) {
  const root = useRef<HTMLElement>(null)
  const list = useRef<HTMLUListElement>(null)
  useTouchPlay(list)

  useEffect(() => ahead(list.current!), [])

  // once, on first sight
  useEffect(
    () =>
      arrive(root.current!, [{ who: '.vn-bd', every: 0.16, y: 16 }], {
        mark: '.vn-bds-home',
        margin: '-12%',
      }),
    []
  )

  return (
    <section ref={root} id="work" className="vn-bds" aria-labelledby="work-h">
      <Slate no={c.no} label={c.label} title={c.title} hot={c.hot} id="work-h">
        <p className="vn-bds-lede">{c.lede}</p>
      </Slate>
      <ul ref={list} className="vn-bds-home">
        {c.home.map((item, i) => (
          <BuildCard key={item.slug} item={item} lead={i === 0} />
        ))}
      </ul>
      <p className="vn-bds-all">
        <Go href={`${VN}/projects`} kind="main" count={c.total}>
          {c.viewAll}
        </Go>
      </p>
    </section>
  )
}
