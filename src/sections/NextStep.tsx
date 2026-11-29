import { useReveal } from '../hooks/useReveal'

export function NextStep() {
  const ref = useReveal<HTMLElement>()
  return (
    <section className="section nextstep section--forest" id="nextstep" ref={ref}>
      <div className="forest-inner">
        <p className="eyebrow rv">Next step</p>
        <h2 className="display rv">We&rsquo;d like your view before we test further.</h2>
        <p className="lede rv">
          If you&rsquo;re part of the banana supply chain &mdash; import, export, ripening,
          warehousing or quality &mdash; we&rsquo;d value your feedback on the concept, and on
          whether a field evaluation on a real receiving line would be meaningful to you. Tell us
          what a flagged box should actually change for you, or point us to the questions the
          research should answer first.
        </p>

        <div className="contact-row rv">
          <a className="feedback-btn" href="mailto:ripevision.tkhp@gmail.com">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
            Share feedback
          </a>

          <a
            className="contact"
            href="mailto:ripevision.tkhp@gmail.com"
            aria-label="Email RipeVision"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
            <span>ripevision.tkhp@gmail.com</span>
          </a>
          <a
            className="contact"
            href="https://www.instagram.com/_ripevision"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="RipeVision on Instagram"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" stroke="none" />
            </svg>
            <span>@_ripevision</span>
          </a>
        </div>
      </div>
    </section>
  )
}
