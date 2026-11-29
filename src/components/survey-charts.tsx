import { useMemo } from 'react'
import { useChartReveal } from '../hooks/useChartReveal'
import { aggregate, type ChartRow } from '../lib/survey'

/** Ripeness spectrum on the "Orchard" palette: unripe forest → ripe sage →
 *    overripe amber (#D6A64F). Top-ranked bars/slices are darkest (least ripe). */
export const RAMP_FIX = [
  '#244C3A', '#3C6B50', '#5A8266', '#7EA584', '#A3C3A0', '#C6D9BE',
  '#DCE5DB', '#E9E4C2', '#DFC27A', '#D6A64F',
]

export type Kind = 'profile' | 'donut'

/** Which visualisation each question gets. Donuts for the categorical /
 *    high-choice ones, vertical "profile" bars for the rest. */
export const CONFIG: Record<number, Kind> = {
  0: 'profile', 1: 'profile', 2: 'profile', 3: 'profile',
  4: 'donut',    5: 'profile', 6: 'donut',    7: 'profile',
  8: 'donut',    9: 'profile',
}

export const SHORT: string[] = [
  'How often you buy fresh fruit',
  'Share of bought fruit thrown away',
  'Losing fruit to unripe → rotten',
  'What makes you throw fruit away',
  'Fruits you misjudge most (multiple)',
  'Confidence in predicting the ripe day',
  'Knew climacteric vs. non-climacteric',
  'Frustration when it misses the window',
  'How you shop for ripeness',
  'Would pay a premium for predictability',
]

export function ProfileChart({ rows }: { rows: ChartRow[] }) {
  const cols = rows.slice(0, 8)
  return (
    <div className="chart-body">
      <div className="p-cols" aria-hidden="true">
        {cols.map((r) => (
          <div className="p-col" key={r.label}>
            <span className="p-val">{r.count}</span>
            <span className="p-bar">
              <span className="p-fill" style={{ ['--h' as string]: r.width + '%' }} />
            </span>
          </div>
        ))}
      </div>
      <ul className="p-legend">
        {cols.map((r, i) => (
          <li key={r.label}>
            <i className="p-dot" style={{ background: RAMP_FIX[i % RAMP_FIX.length] }} />
            <span className="p-label" title={r.label}>{r.label}</span>
            <span className="p-meta">{r.count} · {r.pct}%</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function DonutChart({ rows, total, multi }: { rows: ChartRow[]; total: number; multi?: boolean }) {
  const R = 40
  const C = 2 * Math.PI * R
  let acc = 0
  const arcs = rows.map((r, i) => {
    const frac = r.count / total
    const a = { frac, color: RAMP_FIX[i % RAMP_FIX.length], off: acc }
    acc += frac
    return a
  })
  return (
    <div className="chart-body donutwrap">
      <svg className="pie" viewBox="0 0 100 100" role="img"
        aria-label={`${total} ${multi ? 'selections' : 'answers'}`}>
        <circle cx="50" cy="50" r={R} fill="none" stroke="var(--rule)" strokeWidth="14" />
        {arcs.map((a, i) => (
          <circle key={i} cx="50" cy="50" r={R} fill="none"
            stroke={a.color} strokeWidth="14"
            strokeDasharray={`${a.frac * C} ${C}`}
            strokeDashoffset={-a.off * C}
            transform="rotate(-90 50 50)"
          />
        ))}
        <text x="50" y="50" textAnchor="middle" className="pie-total">{total}</text>
        <text x="50" y="63" textAnchor="middle" className="pie-sub">
          {multi ? 'picks' : 'answers'}
        </text>
      </svg>
      <ul className="p-legend">
        {rows.slice(0, 5).map((r, i) => (
          <li key={r.label}>
            <i className="p-dot" style={{ background: RAMP_FIX[i % RAMP_FIX.length] }} />
            <span className="p-label" title={r.label}>{r.label}</span>
            <span className="p-meta">{r.count} · {r.pct}%</span>
          </li>
        ))}
        {rows.length > 5 ? (
          <li className="p-more">+{rows.length - 5} more options</li>
        ) : null}
      </ul>
    </div>
  )
}

export function ChartCard({ questionIndex }: { questionIndex: number }) {
  const ref = useChartReveal<HTMLDivElement>()
  const data = useMemo(() => aggregate(questionIndex), [questionIndex])
  const q = data.question
  const kind = CONFIG[questionIndex] ?? 'profile'
  const plural = data.total === 1 ? '' : 's'

  return (
    <div className="chart" ref={ref}>
      <div className="chart-head">
        <span className="chart-idx">{String(questionIndex + 1).padStart(2, '0')}</span>
        <div>
          <h3 className="chart-q" title={q.text}>{SHORT[questionIndex]}</h3>
          <p className="chart-meta">
            {data.total} {q.multi ? 'fruit selections' : 'response'}{plural}
            {q.multi && q.footnote ? <span className="multinote">multi-select — totals can exceed respondents</span> : null}
          </p>
        </div>
      </div>
      {kind === 'donut'
        ? <DonutChart rows={data.rows} total={data.total} multi={q.multi} />
        : <ProfileChart rows={data.rows} />}
    </div>
  )
}
