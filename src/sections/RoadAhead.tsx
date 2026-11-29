import { useReveal } from '../hooks/useReveal'

const PHASES = [
  { n: 'PHASE 01', h: 'Improve banana monitoring', p: 'Refine prediction and sensor accuracy on the banana prototype.' },
  { n: 'PHASE 02', h: 'Industry integration', p: 'Field trials with exporters and warehouses, on a real receiving line.' },
  { n: 'PHASE 03', h: 'Multi-fruit expansion', p: 'Adapt the models to other climacteric fruits.' },
  { n: 'LONG-TERM', h: 'Smarter supply chains', p: 'Better storage and distribution decisions, end to end.' },
]

export function RoadAhead() {
  const ref = useReveal<HTMLElement>()
  return (
    <section className="section road" id="road" ref={ref}>
      <p className="eyebrow rv">The road ahead</p>
      <h2 className="display rv">From one prototype to smarter decisions.</h2>
      <p className="lede rv">
        RipeVision starts as a banana prototype and grows toward supply-chain decisions. The plan:
      </p>
      <div className="chain">
        {PHASES.map((p) => (
          <div className="chain-node" key={p.n}>
            <span className="chain-num">{p.n}</span>
            <h3>{p.h}</h3>
            <p>{p.p}</p>
          </div>
        ))}
      </div>
      <p className="proto-note rv">Detect. Decide. Act.</p>
    </section>
  )
}
