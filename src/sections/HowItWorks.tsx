import { useReveal } from '../hooks/useReveal'

const STEPS = [
  { tag: '01 / Capture', h: 'Capture the bunch', p: 'The camera captures an image of the banana bunch inside the inspection area.' },
  { tag: '02 / Analyse', h: 'Assess ripeness', p: 'The AI pipeline evaluates ripeness levels and identifies visible outliers.' },
  { tag: '03 / Measure', h: 'Check ethylene', p: 'The gas sensor provides an additional signal for the box-level assessment.' },
  { tag: '04 / Decide', h: 'Accept or review', p: 'Boxes within configured limits can proceed; boxes showing variation or elevated readings are flagged for staff review.' },
]

export function HowItWorks() {
  const ref = useReveal<HTMLElement>()
  return (
    <section className="section" id="howitworks" ref={ref}>
      <p className="eyebrow rv">How it works</p>
      <h2 className="display rv">From image capture to a smarter box decision.</h2>
      <p className="lede rv">
        RipeVision brings visual ripeness classification and ethylene monitoring into one
        inspection workflow.
      </p>
      <div className="pipeline">
        {STEPS.map((s) => (
          <div className="pipe rv" key={s.tag}>
            <span className="pipe-tag">{s.tag}</span>
            <h3>{s.h}</h3>
            <p>{s.p}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
