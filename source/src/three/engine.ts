import * as THREE from 'three'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'

export const isMobile = () =>
  typeof window !== 'undefined' && (window.innerWidth < 760 || matchMedia('(pointer: coarse)').matches)

export const prefersReducedMotion = () =>
  typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

export function webglAvailable() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

export interface StageOptions {
  bloom?: { strength: number; radius: number; threshold: number }
  shadows?: boolean
  env?: boolean
  fov?: number
  exposure?: number
}

export interface Frame {
  dt: number
  t: number
  /** damped 0..1 progress of the host section */
  p: number
  /** raw progress */
  rawP: number
  pointer: THREE.Vector2
}

/**
 * A self-contained WebGL stage: renderer + bloom composer + a render loop that
 * only runs while the canvas is on screen. Scroll progress is supplied by the
 * host component and eased here so camera moves feel weighted, never jumpy.
 */
export class Stage {
  renderer: THREE.WebGLRenderer
  scene = new THREE.Scene()
  camera: THREE.PerspectiveCamera
  composer: EffectComposer | null = null
  bloom: UnrealBloomPass | null = null
  canvas: HTMLCanvasElement
  private raf = 0
  private visible = false
  private io: IntersectionObserver
  private ro: ResizeObserver
  private last = 0
  private elapsed = 0
  private targetP = 0
  private p = 0
  pointer = new THREE.Vector2()
  private pointerTarget = new THREE.Vector2()
  onFrame: (f: Frame) => void = () => {}
  onResize: (w: number, h: number) => void = () => {}
  damping = 4.2

  constructor(canvas: HTMLCanvasElement, opts: StageOptions = {}) {
    this.canvas = canvas
    const mobile = isMobile()
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: !mobile,
      alpha: false,
      powerPreference: 'high-performance',
    })
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 1.75))
    this.renderer.outputColorSpace = THREE.SRGBColorSpace
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping
    this.renderer.toneMappingExposure = opts.exposure ?? 1
    if (opts.shadows && !mobile) {
      this.renderer.shadowMap.enabled = true
      this.renderer.shadowMap.type = THREE.PCFShadowMap
    }

    this.camera = new THREE.PerspectiveCamera(opts.fov ?? 38, 1, 0.1, 200)

    if (opts.env) {
      const pmrem = new THREE.PMREMGenerator(this.renderer)
      const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
      this.scene.environment = env
      pmrem.dispose()
    }

    if (opts.bloom) {
      this.composer = new EffectComposer(this.renderer)
      this.composer.addPass(new RenderPass(this.scene, this.camera))
      const b = opts.bloom
      this.bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), b.strength, b.radius, b.threshold)
      this.composer.addPass(this.bloom)
      this.composer.addPass(new OutputPass())
    }

    this.io = new IntersectionObserver(
      (entries) => {
        const v = entries[0]?.isIntersecting ?? false
        if (v && !this.visible) {
          this.visible = true
          this.last = performance.now()
          this.loop()
        } else if (!v) {
          this.visible = false
          cancelAnimationFrame(this.raf)
        }
      },
      { rootMargin: '200px 0px' },
    )
    this.io.observe(canvas)

    this.ro = new ResizeObserver(() => this.resize())
    this.ro.observe(canvas)
    window.addEventListener('pointermove', this.handlePointer, { passive: true })
    this.resize()
  }

  private handlePointer = (e: PointerEvent) => {
    this.pointerTarget.set((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1)
  }

  setProgress(p: number) {
    this.targetP = Math.max(0, Math.min(1, p))
  }

  /** Snap the eased value (used on first mount so we don't animate from 0). */
  snap(p: number) {
    this.targetP = this.p = Math.max(0, Math.min(1, p))
  }

  resize() {
    const w = this.canvas.clientWidth || window.innerWidth
    const h = this.canvas.clientHeight || window.innerHeight
    this.renderer.setSize(w, h, false)
    this.composer?.setSize(w, h)
    this.camera.aspect = w / h
    this.camera.updateProjectionMatrix()
    this.onResize(w, h)
  }

  private loop = () => {
    if (!this.visible) return
    this.raf = requestAnimationFrame(this.loop)
    const now = performance.now()
    const dt = Math.min((now - this.last) / 1000, 1 / 20)
    this.last = now
    this.elapsed += dt
    const k = 1 - Math.exp(-this.damping * dt)
    this.p += (this.targetP - this.p) * k
    this.pointer.lerp(this.pointerTarget, 1 - Math.exp(-3 * dt))
    this.onFrame({ dt, t: this.elapsed, p: this.p, rawP: this.targetP, pointer: this.pointer })
    if (this.composer) this.composer.render()
    else this.renderer.render(this.scene, this.camera)
  }

  dispose() {
    cancelAnimationFrame(this.raf)
    this.visible = false
    this.io.disconnect()
    this.ro.disconnect()
    window.removeEventListener('pointermove', this.handlePointer)
    this.scene.traverse((o) => {
      const m = o as THREE.Mesh
      m.geometry?.dispose?.()
      const mat = m.material as THREE.Material | THREE.Material[] | undefined
      if (Array.isArray(mat)) mat.forEach((x) => x.dispose())
      else mat?.dispose?.()
    })
    this.composer?.dispose()
    this.renderer.dispose()
  }
}

/* ---------------- helpers ---------------- */

export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v))
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t
export const smooth = (t: number) => {
  t = clamp(t)
  return t * t * (3 - 2 * t)
}
export const easeInOut = (t: number) => {
  t = clamp(t)
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}
/** 0 → 1 → 0 window: rises over [a,b], holds, falls over [c,d]. */
export const windowed = (p: number, a: number, b: number, c: number, d: number) =>
  smooth((p - a) / (b - a)) * (1 - smooth((p - c) / (d - c)))

export function hash(n: number) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453
  return x - Math.floor(x)
}

/**
 * Camera rail: keyframes at progress stops. Position & target follow
 * Catmull-Rom curves; progress between stops is eased so the camera
 * "settles" at each chapter.
 */
export class CameraRail {
  private posCurve: THREE.CatmullRomCurve3
  private tgtCurve: THREE.CatmullRomCurve3
  private stops: number[]
  constructor(keys: { p: number; pos: [number, number, number]; tgt: [number, number, number] }[]) {
    this.stops = keys.map((k) => k.p)
    this.posCurve = new THREE.CatmullRomCurve3(keys.map((k) => new THREE.Vector3(...k.pos)), false, 'centripetal')
    this.tgtCurve = new THREE.CatmullRomCurve3(keys.map((k) => new THREE.Vector3(...k.tgt)), false, 'centripetal')
  }
  private u(p: number) {
    const s = this.stops
    const n = s.length - 1
    if (p <= s[0]) return 0
    if (p >= s[n]) return 1
    let i = 0
    while (i < n - 1 && p > s[i + 1]) i++
    const local = (p - s[i]) / (s[i + 1] - s[i])
    return (i + easeInOut(local)) / n
  }
  sample(p: number, pos: THREE.Vector3, tgt: THREE.Vector3) {
    const u = this.u(p)
    this.posCurve.getPoint(u, pos)
    this.tgtCurve.getPoint(u, tgt)
  }
}

/** Canvas → texture helper. */
export function canvasTexture(w: number, h: number) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')!
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4
  return { canvas, ctx, tex }
}

export function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

export const FONT_MONO = '"JetBrains Mono", ui-monospace, monospace'
export const FONT_SANS = '"Public Sans", system-ui, sans-serif'
export const FONT_DISPLAY = 'Anton, Impact, sans-serif'
