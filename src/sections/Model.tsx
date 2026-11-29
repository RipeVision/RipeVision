import { useReveal } from '../hooks/useReveal'

/**
 * "Real output. Real environment." — a real-evidence moment. Two unretouched
 * snapshots: the cold-store environment RipeVision monitors, and the team's
 * app (ripeness detection + analytics). Captions stay factual: working
 * prototype output, not a validated system.
 */
export function Model() {
  const ref = useReveal<HTMLElement>()
  return (
    <section className="section model band-linen" id="model" ref={ref}>
      <div className="model-grid">
        <div className="model-head">
          <p className="eyebrow rv">What the prototype shows</p>
          <h2 className="display rv">Real output, on screen.</h2>
          <p className="lede rv">
            Two unretouched frames from the working prototype: the vision model&rsquo;s own
            ripeness read of a bunch, and the app&rsquo;s analytics. No mockups, no staged shots.
          </p>
        </div>

        <figure className="model-frame rv">
          <div className="model-shot">
            <img
              src="/img/model-detection.jpg"
              alt="Vision model output showing a banana bunch with ripeness-stage bounding boxes"
              width={865}
              height={502}
              loading="lazy"
            />
          </div>
          <figcaption className="model-cap">
            <b>Detection</b> &mdash; the model reads a bunch and boxes each ripeness stage
            (unripe / semi-ripe / ripe / overripe), surfacing the bunches that don&rsquo;t match
            the rest of the batch.
          </figcaption>
        </figure>

        <figure className="model-frame rv">
          <div className="model-shot model-shot--app">
            <img
              src="/img/app-analytics-hq.png"
              alt="Banana ripeness &amp; quality analytics dashboard: bunch KPIs, average ripeness score over time, colour spectrum composition and ripeness stage share"
              width={1919}
              height={958}
              loading="lazy"
            />
          </div>
          <figcaption className="model-cap">
            <b>Analytics</b> &mdash; the app tracks bunches over time: KPIs (scanned, approved,
            denied, avg ripeness), a ripeness-score trend and colour-spectrum composition.
            Working-prototype output; readings may vary with conditions.
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
