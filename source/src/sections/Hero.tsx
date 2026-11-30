import { useEffect, useRef, useState } from 'react'
import { useSectionProgress } from '../lib/hooks'
import { webglAvailable, windowed } from '../three/engine'
import type { FactoryStats } from '../three/factory'
import { STAGES } from '../three/factory'

const CHAPTERS = [
  {
    n: '01',
    k: 'Capture',
    h: 'Every crate, photographed in motion.',
    p: 'An ESP32-CAM on the gantry images each crate as the belt carries it through the inspection arch.',
    w: [0.13, 0.19, 0.3, 0.36],
  },
  {
    n: '02',
    k: 'Assess',
    h: 'The model reads skin, not guesswork.',
    p: 'Computer vision classifies each bunch as unripe, semi-ripe, ripe or overripe — and surfaces crates that don’t match the batch.',
    w: [0.36, 0.42, 0.52, 0.57],
  },
  {
    n: '03',
    k: 'Sense',
    h: 'A second signal: ethylene.',
    p: 'Ripening fruit releases ethylene gas. A sensor in the scan head measures it as box-level context — not proof on its own.',
    w: [0.56, 0.61, 0.7, 0.75],
  },
  {
    n: '04',
    k: 'Flag & send',
    h: 'At-risk crates get flagged. Data goes live.',
    p: 'Crates that cross configured thresholds are flagged for a human look, and every reading streams to the analytics dashboard.',
    w: [0.74, 0.79, 0.91, 0.96],
  },
]

export function Hero() {
  const trackRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const introRef = useRef<HTMLDivElement>(null)
  const chapRefs = useRef<(HTMLDivElement | null)[]>([])
  const railRef = useRef<HTMLDivElement>(null)
  const hudRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<{ setProgress: (p: number) => void; snap: (p: number) => void; dispose: () => void } | null>(null)
  const [gl] = useState(() => webglAvailable())
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (!gl || !canvasRef.current) return
    let disposed = false
    const canvas = canvasRef.current
    const onStats = (s: FactoryStats) => {
      const hud = hudRef.current
      if (!hud) return
      const set = (k: string, v: string) => {
        const el = hud.querySelector<HTMLElement>(`[data-k="${k}"]`)
        if (el && el.textContent !== v) el.textContent = v
      }
      set('scanned', String(s.scanned).padStart(4, '0'))
      set('flagged', String(s.flagged).padStart(2, '0'))
      set('ppm', s.ppm.toFixed(2))
      const cur = s.current
      set('cur', cur ? `${cur.id} · ${cur.mixed ? 'MIXED' : STAGES[cur.stage].key}` : 'AWAITING CRATE')
      hud.dataset.flag = cur?.flag ? '1' : '0'
    }
    import('../three/factory').then(({ createFactory }) => {
      if (disposed) return
      const s = createFactory(canvas, onStats)
      sceneRef.current = s
      const el = trackRef.current
      if (el) {
        const r = el.getBoundingClientRect()
        const span = r.height - window.innerHeight
        s.snap(span > 0 ? Math.max(0, Math.min(1, -r.top / span)) : 0)
      }
      requestAnimationFrame(() => setReady(true))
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
      const o = 1 - Math.min(1, Math.max(0, (p - 0.04) / 0.08))
      intro.style.opacity = String(o)
      intro.style.transform = `translate3d(0, ${(-p * 260).toFixed(1)}px, 0)`
      intro.style.pointerEvents = o < 0.2 ? 'none' : 'auto'
    }
    CHAPTERS.forEach((c, i) => {
      const el = chapRefs.current[i]
      if (!el) return
      const [a, b, cc, d] = c.w
      const o = windowed(p, a, b, cc, d)
      const enter = Math.min(1, Math.max(0, (p - a) / (b - a)))
      const leave = Math.min(1, Math.max(0, (p - cc) / (d - cc)))
      el.style.opacity = o.toFixed(3)
      el.style.transform = `translate3d(0, ${((1 - enter) * 40 - leave * 40).toFixed(1)}px, 0)`
      el.style.visibility = o < 0.005 ? 'hidden' : 'visible'
    })
    const rail = railRef.current
    if (rail) {
      rail.style.setProperty('--p', p.toFixed(4))
      const active = CHAPTERS.findIndex((c) => p >= c.w[0] && p < c.w[3])
      rail.dataset.active = String(active)
    }
    const hud = hudRef.current
    if (hud) hud.style.opacity = String(Math.min(1, Math.max(0, (p - 0.1) / 0.06)) * (1 - Math.max(0, (p - 0.95) / 0.05)))
  })

  return (
    <section className="hero-track" id="top" ref={trackRef} aria-label="How RipeVision inspects a crate">
      <div id="how" className="hero-anchor" aria-hidden="true" />
      <div className={'hero-stage' + (ready ? ' is-ready' : '')}>
        {gl ? (
          <canvas className="hero-canvas" ref={canvasRef} aria-hidden="true" />
        ) : (
          <div className="hero-fallback" aria-hidden="true">
            <img src="./img/warehouse-crates.png" alt="" />
          </div>
        )}
        <div className="hero-vignette" aria-hidden="true" />

        <div className="hero-intro" ref={introRef}>
          <p className="kicker">
            <span className="dot" /> AI ripeness inspection · working prototype
          </p>
          <h1 className="hero-title">
            Cut the bananas
            <br />
            that go to <em>waste.</em>
          </h1>
          <p className="hero-lede">
            A camera reads every crate. An ethylene sensor adds a second signal. The crates most
            likely to spoil get flagged for a human look — before they move on.
          </p>
          <div className="hero-ctas">
            <a className="btn btn-primary" href="#how">
              Watch it scan
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14m0 0-6-6m6 6 6-6" /></svg>
            </a>
            <a className="btn btn-ghost" href="#survey">See the research</a>
          </div>
          <div className="scroll-cue" aria-hidden="true">
            <span />
            Scroll
          </div>
        </div>

        <div className="hero-chapters">
          {CHAPTERS.map((c, i) => (
            <div className="chapter" key={c.n} ref={(el) => { chapRefs.current[i] = el }}>
              <span className="chapter-n">{c.n} / {c.k}</span>
              <h2>{c.h}</h2>
              <p>{c.p}</p>
            </div>
          ))}
        </div>

        <div className="hero-rail" ref={railRef} aria-hidden="true">
          {CHAPTERS.map((c, i) => (
            <span key={c.n} data-i={i}>
              <i />
              {c.k}
            </span>
          ))}
        </div>

        <div className="hud" ref={hudRef} aria-hidden="true">
          <div className="hud-row hud-cur">
            <span className="hud-led" />
            <b data-k="cur">AWAITING CRATE</b>
          </div>
          <div className="hud-row">
            <span>Scanned</span>
            <b data-k="scanned">0000</b>
          </div>
          <div className="hud-row">
            <span>Flagged / 40</span>
            <b data-k="flagged" className="hud-red">00</b>
          </div>
          <div className="hud-row">
            <span>C₂H₄ ppm</span>
            <b data-k="ppm" className="hud-amber">0.00</b>
          </div>
          <p className="hud-note">Simulated line · illustrative values</p>
        </div>
      </div>
    </section>
  )
}
