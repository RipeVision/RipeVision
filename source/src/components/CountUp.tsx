import { useEffect, useRef, useState } from 'react'

export function CountUp({ to, decimals = 0, prefix = '', suffix = '', dur = 1600, sep = false }: { to: number; decimals?: number; prefix?: string; suffix?: string; dur?: number; sep?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [v, setV] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return setV(to)
    let raf = 0
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const step = (now: number) => {
        const k = Math.min(1, (now - t0) / dur)
        setV(to * (1 - Math.pow(1 - k, 4)))
        if (k < 1) raf = requestAnimationFrame(step)
      }
      raf = requestAnimationFrame(step)
    }, { threshold: 0.4 })
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [to, dur])
  const s = sep ? v.toLocaleString('en-IN', { maximumFractionDigits: decimals, minimumFractionDigits: decimals }) : v.toFixed(decimals)
  return <span ref={ref} className="countup">{prefix}{s}{suffix}</span>
}
