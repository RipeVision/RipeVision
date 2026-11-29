import { useReveal } from '../hooks/useReveal'

const REASONS = [
  { n: '01', h: 'Food waste', p: 'Valuable produce often gets thrown away, ripeness is hard to judge, and losses pile up across the chain.' },
  { n: '02', h: 'Scale', p: 'Large shipments are hard to inspect bunch-by-bunch, so the fruit most at risk slips through a box-level check.' },
  { n: '03', h: 'Uncertainty', p: 'Ripening often varies within the same batch — one box can hold fruit at very different stages.' },
]

export function Why() {
  const ref = useReveal<HTMLElement>()
  return (
    <section className="section why section--sage" id="why" ref={ref}>
      <div className="sage-inner">
        <p className="eyebrow rv">Why ripeness monitoring?</p>
        <h2 className="display rv">Ripeness is the quiet source of the waste.</h2>
        <div className="chain">
          {REASONS.map((r) => (
            <div className="chain-node" key={r.n}>
              <span className="chain-num">{r.n}</span>
              <h3>{r.h}</h3>
              <p>{r.p}</p>
            </div>
          ))}
        </div>

        <div className="mission rv">
          <p className="eyebrow">Our mission</p>
          <h3>Make fruit ripening more predictable.</h3>
          <p>
            Help vendors make better decisions and prevent avoidable losses &mdash; one box, one
            signal, earlier.
          </p>
        </div>
      </div>
    </section>
  )
}
