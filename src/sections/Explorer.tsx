import { useMemo, useState } from 'react'
import { useReveal } from '../hooks/useReveal'
import { QUESTIONS, ROWS } from '../data/survey-data'
import { rowSearchText } from '../lib/survey'

export function Explorer() {
  const ref = useReveal<HTMLElement>()
  const [query, setQuery] = useState('')

  const rowsWithHaystack = useMemo(
    () => ROWS.map((row) => ({ row, hay: rowSearchText(row) })),
    [],
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return rowsWithHaystack
    return rowsWithHaystack.filter((r) => r.hay.includes(q))
  }, [query, rowsWithHaystack])

  return (
    <section className="section" id="explorer" ref={ref}>
      <p className="eyebrow rv">03 / Response explorer</p>
      <h2 className="display rv">Browse the raw survey answers.</h2>
      <p className="lede rv">
        Search across the answer table to inspect individual responses. The submission timestamp
        is intentionally not displayed.
      </p>
      <div className="explorer-bar">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search answers…"
          aria-label="Search answers"
          autoComplete="off"
        />
        <span className="exp-count">
          {filtered.length} of {ROWS.length} responses
        </span>
      </div>
      <div className="table-wrap">
        <table className="explorer">
          <thead>
            <tr>
              {QUESTIONS.map((q) => (
                <th key={q.id} scope="col">
                  {q.text}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(({ row }, i) => (
              <tr key={i}>
                {row.map((cell, c) => (
                  <td key={c}>{cell}</td>
                ))}
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td className="exp-empty" colSpan={QUESTIONS.length}>
                  No responses match “{query}”.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <p className="muted-note">
        Answers are shown as submitted in the provided spreadsheet and the data is as per official
        survey responses up until 3rd November 2026.
      </p>
    </section>
  )
}
