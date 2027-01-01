import type { Metadata } from 'next'
import Link from 'next/link'

import { JsonLd } from '@/components/v2/json-ld'
import { liveCrumbs } from '@/components/v2/schema'
import { BackButton } from '@/components/vneo/back'
import { pageMeta } from '@/components/vneo/meta'
import { answers } from '@/content/authority'
import { HOME } from '@/content/vneo/site'

const copy = {
  title: 'Questions',
  lede: 'Each one has its own page, with the answer first.',
}

export const metadata: Metadata = pageMeta({
  path: '/questions',
  title: 'Questions about robots, cameras and prototypes — Rami Kronbi',
  description:
    'Short answers from Rami Kronbi, an engineer in Beirut, Lebanon: sign-language apps, finding an engineer, prototypes, AI on small devices, and measuring with a camera.',
})

/** The list of questions; only /topics links to it. */
export default function QuestionList() {
  return (
    <>
      <JsonLd
        data={[
          liveCrumbs([
            { label: 'Home', href: '/' },
            { label: 'Topics', href: '/topics' },
            { label: copy.title, href: '/questions' },
          ]),
        ]}
      />
      <section className="v7-index vn-index">
        <div className="vn-backbar">
          <BackButton fallback="/topics" label="Back" />
          <nav className="v7-crumbs" aria-label="Breadcrumb">
            <ol>
              <li>
                <Link href={HOME}>Home</Link>
              </li>
              <li>
                <Link href="/topics">Topics</Link>
              </li>
              <li aria-current="page">{copy.title}</li>
            </ol>
          </nav>
        </div>
        <h1 className="v7-index-title" data-lens="">
          {copy.title}
        </h1>
        <p className="v7-more-lede">{copy.lede}</p>
        <ul className="vn-notes-list">
          {answers.map((a) => (
            <li key={a.slug}>
              <Link href={`/questions/${a.slug}`}>
                <b>{a.question}</b>
                <span>{a.metaDescription}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
