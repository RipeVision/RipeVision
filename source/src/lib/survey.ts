import { QUESTIONS, ROWS, type Question } from '../data/survey-data'

/*
 * Two of the multi-select fruit options contain internal commas ("as submitted"),
 * so we normalise them to comma-free sentinels when counting, then map to clean
 * display labels.
 */
const SENT_MELONS = '__MELONS__'
const SENT_BERRIES = '__BERRIES__'
const LABEL_MAP: Record<string, string> = {
  [SENT_MELONS]: 'Melons (muskmelon, watermelon)',
  [SENT_BERRIES]: 'Berries (raspberry, blueberry)',
}

export function tokenizeMulti(cell: string): string[] {
  return String(cell)
    .replace(/Melons \(eg\.,\s*Muskmelon,\s*Watermelon,\s*etc\)/g, SENT_MELONS)
    .replace(/Berries\(eg\.,Raspberry,\s*Blueberry,\s*etc\)/g, SENT_BERRIES)
    .split(',')
    .map((s) => s.trim().replace(/^,|,$/g, ''))
    .filter((s) => s.length > 0)
}

export function cleanLabel(token: string): string {
  return LABEL_MAP[token] ?? token
}

export interface ChartRow {
  label: string
  count: number
  pct: number
  width: number // % of the max bar
}

export interface ChartData {
  question: Question
  total: number
  rows: ChartRow[]
}

/** Aggregate one question into a sorted list of option counts. */
export function aggregate(questionIndex: number): ChartData {
  const q = QUESTIONS[questionIndex]
  const counts: Record<string, number> = {}
  let total = 0

  ROWS.forEach((row) => {
    if (q.multi) {
      tokenizeMulti(row[questionIndex]).forEach((t) => {
        counts[t] = (counts[t] || 0) + 1
        total++
      })
    } else {
      const c = row[questionIndex]
      counts[c] = (counts[c] || 0) + 1
      total++
    }
  })

  const entries = Object.entries(counts)
    .map(([token, count]) => ({ label: cleanLabel(token), count }))
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label))

  const max = entries.reduce((m, e) => Math.max(m, e.count), 1) || 1

  return {
    question: q,
    total,
    rows: entries.map((e) => ({
      ...e,
      pct: Math.round((e.count / total) * 1000) / 10,
      width: (e.count / max) * 100,
    })),
  }
}

/** A searchable, lower-cased haystack for each row across all answer cells. */
export function rowSearchText(row: string[]): string {
  return row.join('\u0001').toLowerCase()
}

export function fmtPct(n: number) {
  return Math.round(n * 1000) / 10
}

/** Console invariants (dev only): single-select questions must total 58. */
export function assertInvariants() {
  if (import.meta.env.DEV === false) return
  QUESTIONS.forEach((q) => {
    if (q.multi) return
    const total = ROWS.length
    console.assert(total === 58, `${q.id} single-select should be 58, got ${total}`)
  })
  const multi = QUESTIONS.map((q, i) => (q.multi ? i : -1)).filter((i) => i >= 0)
  multi.forEach((qi) => {
    const agg = aggregate(qi)
    console.log(`[RipeVision] ${QUESTIONS[qi].id} multi-select total = ${agg.total} selections`)
  })
}
