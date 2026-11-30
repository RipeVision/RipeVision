import { useEffect, useRef, useState, type RefObject } from 'react'

/** Calls cb(p) with 0..1 progress of a tall element scrolled through a sticky viewport. */
export function useSectionProgress(ref: RefObject<HTMLElement | null>, cb: (p: number) => void) {
  const cbRef = useRef(cb)
  cbRef.current = cb
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let raf = 0
    const measure = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const span = r.height - window.innerHeight
      const p = span > 0 ? -r.top / span : 0
      cbRef.current(Math.max(0, Math.min(1, p)))
    }
    const on = () => {
      if (!raf) raf = requestAnimationFrame(measure)
    }
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    measure()
    return () => {
      window.removeEventListener('scroll', on)
      window.removeEventListener('resize', on)
      cancelAnimationFrame(raf)
    }
  }, [ref])
}

/** Adds .in to [data-reveal] children as they enter the viewport. */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  useEffect(() => {
    const root = ref.current
    if (!root) return
    const items = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'))
    if (root.hasAttribute('data-reveal')) items.push(root)
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    )
    items.forEach((i) => io.observe(i))
    return () => io.disconnect()
  }, [])
  return ref
}

export function useInView<T extends HTMLElement>(threshold = 0.25) {
  const ref = useRef<T>(null)
  const [inView, set] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        set(true)
        io.disconnect()
      }
    }, { threshold })
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])
  return [ref, inView] as const
}

/** Pointer-driven 3D tilt for cards: sets --rx/--ry/--mx/--my CSS vars. */
export function useTilt<T extends HTMLElement>(max = 8) {
  const ref = useRef<T>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || matchMedia('(pointer: coarse)').matches) return
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width
      const y = (e.clientY - r.top) / r.height
      el.style.setProperty('--ry', ((x - 0.5) * max * 2).toFixed(2) + 'deg')
      el.style.setProperty('--rx', ((0.5 - y) * max * 2).toFixed(2) + 'deg')
      el.style.setProperty('--mx', (x * 100).toFixed(1) + '%')
      el.style.setProperty('--my', (y * 100).toFixed(1) + '%')
    }
    const leave = () => {
      el.style.setProperty('--ry', '0deg')
      el.style.setProperty('--rx', '0deg')
    }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => {
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
    }
  }, [max])
  return ref
}

/** Scroll-linked 0..1 for an element crossing the viewport (enter bottom → leave top). */
export function useScrollVar<T extends HTMLElement>(name = '--sp') {
  const ref = useRef<T>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let raf = 0
    const m = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      const p = (vh - r.top) / (vh + r.height)
      el.style.setProperty(name, Math.max(0, Math.min(1, p)).toFixed(4))
    }
    const on = () => {
      if (!raf) raf = requestAnimationFrame(m)
    }
    window.addEventListener('scroll', on, { passive: true })
    m()
    return () => {
      window.removeEventListener('scroll', on)
      cancelAnimationFrame(raf)
    }
  }, [name])
  return ref
}
