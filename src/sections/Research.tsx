import { useMemo } from 'react'
import { useReveal } from '../hooks/useReveal'
import { ROWS } from '../data/survey-data'
import { tokenizeMulti } from '../lib/survey'

const SAMPLE = ROWS.length

// Data-driven household findings, computed from the canonical 58 responses so the
// figures on the page always match the archive charts.
function useFindings() {
  return useMemo(() => {
    const bananas = ROWS.filter((r) => tokenizeMulti(r[4]).includes('Bananas')).length
    const wasteMid = ROWS.filter((r) => /11% – 25%|26% – 50%/.test(r[1])).length
    const premium = ROWS.filter((r) => r[9].startsWith('Yes')).length
    return [
      {
        big: String(bananas),
        sub: ` of ${SAMPLE}`,
        label: 'household respondents named bananas as a fruit they most often misjudge the ripening time for',
        note: 'Multi-select question — one respondent can name several fruits.',
      },
      {
        big: String(wasteMid),
        sub: ` of ${SAMPLE}`,
        label: 'reported throwing away roughly a fifth to half of the fresh fruit they buy',
        note: 'Combined 11–25% and 26–50% response bands.',
      },
      {
        big: String(premium),
        sub: ` of ${SAMPLE}`,
        label: 'said they would consider a small premium for fruit with a predictable ripening window',
        note: 'A hypothetical consumer response, not a demand signal for RipeVision itself.',
      },
    ]
  }, [])
}

const FEATURES = [
  {
    k: 'Industry interview',
    clips: '6 clips',
    summary:
      'Supply-chain conversations on how ethylene drives banana ripening, what teams use to slow it during shipping, quality standards, warehouse ethylene control, where sensor and packaging costs land, and who eats the loss when a shipment fails.',
  },
  {
    k: 'Quality & exporter interview',
    clips: '5 clips',
    summary:
      'Stakeholder conversations on ethylene control on the ground, temperature risk, how quality checks actually run, what a sensor has to meet to be useful, and how exporters weigh the losses.',
  },
]

export function Research() {
  const ref = useReveal<HTMLElement>()
  const findings = useFindings()

  return (
    <section className="section research" id="research" ref={ref}>
      <p className="eyebrow rv">What people told us</p>
      <h2 className="display rv">Voices from the chain, and from home.</h2>
      <p className="lede rv">
        Two kinds of evidence inform RipeVision: conversations with people who work the supply
        chain, and a household survey on fruit waste and ripening. They&rsquo;re kept clearly
        separate &mdash; the survey describes the consumer experience; it is not a demand signal
        from importers or exporters.
      </p>

      <div className="feat-blocks">
        <p className="subhead rv">From two industry interviews</p>
        <div className="feat-grid">
          {FEATURES.map((f) => (
            <article className="feat rv" key={f.k}>
              <p className="feat-kicker">
                {f.k} &middot; {f.clips}
              </p>
              <p className="feat-takeaway">{f.summary}</p>
              <a className="feat-more" href="#archive">
                Listen to the full set of clips in the archive &rarr;
              </a>
            </article>
          ))}
        </div>
        <p className="interview-note rv">
          Summaries describe the topics the clips cover &mdash; no transcript text has been
          written up, and the interviewees&rsquo; names are withheld until they verify them. All
          eleven clips stay available, grouped under the two source interviews, in the research
          archive below.
        </p>
      </div>

      <div className="feat-blocks">
        <p className="subhead rv">
          Household survey &mdash; what the responses suggest
        </p>
        <div className="finding-grid">
          {findings.map((f) => (
            <div className="finding rv" key={f.label}>
              <div className="finding-num">
                <span>{f.big}</span>
                <em>{f.sub}</em>
              </div>
              <p>{f.label}</p>
              <p className="finding-note">{f.note}</p>
            </div>
          ))}
        </div>
        <p className="survey-limit rv">
          These are descriptive responses from {SAMPLE} household participants, self-reported and
          not verified. They describe the downstream experience of unpredictable ripening; they do
          not prove that import/export inspection caused any particular household&rsquo;s waste,
          and they do not estimate the wider market.
        </p>
      </div>
    </section>
  )
}
