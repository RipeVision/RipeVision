import { useReveal } from '../hooks/useReveal'

export function Opener() {
  const ref = useReveal<HTMLElement>()
  return (
    <section className="section opener" id="opener" ref={ref}>
      <p className="eyebrow rv">RipeVision &middot; concept &amp; prototype</p>
      <h1 className="display rv">An inspection signal for the banana box.</h1>
      <p className="lede rv">
        RipeVision is an early-stage prototype that combines camera-based visual ripeness analysis
        with an ethylene-sensing layer. It&rsquo;s designed to give quality teams one more signal
        when reviewing a banana box &mdash; flagging boxes that may need a look before they move
        further through the supply chain. Final decisions stay with trained staff.
      </p>
      <p className="proto-note rv">
        Working prototype &mdash; not a commercial product, and not yet validated on representative
        shipments.
      </p>
    </section>
  )
}
