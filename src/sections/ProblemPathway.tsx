import { useReveal } from '../hooks/useReveal'

const STAGE = [
  { h: 'Shipping & inspection', p: 'Bananas move through handling, transport, storage and distribution, and keep ripening the whole time.' },
  { h: 'Retail shelf', p: 'A box judged only on a visual check can still hold bananas at very different stages.' },
  { h: 'Households', p: 'Fruit that arrives overripe, or just past its window, is more likely to be thrown away.' },
]

export function ProblemPathway() {
  const ref = useReveal<HTMLElement>()
  return (
    <section className="section pathway" id="pathway" ref={ref}>
      <p className="eyebrow rv">Where the problem shows up</p>
      <h2 className="display rv">Ripeness keeps changing as fruit moves.</h2>
      <p className="lede rv">
        Ripeness can vary across a bunch, and it keeps changing as produce moves through the
        chain. A box-level decision made on inconsistent visual checks may miss individual
        outliers &mdash; and the result can show up at the other end, on a household&rsquo;s
        counter.
      </p>
      <div className="chain rv">
        {STAGE.map((s, i) => (
          <div className="chain-node" key={s.h}>
            <span className="chain-num">{String(i + 1).padStart(2, '0')}</span>
            <h3>{s.h}</h3>
            <p>{s.p}</p>
          </div>
        ))}
      </div>
      <p className="hypo-note rv">
        We&rsquo;re presenting this path as the <strong>problem we&rsquo;re investigating</strong>
        &mdash; not as a proven cause. The household survey below describes the downstream
        experience; it does not show that any particular shipment&rsquo;s inspection missed the
        mark.
      </p>
    </section>
  )
}
