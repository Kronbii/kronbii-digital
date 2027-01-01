import type { Metadata } from 'next'
import Link from 'next/link'

import { JsonLd } from '@/components/v2/json-ld'
import { arabicJsonLd, liveCrumbs } from '@/components/v2/schema'
import { AnswerBody } from '@/components/vneo/answer-body'
import { BackButton } from '@/components/vneo/back'
import { pageMeta } from '@/components/vneo/meta'
import { arabic as a } from '@/content/authority'

export const metadata: Metadata = pageMeta({
  path: a.path,
  title: a.metaTitle,
  description: a.metaDescription,
})

const day = new Date(`${a.updated}T12:00:00Z`).toLocaleDateString(
  'ar-LB-u-nu-latn',
  { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }
)

/** The one page in Arabic; only /topics links to it. */
export default function ArabicPage() {
  return (
    <>
      <JsonLd
        data={[
          arabicJsonLd(a),
          liveCrumbs([
            { label: 'Home', href: '/' },
            { label: 'Topics', href: '/topics' },
            { label: a.title, href: a.path },
          ]),
        ]}
      />
      <article className="vn-article vn-answer vn-ar">
        <div className="vn-backbar">
          <BackButton fallback="/topics" label="Back" />
          <nav className="v7-crumbs" aria-label="Breadcrumb">
            <ol>
              <li>
                <Link href="/topics">Topics</Link>
              </li>
            </ol>
          </nav>
        </div>
        <div lang="ar" dir="rtl">
          <header className="vn-article-head">
            <h1 data-lens="">{a.title}</h1>
            <p className="vn-answer-lede">{a.answer}</p>
            <p className="vn-answer-by">
              {a.by} <time dateTime={a.updated}>{day}</time>
            </p>
          </header>
          <div className="vn-article-body">
            <AnswerBody body={a.body} />
          </div>
        </div>
      </article>
    </>
  )
}
