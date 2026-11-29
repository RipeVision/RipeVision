import { useReveal } from '../hooks/useReveal'

export function Team() {
  const ref = useReveal<HTMLElement>()
  return (
    <section className="section team" id="team" ref={ref}>
      <p className="eyebrow rv">Voices we interviewed</p>
      <h2 className="display rv">The people behind RipeVision.</h2>
      <p className="lede rv">
        The two industry voices we interviewed to understand this side of the chain &mdash;
        the voices RipeVision is designed around.
      </p>

      <div className="team-grid">
        <div className="finding rv">
          <h3 className="team-name">Kalpesh Khivasara</h3>
          <p className="team-role">President &mdash; INI Farms, Ulink Agritech</p>
          <p className="team-desc">
            Supply-chain voice on how fruit is handled and how ripeness decisions actually get
            made on the ground.
          </p>
        </div>
        <div className="finding rv">
          <h3 className="team-name">Anil Pardeshi</h3>
          <p className="team-role">AVP &mdash; Dehaat</p>
          <p className="team-desc">
            Industry voice on storage, ethylene control and where inspection breaks down.
          </p>
        </div>
      </div>

      <p className="team-interviewed-note rv">
        These are the people RipeVision&rsquo;s team interviewed &mdash; the full clips are in the
        research archive below.
      </p>
    </section>
  )
}
