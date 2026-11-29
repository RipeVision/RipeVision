import { useRef, useState } from 'react'
import { useReveal } from '../hooks/useReveal'

const ITEMS = [
  {
    q: 'What does RipeVision inspect?',
    a: 'Banana bunches, using camera images and AI-based ripeness classification, alongside ethylene presence as an additional box-level signal.',
  },
  {
    q: 'Does it replace quality teams?',
    a: 'No. The goal is to provide repeatable information and flag boxes that may need attention. People remain responsible for inspection, handling and final decisions.',
  },
  {
    q: 'What happens when a box is flagged?',
    a: 'Staff can review ripeness outliers and elevated readings, then consider appropriate steps under their operating procedures.',
  },
  {
    q: 'Is RipeVision commercially deployed?',
    a: 'No. RipeVision is a research project and working prototype, not a commercial product. The inspection module combines camera-based AI ripeness classification with an ethylene sensing layer to support trained quality teams. The figures on this page are descriptive summaries of 58 survey responses, not proof of product performance or a market estimate. Commercial claims will follow representative validation testing.',
  },
]

export function FAQ() {
  const ref = useReveal<HTMLElement>()
  const [open, setOpen] = useState<number | null>(0)
  const innerRefs = useRef<(HTMLDivElement | null)[]>([])

  return (
    <section className="section faq" id="faq" ref={ref}>
      <p className="eyebrow rv">FAQ</p>
      <h2 className="display rv">Clear answers for a changing supply chain.</h2>
      <div className="faq-list">
        {ITEMS.map((item, i) => {
          const isOpen = open === i
          return (
            <div className={'faq-item' + (isOpen ? ' open' : '')} key={i}>
              <button
                className="faq-q"
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span>{item.q}</span>
                <span className="faq-sign" aria-hidden="true">+</span>
              </button>
              <div
                className="faq-a"
                style={{
                  maxHeight: isOpen ? (innerRefs.current[i]?.offsetHeight ?? 600) + 'px' : '0px',
                }}
              >
                <div
                  className="faq-a-inner"
                  ref={(el) => {
                    innerRefs.current[i] = el
                  }}
                >
                  {item.a}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
