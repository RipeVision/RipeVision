import { useEffect, useRef, useState } from 'react'
import { useReveal } from '../lib/hooks'
import { webglAvailable } from '../three/engine'
import type { Place, Region } from '../three/network'

// Connected today (solid) and being explored (dashed), around our Pune base.
const PLACES: Place[] = [
  { key: 'pune', side: 'bottom', name: 'Pune', note: 'RipeVision + ICAR-NRC Grapes', lat: 18.52, lon: 73.86, kind: 'hub' },
  { key: 'nashik', side: 'left', name: 'Nashik', note: 'Grapes', lat: 20.0, lon: 73.79, kind: 'live' },
  { key: 'mumbai', side: 'left', name: 'Mumbai', note: 'JNPT port', lat: 18.95, lon: 72.95, kind: 'live' },
  { key: 'solapur', side: 'right', name: 'Solapur', note: 'Pomegranates', lat: 17.66, lon: 75.91, kind: 'live' },
  { key: 'ratnagiri', side: 'left', name: 'Ratnagiri', note: 'Alphonso mangoes', lat: 16.99, lon: 73.31, kind: 'live' },
  { key: 'jalgaon', side: 'right', name: 'Jalgaon', note: 'Bananas', lat: 21.0, lon: 75.56, kind: 'next' },
  { key: 'narayangaon', side: 'right', name: 'Narayangaon', note: 'Tomatoes', lat: 19.12, lon: 73.97, kind: 'next' },
  { key: 'shahada', side: 'top', name: 'Shahada', note: 'Papayas', lat: 21.55, lon: 74.47, kind: 'next' },
]

// Neighbouring states and the sea, labelled quietly for context.
const REGIONS: Region[] = [
  { key: 'st-guj', name: 'Gujarat', lat: 22.3, lon: 72.6 },
  { key: 'st-mp', name: 'Madhya Pradesh', lat: 22.7, lon: 77.2 },
  { key: 'st-cg', name: 'Chhattisgarh', lat: 21.4, lon: 81.8 },
  { key: 'st-tg', name: 'Telangana', lat: 17.9, lon: 79.0 },
  { key: 'st-ka', name: 'Karnataka', lat: 15.2, lon: 75.9 },
  { key: 'st-goa', name: 'Goa', lat: 15.35, lon: 74.05 },
  { key: 'sea', name: 'Arabian Sea', lat: 17.6, lon: 71.4 },
]

export function Network() {
  const ref = useReveal<HTMLDivElement>()
  const stageRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const labelRefs = useRef<Record<string, HTMLDivElement | null>>({})
  const sceneRef = useRef<{ setProgress: (p: number) => void; dispose: () => void } | null>(null)
  const [gl] = useState(() => webglAvailable())

  useEffect(() => {
    if (!gl || !canvasRef.current) return
    let dead = false
    const c = canvasRef.current
    const onLabels = (pts: { key: string; x: number; y: number; vis: boolean }[]) => {
      for (const p of pts) {
        const el = labelRefs.current[p.key]
        if (!el) continue
        el.style.transform = `translate3d(${p.x.toFixed(2)}cqw, ${p.y.toFixed(2)}cqh, 0)`
        const isRegion = p.key.startsWith('st-') || p.key === 'sea'
        const inFrame = p.x > 9 && p.x < 91 && p.y > 7 && p.y < 90
        el.style.opacity = p.vis && (!isRegion || inFrame) ? '1' : '0'
      }
    }
    import('../three/network').then(({ createNetwork }) => {
      if (!dead) sceneRef.current = createNetwork(c, PLACES, REGIONS, onLabels)
    })
    return () => { dead = true; sceneRef.current?.dispose() }
  }, [gl])

  // gentle scroll-linked rotation while the map crosses the viewport
  useEffect(() => {
    const el = stageRef.current
    if (!el) return
    let raf = 0
    const upd = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const v = (innerHeight - r.top) / (innerHeight + r.height)
      sceneRef.current?.setProgress(Math.max(0, Math.min(1, v)))
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(upd) }
    addEventListener('scroll', on, { passive: true })
    upd()
    return () => { removeEventListener('scroll', on); cancelAnimationFrame(raf) }
  }, [])

  const live = PLACES.filter((p) => p.kind === 'live')
  const next = PLACES.filter((p) => p.kind === 'next')
  return (
    <section className="section network" id="network">
      <div className="wrap" ref={ref}>
        <span className="eyebrow" data-reveal>Where we work</span>
        <h2 className="display" data-reveal>Rooted in Pune. <em>Growing across Maharashtra.</em></h2>
        <p className="lede" data-reveal>
          RipeVision is based in Pune and works alongside ICAR&ndash;NRC Grapes. Today we connect with
          growers, packhouses and the port across the state, and we are reaching out to the regions that
          grow the fruit we detect.
        </p>

        <div className="net-stage" ref={stageRef} data-reveal>
          {gl ? <canvas ref={canvasRef} aria-hidden="true" /> : <div className="net-fallback" />}
          <div className="net-labels" aria-hidden="true">
            {REGIONS.map((r) => (
              <div key={r.key} className={'net-label is-region' + (r.key === 'sea' ? ' is-sea' : '')} ref={(el) => { labelRefs.current[r.key] = el }}>
                <div className="net-tag side-center"><span>{r.name}</span></div>
              </div>
            ))}
            {PLACES.map((p) => (
              <div key={p.key} className={'net-label is-' + p.kind} ref={(el) => { labelRefs.current[p.key] = el }}>
                <div className={'net-tag side-' + (p.side || 'top')}>
                  <b>{p.name}</b>
                  <span>{p.note}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="net-legend">
            <span><i className="solid" /> Connected</span>
            <span><i className="dashed" /> Exploring</span>
          </div>
          <span className="net-note">Map data: Natural Earth</span>
        </div>

        <div className="net-lists" data-reveal>
          <div>
            <h3>Connected today</h3>
            <ul>{live.map((p) => <li key={p.key}><b>{p.name}</b> {p.note}</li>)}</ul>
          </div>
          <div>
            <h3>Exploring next</h3>
            <ul>{next.map((p) => <li key={p.key}><b>{p.name}</b> {p.note}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  )
}
