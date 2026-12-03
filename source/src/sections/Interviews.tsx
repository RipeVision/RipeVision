import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { attach, onActive, setActive } from '../lib/audio'
import { useReveal } from '../lib/hooks'
import { webglAvailable } from '../three/engine'

interface Clip { num: string; name: string; file: string }

const GROUPS: { title: string; sub: string; clips: Clip[] }[] = [
  {
    title: 'Ripening & ethylene',
    sub: 'Voice 01',
    clips: [
      { num: '01', name: 'Banana ripening and ethylene', file: '01_Banana_Ripening_and_Ethylene.m4a' },
      { num: '02', name: 'Preventing ripening during shipping', file: '02_Preventing_Ripening_During_Shipping.m4a' },
      { num: '03', name: 'Banana quality standards', file: '03_Banana_Quality_Standards.m4a' },
    ],
  },
  {
    title: 'Loss, cost & control',
    sub: 'Voice 02',
    clips: [
      { num: '04', name: 'Warehouse ethylene control', file: '04_Warehouse_Ethylene_Control.m4a' },
      { num: '05', name: 'Container sensors and packaging cost', file: '05_Container_Sensors_and_Packaging_Cost.m4a' },
      { num: '06', name: 'Who bears shipment losses', file: '06_Who_Bears_Shipment_Losses.m4a' },
    ],
  },
  {
    title: 'Field & stakeholder',
    sub: 'Voice 03',
    clips: [
      { num: '01', name: 'Ethylene control', file: '01_ethylene_control.m4a' },
      { num: '02', name: 'Temperature risk', file: '02_temperature_risk.m4a' },
      { num: '03', name: 'Quality checks', file: '03_quality_checks.m4a' },
      { num: '04', name: 'Sensor requirements', file: '04_sensor_requirements.m4a' },
      { num: '05', name: 'Losses for exporters', file: '05_losses_exporters.m4a' },
    ],
  },
]

const PEOPLE = [
  { name: 'Kalpesh Khivasara', role: 'President — INI Farms, Ulink Agritech', p: 'How fruit is handled along the supply chain and how ripeness decisions actually get made on the ground.' },
  { name: 'Anil Pardeshi', role: 'AVP — Dehaat', p: 'Storage, ethylene control, and where inspection breaks down between warehouse and market.' },
]

const fmt = (s: number) => {
  if (!isFinite(s)) s = 0
  return Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0')
}

function AudioClip({ clip, onPlay }: { clip: Clip; onPlay: (c: Clip) => void }) {
  const a = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(0)
  const [dur, setDur] = useState(0)

  useEffect(() => {
    const el = a.current!
    const play = () => { setPlaying(true); setActive(el); onPlay(clip) }
    const pause = () => setPlaying(false)
    const tu = () => setTime(el.currentTime)
    const md = () => setDur(el.duration)
    el.addEventListener('play', play)
    el.addEventListener('pause', pause)
    el.addEventListener('ended', pause)
    el.addEventListener('timeupdate', tu)
    el.addEventListener('loadedmetadata', md)
    return () => {
      el.removeEventListener('play', play)
      el.removeEventListener('pause', pause)
      el.removeEventListener('ended', pause)
      el.removeEventListener('timeupdate', tu)
      el.removeEventListener('loadedmetadata', md)
    }
  }, [clip, onPlay])

  const toggle = () => {
    const el = a.current!
    if (el.paused) {
      attach(el)
      el.play().catch(() => {})
    } else el.pause()
  }
  const seek = (e: PointerEvent<HTMLDivElement>) => {
    const el = a.current!
    if (!isFinite(el.duration)) return
    const r = e.currentTarget.getBoundingClientRect()
    el.currentTime = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * el.duration
  }
  const pct = dur ? (time / dur) * 100 : 0
  return (
    <div className={'clip' + (playing ? ' playing' : '')}>
      <button className="clip-btn" type="button" onClick={toggle} aria-label={(playing ? 'Pause ' : 'Play ') + clip.name}>
        {playing ? (
          <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" /></svg>
        )}
      </button>
      <div className="clip-body">
        <div className="clip-top">
          <span className="clip-name">{clip.name}</span>
          <span className="clip-time mono">{fmt(time)} / {fmt(dur)}</span>
        </div>
        <div
          className="clip-bar"
          onPointerDown={seek}
          role="slider"
          tabIndex={0}
          aria-label={'Seek ' + clip.name}
          aria-valuemin={0}
          aria-valuemax={Math.round(dur) || 0}
          aria-valuenow={Math.round(time)}
          onKeyDown={(e) => {
            const el = a.current!
            if (e.key === 'ArrowRight') el.currentTime = Math.min(el.duration || 0, el.currentTime + 5)
            if (e.key === 'ArrowLeft') el.currentTime = Math.max(0, el.currentTime - 5)
          }}
        >
          <span style={{ width: pct + '%' }} />
        </div>
      </div>
      <audio ref={a} preload="metadata" src={'./clips/' + clip.file} />
    </div>
  )
}

