import { useReveal } from '../hooks/useReveal'

export function Intro() {
  const ref = useReveal<HTMLElement>()
  return (
    <section className="section intro" id="opener" ref={ref}>
      <p className="eyebrow rv">RipeVision &middot; concept &amp; working prototype</p>
      <h1 className="display rv">Cut the bananas that go to waste.</h1>
      <p className="lede rv">
        Too many banana boxes reach the shelf already overripe &mdash; or just past their window
        &mdash; and end up thrown away. RipeVision is an AI-driven ripeness detector: a camera
        reads the bunch and an ethylene sensor adds a second signal, so the boxes most likely to
        spoil get flagged for a human look before they move on.
      </p>
      <p className="body-text rv">
        It is a working prototype, not a commercial product &mdash; built to cut spoilage loss
        across the chain, and not yet validated on representative shipments. Final decisions stay
        with trained staff.
      </p>
      <p className="proto-tag rv">
        <span className="proto-dot" aria-hidden="true" /> Working prototype
      </p>
    </section>
  )
}
