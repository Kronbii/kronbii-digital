'use client'

import { useEffect, useState } from 'react'

import type { BuildCard as Item, Group } from '@/content/vneo/builds'

import { CardList } from './build-card'

/*
 * Every project, with a filter per group. The group is kept in the address
 * (?field=machines), so the phrases of "What I build" can open the list on
 * their own, and going back from a project returns to the same view.
 */
export function ProjectList({
  items,
  groups,
  all,
}: {
  items: Item[]
  groups: { id: Group; label: string }[]
  all: string
}) {
  const [on, setOn] = useState<Group | 'all'>('all')

  // the page is built once for everyone, so the address is read after it opens
  useEffect(() => {
    const want = new URLSearchParams(location.search).get('field')
    const g = groups.find((x) => x.id === want)
    if (g) setOn(g.id)
  }, [groups])

  const pick = (id: Group | 'all') => {
    setOn(id)
    const url = new URL(location.href)
    if (id === 'all') url.searchParams.delete('field')
    else url.searchParams.set('field', id)
    history.replaceState(history.state, '', url)
  }

  const of = (id: Group | 'all') =>
    id === 'all' ? items : items.filter((i) => i.groups.includes(id))
  const tabs = [{ id: 'all' as const, label: all }, ...groups]
  return (
    <>
      <div
        className="vn-tabs vn-filters"
        role="group"
        aria-label="Filter by field"
      >
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            aria-pressed={on === t.id}
            onClick={() => pick(t.id)}
          >
            {t.label} <span>{of(t.id).length}</span>
          </button>
        ))}
      </div>
      <p className="v7-vh" role="status">
        {of(on).length} projects
      </p>
      <CardList items={of(on)} as="h2" view={on} />
    </>
  )
}
