import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const prefersReducedMotion = () =>
  typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Reveal helper: when you REACH a section, ALL of that section's `.rv` text
 * elements animate in as one orchestrated batch (it starts on arrival and
 * plays out on screen — not silently off-screen):
 *  - .eyebrow / .subhead — fade up while the letter-spacing tightens
 *    ("tracking-in" settle, ~0.3em wider → natural value)
 *  - .display            — blur-rise (blur 12px → 0) as it slides up
 *  - everything else     — a restrained slide + fade up
 *
 * Motion keeps to a single short cascade per section (the stagger is capped),
 * card/grid items stay transform+opacity only, and durations are ~0.5s so the
 * effect feels snappy. Honors prefers-reduced-motion by showing instantly.
 *
 * Note: `filter` (blur) and `letter-spacing` are used only for the text-
 * specific reveal above — on small single-line elements the cost is
 * negligible; the bulk of the content animates via transform/opacity.
 */
const STAGGER = 0.08 // s between batch steps
const MAX_STAGGER = 5 // cap so a long section stays one tight sequence

export function useReveal<T extends HTMLElement = HTMLElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return
    const items = Array.from(root.querySelectorAll<HTMLElement>('.rv'))
    if (!items.length) return

    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('rv-in'))
      return
    }

    // Paused tweens; each element holds its "from" pose until the section is
    // reached. The built-in delay is a real time offset, so the group
    // cascades instead of popping.
    const tweens = items.map((el, index) => {
      el.classList.add('rv-in') // visible end-state fallback
      const isTracked =
        el.classList.contains('eyebrow') || el.classList.contains('subhead')
      const isHead = el.classList.contains('display')

      const from: { [key: string]: string | number } = {
        opacity: 0,
        y: isHead ? 34 : 28,
      }
      const to: { [key: string]: string | number } = { opacity: 1, y: 0 }

      if (isTracked) {
        // Tracking-in: start ~0.3em wider than the element's natural
        // letter-spacing and settle back to that natural value.
        const cs = getComputedStyle(el)
        const natural = cs.letterSpacing === 'normal' ? 0 : parseFloat(cs.letterSpacing)
        const fs = parseFloat(cs.fontSize) || 14
        from.letterSpacing = natural + fs * 0.3
        to.letterSpacing = natural
      } else if (isHead) {
        from.filter = 'blur(12px)'
        to.filter = 'blur(0px)'
      }

      return gsap.fromTo(el, from, {
        ...to,
        duration: isTracked ? 0.6 : isHead ? 0.65 : 0.5,
        delay: Math.min(index, MAX_STAGGER) * STAGGER,
        ease: 'power3.out',
        paused: true,
      })
    })

    // Fire the whole batch the moment the section reaches ~88% of the viewport
    // (rootMargin -12% bottom), so the cascade is already playing on screen.
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return
        io.disconnect()
        tweens.forEach((t) => t.resume())
      },
      { threshold: 0, rootMargin: '0px 0px -12% 0px' },
    )
    io.observe(root)

    return () => {
      io.disconnect()
      tweens.forEach((t) => t.kill())
    }
  }, [])

  return ref
}
