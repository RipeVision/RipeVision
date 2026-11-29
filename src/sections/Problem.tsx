import { useReveal } from '../hooks/useReveal'
import { CountUp } from '../components/CountUp'
import { SourceChip } from '../components/SourceChip'

export function Problem() {
  const ref = useReveal<HTMLElement>()
  return (
    <section className="section problem split split--img-right band-linen" id="problem" ref={ref}>
      <div className="split-grid">
        <div className="split-copy">
          <p className="eyebrow rv">Where the problem began</p>
          <h2 className="display rv">Most of the harvest never makes it to the table.</h2>
          <p className="lede rv">
            A huge share of the fruit we grow is lost after it&rsquo;s picked &mdash; while
            it&rsquo;s being handled, shipped, stored and sold. RipeVision starts from that
            loss.
          </p>

          <div className="problem-stats">
            <div className="finding rv">
              <div className="finding-num">
                <span className="count-range">
                  <CountUp to={30} />
                  <span className="range-sep">&ndash;</span>
                  <CountUp to={50} suffix="%" />
                </span>
              </div>
              <p>
                of fruits and vegetables are lost after harvest, globally &mdash; much of it to
                ripeness and spoilage.
              </p>
              <p className="finding-note">Estimated post-harvest losses, global stage.</p>
            </div>
            <div className="finding rv">
              <div className="finding-num">
                <CountUp to={7.57} decimals={2} suffix="%" />
              </div>
              <p>
                of India&rsquo;s food losses happen before the food reaches the city &mdash; during
                harvesting, transport and storage.
              </p>
              <p className="finding-note">Figure to be confirmed with the source before publication.</p>
            </div>
          </div>

          <div className="source-row rv">
            <SourceChip
              label="Post-harvest loss, global"
              href="https://www.researchgate.net/publication/358487579_Analysis_of_post-harvest_losses_of_banana_and_the_economic_wellbeing_of_farmers_in_Boyo_Division_North_West_Region_of_Cameroon"
              note="Post-harvest banana losses (Cameroon study) — the 30–50% range."
            />
            <SourceChip
              label="India pre-city losses"
              href="https://nccd.gov.in/uploads/Post_Harvest_Lossess_of_Agri_Produces_2a90bc9096.pdf#page=104"
              note="NNCD, Post-Harvest Losses of Agri-Produces — the 7.57% figure, page 104 of the PDF (the link opens at that page)."
            />
          </div>

          <p className="body-text rv">
            The pattern is the same at every scale: produce keeps ripening as it moves, and without
            an early signal teams find out too late. That is the gap RipeVision is built to close.
          </p>
        </div>
        <figure className="split-media">
          <img
            src="/img/warehouse-crates.png"
            alt="Forklift moving crates of bananas through a cold store"
            loading="lazy"
            width={1391}
            height={776}
          />
          <figcaption>Export chain — crates moving through cold storage</figcaption>
        </figure>
      </div>
    </section>
  )
}