export function Interviews() {
  const ref = useReveal<HTMLDivElement>()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [gl] = useState(() => webglAvailable())
  const [now, setNow] = useState<Clip | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [showAll, setShowAll] = useState(false)

  useEffect(() => {
    if (!gl || !canvasRef.current) return
    let dead = false
    let orb: { dispose: () => void } | null = null
    const c = canvasRef.current
    import('../three/orb').then(({ createOrb }) => {
      if (!dead) orb = createOrb(c)
    })
    return () => {
      dead = true
      orb?.dispose()
    }
  }, [gl])

  useEffect(() => onActive((el) => {
    if (!el) return setIsPlaying(false)
    const upd = () => setIsPlaying(!el.paused)
    el.addEventListener('play', upd)
    el.addEventListener('pause', upd)
    upd()
  }), [])

  return (
    <section className="section interviews" id="interviews">
      <div className="wrap" ref={ref}>
        <span className="eyebrow" data-reveal>Industry interviews</span>
        <h2 className="display" data-reveal>Voices from the <em>supply chain.</em></h2>
        <p className="lede" data-reveal>
          We sat down with people who run ripening, storage, inspection and loss for a living.
          Press play — the orb listens with you. These are industry conversations, not validated
          product data.
        </p>

        <div className="iv-grid">
          <div className="iv-orb" data-reveal>
            <div className="orb-frame">
              {gl ? <canvas ref={canvasRef} aria-hidden="true" /> : <div className="orb-fallback" />}
              <div className={'orb-now' + (isPlaying ? ' on' : '')}>
                <span className="mono">{isPlaying ? 'Now playing' : 'Pick a clip'}</span>
                <b>{now ? now.name : '11 clips · 3 voices'}</b>
              </div>
            </div>
            <div className="people">
              {PEOPLE.map((p) => (
                <div className="person" key={p.name}>
                  <div className="avatar" aria-hidden="true">{p.name.split(' ').map((w) => w[0]).join('')}</div>
                  <div>
                    <h4>{p.name}</h4>
                    <span className="mono">{p.role}</span>
                    <p>{p.p}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="iv-clips">
            {GROUPS.slice(0, showAll ? GROUPS.length : 1).map((g, gi) => (
              <div className="clip-group" key={g.title} data-reveal style={{ ['--d' as string]: gi * 0.08 + 's' }}>
                <div className="cg-head">
                  <span className="mono">{g.sub}</span>
                  <h3>{g.title}</h3>
                </div>
                {g.clips.map((c) => <AudioClip clip={c} key={c.file} onPlay={setNow} />)}
              </div>
            ))}
            {!showAll && (
              <button type="button" className="btn btn-ghost" onClick={() => setShowAll(true)}>Show all 11 recordings</button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
