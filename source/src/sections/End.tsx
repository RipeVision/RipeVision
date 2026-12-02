import { useState } from 'react'
import { useReveal } from '../lib/hooks'

const FAQ = [
  { q: 'What does RipeVision inspect?', a: 'Bananas, papayas and tomatoes. Each fruit has its own ripeness model that reads camera images, and an ethylene sensor adds a second signal from the box.' },
  { q: 'Does it replace quality teams?', a: 'No. The goal is repeatable information and flags on boxes that may need attention. People remain responsible for inspection, handling and final decisions.' },
  { q: 'What happens when a box is flagged?', a: 'Staff can review ripeness outliers and elevated readings, then take appropriate steps under their own operating procedures.' },
  { q: 'Is RipeVision commercially deployed?', a: 'No. RipeVision is a research project and working prototype, not a commercial product. The survey figures on this page are descriptive summaries of 58 responses — not proof of product performance or a market estimate. Commercial claims will follow representative validation testing.' },
]

export function Faq() {
  const ref = useReveal<HTMLDivElement>()
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section className="section faq" id="faq">
      <div className="wrap faq-wrap" ref={ref}>
        <div>
          <span className="eyebrow" data-reveal>FAQ</span>
          <h2 className="display" data-reveal>Clear answers.</h2>
        </div>
        <div className="faq-list" data-reveal>
          {FAQ.map((f, i) => (
            <div className={'faq-item' + (open === i ? ' open' : '')} key={f.q}>
              <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
                <span>{f.q}</span>
                <i aria-hidden="true" />
              </button>
              <div className="faq-a"><div><p>{f.a}</p></div></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Contact() {
  const ref = useReveal<HTMLDivElement>()
  return (
    <section className="section contact" id="contact">
      <div className="contact-glow" aria-hidden="true" />
      <div className="wrap" ref={ref}>
        <span className="eyebrow" data-reveal>Next step</span>
        <h2 className="display contact-h" data-reveal>We&rsquo;d like your view <em>before we test further.</em></h2>
        <p className="lede" data-reveal>
          If you&rsquo;re part of the fruit supply chain — import, export, ripening, warehousing or
          quality — tell us what a flagged box should actually change for you, whether a field
          evaluation on a real receiving line would be meaningful, or which questions the research
          should answer first.
        </p>
        <div className="contact-row" data-reveal>
          <a className="btn btn-primary" href="mailto:ripevision.tkhp@gmail.com?subject=RipeVision%20feedback">
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
            Share feedback
          </a>
          <a className="btn btn-ghost" href="mailto:ripevision.tkhp@gmail.com">ripevision.tkhp@gmail.com</a>
          <a className="btn btn-ghost" href="https://www.instagram.com/_ripevision" target="_blank" rel="noreferrer">
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.3" cy="6.7" r="0.6" /></svg>
            @_ripevision
          </a>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-in">
        <span className="brand"><Logo /><span>Ripe<b>Vision</b></span></span>
        <span className="mono muted">Detect. Decide. Act.</span>
        <span className="muted">© {new Date().getFullYear()} RipeVision · Research &amp; field insights</span>
      </div>
      <p className="wrap credits">
        Fruit photos via Wikimedia Commons:{' '}
        <a href="https://commons.wikimedia.org/wiki/File:Bananas_(white_background).jpg" target="_blank" rel="noreferrer">bananas</a> by Justus Blümer (<a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noreferrer">CC BY 2.0</a>),{' '}
        <a href="https://commons.wikimedia.org/wiki/File:Papaya_cross_section_BNC.jpg" target="_blank" rel="noreferrer">papaya</a> by Prathyush Thomas (<a href="https://www.gnu.org/licenses/old-licenses/fdl-1.2.html" target="_blank" rel="noreferrer">GFDL 1.2</a>),{' '}
        <a href="https://commons.wikimedia.org/wiki/File:Tomato_je.jpg" target="_blank" rel="noreferrer">tomatoes</a> by Softeis (<a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noreferrer">CC BY-SA 3.0</a>). Backgrounds removed.
      </p>
    </footer>
  )
}

export function Logo() {
  return (
    <svg className="brand-mark" viewBox="0 0 32 32" aria-hidden="true">
      <defs>
        <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2E7D4F" />
          <stop offset="1" stopColor="#E2B93B" />
        </linearGradient>
      </defs>
      <rect x="1.5" y="1.5" width="29" height="29" rx="9" fill="none" stroke="url(#lg)" strokeWidth="1.5" />
      <path d="M8 19c3.5 5 12 5 16-3-2.6 2.2-8.4 3.4-12.6-1.6" fill="none" stroke="#E2B93B" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="21" cy="10.5" r="2.2" fill="#2E7D4F" />
    </svg>
  )
}
