import type { Metadata } from 'next'
import Link from 'next/link'

import { JsonLd } from '@/components/v2/json-ld'
import { collectionJsonLd, liveCrumbs } from '@/components/v2/schema'
import { BackButton } from '@/components/vneo/back'
import { pageMeta } from '@/components/vneo/meta'
import { readyArticles } from '@/content/authority'
import { HOME, writingHref } from '@/content/vneo/site'
import '@/components/vneo/about.css'

const copy = {
  title: 'Writing',
  description:
    'Notes by Rami Kronbi on how the work was done: the decisions, the failures, and what was measured, from race cars and drones to civic and health software.',
  lede: 'How the work was done: the decisions, the failures, and what was measured.',
}

/** What the notes are about, by each one's first topic. */
const people = new Set(['teaching-and-community', 'civic-technology'])
const vision = new Set(['computer-vision', 'edge-ai', 'applied-ai'])
/** topics that keep a note with the engineering, whoever it serves */
const craft = new Set(['computer-vision', 'control-systems'])
const groupOf = (topics: string[]) =>
  topics.some((t) => people.has(t)) && !topics.some((t) => craft.has(t))
    ? 'people'
    : vision.has(topics[0])
      ? 'vision'
      : 'machines'
const parts = [
  { id: 'people', title: 'Community and teaching' },
  { id: 'machines', title: 'Robots, drones and control' },
  { id: 'vision', title: 'Vision and AI' },
].map((g) => ({
  ...g,
  notes: readyArticles.filter((a) => groupOf(a.topics) === g.id),
}))

export const metadata: Metadata = pageMeta({
  path: '/writing',
  title: 'Writing on robotics, vision & embedded control — Rami Kronbi',
  description: copy.description,
})

export default function VneoWriting() {
  return (
    <>
      <JsonLd
        data={[
          collectionJsonLd({
            path: '/writing',
            name: 'Writing',
            description: copy.description,
            articles: readyArticles,
          }),
          liveCrumbs([
            { label: 'Home', href: '/' },
            { label: 'Writing', href: '/writing' },
          ]),
        ]}
      />
      <section className="v7-index vn-index vn-about">
        <div className="vn-backbar">
          <BackButton fallback={HOME} label="Back" />
          <nav className="v7-crumbs" aria-label="Breadcrumb">
            <ol>
              <li>
                <Link href={HOME}>Home</Link>
              </li>
              <li aria-current="page">{copy.title}</li>
            </ol>
          </nav>
        </div>
        <h1 className="v7-index-title" data-lens="">
          {copy.title}
        </h1>
        <p className="v7-more-lede">{copy.lede}</p>
        <nav className="vn-tabs vn-ab-jump" aria-label="On this page">
          {parts.map((g) => (
            <a key={g.id} href={`#${g.id}`}>
              {g.title} <span>{g.notes.length}</span>
            </a>
          ))}
        </nav>
        {parts.map((g) => (
          <section
            key={g.id}
            id={g.id}
            className="vn-about-sec"
            aria-labelledby={`${g.id}-h`}
          >
            <h2 id={`${g.id}-h`}>{g.title}</h2>
            <ul className="vn-notes-list">
              {g.notes.map((a) => (
                <li key={a.slug}>
                  <Link href={writingHref(a.slug)}>
                    <b>{a.title}</b>
                    <span>{a.dek}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </section>
    </>
  )
}
