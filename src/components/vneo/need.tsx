import Link from 'next/link'

import { JsonLd } from '@/components/v2/json-ld'
import { collectionJsonLd, liveCrumbs } from '@/components/v2/schema'
import { readyProjects, type NeedRecord } from '@/content/authority'
import { allBuilds } from '@/content/vneo/builds'
import { HOME } from '@/content/vneo/site'
import { topicHref } from '@/content/vneo/topics'
import { siteConfig } from '@/lib/site'

import { BackButton } from './back'
import { CardList } from './build-card'
import './figures.css'
import { Go } from './go'
import { Inline } from './inline'
import { copies } from './pictures'
import { Questions } from './questions'
import { TopicLinks } from './topics'

/*
 * A page for somebody who needs something done (content/authority/needs.ts),
 * in the look of a topic: the answer, how to write to me, what I can do with
 * the page that shows each, the projects, and the questions people ask.
 */

const T = {
  can: 'What I can do',
  projects: 'Where I did it',
  questions: 'Questions',
  topics: 'Related topics',
}

export function NeedPage({ need: n }: { need: NeedRecord }) {
  const path = topicHref(n.slug)
  // in the page's own order, the closest example first
  const cards = n.projects.flatMap((slug) =>
    allBuilds.filter((b) => b.slug === slug)
  )
  return (
    <>
      <JsonLd
        data={[
          {
            ...collectionJsonLd({
              path,
              name: n.metaTitle,
              description: n.metaDescription,
              projects: readyProjects.filter((p) =>
                n.projects.includes(p.slug)
              ),
            }),
            dateModified: n.updated,
          },
          liveCrumbs([
            { label: 'Home', href: '/' },
            { label: 'Topics', href: '/topics' },
            { label: n.title, href: path },
          ]),
        ]}
      />
      <section className="v7-index vn-index vn-topic">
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
              <li aria-current="page">{n.title}</li>
            </ol>
          </nav>
        </div>
        <h1 className="v7-index-title" data-lens="">
          {n.title}
        </h1>
        <p className="v7-more-lede">{n.definition}</p>
        <div className="vn-topic-intro">
          {n.intro.map((p) => (
            <p key={p}>
              <Inline text={p} />
            </p>
          ))}
        </div>
        <p className="v7-ch-links">
          <Go
            href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(n.mail.subject)}`}
            kind="main"
          >
            {n.mail.button}
          </Go>
        </p>

        <h2 className="vn-topic-h">{T.can}</h2>
        <ul className="vn-notes-list">
          {n.can.map((c) => (
            <li key={c.what}>
              <Link href={c.href}>
                <b>{c.what}</b>
                <span>{c.how}</span>
              </Link>
            </li>
          ))}
        </ul>

        {n.photo ? (
          <figure className="vn-about-shot vn-need-shot">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={n.photo.src}
              {...copies(n.photo.src, '760px')}
              alt={n.photo.alt}
              loading="lazy"
            />
            <figcaption>{n.photo.caption}</figcaption>
          </figure>
        ) : null}

        {cards.length ? (
          <>
            <h2 className="vn-topic-h">{T.projects}</h2>
            <CardList items={cards} />
          </>
        ) : null}

        <h2 className="vn-topic-h">{T.questions}</h2>
        <Questions items={n.questions} />

        <TopicLinks slugs={n.topics} label={T.topics} />
      </section>
    </>
  )
}
