import type { Question } from '@/content/authority/types'

import { Inline } from './inline'

/** Questions people ask, each opening on its answer; the answers are always in the page's HTML. */
export function Questions({
  items,
  after,
}: {
  items: Question[]
  after?: string
}) {
  return (
    <div className="vn-qa">
      {items.map((x) => (
        <details key={x.q}>
          <summary>
            <h3>{x.q}</h3>
            <i aria-hidden="true" />
          </summary>
          <p>
            <Inline text={x.a} />
          </p>
        </details>
      ))}
      {after ? (
        <p className="vn-qa-after">
          <Inline text={after} />
        </p>
      ) : null}
    </div>
  )
}
