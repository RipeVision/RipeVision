import { useEffect, useRef } from 'react'
import { useReveal } from '../hooks/useReveal'

/**
 * "Our Solution" — the PPT's "Detect first, intervene smarter" sequence, set as the
 * Card.md "stacking cards on scroll" block. Cards pin at slightly different offsets
 * while the previous one shrinks + darkens as the next slides over. Driven by page
 * scroll across ~4–5 viewports. Respects prefers-reduced-motion and dark mode.
 */

const CARDS = [
  {
    n: '01',
    title: 'Detect first',
    body: (
      <>
        Computer vision reads each bunch’s visible appearance and skin colour, classifying
        fruit as <span className="hl">unripe, semi-ripe, ripe</span> or{' '}
        <span className="hl">overripe</span> — and surfacing the ones that do not match the
        rest of the batch.
      </>
    ),
  },
  {
    n: '02',
    title: 'Target the crates',
    body: 'Ripeness varies box to box, so a shipment can be sorted by stage and the crates most likely to spoil brought forward for review, instead of every crate being handled the same.',
  },
  {
    n: '03',
    title: 'Intervene smarter',
    body: 'Temperature, humidity and gas-response readings add environmental context, so ethylene absorbents are placed only where conditions suggest they are actually needed.',
  },
  {
    n: '04',
    title: 'Blanket → targeted',
    body: 'The same system that detects the difference can flag it — a structured reading a quality team can act on, with the final decision kept with trained staff.',
  },
]

export function Solution() {
  const ref = useReveal<HTMLElement>()
  const stackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const stack = stackRef.current
    if (!stack) return
    const cards = Array.from(stack.querySelectorAll<HTMLElement>('.stack-card'))
    // The trailing spacer is the "rider" for the LAST card, so card 4 recedes
    // off the deck instead of freezing pinned at the bottom of the section.
    const spacer = stack.querySelector<HTMLElement>('.stack-spacer')
    const riders: HTMLElement[] = spacer ? [...cards, spacer] : cards
    if (cards.length < 2) return

    const reduced =
      typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

    let ticking = false
    const update = () => {
      ticking = false
      cards.forEach((card, i) => {
        const next = riders[i + 1]
        if (!next) {
          card.style.setProperty('--k', '0')
          return
        }
        // Distance between this card's pinned top and the next element's top.
        const curTop = card.getBoundingClientRect().top
        const nextTop = next.getBoundingClientRect().top
        const h = card.offsetHeight
        const d = nextTop - curTop // large when far, →0 as the next rises over it
        const k = Math.max(0, Math.min(1, 1 - d / (h * 0.5 + 40)))
        card.style.setProperty('--k', k.toFixed(3))
      })
    }
    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(update)
      }
    }
    const ro = new ResizeObserver(onScroll)
    ro.observe(stack)
    window.addEventListener('scroll', onScroll, { passive: true })
    update()
    if (reduced) stack.classList.add('no-motion')
    return () => {
      window.removeEventListener('scroll', onScroll)
      ro.disconnect()
    }
  }, [])

  return (
    <section className="section solution band-ink" id="solution" ref={ref}>
      <div className="band-inner">
        <p className="eyebrow rv">Our solution</p>
        <h2 className="display rv">Detect first. Intervene smarter.</h2>
        <p className="lede rv">
          RipeVision moves blanket treatment to targeted decisions &mdash; the four moves below.
          Scroll to step through them.
        </p>
      </div>

      <div className="stack" ref={stackRef} aria-label="Our solution steps">
        {CARDS.map((c, i) => (
          <article
            className="stack-card rv"
            key={c.n}
            style={{ ['--i' as string]: String(i) }}
          >
            <span className="stack-num">{c.n}</span>
            <h3>{c.title}</h3>
            <p>{c.body}</p>
          </article>
        ))}
        {/* Trailing room so the LAST card also recedes off instead of
            freezing pinned at the bottom of the section. */}
        <div className="stack-spacer" aria-hidden="true" />
      </div>
    </section>
  )
}
