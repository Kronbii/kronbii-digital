import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { JsonLd } from '@/components/v2/json-ld'
import { answerJsonLd, liveCrumbs } from '@/components/v2/schema'
import { AnswerBody } from '@/components/vneo/answer-body'
import { BackButton } from '@/components/vneo/back'
import { Eye } from '@/components/vneo/go'
import { Inline } from '@/components/vneo/inline'
import { notFoundMeta, pageMeta } from '@/components/vneo/meta'
import { TopicLinks } from '@/components/vneo/topics'
import { answers } from '@/content/authority'
import { HOME } from '@/content/vneo/site'

interface Props {
  params: Promise<{ slug: string }>
}

const find = (slug: string) => answers.find((a) => a.slug === slug)

const day = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })

export const dynamicParams = false
export function generateStaticParams() {
  return answers.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = find((await params).slug)
  if (!a) return notFoundMeta
  return pageMeta({
    path: `/questions/${a.slug}`,
    title: a.metaTitle,
    description: a.metaDescription,
  })
}

/** One question: its answer first, then what stands behind it. */
export default async function Answer({ params }: Props) {
  const a = find((await params).slug)
  if (!a) notFound()

  return (
    <>
      <JsonLd
        data={[
          answerJsonLd(a),
          liveCrumbs([
            { label: 'Home', href: '/' },
            { label: 'Topics', href: '/topics' },
            { label: 'Questions', href: '/questions' },
            { label: a.question, href: `/questions/${a.slug}` },
          ]),
        ]}
      />
      <article className="vn-article vn-answer">
        <div className="vn-backbar">
          <BackButton fallback="/questions" label="Back" />
          <nav className="v7-crumbs" aria-label="Breadcrumb">
            <ol>
              <li>
                <Link href="/topics">Topics</Link>
              </li>
              <li>
                <Link href="/questions">Questions</Link>
              </li>
            </ol>
          </nav>
        </div>
        <header className="vn-article-head">
          <h1 data-lens="">{a.question}</h1>
          <p className="vn-answer-lede">
            <Inline text={a.answer} />
          </p>
          <p className="vn-answer-by">
            <Link href={HOME}>Rami Kronbi</Link>, engineer in Beirut. Updated{' '}
            <time dateTime={a.updated}>{day(a.updated)}</time>.
          </p>
        </header>
        <div className="vn-article-body">
          <AnswerBody body={a.body} />
        </div>
        <section className="vn-article-evidence" aria-label="Links and topics">
          {a.sources.length ? (
            <>
              <h2>Sources</h2>
              <ul className="v7-sources">
                {a.sources.map((s) => (
                  <li key={s.href}>
                    <a
                      className="vn-has-eye"
                      href={s.href}
                      rel="noopener"
                      target="_blank"
                    >
                      <span className="v7-source-l">{s.label}</span>
                      <Eye way="out" />
                      {s.note ? (
                        <span className="v7-source-n">{s.note}</span>
                      ) : null}
                    </a>
                  </li>
                ))}
              </ul>
            </>
          ) : null}
          <TopicLinks slugs={a.topics} />
        </section>
      </article>
    </>
  )
}
