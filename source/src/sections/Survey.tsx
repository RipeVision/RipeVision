import { useEffect, useMemo, useRef, useState } from 'react'
import { QUESTIONS, ROWS, COUNT } from '../data/survey-data'
import { aggregate, rowSearchText, tokenizeMulti } from '../lib/survey'
import { useInView, useReveal, useSectionProgress } from '../lib/hooks'
import { webglAvailable } from '../three/engine'
import type { SurveyState } from '../three/survey3d'

/* ---------- build the 3D chapters from the raw rows ---------- */
type Chapter = SurveyState & { eyebrow: string; h: string; p: string; options: { label: string; color: string; match: (v: string) => boolean }[] }

const pct = (n: number) => Math.round((n / COUNT) * 100)
const col = (qi: number) => ROWS.map((r) => r[qi])

function buildChapters(): Chapter[] {
  const q2 = col(1), q3 = col(2), q5 = col(4), q6 = col(5), q8 = col(7), q10 = col(9)
  const count = (arr: string[], f: (v: string) => boolean) => arr.filter(f).length
  const yesQ3 = count(q3, (v) => v.startsWith('Yes'))
  const banana = count(q5, (v) => tokenizeMulti(v).includes('Bananas'))
  const waste = count(q2, (v) => !v.startsWith('0%'))
  const over10 = count(q2, (v) => v.startsWith('11%') || v.startsWith('26%'))
  const extreme = count(q6, (v) => v === 'Extremely confident')
  const frustrated = count(q8, (v) => v === '4' || v === '5')
  const premium = count(q10, (v) => v.startsWith('Yes'))

  const chapters: Omit<Chapter, 'assign'>[] & { qi?: number }[] = []
  const defs: (Omit<Chapter, 'assign'> & { values: string[] | null })[] = [
    {
      eyebrow: 'Survey · 58 respondents',
      h: `${COUNT} people. Ten questions.`,
      p: 'We asked households how they buy fruit and how much of it they throw away. Every cube is one real respondent — keep scrolling and watch them sort themselves by answer.',
      options: [],
      values: null,
    },
    {
      eyebrow: 'Q3 · ripened faster than expected',
      h: `${yesQ3} of ${COUNT} have binned fruit that turned too fast.`,
      p: 'Every single respondent has thrown fruit away because it went from unripe to spoiled sooner than they expected.',
      options: [
        { label: 'Yes, frequently', color: '#FF7A5C', match: (v) => v === 'Yes, frequently' },
        { label: 'Yes, occasionally', color: '#F4C430', match: (v) => v === 'Yes, occasionally' },
        { label: 'Yes, very rarely', color: '#8FD36A', match: (v) => v === 'Yes, but very rarely' },
      ],
      values: q3,
    },
    {
      eyebrow: 'Q5 · most misjudged fruit',
      h: 'Bananas are the fruit people misjudge most.',
      p: `${banana} of ${COUNT} respondents (${pct(banana)}%) named bananas when asked which fruit they most often get the ripening time wrong for — far ahead of mangoes and avocados.`,
      options: [
        { label: 'Named bananas', color: '#F4C430', match: (v) => tokenizeMulti(v).includes('Bananas') },
        { label: 'Other fruit only', color: '#5E6B64', match: (v) => !tokenizeMulti(v).includes('Bananas') },
      ],
      values: q5,
    },
    {
      eyebrow: 'Q2 · share of fruit thrown away',
      h: `${pct(waste)}% throw some of the fruit they buy away.`,
      p: `${waste} of ${COUNT} report wasting fruit — and ${over10} of them lose more than a tenth of everything they buy.`,
      options: [
        { label: '0%', color: '#8FD36A', match: (v) => v.startsWith('0%') },
        { label: '1–10%', color: '#F4C430', match: (v) => v.startsWith('1%') },
        { label: '11–25%', color: '#FFA24C', match: (v) => v.startsWith('11%') },
        { label: '26–50%', color: '#FF5A4E', match: (v) => v.startsWith('26%') },
      ],
      values: q2,
    },
    {
      eyebrow: 'Q6 · confidence predicting the ripe day',
      h: 'Almost nobody can call the day it’s ready.',
      p: `Only ${extreme} of ${COUNT} are extremely confident predicting which day unripe fruit will be ready to eat. That uncertainty is exactly what RipeVision measures.`,
      options: [
        { label: 'Not at all', color: '#FF5A4E', match: (v) => v === 'Not confident at all' },
        { label: 'Not very', color: '#FFA24C', match: (v) => v === 'Not very confident' },
        { label: 'Somewhat', color: '#F4C430', match: (v) => v === 'Somewhat confident' },
        { label: 'Extremely', color: '#8FD36A', match: (v) => v === 'Extremely confident' },
      ],
      values: q6,
    },
    {
      eyebrow: 'Q8 · frustration, 1 (indifferent) – 5 (very)',
      h: 'And it stings.',
      p: `${frustrated} of ${COUNT} rate the frustration or guilt of missing the ripening window a 4 or 5 out of 5.`,
      options: ['1', '2', '3', '4', '5'].map((n, k) => ({
        label: n,
        color: ['#7CF2C4', '#8FD36A', '#F4C430', '#FFA24C', '#FF5A4E'][k],
        match: (v: string) => v === n,
      })),
      values: q8,
    },
    {
      eyebrow: 'Q10 · would pay for predictable ripening',
      h: `${pct(premium)}% would pay a little more for certainty.`,
      p: `${premium} of ${COUNT} would pay a 5–10% premium for fruit with technology — smart scanning or specialised packaging — that guarantees a predictable ripening window.`,
      options: [
        { label: 'Yes, absolutely', color: '#8FD36A', match: (v) => v === 'Yes, absolutely' },
        { label: 'Yes, for fruit I waste often', color: '#F4C430', match: (v) => v.startsWith('Yes, if') },
        { label: 'No', color: '#5E6B64', match: (v) => v.startsWith('No') },
      ],
      values: q10,
    },
  ]
  void chapters
  return defs.map(({ values, ...d }) => ({
    ...d,
    assign: values ? values.map((v) => d.options.findIndex((o) => o.match(v))) : null,
  }))
}

