import './figures.css'
import { Inline } from './inline'
import type { AnswerRecord } from '@/content/authority/types'

/** What stands behind an answer: paragraphs, lists and small tables. */
export function AnswerBody({ body }: { body: AnswerRecord['body'] }) {
  return (
    <>
      {body.map((b, i) =>
        b.kind === 'h2' ? (
          <h2 key={i}>{b.text}</h2>
        ) : b.kind === 'h3' ? (
          <h3 key={i}>{b.text}</h3>
        ) : b.kind === 'list' ? (
          <ul key={i} className="vn-answer-list">
            {b.items.map((t) => (
              <li key={t}>
                <Inline text={t} />
              </li>
            ))}
          </ul>
        ) : b.kind === 'table' ? (
          <table key={i} className="vn-answer-table">
            <thead>
              <tr>
                {b.head.map((h) => (
                  <th key={h} scope="col">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r) => (
                <tr key={r[0]}>
                  {r.map((c, k) =>
                    k === 0 ? (
                      <th key={k} scope="row">
                        <Inline text={c} />
                      </th>
                    ) : (
                      <td key={k} data-k={b.head[k]}>
                        <Inline text={c} />
                      </td>
                    )
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p key={i}>
            <Inline text={b.text} />
          </p>
        )
      )}
    </>
  )
}
