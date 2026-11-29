import { useReveal } from '../hooks/useReveal'

const BUILT = [
  'An ESP32-CAM image-capture pipeline for the inspection area.',
  'A visual ripeness classification stage (unripe / ripe / overripe) that can surface variation within a bunch.',
  'An ethylene-sensing layer used as additional box-level context.',
  'A flag step: configured conditions can route a box to staff review.',
]

const OPEN = [
  'Have the model’s classifications and the sensor readings been validated on representative shipments?',
  'What do flagged boxes look like across ripening stages, storage conditions and warehouses?',
  'Loss and cost figures circulating in the project (post-harvest loss, absorbent costs) still need sources and scope defined before they’re published.',
  'How does the flag step fit into a real team’s operating procedure?',
]

export function PrototypeStatus() {
  const ref = useReveal<HTMLElement>()
  return (
    <section className="section status band-linen" id="status" ref={ref}>
      <div className="sage-inner">
        <p className="eyebrow rv">Prototype status</p>
        <h2 className="display rv">Built to look. Not yet proven to be reliable.</h2>
        <div className="status-grid">
          <div className="status-col rv">
            <h3>What exists today</h3>
            <ul>
              {BUILT.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
          <div className="status-col rv">
            <h3>Still open</h3>
            <ul>
              {OPEN.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          </div>
        </div>
        <p className="limit-note rv">
          No validated performance, shipment-loss or waste-reduction figures are published here yet
          &mdash; they will follow representative testing. Until then, everything on this page
          describes a proposed workflow, not a proven one.
        </p>
      </div>
    </section>
  )
}
