import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'

type FruitKind = 'banana' | 'papaya' | 'tomato'

const FRUITS: { kind: FruitKind; word: string; title: string; p: string; stages: string; bg: string; ink: string }[] = [
  {
    kind: 'banana',
    word: 'BANANA',
    title: 'Banana detector',
    p: 'Our first model. It reads peel colour bunch by bunch, and ethylene adds a second signal from the box.',
    stages: 'Unripe · Semi-ripe · Ripe · Overripe',
    bg: '#2F6B4C',
    ink: '#FFFFFF',
  },
  {
    kind: 'papaya',
    word: 'PAPAYA',
    title: 'Papaya detector',
    p: 'Papaya ripens from green to orange in streaks. The model follows that colour change across the whole fruit.',
    stages: 'Green · Colour break · Ripe · Overripe',
    bg: '#2C6470',
    ink: '#FFFFFF',
  },
  {
    kind: 'tomato',
    word: 'TOMATO',
    title: 'Tomato detector',
    p: 'From green to deep red: each tomato is placed on the ripening scale, so a crate can be sorted before it ships.',
    stages: 'Green · Breaker · Pink · Red',
    bg: '#E2B93B',
    ink: '#1E1A0C',
  },
]

const N = FRUITS.length
const EASE = 'cubic-bezier(0.4,0,0.2,1)'
const MS = 650

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.08'/%3E%3C/svg%3E\")"

type Role = 'center' | 'left' | 'right'

// Real photos (Wikimedia Commons, credited in the footer), cut out onto transparent backgrounds
const PHOTO: Record<FruitKind, { src: string; w: number; h: number; alt: string }> = {
  banana: { src: './img/fruits/banana.webp', w: 1042, h: 716, alt: 'A bunch of ripe bananas' },
  papaya: { src: './img/fruits/papaya.webp', w: 854, h: 698, alt: 'A whole papaya beside a halved papaya showing its seeds' },
  tomato: { src: './img/fruits/tomato.webp', w: 1031, h: 810, alt: 'Four red tomatoes on the vine' },
}

function FruitPhoto({ kind }: { kind: FruitKind }) {
  const p = PHOTO[kind]
  return <img className="fruit-photo" src={p.src} width={p.w} height={p.h} alt={p.alt} draggable={false} decoding="async" />
}

export function Fruits() {
  const [active, setActive] = useState(0)
  const [isMobile, setIsMobile] = useState(() => typeof window !== 'undefined' && window.innerWidth < 640)
  const lock = useRef(false)

  useEffect(() => {
    const on = () => setIsMobile(window.innerWidth < 640)
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])

  const navigate = useCallback((dir: 'next' | 'prev') => {
    if (lock.current) return
    lock.current = true
    setActive((a) => (dir === 'next' ? (a + 1) % N : (a + N - 1) % N))
    window.setTimeout(() => { lock.current = false }, MS)
  }, [])

  const roleOf = (i: number): Role => (i === active ? 'center' : i === (active + 1) % N ? 'right' : 'left')

  const style = (role: Role): CSSProperties => {
    const base: CSSProperties = {
      transition: `transform ${MS}ms ${EASE}, filter ${MS}ms ${EASE}, opacity ${MS}ms ${EASE}, left ${MS}ms ${EASE}, bottom ${MS}ms ${EASE}`,
    }
    if (role === 'center')
      return { ...base, left: '50%', bottom: isMobile ? '24%' : '12%', transform: 'translateX(-50%) scale(1)', filter: 'none', opacity: 1, zIndex: 20 }
    const side = role === 'left' ? (isMobile ? '14%' : '22%') : isMobile ? '86%' : '78%'
    return { ...base, left: side, bottom: isMobile ? '44%' : '36%', transform: `translateX(-50%) scale(${isMobile ? 0.3 : 0.32})`, filter: 'blur(2px)', opacity: 0.85, zIndex: 10 }
  }

  const f = FRUITS[active]
  return (
    <section
      id="fruits"
      className="fruits"
      aria-roledescription="carousel"
      aria-label="Fruits RipeVision detects"
      style={{ backgroundColor: f.bg, color: f.ink, transition: `background-color ${MS}ms ${EASE}, color ${MS}ms ${EASE}` }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') navigate('next')
        if (e.key === 'ArrowLeft') navigate('prev')
      }}
    >
      <div className="fruits-stage">
        <div className="fruits-grain" style={{ backgroundImage: GRAIN }} aria-hidden="true" />

        <div className="fruits-ghost" aria-hidden="true">
          {FRUITS.map((x, i) => (
            <span key={x.word} style={{ opacity: i === active ? 1 : 0, transform: `translateY(${i === active ? 0 : 18}px)` }}>{x.word}</span>
          ))}
        </div>

        <p className="fruits-brand">RipeVision · What we detect</p>

        <div className="fruits-carousel">
          {FRUITS.map((x, i) => (
            <div key={x.kind} className="fruit-item" style={style(roleOf(i))} onClick={() => roleOf(i) !== 'center' && navigate(roleOf(i) === 'right' ? 'next' : 'prev')}>
              <FruitPhoto kind={x.kind} />
            </div>
          ))}
        </div>

        <div className="fruits-copy" aria-live="polite">
          <p className="fruits-title">{f.title}</p>
          <p className="fruits-p">{f.p}</p>
          <p className="fruits-stages">{f.stages}</p>
          <div className="fruits-nav">
            <button type="button" aria-label="Previous fruit" onClick={() => navigate('prev')}><ArrowLeft size={26} strokeWidth={2.25} /></button>
            <button type="button" aria-label="Next fruit" onClick={() => navigate('next')}><ArrowRight size={26} strokeWidth={2.25} /></button>
            <span className="fruits-count">{String(active + 1).padStart(2, '0')} / {String(N).padStart(2, '0')}</span>
          </div>
        </div>

        <a className="fruits-link" href="#prototype">
          See it work <ArrowRight className="fruits-link-icon" strokeWidth={2.25} />
        </a>
      </div>
    </section>
  )
}
