import { useMemo, useState } from 'react'
import { Camera, Cpu, HardDrive, PlayCircle, Ship, PackageCheck, Warehouse, ScanLine, ShieldCheck, ClipboardList, Wrench, ArrowRight } from 'lucide-react'
import { useReveal } from '../lib/hooks'
import { ROWS, COUNT } from '../data/survey-data'
import { tokenizeMulti } from '../lib/survey'
import { Survey } from './Survey'
import { CountUp } from '../components/CountUp'

/* ------------------------------------------------------------------
   Media slots. Drop the files into /img and set the paths here:
   the placeholders are replaced automatically.
   ------------------------------------------------------------------ */
const PROTOTYPE_VIDEO = '' // e.g. './img/prototype.mp4'
const PROTOTYPE_POSTER = '' // optional still for the video
const HARDWARE_IMAGE = '' // e.g. './img/hardware.webp'

/* ---------------- How it works + the product ---------------- */

const STEPS = [
  { icon: ScanLine, h: 'Point', p: 'Carry the handheld scanner to a crate at your receiving dock or before loading.' },
  { icon: Camera, h: 'Capture', p: 'Press the button. The camera photographs the fruit while the ethylene sensor reads the air in the box.' },
  { icon: ClipboardList, h: 'Read', p: 'The reading is sent wirelessly to the receiver on your laptop. Each crate gets a ripeness stage, and fast-ripening crates are flagged.' },
]