/* ---------- 3D sorting scene ---------- */
function SurveyScene({ chapters }: { chapters: Chapter[] }) {
  const trackRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const copyRefs = useRef<(HTMLDivElement | null)[]>([])
  const labelRefs = useRef<(HTMLDivElement | null)[][]>(chapters.map(() => []))
  const sceneRef = useRef<{ setProgress: (p: number) => void; snap: (p: number) => void; dispose: () => void } | null>(null)
  const [gl] = useState(() => webglAvailable())
  const S = chapters.length

  useEffect(() => {
    if (!gl || !canvasRef.current) return
    let dead = false
    const canvas = canvasRef.current
    const onLabels = (s: number, w: number, cols: { x: number; y: number }[]) => {
      const copy = copyRefs.current[s]
      if (copy) {
        copy.style.opacity = w.toFixed(3)
        copy.style.transform = `translate3d(0, ${((1 - w) * 24).toFixed(1)}px, 0)`
        copy.style.visibility = w < 0.01 ? 'hidden' : 'visible'
      }
      cols.forEach((c, k) => {
        const el = labelRefs.current[s]?.[k]
        if (!el) return
        el.style.opacity = w.toFixed(3)
        el.style.transform = `translate3d(${c.x.toFixed(2)}vw, ${c.y.toFixed(2)}vh, 0) translate(-50%, -100%)`
        el.style.visibility = w < 0.01 ? 'hidden' : 'visible'
      })
    }
    import('../three/survey3d').then(({ createSurvey3D }) => {
      if (dead) return
      sceneRef.current = createSurvey3D(canvas, chapters, COUNT, onLabels)
    })
    return () => {
      dead = true
      sceneRef.current?.dispose()
      sceneRef.current = null
    }
  }, [gl, chapters])

  useSectionProgress(trackRef, (p) => {
    sceneRef.current?.setProgress(p)
    if (!gl) {
      const x = p * (S - 1)
      chapters.forEach((_, s) => {
        const w = Math.max(0, 1 - Math.abs(x - s) * 2)
        const copy = copyRefs.current[s]
        if (copy) {
          copy.style.opacity = String(w)
          copy.style.visibility = w < 0.01 ? 'hidden' : 'visible'
        }
      })
    }
  })

  return (
    <section className="survey-track" ref={trackRef} style={{ height: `${S * 110}vh` }} aria-label="Survey findings in 3D">
      <div className="survey-stage">
        {gl && <canvas className="survey-canvas" ref={canvasRef} aria-hidden="true" />}
        <div className="survey-copy">
          {chapters.map((c, s) => (
            <div className="survey-chapter" key={s} ref={(el) => { copyRefs.current[s] = el }}>
              <span className="eyebrow">{c.eyebrow}</span>
              <h3>{c.h}</h3>
              <p>{c.p}</p>
            </div>
          ))}
        </div>
        <div className="survey-labels" aria-hidden="true">
          {chapters.map((c, s) =>
            c.options.map((o, k) => {
              const n = c.assign!.filter((a) => a === k).length
              return (
                <div
                  className="col-label"
                  key={s + '-' + k}
                  ref={(el) => { labelRefs.current[s][k] = el }}
                  style={{ ['--c' as string]: o.color }}
                >
                  <b>{n}</b>
                  <span>{o.label}</span>
                </div>
              )
            }),
          )}
        </div>
        <div className="survey-legend" aria-hidden="true">
          <i /> = one respondent
        </div>
      </div>
    </section>
  )
}

