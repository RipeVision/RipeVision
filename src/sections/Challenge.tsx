import { useReveal } from '../hooks/useReveal'

export function Challenge() {
  const ref = useReveal<HTMLElement>()
  return (
    <section className="section" id="challenge" ref={ref}>
      <p className="eyebrow rv">The challenge</p>
      <h2 className="display rv">One inconsistent box can compromise an entire shipment.</h2>
      <p className="lede rv">
        Visual checks are difficult to standardise at scale, while ripening continues after
        packing. RipeVision is designed to give teams another layer of information before boxes
        move further through the supply chain.
      </p>
      <div className="card-trio">
        <div className="tri rv">
          <h3>Uneven ripeness</h3>
          <p>
            A bunch can contain bananas at different stages of ripeness. A box-level view can miss
            individual outliers without systematic inspection.
          </p>
        </div>
        <div className="tri rv">
          <h3>Ethylene build-up</h3>
          <p>
            Ethylene is associated with fruit ripening. Monitoring its presence can add useful
            context to a box-level quality decision.
          </p>
        </div>
        <div className="tri rv">
          <h3>Waste and cost</h3>
          <p>
            Better information can help teams target interventions, such as reviewing flagged boxes
            or considering ethylene absorbers where appropriate.
          </p>
        </div>
      </div>
      <p className="note rv">
        <strong>Designed for the workflow</strong> &mdash; RipeVision combines visual inspection and
        a gas-sensing layer to support a repeatable box-level assessment, not to replace human
        quality teams.
      </p>
    </section>
  )
}
