import { useReveal } from '../hooks/useReveal'

const GROUPS = [
  {
    title: 'Voice 01 — banana ripening & ethylene',
    files: [
      { num: '01', name: 'Banana Ripening And Ethylene', file: '01_Banana_Ripening_and_Ethylene.m4a' },
      { num: '02', name: 'Preventing Ripening During Shipping', file: '02_Preventing_Ripening_During_Shipping.m4a' },
      { num: '03', name: 'Banana Quality Standards', file: '03_Banana_Quality_Standards.m4a' },
    ],
  },
  {
    title: 'Voice 02 — loss, cost & control',
    files: [
      { num: '04', name: 'Warehouse Ethylene Control', file: '04_Warehouse_Ethylene_Control.m4a' },
      { num: '05', name: 'Container Sensors And Packaging Cost', file: '05_Container_Sensors_and_Packaging_Cost.m4a' },
      { num: '06', name: 'Who Bears Shipment Losses', file: '06_Who_Bears_Shipment_Losses.m4a' },
    ],
  },
  {
    title: 'Voice 03 — field & stakeholder',
    files: [
      { num: '01', name: 'Ethylene Control', file: '01_ethylene_control.m4a' },
      { num: '02', name: 'Temperature Risk', file: '02_temperature_risk.m4a' },
      { num: '03', name: 'Quality Checks', file: '03_quality_checks.m4a' },
      { num: '04', name: 'Sensor Requirements', file: '04_sensor_requirements.m4a' },
      { num: '05', name: 'Losses Exporters', file: '05_losses_exporters.m4a' },
    ],
  },
]

export function InReview() {
  const ref = useReveal<HTMLElement>()
  return (
    <section className="section inreview band-ink" id="inreview" ref={ref}>
      <div className="band-inner">
        <p className="eyebrow rv">In review &mdash; what we heard</p>
        <h2 className="display rv">Voices from the supply chain.</h2>
        <p className="lede rv">
          We spoke with the people who run this side of the chain &mdash; ripening, storage,
          inspection and loss. The clips below are grouped by topic. These are industry
          conversations, not validated product data.
        </p>

        {GROUPS.map((g) => (
          <div className="clip-group rv" key={g.title}>
            <h3>{g.title}</h3>
            {g.files.map((c) => (
              <AudioItem key={c.file} num={c.num} name={c.name} file={c.file} />
            ))}
          </div>
        ))}

        <p className="muted-note">
          Eleven clips from two source interviews. Full set, with the original filenames, is in the
          research archive below.
        </p>
      </div>
    </section>
  )
}

import { AudioClip } from '../components/AudioClip'
function AudioItem({ num, name, file }: { num: string; name: string; file: string }) {
  return <AudioClip clip={{ num, name, file }} />
}
