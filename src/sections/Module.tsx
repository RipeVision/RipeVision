import { useReveal } from '../hooks/useReveal'
import { CameraIcon, ScanGridIcon, GasIcon, FlagIcon } from '../components/icons'

const STEPS = [
  { Icon: CameraIcon, tag: '01 / ESP32-CAM imaging', h: 'Capture', p: 'Captures an image of the banana bunch inside the inspection area for computer-vision analysis.' },
  { Icon: ScanGridIcon, tag: '02 / AI ripeness analysis', h: 'Classify', p: 'Classifies bananas as ripe, unripe or overripe, helping identify variation within a bunch.' },
  { Icon: GasIcon, tag: '03 / Ethylene sensing', h: 'Measure', p: 'Measures ethylene presence as an additional indicator for the box-level workflow.' },
  { Icon: FlagIcon, tag: '04 / Actionable box decision', h: 'Flag', p: 'Flags boxes that may need review or intervention before dispatch. Final decisions remain with trained staff.' },
]

export function Module() {
  const ref = useReveal<HTMLElement>()
  return (
    <section className="section module" id="module" ref={ref}>
      <p className="eyebrow rv">The RipeVision module</p>
      <h2 className="display rv">Two sensing layers. One clearer decision.</h2>
      <p className="lede rv">
        The proposed inspection module combines an ESP32-CAM image capture pipeline with ethylene
        sensing to add context to box acceptance and review decisions.
      </p>

      <div
        className="module-diagram rv"
        role="img"
        aria-label="Camera captures the bunch, the AI scans it, a gas sensor measures ethylene, and a flagged card is produced"
      >
        <div className="md-node">
          <CameraIcon size={54} />
          <span>Camera</span>
        </div>
        <span className="md-arrow" aria-hidden="true">→</span>
        <div className="md-node">
          <ScanGridIcon size={54} />
          <span>Scan&nbsp;bunch</span>
        </div>
        <span className="md-arrow" aria-hidden="true">→</span>
        <div className="md-node">
          <GasIcon size={54} />
          <span>Ethylene</span>
        </div>
        <span className="md-arrow" aria-hidden="true">→</span>
        <div className="md-node flag">
          <FlagIcon size={54} />
          <span>Flag card</span>
        </div>
      </div>

      <ol className="step-list">
        {STEPS.map(({ Icon, tag, h, p }) => (
          <li className="rv" key={tag}>
            <span className="step-ic">
              <Icon size={52} />
            </span>
            <div>
              <span className="step-tag">{tag}</span>
              <h3>{h}</h3>
              <p>{p}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="proto-note">RipeVision is a project concept/prototype.</p>
    </section>
  )
}
