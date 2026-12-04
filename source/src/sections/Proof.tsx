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
          Unretouched screens from the working prototype: the overview your QC team sees, the vision
          model&rsquo;s own read of real crates, and the inspection analytics. No mockups.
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
        <div className="shots shots--wide">
          <TiltShot src="./img/dashboard.webp" alt="RipeVision operational overview: export readiness score, scans, average shelf life, at-risk batches and per-fruit status for banana, tomato and papaya" w={1832} h={1133} title="dashboard · operational overview">
            <b>Dashboard</b> — an export readiness score for the day, shelf-life estimates, at-risk batches and a status card for each fruit.
          </TiltShot>
        </div>
        <div className="shots">
          <TiltShot src="./img/detection.webp" alt="Detection output on real crates: bananas labelled ripe, papayas labelled by stage including one rotten, and tomatoes segmented one by one" w={1040} h={1290} title="detector · live frames">
            <b>Detection</b> — the model outlines every banana bunch, papaya and tomato, gives each a ripeness stage, and calls out the odd one, like the rotten papaya.
          </TiltShot>
          <TiltShot src="./img/analytics.webp" alt="Inspection analytics: inspections, approvals, mean ripeness, average ripeness trend, daily colour composition and ripeness stage share" w={1960} h={1222} title="analytics · inspection history">
            <b>Analytics</b> — every inspection is logged: approvals, mean ripeness, colour composition by day and the share of each ripeness stage. Prototype data.
          </TiltShot>
        </div>
      </div>
    </section>
  )
}

const ADVISORS = [
  { name: 'Gautam Choudhary', role: 'PhD, Technological Biology (UCLA) · Chair, VIS International Conference', type: 'Field feedback', quote: 'A real-world problem, and a strong core idea — the same principle could extend to other climacteric fruits. The hard part will be cost, logistics and operations. Excited to see where this goes.' },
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
          Rigorous feedback on the core idea, and hands-on help wiring the model into the prototype.
        </p>
        <div className="advisor-grid">
          {ADVISORS.map((a, i) => <AdvisorCard a={a} i={i} key={a.name} />)}
        </div>
        <p className="note" data-reveal>Shared with each person&rsquo;s permission.</p>
      </div>
    </section>
  )
}
