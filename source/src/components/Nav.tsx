import { useEffect, useState } from 'react'
import { Logo } from '../sections/End'

const LINKS = [
  ['#how', 'How it works'],
  ['#problem', 'Problem'],
  ['#survey', 'Survey'],
  ['#interviews', 'Interviews'],
  ['#prototype', 'Prototype'],
  ['#market', 'Market'],
  ['#faq', 'FAQ'],
] as const

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  useEffect(() => {
    let raf = 0
    const bar = document.querySelector<HTMLElement>('.progress')
    const on = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        const y = window.scrollY
        setScrolled(y > 40)
        const max = document.documentElement.scrollHeight - innerHeight
        bar?.style.setProperty('--sp', String(max > 0 ? y / max : 0))
        let cur = ''
        for (const [href] of LINKS) {
          const el = document.querySelector(href === '#how' ? '#top' : href)
          if (el && el.getBoundingClientRect().top < innerHeight * 0.45) cur = href
        }
        setActive(cur)
      })
    }
    window.addEventListener('scroll', on, { passive: true })
    on()
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <>
      <div className="progress" aria-hidden="true" />
      <header className={'nav' + (scrolled ? ' scrolled' : '')}>
        <a className="brand" href="#top" aria-label="RipeVision home"><Logo /><span>Ripe<b>Vision</b></span></a>
        <nav className="nav-links" aria-label="Sections">
          {LINKS.map(([h, l]) => (
            <a key={h} href={h} className={active === h ? 'active' : ''}>{l}</a>
          ))}
        </nav>
        <a className="btn btn-primary nav-cta" href="#contact">Get in touch</a>
      </header>
    </>
  )
}
