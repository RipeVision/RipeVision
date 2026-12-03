import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowRight, Apple, CheckCircle2, Cpu, Mail, Ship, TriangleAlert, Users } from 'lucide-react'
import { useSectionProgress } from '../lib/hooks'
import { webglAvailable, windowed, smooth } from '../three/engine'
import type { ScannerHandle } from '../three/scanner'
import { TIMELINE } from '../three/scanner'

const STEPS = [
  { k: 'Point', p: 'Hold the prototype up to any crate.', w: [0.14, 0.2, 0.36, 0.4] },
  { k: 'Capture', p: 'One photo. The camera and ethylene sensor read together.', w: [0.37, 0.41, 0.47, 0.5] },
  { k: 'Read', p: 'Each bunch gets a ripeness stage. Outliers get flagged.', w: [0.48, 0.52, 0.66, 0.72] },
]

const bootDone = () => (window as unknown as { __rvBootDone?: () => void }).__rvBootDone?.()

export const SECTIONS = [
  { href: '#problem', icon: TriangleAlert, h: 'The problem', p: 'Why shipments are lost' },
  { href: '#how-it-works', icon: Cpu, h: 'How it works', p: 'Hardware + local software' },
  { href: '#fruits', icon: Apple, h: 'What we detect', p: 'Banana, papaya, tomato' },
  { href: '#customers', icon: Ship, h: 'Who it’s for', p: 'Importers and exporters' },
  { href: '#team', icon: Users, h: 'The team', p: 'Who is behind it' },
  { href: '#contact', icon: Mail, h: 'Book a pilot', p: 'Try it on your shipments' },
]

export function Hero() {
  const trackRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const introRef = useRef<HTMLDivElement>(null)
  const stepsRef = useRef<HTMLDivElement>(null)
  const flashRef = useRef<HTMLDivElement>(null)
  const screenRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<ScannerHandle | null>(null)
  const [gl] = useState(() => webglAvailable())
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (!gl || !canvasRef.current) return
    let disposed = false
    const canvas = canvasRef.current
    import('../three/scanner').then(({ createScanner }) => {
      if (disposed) return
      const s = createScanner(canvas)
      sceneRef.current = s
      const el = trackRef.current
      if (el) {
        const r = el.getBoundingClientRect()
        const span = r.height - window.innerHeight
        s.snap(span > 0 ? Math.max(0, Math.min(1, -r.top / span)) : 0)
      }
      // wait two frames so the first rendered frame is on screen before the skeleton fades
      requestAnimationFrame(() => requestAnimationFrame(() => { setReady(true); bootDone() }))
    })
    return () => {
      disposed = true
      sceneRef.current?.dispose()
      sceneRef.current = null
    }
  }, [gl])

  useSectionProgress(trackRef, (p) => {
    sceneRef.current?.setProgress(p)
    const intro = introRef.current
    if (intro) {
      const o = 1 - smooth((p - 0.03) / 0.09)
      intro.style.opacity = String(o)
      intro.style.transform = `translate3d(0, ${(-p * 220).toFixed(1)}px, 0)`
      intro.style.visibility = o < 0.01 ? 'hidden' : 'visible'
    }
    const steps = stepsRef.current
    if (steps) {
      const o = windowed(p, 0.12, 0.16, 0.68, 0.74)
      steps.style.opacity = o.toFixed(3)
      steps.style.visibility = o < 0.01 ? 'hidden' : 'visible'
      let active = 0
      STEPS.forEach((s, i) => { if (p >= s.w[0]) active = i })
      steps.dataset.active = String(active)
    }
    const flash = flashRef.current
    if (flash) flash.style.opacity = (windowed(p, TIMELINE.flash - 0.02, TIMELINE.flash, TIMELINE.flash, TIMELINE.flash + 0.05) * 0.85).toFixed(3)
    const scr = screenRef.current
    if (scr) {
      const o = smooth((p - 0.88) / 0.07)
      scr.style.opacity = o.toFixed(3)
      scr.style.transform = `scale(${(0.94 + o * 0.06).toFixed(4)})`
      scr.style.visibility = o < 0.01 ? 'hidden' : 'visible'
      scr.style.pointerEvents = o > 0.6 ? 'auto' : 'none'
    }
  })

  useEffect(() => { if (!gl) bootDone() }, [gl])

  if (!gl) return <StaticHero />

  return (
    <section className="hero-track" id="top" ref={trackRef} aria-label="RipeVision: point, capture, read">
      <div id="how" className="hero-anchor" aria-hidden="true" />
      <div className={'hero-stage' + (ready ? ' is-ready' : '')}>
        <canvas className="hero-canvas" ref={canvasRef} aria-hidden="true" />

        <div className="hero-intro" ref={introRef}>
          <Intro />
        </div>

        <div className="hero-steps" ref={stepsRef} data-active="0" aria-hidden="true">
          <ol>
            {STEPS.map((s, i) => (
              <li key={s.k} data-i={i}><span>{i + 1}</span>{s.k}</li>
            ))}
          </ol>
          {STEPS.map((s, i) => <p key={s.k} data-i={i}>{s.p}</p>)}
        </div>

        <div className="hero-flash" ref={flashRef} aria-hidden="true" />

        <div className="hero-screen" ref={screenRef}>
          <ScreenMenu />
        </div>
      </div>
    </section>
  )
}