export function HowItWorks() {
  const ref = useReveal<HTMLDivElement>()
  return (
    <section className="section how" id="how-it-works">
      <div className="wrap" ref={ref}>
        <span className="eyebrow" data-reveal>How it works</span>
        <h2 className="display" data-reveal>One scan per crate. <em>A clear answer.</em></h2>
        <p className="lede" data-reveal>
          RipeVision is a handheld inspection unit and a piece of software that runs on your own computer.
          No cloud, no internet connection needed on the dock.
        </p>

        <div className="how-grid">
          <div className="media-slot" data-reveal>
            {PROTOTYPE_VIDEO ? (
              <video src={PROTOTYPE_VIDEO} poster={PROTOTYPE_POSTER || undefined} controls playsInline preload="metadata" />
            ) : (
              <div className="media-empty">
                <PlayCircle size={44} strokeWidth={1.4} />
                <b>Prototype video</b>
                <span>Coming soon: the unit scanning a real crate.</span>
              </div>
            )}
          </div>
          <ol className="how-steps">
            {STEPS.map(({ icon: Icon, h, p }, i) => (
              <li key={h} data-reveal style={{ ['--d' as string]: i * 0.08 + 's' }}>
                <span className="how-n">{i + 1}</span>
                <div>
                  <h3><Icon size={18} /> {h}</h3>
                  <p>{p}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="offer" data-reveal>
          <div className="offer-card">
            <div className="offer-media">
              {HARDWARE_IMAGE ? (
                <img src={HARDWARE_IMAGE} alt="The RipeVision inspection unit" loading="lazy" />
              ) : (
                <div className="media-empty small"><HardDrive size={32} strokeWidth={1.4} /><span>Product photo coming soon</span></div>
              )}
            </div>
            <span className="label">Hardware</span>
            <h3>A two-part inspection kit</h3>
            <ul>
              <li><b>Handheld scanner:</b> carry it to any crate and press the button to take a photo. It has an ESP32 camera and an ethylene gas sensor.</li>
              <li><b>Receiver:</b> a small ESP32 that plugs into your laptop. The two talk wirelessly over ESP-NOW, so no Wi-Fi network is needed.</li>
              <li>Each reading appears live on your laptop the moment the photo is taken.</li>
            </ul>
          </div>
          <div className="offer-card">
            <div className="offer-media soft">
              <div className="mini-dash" aria-hidden="true">
                <div className="mini-top"><i /><i /><i /></div>
                <div className="mini-row"><b style={{ ['--w' as string]: '78%', ['--c' as string]: '#E2B93B' }} /><b style={{ ['--w' as string]: '46%', ['--c' as string]: '#5FA544' }} /><b style={{ ['--w' as string]: '22%', ['--c' as string]: '#9A6B2A' }} /></div>
                <div className="mini-grid"><span /><span /><span /><span /></div>
              </div>
            </div>
            <span className="label">Software</span>
            <h3>The local dashboard</h3>
            <ul>
              <li>Runs locally on your laptop and shows live readings from the receiver</li>
              <li>Our ripeness detection models for banana, papaya and tomato</li>
              <li>Crate history, flagged crates and ripeness trends</li>
              <li>Works offline, so your data stays on your premises</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- Who it's for ---------------- */

const CUSTOMERS = [
  {
    icon: Warehouse,
    h: 'Importers',
    p: 'Check containers on arrival. Sort crates by ripeness so the ripest go to market first and nothing sits until it spoils.',
    uses: ['Receiving inspection', 'Dispatch planning', 'Supplier quality records'],
  },
  {
    icon: Ship,
    h: 'Exporters',
    p: 'Catch crates that are already ripening before they are loaded, and keep a record of the condition they left in.',
    uses: ['Pre-shipment checks', 'Fewer rejected shipments', 'Proof of condition at dispatch'],
  },
]

export function Customers() {
  const ref = useReveal<HTMLDivElement>()
  return (
    <section className="section customers" id="customers">
      <div className="wrap" ref={ref}>
        <span className="eyebrow" data-reveal>Who it&rsquo;s for</span>
        <h2 className="display" data-reveal>Built for importers and <em>exporters.</em></h2>
        <p className="lede" data-reveal>For teams moving bananas, tomatoes and papayas, where one bad crate can cost a whole shipment.</p>
        <div className="cust-grid">
          {CUSTOMERS.map(({ icon: Icon, h, p, uses }, i) => (
            <article className="cust" key={h} data-reveal style={{ ['--d' as string]: i * 0.1 + 's' }}>
              <span className="cust-icon"><Icon size={24} /></span>
              <h3>{h}</h3>
              <p>{p}</p>
              <ul>{uses.map((u) => <li key={u}><PackageCheck size={15} /> {u}</li>)}</ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- Pilot offer ---------------- */

const PILOT = [
  { icon: HardDrive, h: 'A RipeVision kit', p: 'The handheld scanner and the laptop receiver, ready for one inspection point.' },
  { icon: Cpu, h: 'The local software', p: 'Installed on your computer, with the model for your fruit.' },
  { icon: Wrench, h: 'Setup with your team', p: 'We set it up on your line and train the people who will use it.' },
  { icon: ShieldCheck, h: 'A results report', p: 'What was scanned, what was flagged and how it compared with your own checks.' },
]

export function Pilot() {
  const ref = useReveal<HTMLDivElement>()
  return (
    <section className="section pilot" id="pilot">
      <div className="wrap" ref={ref}>
        <div className="pilot-box" data-reveal>
          <div>
            <span className="eyebrow">Pilot programme</span>
            <h2 className="display">Try it on your own <em>shipments.</em></h2>
            <p className="lede">
              We are looking for a small number of importers and exporters to run RipeVision alongside
              their existing quality checks. Pricing depends on your volume and number of inspection points.
            </p>
            <div className="pilot-ctas"><a className="btn btn-primary" href="#contact">Book a pilot <ArrowRight size={18} /></a><a className="btn btn-ghost on-dark" href="#get-started">How setup works</a></div>
          </div>
          <ul className="pilot-list">
            {PILOT.map(({ icon: Icon, h, p }) => (
              <li key={h}>
                <span><Icon size={20} /></span>
                <div><b>{h}</b><p>{p}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

/* ---------------- Team ---------------- */

const TEAM: { name: string; role: string; photo?: string }[] = [
  { name: 'Pranjal Gupta', role: 'Dashboard, website and ML model' },
  { name: 'Rishi Chaudhary', role: 'AI / ML model' },
  { name: 'Swar Ganjoo', role: 'Hardware and research' },
  { name: 'Eshan Mishra', role: 'Hardware' },
  { name: 'Anirudh Srivastava', role: 'Interviews and validation' },
]

export function Team() {
  const ref = useReveal<HTMLDivElement>()
  return (
    <section className="section team" id="team">
      <div className="wrap" ref={ref}>
        <span className="eyebrow" data-reveal>The team</span>
        <h2 className="display" data-reveal>The people behind <em>RipeVision.</em></h2>
        <div className="team-grid">
          {TEAM.map((m, i) => (
            <div className="member" key={m.name} data-reveal style={{ ['--d' as string]: i * 0.06 + 's' }}>
              {m.photo ? (
                <img className="member-photo" src={m.photo} alt={m.name} loading="lazy" />
              ) : (
                <div className="member-photo initials" aria-hidden="true">{m.name.split(' ').map((w) => w[0]).join('')}</div>
              )}
              <h3>{m.name}</h3>
              <p>{m.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- Research summary (survey on demand) ---------------- */

export function Research() {
  const ref = useReveal<HTMLDivElement>()
  const [open, setOpen] = useState(false)
  const stats = useMemo(() => {
    const col = (qi: number) => ROWS.map((r) => r[qi])
    const pct = (n: number) => Math.round((n / COUNT) * 100)
    const fast = col(2).filter((v) => v.startsWith('Yes')).length
    const banana = col(4).filter((v) => tokenizeMulti(v).includes('Bananas')).length
    const premium = col(9).filter((v) => v.startsWith('Yes')).length
    return [
      { n: pct(fast), p: 'have thrown away fruit that ripened faster than expected' },
      { n: pct(banana), p: 'say bananas are the fruit they misjudge most' },
      { n: pct(premium), p: 'would pay 5–10% more for fruit with a predictable ripening window' },
    ]
  }, [])
  return (
    <div id="research">
      <section className="section research">
        <div className="wrap" ref={ref}>
          <span className="eyebrow" data-reveal>Our research</span>
          <h2 className="display" data-reveal>Demand starts at the <em>end of the chain.</em></h2>
          <p className="lede" data-reveal>
            Before building the hardware we surveyed {COUNT} fruit buyers and interviewed people who run
            ripening, storage and exports. What buyers told us:
          </p>
          <div className="research-stats">
            {stats.map((s, i) => (
              <div key={i} data-reveal style={{ ['--d' as string]: i * 0.08 + 's' }}>
                <b><CountUp to={s.n} suffix="%" /></b>
                <p>{s.p}</p>
              </div>
            ))}
          </div>
          <button type="button" className="btn btn-ghost research-toggle" aria-expanded={open} onClick={() => setOpen((o) => !o)} data-reveal>
            {open ? 'Hide the survey' : 'Explore the full survey in 3D'}
          </button>
        </div>
      </section>
      {open && <Survey bare />}
    </div>
  )
}
