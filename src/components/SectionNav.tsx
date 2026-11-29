import { useEffect, useRef, useState } from 'react'
import { useTheme } from '../theme'
import { SunIcon, MoonIcon } from './icons'

/**
 * Floating pill nav (Tomorro-inspired: a pressed seed, not a banner).
 * Fixed at the top edge; the 5 links jump to the story sections.
 * Active link = amber underline sweep; theme toggle keeps the Orchard forest.
 * Mobile: wordmark + toggle stay pinned, links get a quiet horizontal rail.
 */
const LINKS = [
  { id: 'opener', label: 'About' },
  { id: 'advisors', label: 'Conversations' },
  { id: 'problem', label: 'Problem' },
  { id: 'inreview', label: 'Review' },
  { id: 'howitworks', label: 'How it works' },
  { id: 'market', label: 'Costing' },
] as const

export function SectionNav() {
  const { theme, toggle } = useTheme()
  const [active, setActive] = useState<string | null>(null)
  const [mounted, setMounted] = useState(false)
  const navRef = useRef<HTMLElement>(null)

  // Entrance: one staggered fade-down after the first paint.
  useEffect(() => {
    const t = requestAnimationFrame(() => setMounted(true))
    return () => cancelAnimationFrame(t)
  }, [])

  // Active-link tracking: watch each target section through its full height so
  // the underline persists while you scroll past a pinned/long section.
  useEffect(() => {
    const targets = LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => el !== null,
    )
    if (targets.length === 0) return
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id)
        }
      },
      { rootMargin: '-10% 0px -45% 0px', threshold: 0 },
    )
    targets.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  const jump = (id: string) => {
    const el = document.getElementById(id)
    if (!el) return
    // Manual offset (pill height + 12px) instead of scrollIntoView: with the pill
    // fixed, scroll-margin-top alone left FAQ's display headline under it on some
    // browsers. The offset keeps every section's eyebrow+headline clear.
    const navH = navRef.current ? navRef.current.offsetHeight : 60
    const top = el.getBoundingClientRect().top + window.scrollY - navH - 12
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' })
    setActive(id)
  }

  return (
    <nav
      ref={navRef}
      className={'secnav' + (mounted ? ' secnav-in' : '')}
      aria-label="Section navigation"
    >
      <a className="secnav-wordmark" href="#top" onClick={(e) => {
        e.preventDefault()
        window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
      }}>
        RipeVision
      </a>

      <div className="secnav-rail">
        {LINKS.map((l, i) => (
          <button
            key={l.id}
            type="button"
            className={'secnav-link' + (active === l.id ? ' is-active' : '')}
            style={{ animationDelay: `${120 + i * 55}ms` }}
            aria-current={active === l.id ? 'true' : undefined}
            onClick={() => jump(l.id)}
          >
            <span className="secnav-link-label">{l.label}</span>
          </button>
        ))}
      </div>

      <button
        className="secnav-contact"
        type="button"
        onClick={() => jump('nextstep')}
        aria-label="Contact — jump to the next step section"
      >
        Contact
      </button>

      <button
        className="secnav-toggle"
        type="button"
        onClick={toggle}
        aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
        title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
      >
        {theme === 'dark' ? <MoonIcon /> : <SunIcon />}
      </button>
    </nav>
  )
}
