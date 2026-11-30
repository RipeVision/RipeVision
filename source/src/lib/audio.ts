/**
 * One shared AudioContext + analyser. Each <audio> element is routed through it the
 * first time it plays, so the 3D orb can react to whichever interview is playing.
 * Only one clip plays at a time.
 */
let ctx: AudioContext | null = null
let analyser: AnalyserNode | null = null
let freq: Uint8Array<ArrayBuffer> | null = null
const wired = new WeakSet<HTMLMediaElement>()
let active: HTMLAudioElement | null = null
const listeners = new Set<(a: HTMLAudioElement | null) => void>()

export function attach(el: HTMLAudioElement) {
  // Opened straight from disk (file://) the browser treats each clip as cross-origin and the
  // analyser would mute it, so skip the visualiser there and just play the audio.
  if (location.protocol === 'file:') return
  try {
    if (!ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      ctx = new AC()
      analyser = ctx.createAnalyser()
      analyser.fftSize = 256
      analyser.smoothingTimeConstant = 0.8
      analyser.connect(ctx.destination)
      freq = new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount))
    }
    if (ctx.state === 'suspended') ctx.resume()
    if (!wired.has(el)) {
      ctx.createMediaElementSource(el).connect(analyser!)
      wired.add(el)
    }
  } catch {
    /* analyser is decorative — playback still works without it */
  }
}

export function setActive(el: HTMLAudioElement | null) {
  if (el && active && active !== el) active.pause()
  active = el
  listeners.forEach((l) => l(active))
}
export function getActive() {
  return active
}
export function onActive(fn: (a: HTMLAudioElement | null) => void) {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

/** Returns [bass, mid, treble, overall] in 0..1 (zeros when silent). */
export function levels(out: number[]) {
  if (!analyser || !freq || !active || active.paused) {
    out[0] = out[1] = out[2] = out[3] = 0
    return out
  }
  analyser.getByteFrequencyData(freq)
  const band = (a: number, b: number) => {
    let s = 0
    for (let i = a; i < b; i++) s += freq![i]
    return s / ((b - a) * 255)
  }
  out[0] = band(1, 6)
  out[1] = band(6, 28)
  out[2] = band(28, 80)
  out[3] = band(1, 80)
  return out
}
