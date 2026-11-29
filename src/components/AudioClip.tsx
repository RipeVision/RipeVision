import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { PlayIcon, PauseIcon } from './icons'

// Only one clip plays at a time.
let active: HTMLAudioElement | null = null

export interface Clip {
  num: string
  name: string
  file: string
}

function fmt(sec: number) {
  if (!isFinite(sec)) sec = 0
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return m + ':' + (s < 10 ? '0' : '') + s
}

export function AudioClip({ clip }: { clip: Clip }) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)

  useEffect(() => {
    const a = audioRef.current
    if (!a) return
    const onPlay = () => {
      if (active && active !== a) active.pause()
      active = a
      setPlaying(true)
    }
    const onPause = () => setPlaying(false)
    const onTime = () => setTime(a.currentTime)
    const onMeta = () => setDuration(a.duration)
    a.addEventListener('play', onPlay)
    a.addEventListener('pause', onPause)
    a.addEventListener('ended', onPause)
    a.addEventListener('timeupdate', onTime)
    a.addEventListener('loadedmetadata', onMeta)
    return () => {
      a.removeEventListener('play', onPlay)
      a.removeEventListener('pause', onPause)
      a.removeEventListener('ended', onPause)
      a.removeEventListener('timeupdate', onTime)
      a.removeEventListener('loadedmetadata', onMeta)
    }
  }, [])

  const toggle = () => {
    const a = audioRef.current
    if (!a) return
    if (a.paused) a.play().catch(() => {})
    else a.pause()
  }

  const seek = (e: MouseEvent<HTMLDivElement>) => {
    const a = audioRef.current
    const bar = barRef.current
    if (!a || !bar || !isFinite(a.duration)) return
    const rect = bar.getBoundingClientRect()
    const frac = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width))
    a.currentTime = frac * a.duration
    setTime(a.currentTime)
  }

  const pct = duration ? (time / duration) * 100 : 0

  return (
    <div className="clip">
      <span className="clip-num">CLIP / {clip.num}</span>
      <button
        className="clip-btn"
        type="button"
        onClick={toggle}
        aria-label={(playing ? 'Pause ' : 'Play ') + clip.name}
      >
        {playing ? <PauseIcon /> : <PlayIcon />}
      </button>
      <div className="clip-title">
        <span className="ct-name">{clip.name}</span>
        <span className="ct-file">{clip.file}</span>
      </div>
      <div className="clip-scrub">
        <div
          className="clip-bar"
          ref={barRef}
          onClick={seek}
          role="slider"
          aria-label={'Seek ' + clip.name}
          aria-valuemin={0}
          aria-valuemax={Math.round(duration) || 0}
          aria-valuenow={Math.round(time) || 0}
        >
          <div className="clip-bar-fill" style={{ width: pct + '%' }} />
        </div>
        <span className="clip-time">
          {fmt(time)} / {fmt(duration)}
        </span>
      </div>
      <audio ref={audioRef} preload="metadata" src={'/clips/' + clip.file} />
    </div>
  )
}
