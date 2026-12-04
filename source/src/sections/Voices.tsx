import { useEffect, useRef } from 'react'
import { useReveal } from '../lib/hooks'

export interface Voice {
  quote: string
  name: string
  role: string
  tag: string
  /** true when the quote was translated from the original language */
  translated?: boolean
  /** placeholder until the real quote arrives — shown with a visible Sample label */
  sample?: boolean
  /** a description of the help given rather than a direct quote (shown without quote marks) */
  described?: boolean
}

/** One endlessly scrolling column. Hovering eases only this column to a stop. */
function Column({ items, speed, reverse = false }: { items: Voice[]; speed: number; reverse?: boolean }) {
  const colRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const col = colRef.current
    const track = trackRef.current
    if (!col || !track) return
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let y = 0
    let v = 0
    let target = reduce ? 0 : speed
    let last = 0
    let visible = false
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop)
      const dt = Math.min(0.05, (now - (last || now)) / 1000)
      last = now
      v += (target - v) * (1 - Math.exp(-dt * 5)) // smooth ease in and out
      const half = track.scrollHeight / 2
      y += v * dt
      if (half > 0) y %= half
      track.style.transform = `translate3d(0, ${reverse ? y - half : -y}px, 0)`
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible && !raf) { last = 0; raf = requestAnimationFrame(loop) }
      if (!visible && raf) { cancelAnimationFrame(raf); raf = 0 }
    })
    io.observe(col)
    const enter = () => { target = 0 }
    const leave = () => { target = reduce ? 0 : speed }
    col.addEventListener('pointerenter', enter)
    col.addEventListener('pointerleave', leave)
    col.addEventListener('focusin', enter)
    col.addEventListener('focusout', leave)
    void visible
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      col.removeEventListener('pointerenter', enter)
      col.removeEventListener('pointerleave', leave)
      col.removeEventListener('focusin', enter)
      col.removeEventListener('focusout', leave)
    }
  }, [speed, reverse])
  const cards = (dup: boolean) =>
    items.map((it, i) => (
      <figure className="voice" key={(dup ? 'b' : 'a') + i} aria-hidden={dup || undefined}>
        <span className="voice-tags"><span className="voice-tag">{it.tag}</span>{it.sample && <span className="voice-sample">Sample</span>}</span>
        <blockquote className={it.described ? 'is-described' : undefined}>{it.described ? it.quote : <>&ldquo;{it.quote}&rdquo;</>}</blockquote>
        <figcaption>
          <span className="avatar" aria-hidden="true">{it.name.split(/[ ,]+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase()}</span>
          <span>
            <b>{it.name}</b>
            <small>{it.role}{it.translated ? ' · translated' : ''}</small>
          </span>
        </figcaption>
      </figure>
    ))
  return (
    <div className="voices-col" ref={colRef}>
      <div className="voices-track" ref={trackRef}>
        {cards(false)}
        {cards(true)}
      </div>
    </div>
  )
}

// Replace the sample entries with real, approved quotes (name, role, permission).
export const VOICES: Voice[] = [
  { quote: 'A real-world problem, and a strong core idea. The same principle could extend to other climacteric fruits. The hard part will be cost, logistics and operations.', name: 'Gautam Choudhary', role: 'PhD, Technological Biology (UCLA)', tag: 'Research' },
  { quote: 'Walked the team through wiring the detection model into the physical prototype, and shared a ripeness-detection walkthrough and ESP32 hardware resources.', name: 'Noor Khokhar', role: 'Founder · PyResearch', tag: 'Hands-on guidance', described: true },
  { quote: 'We check a few bunches per container and hope they speak for the rest. A reading on every crate would change how we plan dispatch.', name: 'Banana exporter', role: 'Jalgaon', tag: 'Export', sample: true },
  { quote: 'When a shipment is rejected at the port, the loss lands on us. Anything that flags a crate before loading is worth a trial.', name: 'Fruit exporter', role: 'Mumbai / JNPT', tag: 'Export', sample: true },
  { quote: 'We apply ethylene absorbents to every box because we cannot tell which ones need it. Targeting them would cut that cost.', name: 'Packhouse manager', role: 'Nashik', tag: 'Packhouse', sample: true },
  { quote: 'Tomatoes move fast through our yard. Knowing which crates are turning tells us which ones to send out first.', name: 'Tomato trader', role: 'Narayangaon', tag: 'Trading', sample: true },
  { quote: 'Our QC team is good, but they cannot open every crate. A second pair of eyes on each one is what we need.', name: 'Quality control lead', role: 'Import warehouse', tag: 'Quality', sample: true },
  { quote: 'It has to work on the dock without internet. Running on our own laptop is a big plus for us.', name: 'Cold-store operator', role: 'Pune', tag: 'Storage', sample: true },
  { quote: 'Papaya ripens unevenly in the same crate. Seeing that before it reaches the market would save us real money.', name: 'Papaya grower group', role: 'Shahada', tag: 'Growers', sample: true },
]

export function Voices({ voices = VOICES }: { voices?: Voice[] }) {
  const ref = useReveal<HTMLDivElement>()
  const left = voices.filter((_, i) => i % 2 === 0)
  const right = voices.filter((_, i) => i % 2 === 1)
  return (
    <section className="section voices-sec" id="advisors">
      <div className="wrap voices-grid" ref={ref}>
        <div className="voices-copy">
          <span className="eyebrow" data-reveal>What the industry told us</span>
          <h2 className="display" data-reveal>Heard on the <em>ground.</em></h2>
          <p className="lede" data-reveal>
            Before building RipeVision we spoke with people who ripen, store, inspect and export fruit,
            and with researchers who pushed the idea. Here is what they said.
          </p>
          <p className="note" data-reveal>Hover a column to pause it.</p>
        </div>
        <div className="voices-wall" data-reveal>
          <Column items={left} speed={22} />
          <Column items={right} speed={16} reverse />
        </div>
      </div>
    </section>
  )
}
