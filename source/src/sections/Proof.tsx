import type { ReactNode } from 'react'
import { useReveal, useTilt } from '../lib/hooks'

function TiltShot({ src, alt, w, h, title, children }: { src: string; alt: string; w: number; h: number; title: string; children: ReactNode }) {
  const t = useTilt<HTMLDivElement>(6)
  return (
    <figure className="shot" data-reveal>
      <div className="shot-3d" ref={t}>
        <div className="shot-chrome"><i /><i /><i /><span className="mono">{title}</span></div>
        <img src={src} alt={alt} width={w} height={h} loading="lazy" />
        <div className="shot-glare" aria-hidden="true" />
      </div>
      <figcaption>{children}</figcaption>
    </figure>
  )
}

const SPEC = [
  { k: 'Camera', v: 'ESP32-CAM', d: 'Captures the bunch inside the inspection area' },
  { k: 'Vision model', v: 'YOLOv8n', d: 'Boxes each bunch by ripeness stage' },
  { k: 'Gas sensing', v: 'Ethylene', d: 'Box-level context signal' },
  { k: 'Hardware cost', v: '≈ ₹4,000', d: 'One-time, per inspection module' },
]

export function Proof() {
  const ref = useReveal<HTMLDivElement>()
  return (
    <section className="section proof" id="prototype">
      <div className="wrap" ref={ref}>
        <span className="eyebrow" data-reveal>What the prototype shows</span>
        <h2 className="display" data-reveal>Real output, <em>on screen.</em></h2>
        <p className="lede" data-reveal>
          Two unretouched frames from the working prototype: the vision model&rsquo;s own ripeness
          read of a bunch, and the app&rsquo;s analytics. No mockups, no staged shots.
        </p>
        <div className="spec" data-reveal>
          {SPEC.map((s) => (
            <div key={s.k}>
              <span className="mono">{s.k}</span>
              <b>{s.v}</b>
              <small>{s.d}</small>
            </div>
          ))}
        </div>
        <div className="shots">
          <TiltShot src="./img/model-detection.jpg" alt="Vision model output: banana bunches with ripeness-stage bounding boxes" w={865} h={502} title="detector · live frame">
            <b>Detection</b> — the model reads a bunch and boxes each ripeness stage (unripe / semi-ripe / ripe / overripe), surfacing bunches that don&rsquo;t match the rest.
          </TiltShot>
          <TiltShot src="./img/app-analytics-hq.png" alt="Banana ripeness and quality analytics dashboard: KPIs, ripeness trend, colour spectrum and stage share" w={1919} h={958} title="analytics · 30-day view">
            <b>Analytics</b> — bunches tracked over time: scanned, approved and denied counts, a ripeness-score trend and colour-spectrum composition. Prototype output; readings vary with conditions.
          </TiltShot>
        </div>
      </div>
    </section>
  )
}

const ADVISORS = [
  { name: 'Gautam Choudhary', role: 'PhD, Technological Biology (UCLA) · Chair, VIS International Conference', type: 'Field feedback', quote: 'A real-world problem, and a strong core idea — the same principle could extend to other climacteric fruits. The hard part will be cost, logistics and operations. Excited to see where this goes.' },
  { name: 'Aman Gupta', role: 'CEO · boAt', type: 'Industry interest', quote: 'Lovely to hear from you. I’d be happy to understand more — I’ll be in touch shortly.' },
  { name: 'Jesh Krishnamurthy', role: 'CEO · AniBrain', type: 'Industry interest', quote: 'Congratulations on getting this far. I’d be happy to learn more about what you’ve built.' },
  { name: 'Noor Khokhar', role: 'Founder · PyResearch', type: 'Hands-on guidance', quote: 'Walked the team through wiring the detection model into the physical prototype — shared a ripeness-detection walkthrough and ESP32 hardware resources.' },
]

function AdvisorCard({ a, i }: { a: (typeof ADVISORS)[number]; i: number }) {
  const t = useTilt<HTMLDivElement>(5)
  return (
    <div className="advisor" data-reveal style={{ ['--d' as string]: i * 0.08 + 's' }}>
      <div className="advisor-3d" ref={t}>
        <span className={'tag tag-' + a.type.split(' ')[0].toLowerCase()}>{a.type}</span>
        <p className="advisor-q">&ldquo;{a.quote}&rdquo;</p>
        <div className="advisor-who">
          <div className="avatar" aria-hidden="true">{a.name.split(' ').map((w) => w[0]).join('')}</div>
          <div>
            <h4>{a.name}</h4>
            <span>{a.role}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export function Advisors() {
  const ref = useReveal<HTMLDivElement>()
  return (
    <section className="section advisors" id="advisors">
      <div className="wrap" ref={ref}>
        <span className="eyebrow" data-reveal>Conversations shaping RipeVision</span>
        <h2 className="display" data-reveal>Guidance from people <em>who&rsquo;ve been there.</em></h2>
        <p className="lede" data-reveal>
          Rigorous feedback on the core idea, hands-on help wiring the model into the prototype, and
          genuine interest from people across the industry.
        </p>
        <div className="advisor-grid">
          {ADVISORS.map((a, i) => <AdvisorCard a={a} i={i} key={a.name} />)}
        </div>
        <p className="note" data-reveal>These are conversations, not endorsements, partnerships or investment. Names and quotes are shown with each person&rsquo;s permission.</p>
      </div>
    </section>
  )
}
