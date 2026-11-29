import { useReveal } from '../hooks/useReveal'

export function Origin() {
  const ref = useReveal<HTMLElement>()
  return (
    <section className="section origin split split--img-left band-linen" id="origin" ref={ref}>
      <div className="split-grid">
        <div className="split-copy">
          <p className="eyebrow rv">How it started</p>
          <h2 className="display rv">The moment it became real.</h2>
          <div className="story-lead">
            <p className="lede rv">
              It wasn&rsquo;t just a &ldquo;what if.&rdquo; It happened &mdash; in a conversation
              the founder overheard: a banana shipment rejected after a quality check.
            </p>
            <p className="story-quote rv">
              &ldquo;Could we spot the warning signs earlier?&rdquo;
            </p>
            <p className="body-text rv">
              That question became RipeVision &mdash; a way to catch the signs before a whole batch
              goes to waste, and to act on the information instead of finding the problem later.
            </p>
          </div>
        </div>
        <figure className="split-media">
          <img
            src="/img/inspect-manual.jpg"
            alt="a worker cutting open a green banana to check ripeness at a crate"
            loading="lazy"
            width={1263}
            height={781}
          />
          <figcaption>Manual ripeness check — one banana, one guess</figcaption>
        </figure>
      </div>
    </section>
  )
}
