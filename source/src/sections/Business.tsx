import { useEffect, useRef } from 'react'
import { CountUp } from '../components/CountUp'
import { useReveal } from '../lib/hooks'

const MOVES = [
  { n: '01', h: 'Detect first', p: 'Computer vision reads each bunch’s skin colour and classifies it as unripe, semi-ripe, ripe or overripe — surfacing the ones that don’t match the rest of the batch.', k: 'Vision' },
  { n: '02', h: 'Target the crates', p: 'Ripeness varies box to box, so a shipment can be sorted by stage and the crates most likely to spoil brought forward for review — instead of every crate handled the same.', k: 'Sort' },
  { n: '03', h: 'Intervene smarter', p: 'Temperature, humidity and gas readings add environmental context, so ethylene absorbents go only where conditions say they’re needed.', k: 'Sense' },
  { n: '04', h: 'Blanket → targeted', p: 'The system that detects the difference can flag it — a structured reading a quality team can act on, with the final decision kept with trained staff.', k: 'Act' },
]

/** Cards pin and stack in 3D: each one tilts back and dims as the next slides over it. */
export function Solution() {
  const ref = useReveal<HTMLDivElement>()
  const stack = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = stack.current
    if (!el) return
    const cards = Array.from(el.querySelectorAll<HTMLElement>('.move'))
    let raf = 0
    const upd = () => {
      raf = 0
      const vh = window.innerHeight
      cards.forEach((c, i) => {
        const next = cards[i + 1]
        if (!next) return c.style.setProperty('--k', '0')
        const top = next.getBoundingClientRect().top
        const k = Math.max(0, Math.min(1, 1 - (top - vh * 0.14) / (vh * 0.6)))
        c.style.setProperty('--k', k.toFixed(3))
      })
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(upd) }
    window.addEventListener('scroll', on, { passive: true })
    upd()
    return () => { window.removeEventListener('scroll', on); cancelAnimationFrame(raf) }
  }, [])
  return (
    <section className="section solution" id="solution">
      <div className="wrap" ref={ref}>
        <span className="eyebrow" data-reveal>Our solution</span>
        <h2 className="display" data-reveal>Detect first. <em>Intervene smarter.</em></h2>
        <p className="lede" data-reveal>RipeVision moves a shipment from blanket treatment to targeted decisions — in four moves.</p>
      </div>
      <div className="moves" ref={stack}>
        {MOVES.map((m, i) => (
          <article className="move" key={m.n} style={{ ['--i' as string]: i }}>
            <div className="move-inner">
              <div className="move-n">{m.n}</div>
              <div>
                <span className="mono move-k">{m.k}</span>
                <h3>{m.h}</h3>
                <p>{m.p}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

const METHODS = [
  { h: 'Ethylene absorbents', p: 'Soak up the gas around the fruit to delay ripening.' },
  { h: 'Temperature control', p: 'Manage storage heat to slow the ripening curve.' },
  { h: 'Controlled atmosphere', p: 'Adjust O₂ and CO₂ to keep produce stable in transit.' },
  { h: 'Ventilation', p: 'Even out conditions across a load with better airflow.' },
]

export function Market() {
  const ref = useReveal<HTMLDivElement>()
  return (
    <section className="section market" id="market">
      <div className="wrap" ref={ref}>
        <span className="eyebrow" data-reveal>Market &amp; expenditure</span>
        <h2 className="display" data-reveal>What the chain spends <em>today.</em></h2>
        <p className="lede" data-reveal>Import and export teams already have levers to slow ripening. The main one is ethylene absorbents — applied across everything. That&rsquo;s where the cost sits.</p>
        <div className="methods">
          {METHODS.map((m, i) => (
            <div className="method" key={m.h} data-reveal style={{ ['--d' as string]: i * 0.06 + 's' }}>
              <span className="mono">0{i + 1}</span>
              <h4>{m.h}</h4>
              <p>{m.p}</p>
            </div>
          ))}
        </div>
        <div className="cost" data-reveal>
          <div className="cost-card cost-today">
            <span className="mono">Today · absorbents, every run</span>
            <div className="cost-v">₹<CountUp to={6000} sep />–<CountUp to={12000} sep /></div>
            <p>What import / export teams spend on ethylene absorbents for a single process.</p>
          </div>
          <div className="cost-vs" aria-hidden="true">vs</div>
          <div className="cost-card cost-ours">
            <span className="mono">RipeVision · one-time hardware</span>
            <div className="cost-v">₹<CountUp to={4000} sep /></div>
            <p>The module detects the ripeness signal, so absorbents are applied only where needed — targeted ≈ ₹1,200–2,400 instead of across everything.</p>
          </div>
        </div>
        <p className="note" data-reveal>Cost figures are project estimates from our interviews and research — indicative, not market prices. Sources will be attached before publication.</p>
      </div>
    </section>
  )
}

const PHASES = [
  { n: 'Phase 01', h: 'Three fruit models', p: 'Banana, papaya and tomato detectors on one prototype. Refining accuracy now.' },
  { n: 'Phase 02', h: 'Industry integration', p: 'Field trials with exporters and warehouses, on a real receiving line.' },
  { n: 'Phase 03', h: 'More fruits', p: 'Extend the models to other climacteric fruits, such as mango and avocado.' },
  { n: 'Long-term', h: 'Smarter supply chains', p: 'Better storage and distribution decisions, end to end.' },
]

export function Roadmap() {
  const ref = useReveal<HTMLDivElement>()
  return (
    <section className="section roadmap" id="roadmap">
      <div className="wrap" ref={ref}>
        <span className="eyebrow" data-reveal>The road ahead</span>
        <h2 className="display" data-reveal>From one prototype to <em>smarter decisions.</em></h2>
        <ol className="phases">
          {PHASES.map((p, i) => (
            <li key={p.n} data-reveal style={{ ['--d' as string]: i * 0.1 + 's' }} className={i === 0 ? 'now' : ''}>
              <span className="phase-dot" />
              <span className="mono">{p.n}{i === 0 ? ' · now' : ''}</span>
              <h4>{p.h}</h4>
              <p>{p.p}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

const BUILT = [
  'An ESP32-CAM image-capture pipeline for the inspection area.',
  'Ripeness models for bananas, papayas and tomatoes that can surface variation within a crate.',
  'An ethylene-sensing layer used as additional box-level context.',
  'A flag step: configured conditions can route a box to staff review.',
]
const OPEN = [
  'Validation of classifications and sensor readings on representative shipments.',
  'What flagged boxes look like across ripening stages, storage conditions and warehouses.',
  'Sources and scope for the loss and cost figures before they’re published.',
  'How the flag step fits into a real team’s operating procedure.',
]

export function Status() {
  const ref = useReveal<HTMLDivElement>()
  return (
    <section className="section status" id="status">
      <div className="wrap" ref={ref}>
        <span className="eyebrow" data-reveal>Prototype status</span>
        <h2 className="display" data-reveal>Built to look. <em>Not yet proven.</em></h2>
        <div className="status-grid">
          <div className="status-col built" data-reveal>
            <h3><span className="sdot" /> What exists today</h3>
            <ul>{BUILT.map((b) => <li key={b}>{b}</li>)}</ul>
          </div>
          <div className="status-col open" data-reveal style={{ ['--d' as string]: '0.1s' }}>
            <h3><span className="sdot" /> Still open</h3>
            <ul>{OPEN.map((b) => <li key={b}>{b}</li>)}</ul>
          </div>
        </div>
        <p className="note" data-reveal>No validated performance, shipment-loss or waste-reduction figures are published yet — they&rsquo;ll follow representative testing. Until then, this page describes a proposed workflow, and the conveyor animation above is an illustration, not live data.</p>
      </div>
    </section>
  )
}
