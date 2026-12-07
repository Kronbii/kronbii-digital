import type { Metadata } from 'next'
import Link from 'next/link'

import { HOME } from '@/content/vneo/site'
import { notFoundMeta } from '@/components/vneo/meta'

/*
 * Any address the site doesn't have: the site's own header and footer, what
 * happened in one line, and the three ways back in. Not indexed.
 */

export const metadata: Metadata = notFoundMeta

const WAYS_BACK = [
  { href: HOME, label: 'Home', note: 'Who I am and what I build.' },
  {
    href: '/projects',
    label: 'Projects',
    note: 'The robots, drones and vision systems, one page each.',
  },
  {
    href: '/writing',
    label: 'Writing',
    note: 'How the work was done, and what was measured.',
  },
]

export default function NotFound() {
  return (
    <section className="v7-index vn-index">
      <h1 className="v7-index-title" data-lens="">
        Nothing at this address
      </h1>
      <p className="v7-more-lede">
        The page may have moved, or the link has a typo. These are the ways back
        in.
      </p>
      <ul className="vn-notes-list">
        {WAYS_BACK.map((w) => (
          <li key={w.href}>
            <Link href={w.href}>
              <b>{w.label}</b>
              <span>{w.note}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
