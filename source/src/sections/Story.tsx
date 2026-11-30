import { CountUp } from '../components/CountUp'
import { useReveal, useScrollVar } from '../lib/hooks'

function Source({ label, href }: { label: string; href?: string }) {
  return href ? (
    <a className="source" href={href} target="_blank" rel="noreferrer">
      <span className="src-dot" /> {label} <span aria-hidden="true">↗</span>
    </a>
  ) : (
    <span className="source pending"><span className="src-dot" /> {label}</span>
  )
}

export function Problem() {
  const ref = useReveal<HTMLDivElement>()
  const fig = useScrollVar<HTMLElement>()
  return (
    <section className="section problem" id="problem">
      <div className="wrap split" ref={ref}>
        <div>
          <span className="eyebrow" data-reveal>The problem</span>
          <h2 className="display" data-reveal>Most of the harvest never <em>reaches the table.</em></h2>
          <p className="lede" data-reveal>
            A huge share of the fruit we grow is lost after it&rsquo;s picked &mdash; while it&rsquo;s
            handled, shipped, stored and sold. Produce keeps ripening as it moves, and without an
            early signal teams find out too late.
          </p>
          <div className="stats">
            <div className="stat" data-reveal>
              <div className="stat-n"><CountUp to={30} />&ndash;<CountUp to={50} suffix="%" /></div>
              <p>of fruits and vegetables are lost after harvest globally &mdash; much of it to ripeness and spoilage.</p>
              <Source label="Post-harvest banana losses study" href="https://www.researchgate.net/publication/358487579_Analysis_of_post-harvest_losses_of_banana_and_the_economic_wellbeing_of_farmers_in_Boyo_Division_North_West_Region_of_Cameroon" />
            </div>
            <div className="stat" data-reveal style={{ ['--d' as string]: '0.1s' }}>
              <div className="stat-n"><CountUp to={7.57} decimals={2} suffix="%" /></div>
              <p>of India&rsquo;s food losses happen before food reaches the city &mdash; during harvesting, transport and storage.</p>
              <Source label="NCCD, Post-Harvest Losses (p.104)" href="https://nccd.gov.in/uploads/Post_Harvest_Lossess_of_Agri_Produces_2a90bc9096.pdf#page=104" />
              <span className="stat-note">Figure being confirmed against the source.</span>
            </div>
          </div>
        </div>
        <figure className="tilt-figure" ref={fig} data-reveal>
          <div className="tf-inner">
            <img src="./img/warehouse-crates.png" alt="Forklift moving crates of bananas through a cold store" loading="lazy" width={1391} height={776} />
          </div>
          <figcaption className="mono">Export chain — crates moving through cold storage</figcaption>
        </figure>
      </div>
    </section>
  )
}

export function Origin() {
  const ref = useReveal<HTMLDivElement>()
  const fig = useScrollVar<HTMLElement>()
  return (
    <section className="section origin" id="origin">
      <div className="wrap split split--rev" ref={ref}>
        <figure className="tilt-figure tilt-figure--left" ref={fig} data-reveal>
          <div className="tf-inner">
            <img src="./img/inspect-manual.jpg" alt="A worker cutting open a green banana to check ripeness at a crate" loading="lazy" width={1263} height={781} />
          </div>
          <figcaption className="mono">Manual ripeness check — one banana, one guess</figcaption>
        </figure>
        <div>
          <span className="eyebrow" data-reveal>How it started</span>
          <h2 className="display" data-reveal>The moment it <em>became real.</em></h2>
          <p className="lede" data-reveal>
            It wasn&rsquo;t a &ldquo;what if.&rdquo; It happened &mdash; in a conversation the founder
            overheard: a banana shipment rejected after a quality check.
          </p>
          <blockquote className="pull" data-reveal>&ldquo;Could we spot the warning signs earlier?&rdquo;</blockquote>
          <p className="body" data-reveal>
            That question became RipeVision &mdash; a way to catch the signs before a whole batch
            goes to waste, and to act on the information instead of discovering the problem later.
          </p>
        </div>
      </div>
    </section>
  )
}

const REASONS = [
  { n: '01', h: 'Food waste', p: 'Valuable produce gets thrown away because ripeness is hard to judge, and losses pile up across the chain.' },
  { n: '02', h: 'Scale', p: 'Large shipments are hard to inspect bunch-by-bunch, so the fruit most at risk slips through a box-level check.' },
  { n: '03', h: 'Uncertainty', p: 'Ripening varies within the same batch — one shipment can hold fruit at very different stages.' },
]

export function Why() {
  const ref = useReveal<HTMLDivElement>()
  return (
    <section className="section why" id="why">
      <div className="wrap" ref={ref}>
        <span className="eyebrow" data-reveal>Why ripeness monitoring</span>
        <h2 className="display" data-reveal>Ripeness is the quiet <em>source of the waste.</em></h2>
        <div className="reasons">
          {REASONS.map((r, i) => (
            <div className="reason" key={r.n} data-reveal style={{ ['--d' as string]: i * 0.1 + 's' }}>
              <span className="reason-n">{r.n}</span>
              <h3>{r.h}</h3>
              <p>{r.p}</p>
            </div>
          ))}
        </div>
        <div className="mission" data-reveal>
          <span className="eyebrow">Our mission</span>
          <p>Make fruit ripening <em>predictable</em>, so vendors make better decisions and avoidable losses never happen. Today that means bananas, papayas and tomatoes. One crate, one signal, earlier.</p>
        </div>
      </div>
    </section>
  )
}
