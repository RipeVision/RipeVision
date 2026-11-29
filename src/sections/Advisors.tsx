import { useState } from 'react'
import { useReveal } from '../hooks/useReveal'

interface Advisor {
  id: string
  name: string
  role: string
  type: 'feedback' | 'interest' | 'guidance'
  quote: string
}

const ADVISORS: Advisor[] = [
  {
    id: 'gautam',
    name: 'Gautam Choudhary',
    role: 'PhD, Technological Biology (UCLA) · Chair, VIS International Conference',
    type: 'feedback',
    quote:
      'A real-world problem, and a strong core idea — the same principle could extend to other climacteric fruits. The hard part will be cost, logistics and operations. Excited to see where this goes.',
  },
  {
    id: 'aman',
    name: 'Aman Gupta',
    role: 'CEO · boAt',
    type: 'interest',
    quote:
      'Lovely to hear from you. I\'d be happy to understand more — I\'ll be in touch shortly.',
  },
  {
    id: 'jesh',
    name: 'Jesh Krishnamurthy',
    role: 'CEO · AniBrain',
    type: 'interest',
    quote:
      'Congratulations on getting this far. I\'d be happy to learn more about what you\'ve built.',
  },
  {
    id: 'noor',
    name: 'Noor Khokhar',
    role: 'Founder · PyResearch',
    type: 'guidance',
    quote:
      'Walked the team through wiring the detection model into the physical prototype — shared a ripeness-detection walkthrough and ESP32 hardware resources.',
  },
]

const TYPE_LABEL: Record<string, { text: string; className: string }> = {
  feedback: { text: 'Field feedback', className: 'type--feedback' },
  interest: { text: 'Industry interest', className: 'type--interest' },
  guidance: { text: 'Hands-on guidance', className: 'type--guidance' },
}

export function Advisors() {
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const ref = useReveal<HTMLElement>()

  return (
    <section className="section advisors section--sage" id="advisors" ref={ref}>
      <div className="sage-inner">
        <p className="eyebrow rv">Conversations shaping RipeVision</p>
        <h2 className="display rv">Guidance from people who&rsquo;ve been there.</h2>
        <p className="lede rv">
          Each of these conversations pushed the work forward — rigorous feedback on the core
          idea, hands-on help wiring the model into the prototype, and genuine interest from
          people across the industry.
        </p>

        <div className="advisors-grid rv">
          {ADVISORS.map((a) => {
            const isHovered = hoveredId === a.id
            const typeInfo = TYPE_LABEL[a.type]
            return (
              <div
                key={a.id}
                className={'advisor-card' + (isHovered ? ' advisor-card--hovered' : '')}
                onMouseEnter={() => setHoveredId(a.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                <div className="advisor-card-top">
                  <span className={'advisor-type ' + typeInfo.className}>{typeInfo.text}</span>
                  <h3 className="advisor-name">{a.name}</h3>
                  <p className="advisor-role">{a.role}</p>
                </div>
                <p className="advisor-quote">&ldquo;{a.quote}&rdquo;</p>
              </div>
            )
          })}
        </div>

        <p className="advisors-note rv">
          These are conversations, not endorsements, partnerships, or investment. Names and
          quotes are shown with each person&rsquo;s permission.
        </p>
      </div>
    </section>
  )
}
