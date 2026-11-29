import { useReveal } from '../hooks/useReveal'
import { AudioClip, type Clip } from '../components/AudioClip'

const INDUSTRY: Clip[] = [
  { num: '01', name: 'Banana Ripening And Ethylene', file: '01_Banana_Ripening_and_Ethylene.m4a' },
  { num: '02', name: 'Preventing Ripening During Shipping', file: '02_Preventing_Ripening_During_Shipping.m4a' },
  { num: '03', name: 'Banana Quality Standards', file: '03_Banana_Quality_Standards.m4a' },
  { num: '04', name: 'Warehouse Ethylene Control', file: '04_Warehouse_Ethylene_Control.m4a' },
  { num: '05', name: 'Container Sensors And Packaging Cost', file: '05_Container_Sensors_and_Packaging_Cost.m4a' },
  { num: '06', name: 'Who Bears Shipment Losses', file: '06_Who_Bears_Shipment_Losses.m4a' },
]

const STAKEHOLDER: Clip[] = [
  { num: '01', name: 'Ethylene Control', file: '01_ethylene_control.m4a' },
  { num: '02', name: 'Temperature Risk', file: '02_temperature_risk.m4a' },
  { num: '03', name: 'Quality Checks', file: '03_quality_checks.m4a' },
  { num: '04', name: 'Sensor Requirements', file: '04_sensor_requirements.m4a' },
  { num: '05', name: 'Losses Exporters', file: '05_losses_exporters.m4a' },
]

export function Conversations() {
  const ref = useReveal<HTMLElement>()
  return (
    <section className="section" id="conversations" ref={ref}>
      <p className="eyebrow rv">02 / Field conversations</p>
      <h2 className="display rv">Voices from the supply chain.</h2>
      <p className="lede rv">
        Listen to all clips provided in the two interview ZIP files. The original clip filenames
        are retained, and clips are grouped by the archive they came from.
      </p>
      <div className="clip-group rv">
        <h3>Industry / supply-chain interviews</h3>
        {INDUSTRY.map((c) => (
          <AudioClip key={c.file} clip={c} />
        ))}
      </div>
      <div className="clip-group rv">
        <h3>Individual stakeholder interviews</h3>
        {STAKEHOLDER.map((c) => (
          <AudioClip key={c.file} clip={c} />
        ))}
      </div>
      <p className="muted-note">Audio files are hosted alongside this site in the repository.</p>
    </section>
  )
}
