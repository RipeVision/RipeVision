import { useEffect, useRef, useState } from 'react'

interface CountUpProps {
  /** Value the counter starts from (default 0). */
  from?: number
  /** Value the counter lands on. */
  to: number
  /** Duration of the count, in seconds. */
  duration?: number
  /** Text rendered just before the number (e.g. "₹"). */
  prefix?: string
  /** Text rendered just after the number (e.g. "%"). */
  suffix?: string
  /** Fixed number of decimal places to show. */
  decimals?: number
  /** Class merged onto the element (styling comes from the parent). */
  className?: string
  /** Thousands separator; pass "" to disable grouping. */
  separator?: string
}

const prefersReducedMotion = () =>
  typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Counts up from `from` to `to` when scrolled into view. Mirrors the
 * CountUp primitive used in the design reference (tabular figures, eased
 * count, reduced-motion → show the final value instantly). Renders a
 * single inline span so it inherits the surrounding type size.
 */
export function CountUp({
  from = 0,
  to,
  duration = 1.6,
  prefix = '',
  suffix = '',
  decimals = 0,
  className,
  separator = ',',
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const [value, setValue] = useState(from)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      setValue(to)
      return
    }

    let raf = 0
    let start = 0
    // The clock starts only when the element scrolls into view, so users who
    // arrive mid-page see the full count-up instead of a partway-started one.
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return
          io.disconnect()
          start = performance.now()
          const tick = (now: number) => {
            const t = Math.min(1, (now - start) / (duration * 1000))
            const eased = 1 - Math.pow(1 - t, 3) // easeOutCubic
            setValue(from + (to - from) * eased)
            if (t < 1) raf = requestAnimationFrame(tick)
          }
          raf = requestAnimationFrame(tick)
        })
      },
      { threshold: 0.4 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [from, to, duration])

  const formatted = value.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
    useGrouping: separator !== '',
  })

  return (
    <span ref={ref} className={className} style={{ fontVariantNumeric: 'tabular-nums', fontFeatureSettings: "'tnum'" }}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  )
}