/* ---------- all ten charts ---------- */
function Chart({ qi }: { qi: number }) {
  const [ref, inView] = useInView<HTMLDivElement>(0.2)
  const data = useMemo(() => aggregate(qi), [qi])
  const q = data.question
  return (
    <div className={'chart' + (inView ? ' in' : '')} ref={ref}>
      <span className="chart-n">Q{qi + 1}</span>
      <h4>{q.text}</h4>
      <div className="bars">
        {data.rows.map((r, i) => (
          <div className="bar" key={r.label} style={{ ['--w' as string]: r.width + '%', ['--i' as string]: i }}>
            <span className="bar-label" title={r.label}>{r.label}</span>
            <span className="bar-track"><span className="bar-fill" /></span>
            <span className="bar-val">{r.count}<small> · {r.pct}%</small></span>
          </div>
        ))}
      </div>
      {q.multi && q.footnote && <p className="chart-foot">{q.footnote}</p>}
    </div>
  )
}

function Explorer() {
  const [query, setQuery] = useState('')
  const hay = useMemo(() => ROWS.map((row) => ({ row, h: rowSearchText(row) })), [])
  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    return q ? hay.filter((r) => r.h.includes(q)) : hay
  }, [query, hay])
  return (
    <div className="explorer" data-reveal>
      <div className="explorer-bar">
        <div className="search">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search answers — try “bananas” or “rotten”" aria-label="Search survey answers" />
        </div>
        <span className="mono muted">{rows.length} of {ROWS.length} responses</span>
      </div>
      <div className="table-wrap" tabIndex={0} aria-label="Raw survey responses table">
        <table>
          <thead>
            <tr>
              <th>#</th>
              {QUESTIONS.map((q, i) => (
                <th key={q.id} title={q.text}>Q{i + 1}. {q.text.length > 70 ? q.text.slice(0, 68) + '…' : q.text}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(({ row }) => {
              const idx = ROWS.indexOf(row)
              return (
                <tr key={idx}>
                  <td className="mono muted">{String(idx + 1).padStart(2, '0')}</td>
                  {row.map((c, i) => <td key={i}>{c}</td>)}
                </tr>
              )
            })}
            {rows.length === 0 && (
              <tr><td colSpan={QUESTIONS.length + 1} className="empty">No responses match “{query}”.</td></tr>
            )}
          </tbody>
        </table>
      </div>
      <p className="note">Answers are shown exactly as submitted (official survey responses up to 3 November 2026). Submission timestamps are intentionally excluded.</p>
    </div>
  )
}

export function Survey() {
  const chapters = useMemo(buildChapters, [])
  const ref = useReveal<HTMLDivElement>()
  return (
    <div id="survey">
      <section className="section survey-intro">
        <div className="wrap" ref={ref}>
          <span className="eyebrow" data-reveal>Field research · consumer survey</span>
          <h2 className="display" data-reveal>What 58 people <em>told us.</em></h2>
          <p className="lede" data-reveal>
            Before building hardware we asked the people at the end of the chain. The answers are
            unedited — the 3D view below sorts the actual respondents, answer by answer.
          </p>
        </div>
      </section>
      <SurveyScene chapters={chapters} />
      <section className="section survey-all">
        <div className="wrap">
          <SurveyAll />
        </div>
      </section>
    </div>
  )
}

function SurveyAll() {
  const ref = useReveal<HTMLDivElement>()
  return (
    <div ref={ref}>
      <span className="eyebrow" data-reveal>Every question, every answer</span>
      <h2 className="display" data-reveal>The full survey.</h2>
      <p className="lede" data-reveal>All ten questions with counts and share of answers — then the raw table, searchable.</p>
      <div className="charts">
        {QUESTIONS.map((_, i) => <Chart qi={i} key={i} />)}
      </div>
      <Explorer />
    </div>
  )
}
