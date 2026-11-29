import { useReveal } from '../hooks/useReveal'
import { OrbitalChartWheel } from '../components/OrbitalChartWheel'

export function Survey() {
  const ref = useReveal<HTMLElement>()
  return (
    <section className="section band-ink" id="survey" ref={ref}>
      <div className="survey-head">
        <p className="eyebrow rv">Survey findings</p>
        <h2 className="display rv">What the responses tell us.</h2>
      </div>
      <OrbitalChartWheel />
    </section>
  )
}
