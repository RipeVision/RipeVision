import { useMemo } from 'react'
import { useReveal } from '../hooks/useReveal'
import { useChartReveal } from '../hooks/useChartReveal'
import { AudioClip, type Clip } from '../components/AudioClip'
import { QUESTIONS, COUNT } from '../data/survey-data'
import { aggregate } from '../lib/survey'

function ChartCard({ questionIndex }: { questionIndex: number }) {
  const ref = useChartReveal<HTMLDivElement>()
  const data = useMemo(() => aggregate(questionIndex), [questionIndex])
  const q = data.question
  const plural = data.total === 1 ? '' : 's'

  return (
    <div className="chart" ref={ref}>
      <h3 className="chart-q">{q.text}</h3>
      <p className="chart-meta">
        {data.total} answer selection{plural} · counts and share of answers
        {q.multi && q.footnote ? <span className="multinote">{q.footnote}</span> : null}
      </p>
      <div className="chart-bars">
        {data.rows.map((row) => (
          <div className="bar-row" key={row.label}>
            <span className="bar-label" title={row.label}>
              {row.label}
            </span>
            <span className="bar-track">
              <span className="bar-fill" style={{ ['--w' as string]: row.width + '%' }} />
            </span>
            <span className="bar-val">
              {row.count} · {row.pct}%
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

const INTERVIEW_A: Clip[] = [
  { num: '01', name: 'Banana Ripening And Ethylene', file: '01_Banana_Ripening_and_Ethylene.m4a' },
  { num: '02', name: 'Preventing Ripening During Shipping', file: '02_Preventing_Ripening_During_Shipping.m4a' },
  { num: '03', name: 'Banana Quality Standards', file: '03_Banana_Quality_Standards.m4a' },
  { num: '04', name: 'Warehouse Ethylene Control', file: '04_Warehouse_Ethylene_Control.m4a' },
  { num: '05', name: 'Container Sensors And Packaging Cost', file: '05_Container_Sensors_and_Packaging_Cost.m4a' },
  { num: '06', name: 'Who Bears Shipment Losses', file: '06_Who_Bears_Shipment_Losses.m4a' },
]

const INTERVIEW_B: Clip[] = [
  { num: '01', name: 'Ethylene Control', file: '01_ethylene_control.m4a' },
  { num: '02', name: 'Temperature Risk', file: '02_temperature_risk.m4a' },
  { num: '03', name: 'Quality Checks', file: '03_quality_checks.m4a' },
  { num: '04', name: 'Sensor Requirements', file: '04_sensor_requirements.m4a' },
  { num: '05', name: 'Losses Exporters', file: '05_losses_exporters.m4a' },
]

export function Archive() {
  const ref = useReveal<HTMLElement>()
  return (
    <section className="section archive" id="archive" ref={ref}>
      <p className="eyebrow rv">Research archive</p>
      <h2 className="display rv">All the material, in one place.</h2>
      <p className="lede rv">
        Every charted survey question with its full chart, the data notes, and all 11 interview
        audio clips grouped under the two source interviews.
      </p>

      <p className="data-note rv">
        Data note: this page includes the {COUNT} responses from the supplied spreadsheet.
        Timestamps are excluded from public display, and answers are shown as submitted. Charts are
        descriptive summaries of these responses, not a representative estimate of the whole
        market or proof of product performance.
      </p>

      <div className="charts rv">
        {QUESTIONS.map((_, i) => (
          <ChartCard key={i} questionIndex={i} />
        ))}
      </div>

      <p className="subhead rv">Field conversations &mdash; two source interviews, eleven clips</p>
      <div className="clip-group rv">
        <h3>Industry / supply-chain interview &mdash; 6 clips</h3>
        {INTERVIEW_A.map((c) => (
          <AudioClip key={c.file} clip={c} />
        ))}
      </div>
      <div className="clip-group rv">
        <h3>Stakeholder interview &mdash; 5 clips</h3>
        {INTERVIEW_B.map((c) => (
          <AudioClip key={c.file} clip={c} />
        ))}
      </div>
      <p className="muted-note">
        Audio files are hosted alongside this site in the repository. Clip filenames are retained
        as recorded.
      </p>
    </section>
  )
}
