import { useState, type FormEvent } from 'react'
import { ArrowRight, Mail } from 'lucide-react'
import { useReveal } from '../lib/hooks'

const FAQ = [
  { q: 'What do I get?', a: 'A two-part hardware kit and our software. The handheld scanner (camera plus ethylene sensor) takes a photo at the press of a button and sends the reading over ESP-NOW to a small receiver plugged into your laptop. Our software runs locally on that laptop. The software holds the ripeness detection models and shows every scanned crate on a dashboard.' },
  { q: 'Which fruits does it work with?', a: 'Bananas, papayas and tomatoes. Each fruit has its own model trained on its ripening stages.' },
  { q: 'Does it need the internet or a cloud account?', a: 'No. The software runs on your own computer, so it works on a dock with no connection and your inspection data stays on your premises.' },
  { q: 'Does it replace our quality team?', a: 'No. It gives your team a fast, repeatable reading of every crate and flags the ones that need a closer look. People stay responsible for the final decision.' },
  { q: 'How much does it cost?', a: 'Pricing depends on how many inspection points you need and your volumes. Book a pilot and we will put together a quote for your operation.' },
  { q: 'Is RipeVision available now?', a: 'We are running pilots with a small number of importers and exporters. Get in touch to be one of them.' },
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

const EMAIL = 'ripevision.tkhp@gmail.com'

export function Contact() {
  const ref = useReveal<HTMLDivElement>()
  const [sent, setSent] = useState(false)
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const v = (k: string) => String(f.get(k) || '').trim()
    const body = [
      `Name: ${v('name')}`,
      `Company: ${v('company')}`,
      `Role: ${v('role')}`,
      `Fruit: ${f.getAll('fruit').join(', ') || '-'}`,
      `Crates per week: ${v('volume') || '-'}`,
      '',
      v('message'),
    ].join('\n')
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('RipeVision pilot request — ' + (v('company') || v('name')))}&body=${encodeURIComponent(body)}`
    setSent(true)
  }
  return (
    <section className="section contact" id="contact">
      <div className="wrap contact-grid" ref={ref}>
        <div>
          <span className="eyebrow" data-reveal>Book a pilot</span>
          <h2 className="display contact-h" data-reveal>See it on <em>your crates.</em></h2>
          <p className="lede" data-reveal>
            Tell us a little about your operation and we will get back to you to plan a pilot at one of
            your inspection points.
          </p>
          <div className="contact-row" data-reveal>
            <a className="btn btn-ghost" href={`mailto:${EMAIL}`}>
              <Mail size={18} /> {EMAIL}
            </a>
            <a className="btn btn-ghost" href="https://www.instagram.com/_ripevision" target="_blank" rel="noreferrer">
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.3" cy="6.7" r="0.6" /></svg>
              @_ripevision
            </a>
          </div>
        </div>
        <form className="lead-form" onSubmit={onSubmit} data-reveal>
          <div className="row2">
            <label>Name<input name="name" required autoComplete="name" /></label>
            <label>Company<input name="company" required autoComplete="organization" /></label>
          </div>
          <div className="row2">
            <label>Role
              <select name="role" defaultValue="">
                <option value="" disabled>Choose one</option>
                <option>Importer</option>
                <option>Exporter</option>
                <option>Import and export</option>
                <option>Other</option>
              </select>
            </label>
            <label>Crates per week<input name="volume" inputMode="numeric" placeholder="e.g. 2,000" /></label>
          </div>
          <fieldset>
            <legend>Fruit</legend>
            {['Bananas', 'Papayas', 'Tomatoes'].map((x) => (
              <label className="check" key={x}><input type="checkbox" name="fruit" value={x} /> {x}</label>
            ))}
          </fieldset>
          <label>Message<textarea name="message" rows={3} placeholder="Anything we should know about your operation" /></label>
          <button className="btn btn-primary" type="submit">Request a pilot <ArrowRight size={18} /></button>
          <p className="form-note" role="status">{sent ? 'Your email app should open with your details filled in. Just press send.' : 'Opens your email app with these details filled in.'}</p>
        </form>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-in">
        <span className="brand"><Logo /><span>Ripe<b>Vision</b></span></span>
        <span className="mono muted">Ripeness detection for importers and exporters</span>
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