function Intro() {
  return (
    <>
      <p className="kicker"><span className="dot" /> For banana, tomato &amp; papaya importers and exporters</p>
      <h1 className="hero-title">Know when fruit is ripe. <span>Before it spoils.</span></h1>
      <p className="hero-lede">
        Point RipeVision at a crate. A camera and an ethylene sensor read the fruit, and crates that
        are ripening too fast are flagged before they cost you a shipment.
      </p>
      <div className="hero-ctas">
        <a className="btn btn-primary" href="#contact">Book a pilot <ArrowRight size={18} /></a>
        <a className="btn btn-ghost" href="#how">See how it works <ArrowDown size={18} /></a>
      </div>
      <p className="scroll-cue" aria-hidden="true"><span /> Scroll to scan</p>
    </>
  )
}

function ScreenMenu() {
  return (
    <div className="screen-ui">
      <div className="screen-bar">
        <span>RipeVision</span>
        <span className="screen-ok"><CheckCircle2 size={16} /> Scan complete</span>
      </div>
      <div className="screen-body">
        <div className="screen-result">
          <span className="label">Crate RV-0417</span>
          <h2>Mostly ripe. <em>1 bunch flagged.</em></h2>
          <div className="screen-pills">
            <span style={{ ['--c' as string]: '#E9B323' }}>7 ripe</span>
            <span style={{ ['--c' as string]: '#B8B83A' }}>1 semi-ripe</span>
            <span style={{ ['--c' as string]: '#9A6B2A' }}>1 overripe</span>
          </div>
          <p className="screen-note">Illustrative scan. The prototype&rsquo;s real output is shown further down.</p>
        </div>
        <nav className="screen-grid" aria-label="Explore RipeVision">
          {SECTIONS.map(({ href, icon: Icon, h, p }) => (
            <a key={href} href={href} className="screen-tile">
              <Icon size={20} strokeWidth={2} />
              <b>{h}</b>
              <small>{p}</small>
              <ArrowRight className="tile-arrow" size={16} />
            </a>
          ))}
        </nav>
      </div>
    </div>
  )
}

function StaticHero() {
  return (
    <section className="hero-static" id="top">
      <div id="how" className="hero-anchor" aria-hidden="true" />
      <div className="wrap">
        <div className="hero-intro static"><Intro /></div>
        <div className="hero-screen static"><ScreenMenu /></div>
      </div>
    </section>
  )
}
