import { useReveal } from '../hooks/useReveal'
import { CountUp } from '../components/CountUp'
import { SourceChip } from '../components/SourceChip'

const METHODS = [
  { n: '01', h: 'Ethylene absorbents', p: 'Soak up the gas around the fruit to delay ripening.' },
  { n: '02', h: 'Temperature control', p: 'Manage storage heat to slow the ripening curve.' },
  { n: '03', h: 'Controlled atmosphere', p: 'Adjust O₂ and CO₂ to keep produce stable in transit.' },
  { n: '04', h: 'Ventilation', p: 'Even out conditions across a load with better airflow.' },
]

export function Market() {
  const ref = useReveal<HTMLElement>()
  return (
    <section className="section market section--sage" id="market" ref={ref}>
      <div className="sage-inner">
        <p className="eyebrow rv">Market &amp; expenditure</p>
        <h2 className="display rv">What the chain already does &mdash; and what it costs.</h2>
        <p className="lede rv">
          Import and export teams already have levers to slow ripening. Today the main one is
          ethylene absorbents &mdash; and that&rsquo;s where the cost sits.
        </p>

        <p className="subhead rv">Methods they use to slow ripening</p>
        <div className="finding-grid four">
          {METHODS.map((m) => (
            <div className="finding method rv" key={m.n}>
              <div className="finding-num"><span>{m.n}</span></div>
              <h4>{m.h}</h4>
              <p className="finding-note">{m.p}</p>
            </div>
          ))}
        </div>

        <p className="subhead rv">The cost &mdash; today vs. RipeVision</p>
        <div className="cost-compare">
          <div className="cost today rv">
            <span className="cost-tag">Today</span>
            <span className="cost-v">
              <CountUp to={6000} prefix="₹" separator="," />
              <span className="cost-sep">&ndash;</span>
              <CountUp to={12000} prefix="" separator="," />
            </span>
            <span className="cost-k">Per import / export process</span>
            <span className="cost-note">
              What import and export teams spend on ethylene absorbents for a single run.
            </span>
          </div>
          <div className="cost vs" aria-hidden="true">vs.</div>
          <div className="cost ours rv">
            <span className="cost-tag">RipeVision</span>
            <span className="cost-v">
              <CountUp to={4000} prefix="₹" separator="," />
            </span>
            <span className="cost-k">One-time hardware</span>
            <span className="cost-note">
              Our hardware detects the ripeness signal, so absorbents are only applied where needed
              (targeted: &asymp;₹1,200&ndash;2,400) instead of across everything.
            </span>
          </div>
        </div>
        <div className="source-row rv">
          <SourceChip label="Cost figures — sources to be attached" />
        </div>
        <p className="survey-limit rv">
          Cost figures are project estimates from our interviews and research &mdash; indicative, not
          market prices. Sources will be attached before publication.
        </p>
      </div>
    </section>
  )
}
