import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import {
  Stage,
  CameraRail,
  clamp,
  lerp,
  smooth,
  windowed,
  hash,
  canvasTexture,
  roundRect,
  FONT_MONO,
  FONT_SANS,
  isMobile,
} from './engine'

/* =====================================================================
   Palette
   ===================================================================== */
const C = {
  bg: 0x070a08,
  mint: new THREE.Color('#7CF2C4'),
  gold: new THREE.Color('#F2C230'),
  amber: new THREE.Color('#FF9F43'),
  red: new THREE.Color('#FF5A4E'),
  graphite: 0x1a201c,
}

export const STAGES = [
  { key: 'UNRIPE', label: 'Unripe', color: '#7DB043', ppm: 0.35, spots: 0 },
  { key: 'SEMI-RIPE', label: 'Semi-ripe', color: '#C6C83A', ppm: 0.95, spots: 0 },
  { key: 'RIPE', label: 'Ripe', color: '#F4C430', ppm: 1.8, spots: 0.18 },
  { key: 'OVERRIPE', label: 'Overripe', color: '#C99528', ppm: 3.7, spots: 0.95 },
] as const

/* Deterministic crate "truth" from its scan ordinal k. */
export function crateInfo(k: number) {
  const r = hash(k * 1.37 + 0.11)
  const stage = r < 0.24 ? 0 : r < 0.47 ? 1 : r < 0.83 ? 2 : 3
  const mixed = stage !== 3 && hash(k * 3.1 + 7.7) < 0.13
  const conf = Math.round(86 + hash(k * 9.2) * 12)
  const ppm = STAGES[stage].ppm * (0.85 + hash(k * 4.4) * 0.3) + (mixed ? 1.4 : 0)
  return { stage, mixed, flag: stage === 3 || mixed, conf, ppm, id: 'RV-' + String(400 + (((k % 600) + 600) % 600)).padStart(4, '0') }
}

/* =====================================================================
   Geometry builders
   ===================================================================== */

/** One banana finger: a 7-sided tapered, bent cylinder (bananas have ridges). */
function bananaGeometry() {
  const L = 0.2
  const r = 0.024
  const g = new THREE.CylinderGeometry(r, r, L, 7, 20, false)
  const pos = g.attributes.position
  const colors = new Float32Array(pos.count * 3)
  const bend = 1.05
  const R = L / bend
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i)
    const y = pos.getY(i)
    const z = pos.getZ(i)
    const t = clamp((y + L / 2) / L)
    let s = Math.max(0.26, Math.pow(Math.sin(Math.PI * clamp(t * 0.9 + 0.06)), 0.55))
    if (t < 0.14) s = lerp(0.3, s, smooth(t / 0.14))
    const xs = x * s
    const zs = z * s * 0.9
    const th = (t - 0.5) * bend
    const ax = R * Math.cos(th) - R
    const ay = R * Math.sin(th)
    pos.setXYZ(i, ax + xs * Math.cos(th), ay + xs * Math.sin(th), zs)
    let c = 1
    let cr = 1, cg = 1, cb = 1
    if (t < 0.12) { cr = 0.62; cg = 0.6; cb = 0.38 }
    if (t > 0.955) { c = 0.18; cr = cg = cb = c }
    colors[i * 3] = cr
    colors[i * 3 + 1] = cg
    colors[i * 3 + 2] = cb
  }
  g.setAttribute('color', new THREE.BufferAttribute(colors, 3))
  g.computeVertexNormals()
  // stem end to origin
  const stemY = R * Math.sin(-0.5 * bend)
  const stemX = R * Math.cos(-0.5 * bend) - R
  g.translate(-stemX, -stemY, 0)
  return g
}

/** Banana material with procedural brown "sugar spots" driven per instance. */
function bananaMaterial() {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0, envMapIntensity: 0.6 })
  m.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float aSpots;\nvarying float vSpots;\nvarying vec3 vLocal;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvSpots = aSpots;\nvLocal = position;')
    sh.fragmentShader = sh.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        varying float vSpots; varying vec3 vLocal;
        float h3(vec3 p){ p = fract(p*0.3183099+.1); p*=17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
        float n3(vec3 x){ vec3 i=floor(x); vec3 f=fract(x); f=f*f*(3.0-2.0*f);
          return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),
                     mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }`,
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        float sp = smoothstep(0.62, 0.7, n3(vLocal*95.0)) * vSpots;
        float blot = smoothstep(0.55, 0.75, n3(vLocal*22.0+3.0)) * vSpots * 0.55;
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.16,0.09,0.03), clamp(sp + blot, 0.0, 0.92));`,
      )
  }
  return m
}

function woodTexture() {
  const { canvas, ctx, tex } = canvasTexture(256, 128)
  ctx.fillStyle = '#b48a5a'
  ctx.fillRect(0, 0, 256, 128)
  for (let i = 0; i < 90; i++) {
    const y = Math.random() * 128
    ctx.strokeStyle = `rgba(${90 + Math.random() * 40},${55 + Math.random() * 30},${25},${0.12 + Math.random() * 0.25})`
    ctx.lineWidth = 0.5 + Math.random() * 2
    ctx.beginPath()
    ctx.moveTo(0, y)
    for (let x = 0; x <= 256; x += 16) ctx.lineTo(x, y + Math.sin(x * 0.03 + i) * 2.5)
    ctx.stroke()
  }
  void canvas
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping
  return tex
}

const CRATE = { W: 0.9, D: 0.62, H: 0.34 }

function crateGeometry() {
  const { W, D, H } = CRATE
  const parts: THREE.BufferGeometry[] = []
  const box = (w: number, h: number, d: number, x: number, y: number, z: number) => {
    const b = new THREE.BoxGeometry(w, h, d)
    b.translate(x, y, z)
    parts.push(b)
  }
  box(W, 0.03, D, 0, 0.015, 0)
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(0.055, H, 0.055, sx * (W / 2 - 0.028), H / 2, sz * (D / 2 - 0.028))
  for (const y of [0.065, 0.175, 0.29]) {
    for (const sz of [-1, 1]) box(W, 0.07, 0.022, 0, y, sz * (D / 2 - 0.011))
    for (const sx of [-1, 1]) box(0.022, 0.07, D - 0.04, sx * (W / 2 - 0.011), y, 0)
  }
  return mergeGeometries(parts.map((p) => p.toNonIndexed()))!
}

/** Local matrices for the banana hands that fill one crate. */
function crateFillMatrices(seed: number) {
  const out: THREE.Matrix4[] = []
  const handOf: number[] = []
  const m = new THREE.Matrix4()
  const q = new THREE.Quaternion()
  const e = new THREE.Euler()
  const v = new THREE.Vector3()
  const s = new THREE.Vector3(1, 1, 1)
  const slots: [number, number, number, number][] = []
  for (const y of [0.09, 0.175]) for (const x of [-0.3, -0.03, 0.24]) for (const z of [-0.13, 0.13]) slots.push([x, y, z, 0])
  slots.push([-0.18, 0.255, 0.02, 1], [0.12, 0.26, -0.06, 1])
  slots.forEach(([hx, hy, hz, top], h) => {
    const flip = hash(seed + h * 2.3) > 0.5 ? Math.PI : 0
    const yaw = (hash(seed + h * 5.1) - 0.5) * 0.5 + flip
    const tilt = (hash(seed + h * 1.7) - 0.5) * 0.25 + (top ? 0.15 : 0)
    for (let f = 0; f < 5; f++) {
      const fz = (f - 2) * 0.044
      e.set(-0.15 + (f - 2) * 0.06 + tilt, (f - 2) * 0.09, -Math.PI / 2 + 0.25)
      q.setFromEuler(e)
      // hand-level yaw
      const hq = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), yaw)
      q.premultiply(hq)
      v.set(-0.09, (Math.abs(f - 2) * -0.008), fz).applyQuaternion(hq).add(new THREE.Vector3(hx, hy, hz))
      m.compose(v, q, s)
      out.push(m.clone())
      handOf.push(h)
    }
  })
  return { mats: out, handOf }
}

/* =====================================================================
   Shaders for beam / particles / grid
   ===================================================================== */
const beamMat = () =>
  new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    uniforms: { uTime: { value: 0 }, uI: { value: 0.4 }, uColor: { value: C.mint.clone() } },
    vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);} `,
    fragmentShader: `varying vec2 vUv; uniform float uTime; uniform float uI; uniform vec3 uColor;
      void main(){
        float edge = smoothstep(0.0,0.12,vUv.x)*smoothstep(1.0,0.88,vUv.x);
        float top = pow(vUv.y, 1.6);
        float lines = 0.65 + 0.35*sin(vUv.y*140.0 - uTime*9.0);
        float sweep = exp(-pow((fract(uTime*0.55)-(1.0-vUv.y))*7.0,2.0));
        float a = (0.08 + 0.55*top + sweep*0.9) * edge * lines * uI;
        gl_FragColor = vec4(uColor * a * 1.6, a);
      }`,
  })

const pointsMat = (color: THREE.Color, size: number) =>
  new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: { uColor: { value: color }, uSize: { value: size }, uI: { value: 1 }, uPR: { value: Math.min(devicePixelRatio, 1.75) } },
    vertexShader: `attribute float aA; varying float vA; uniform float uSize; uniform float uPR;
      void main(){ vA=aA; vec4 mv=modelViewMatrix*vec4(position,1.0); gl_PointSize = uSize*uPR*(8.0/-mv.z); gl_Position=projectionMatrix*mv; }`,
    fragmentShader: `varying float vA; uniform vec3 uColor; uniform float uI;
      void main(){ float d=length(gl_PointCoord-0.5); float a=smoothstep(0.5,0.0,d)*vA*uI; gl_FragColor=vec4(uColor*a*2.0,a); }`,
  })

const gridMat = () =>
  new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { uColor: { value: new THREE.Color('#9fd8b8') } },
    vertexShader: `varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.0); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: `varying vec3 vW; uniform vec3 uColor;
      float line(float x, float w){ float d=abs(fract(x-0.5)-0.5)/fwidth(x); return 1.0-min(d/w,1.0); }
      void main(){
        float g = max(line(vW.x,1.0), line(vW.z,1.0))*0.55 + max(line(vW.x*0.25,1.2), line(vW.z*0.25,1.2))*0.6;
        float fade = 1.0 - smoothstep(3.0, 20.0, length(vW.xz - vec2(0.0,0.0)));
        float a = g*fade*0.09;
        gl_FragColor = vec4(uColor, a);
      }`,
  })

/* =====================================================================
   Dashboard canvas
   ===================================================================== */
interface DashState {
  scanned: number
  flagged: number
  avgRipe: number
  ppm: number
  history: number[]
  recent: ReturnType<typeof crateInfo>[]
  blink: boolean
}

function drawDashboard(ctx: CanvasRenderingContext2D, W: number, H: number, s: DashState) {
  ctx.clearRect(0, 0, W, H)
  // glass
  const g = ctx.createLinearGradient(0, 0, W, H)
  g.addColorStop(0, 'rgba(18,34,27,0.92)')
  g.addColorStop(1, 'rgba(8,14,11,0.86)')
  roundRect(ctx, 6, 6, W - 12, H - 12, 28)
  ctx.fillStyle = g
  ctx.fill()
  ctx.lineWidth = 3
  ctx.strokeStyle = 'rgba(124,242,196,0.55)'
  ctx.stroke()

  ctx.fillStyle = s.blink ? '#7CF2C4' : 'rgba(124,242,196,0.25)'
  ctx.beginPath()
  ctx.arc(52, 58, 9, 0, Math.PI * 2)
  ctx.fill()
  ctx.font = `600 26px ${FONT_MONO}`
  ctx.fillStyle = 'rgba(236,244,238,0.92)'
  ctx.fillText('RIPEVISION · LIVE INSPECTION', 76, 67)
  ctx.textAlign = 'right'
  ctx.fillStyle = 'rgba(236,244,238,0.5)'
  ctx.fillText('LINE 01 · GANTRY A', W - 44, 67)
  ctx.textAlign = 'left'

  const kpis = [
    ['CRATES SCANNED', String(s.scanned).padStart(4, '0'), '#ECF4EE'],
    ['FLAGGED FOR REVIEW', String(s.flagged).padStart(2, '0'), '#FF7A6E'],
    ['AVG RIPENESS', Math.round(s.avgRipe) + '%', '#F4C430'],
    ['ETHYLENE C₂H₄', s.ppm.toFixed(2) + ' ppm', '#FFB36B'],
  ]
  const kw = (W - 88 - 3 * 18) / 4
  kpis.forEach(([k, v, c], i) => {
    const x = 44 + i * (kw + 18)
    roundRect(ctx, x, 100, kw, 140, 18)
    ctx.fillStyle = 'rgba(255,255,255,0.045)'
    ctx.fill()
    ctx.font = `500 19px ${FONT_MONO}`
    ctx.fillStyle = 'rgba(236,244,238,0.55)'
    ctx.fillText(k, x + 20, 138)
    ctx.font = `700 54px ${FONT_SANS}`
    ctx.fillStyle = c
    ctx.fillText(v, x + 20, 206)
  })

  // recent crates
  ctx.font = `500 19px ${FONT_MONO}`
  ctx.fillStyle = 'rgba(236,244,238,0.55)'
  ctx.fillText('LAST 10 CRATES', 44, 290)
  const bw = (W - 88 - 9 * 10) / 10
  s.recent.forEach((c, i) => {
    const x = 44 + i * (bw + 10)
    roundRect(ctx, x, 306, bw, 74, 12)
    ctx.fillStyle = STAGES[c.stage].color
    ctx.globalAlpha = 0.85
    ctx.fill()
    ctx.globalAlpha = 1
    if (c.flag) {
      ctx.lineWidth = 5
      ctx.strokeStyle = '#FF5A4E'
      ctx.stroke()
    }
    ctx.font = `700 17px ${FONT_MONO}`
    ctx.fillStyle = 'rgba(10,14,11,0.85)'
    ctx.fillText(c.id.slice(3), x + 10, 336)
    ctx.font = `600 14px ${FONT_MONO}`
    ctx.fillText(c.flag ? 'FLAG' : STAGES[c.stage].key.slice(0, 4), x + 10, 364)
  })

  // sparkline
  ctx.fillStyle = 'rgba(236,244,238,0.55)'
  ctx.font = `500 19px ${FONT_MONO}`
  ctx.fillText('ETHYLENE · ROLLING', 44, 428)
  const x0 = 44, y0 = 444, sw = W - 88, sh = H - 444 - 40
  roundRect(ctx, x0, y0, sw, sh, 14)
  ctx.fillStyle = 'rgba(255,255,255,0.035)'
  ctx.fill()
  const hist = s.history
  if (hist.length > 1) {
    const max = 5
    ctx.beginPath()
    hist.forEach((v, i) => {
      const x = x0 + 12 + (i / (hist.length - 1)) * (sw - 24)
      const y = y0 + sh - 10 - (v / max) * (sh - 20)
      if (i === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    })
    ctx.strokeStyle = '#FFB36B'
    ctx.lineWidth = 4
    ctx.stroke()
    // threshold
    const ty = y0 + sh - 10 - (3 / max) * (sh - 20)
    ctx.setLineDash([10, 8])
    ctx.strokeStyle = 'rgba(255,90,78,0.7)'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(x0 + 12, ty)
    ctx.lineTo(x0 + sw - 12, ty)
    ctx.stroke()
    ctx.setLineDash([])
    ctx.font = `500 15px ${FONT_MONO}`
    ctx.fillStyle = 'rgba(255,122,110,0.9)'
    ctx.fillText('REVIEW THRESHOLD', x0 + sw - 190, ty - 8)
  }
}

function drawLabel(ctx: CanvasRenderingContext2D, W: number, H: number, c: ReturnType<typeof crateInfo>) {
  ctx.clearRect(0, 0, W, H)
  roundRect(ctx, 4, 4, W - 8, H - 8, 26)
  ctx.fillStyle = 'rgba(8,14,11,0.82)'
  ctx.fill()
  ctx.lineWidth = 3
  ctx.strokeStyle = c.flag ? 'rgba(255,90,78,0.95)' : 'rgba(124,242,196,0.7)'
  ctx.stroke()
  ctx.fillStyle = STAGES[c.stage].color
  roundRect(ctx, 22, 26, 14, H - 52, 7)
  ctx.fill()
  ctx.font = `500 26px ${FONT_MONO}`
  ctx.fillStyle = 'rgba(236,244,238,0.6)'
  ctx.fillText(c.id, 56, 54)
  ctx.font = `700 44px ${FONT_SANS}`
  ctx.fillStyle = '#ECF4EE'
  ctx.fillText(c.mixed ? 'MIXED BATCH' : STAGES[c.stage].key, 56, 106)
  ctx.textAlign = 'right'
  ctx.font = `600 26px ${FONT_MONO}`
  ctx.fillStyle = c.flag ? '#FF7A6E' : '#7CF2C4'
  ctx.fillText(c.flag ? '⚑ REVIEW' : '✓ PASS', W - 30, 54)
  ctx.fillStyle = 'rgba(236,244,238,0.7)'
  ctx.fillText(`${c.conf}% · ${c.ppm.toFixed(1)}ppm`, W - 30, 104)
  ctx.textAlign = 'left'
}

/* =====================================================================
   Scene
   ===================================================================== */
export interface FactoryStats {
  scanned: number
  flagged: number
  ppm: number
  current: ReturnType<typeof crateInfo> | null
}

export function createFactory(canvas: HTMLCanvasElement, onStats?: (s: FactoryStats) => void) {
  const mobile = isMobile()
  const stage = new Stage(canvas, {
    bloom: { strength: mobile ? 0.45 : 0.6, radius: 0.5, threshold: 0.86 },
    shadows: true,
    env: true,
    fov: 36,
    exposure: 1.05,
  })
  const { scene, camera } = stage
  scene.background = new THREE.Color(C.bg)
  scene.fog = new THREE.Fog(C.bg, 13, 36)
  scene.environmentIntensity = 0.35

  /* ---------- lights ---------- */
  scene.add(new THREE.HemisphereLight(0xdfe8d6, 0x0b0f0c, 0.45))
  const key = new THREE.DirectionalLight(0xffe2b0, 2.4)
  key.position.set(5, 10, 6)
  key.castShadow = true
  key.shadow.mapSize.set(2048, 2048)
  Object.assign(key.shadow.camera, { left: -9, right: 9, top: 7, bottom: -7, near: 1, far: 30 })
  key.shadow.bias = -0.0004
  key.shadow.normalBias = 0.02
  scene.add(key)
  const rim = new THREE.DirectionalLight(0x7cf2c4, 1.1)
  rim.position.set(-6, 5, -8)
  scene.add(rim)
  const spot = new THREE.SpotLight(0xfff0cc, 30, 9, 0.55, 0.6, 1.6)
  spot.position.set(0, 4.6, 0.6)
  spot.target.position.set(0, 0.9, 0)
  scene.add(spot, spot.target)

  /* ---------- floor + grid ---------- */
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(140, 140),
    new THREE.MeshStandardMaterial({ color: 0x0b100d, roughness: 0.62, metalness: 0.25 }),
  )
  floor.rotation.x = -Math.PI / 2
  floor.receiveShadow = true
  scene.add(floor)
  const grid = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), gridMat())
  grid.rotation.x = -Math.PI / 2
  grid.position.y = 0.003
  scene.add(grid)
  // warm pool of light under the gantry
  {
    const { ctx, tex } = canvasTexture(256, 256)
    const rg = ctx.createRadialGradient(128, 128, 0, 128, 128, 128)
    rg.addColorStop(0, 'rgba(242,194,48,0.55)')
    rg.addColorStop(1, 'rgba(242,194,48,0)')
    ctx.fillStyle = rg
    ctx.fillRect(0, 0, 256, 256)
    const pool = new THREE.Mesh(
      new THREE.PlaneGeometry(9, 9),
      new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.35 }),
    )
    pool.rotation.x = -Math.PI / 2
    pool.position.y = 0.006
    scene.add(pool)
  }

  /* ---------- materials ---------- */
  const steel = new THREE.MeshStandardMaterial({ color: 0x8a948f, metalness: 0.85, roughness: 0.32 })
  const darkSteel = new THREE.MeshStandardMaterial({ color: 0x2a312d, metalness: 0.7, roughness: 0.4 })
  const graphite = new THREE.MeshStandardMaterial({ color: C.graphite, metalness: 0.55, roughness: 0.3 })
  const wood = new THREE.MeshStandardMaterial({ map: woodTexture(), color: 0xd9b48a, roughness: 0.78, metalness: 0 })
  const glow = (c: THREE.Color | number, i = 3) =>
    new THREE.MeshStandardMaterial({ color: 0x000000, emissive: c, emissiveIntensity: i, toneMapped: false })

  /* ---------- conveyor ---------- */
  const BELT_Y = 0.86
  const BELT_LEN = 46
  const conveyor = new THREE.Group()
  scene.add(conveyor)
  const beltTex = (() => {
    const { ctx, tex } = canvasTexture(128, 128)
    ctx.fillStyle = '#121513'
    ctx.fillRect(0, 0, 128, 128)
    ctx.fillStyle = '#1d211e'
    ctx.fillRect(0, 0, 20, 128)
    ctx.fillStyle = 'rgba(255,255,255,0.03)'
    for (let i = 0; i < 300; i++) ctx.fillRect(Math.random() * 128, Math.random() * 128, 1, 1)
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping
    tex.repeat.set(BELT_LEN / 0.45, 1)
    return tex
  })()
  const belt = new THREE.Mesh(
    new THREE.BoxGeometry(BELT_LEN, 0.05, 1.28),
    new THREE.MeshStandardMaterial({ map: beltTex, roughness: 0.82, metalness: 0.05, color: 0xffffff }),
  )
  belt.position.y = BELT_Y - 0.025
  belt.receiveShadow = true
  conveyor.add(belt)
  for (const z of [-0.69, 0.69]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(BELT_LEN, 0.17, 0.07), darkSteel)
    rail.position.set(0, BELT_Y - 0.05, z)
    rail.castShadow = rail.receiveShadow = true
    conveyor.add(rail)
    const lip = new THREE.Mesh(new THREE.BoxGeometry(BELT_LEN, 0.02, 0.09), darkSteel)
    lip.position.set(0, BELT_Y + 0.04, z)
    conveyor.add(lip)
  }
  {
    const legGeo = new THREE.BoxGeometry(0.07, BELT_Y - 0.12, 0.07)
    const legs = new THREE.InstancedMesh(legGeo, darkSteel, 2 * 24)
    const braceGeo = new THREE.BoxGeometry(0.05, 0.05, 1.3)
    const braces = new THREE.InstancedMesh(braceGeo, darkSteel, 24)
    const m = new THREE.Matrix4()
    let n = 0
    for (let i = 0; i < 24; i++) {
      const x = -BELT_LEN / 2 + 1 + i * 1.95
      for (const z of [-0.62, 0.62]) {
        m.makeTranslation(x, (BELT_Y - 0.12) / 2, z)
        legs.setMatrixAt(n++, m)
      }
      m.makeTranslation(x, 0.25, 0)
      braces.setMatrixAt(i, m)
    }
    legs.castShadow = true
    conveyor.add(legs, braces)
    // roller caps along the rails
    const capGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.03, 16)
    capGeo.rotateX(Math.PI / 2)
    const caps = new THREE.InstancedMesh(capGeo, steel, 2 * 92)
    n = 0
    for (let i = 0; i < 92; i++) {
      const x = -BELT_LEN / 2 + 0.25 + i * 0.5
      for (const z of [-0.74, 0.74]) {
        m.makeTranslation(x, BELT_Y - 0.06, z)
        caps.setMatrixAt(n++, m)
      }
    }
    conveyor.add(caps)
  }

  /* ---------- crates ---------- */
  const N = 16
  const SPACING = 2.4
  const LOOP = N * SPACING
  const crateGeo = crateGeometry()
  const banGeo = bananaGeometry()
  const banMat = bananaMaterial()
  const holoGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(CRATE.W + 0.1, 0.62, CRATE.D + 0.1))

  interface Crate {
    group: THREE.Group
    bananas: THREE.InstancedMesh
    spots: THREE.InstancedBufferAttribute
    handOf: number[]
    holo: THREE.LineSegments
    holoMat: THREE.LineBasicMaterial
    label: THREE.Sprite
    labelCtx: CanvasRenderingContext2D
    labelTex: THREE.CanvasTexture
    plateCtx: CanvasRenderingContext2D
    plateTex: THREE.CanvasTexture
    k: number
    info: ReturnType<typeof crateInfo>
  }
  const crates: Crate[] = []
  const tmpColor = new THREE.Color()

  for (let i = 0; i < N; i++) {
    const group = new THREE.Group()
    const body = new THREE.Mesh(crateGeo, wood)
    body.castShadow = body.receiveShadow = true
    group.add(body)
    const fill = crateFillMatrices(i * 13.7)
    const bananas = new THREE.InstancedMesh(banGeo, banMat, fill.mats.length)
    fill.mats.forEach((mm, j) => bananas.setMatrixAt(j, mm))
    bananas.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(fill.mats.length * 3), 3)
    const spots = new THREE.InstancedBufferAttribute(new Float32Array(fill.mats.length), 1)
    bananas.geometry = banGeo.clone()
    bananas.geometry.setAttribute('aSpots', spots)
    bananas.castShadow = true
    bananas.receiveShadow = true
    group.add(bananas)

    // stencilled ID plate
    const plate = canvasTexture(256, 96)
    const plateMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(0.34, 0.075),
      new THREE.MeshStandardMaterial({ map: plate.tex, transparent: true, roughness: 0.9 }),
    )
    plateMesh.position.set(0.1, 0.175, CRATE.D / 2 + 0.003)
    group.add(plateMesh)

    const holoMat = new THREE.LineBasicMaterial({ color: C.mint, transparent: true, opacity: 0, toneMapped: false })
    const holo = new THREE.LineSegments(holoGeo, holoMat)
    holo.position.y = 0.27
    group.add(holo)

    const lab = canvasTexture(512, 136)
    const label = new THREE.Sprite(new THREE.SpriteMaterial({ map: lab.tex, transparent: true, opacity: 0, depthWrite: false }))
    label.scale.set(1.15, 1.15 * (136 / 512), 1)
    label.position.y = 0.92
    label.renderOrder = 10
    group.add(label)

    scene.add(group)
    crates.push({
      group, bananas, spots, handOf: fill.handOf, holo, holoMat, label,
      labelCtx: lab.ctx, labelTex: lab.tex, plateCtx: plate.ctx, plateTex: plate.tex,
      k: Number.NaN, info: crateInfo(0),
    })
  }

  const applyCrate = (c: Crate, k: number) => {
    c.k = k
    c.info = crateInfo(k)
    const info = c.info
    const n = c.bananas.count
    for (let j = 0; j < n; j++) {
      let st: number = info.stage
      if (info.mixed && hash(k * 7 + c.handOf[j] * 3.3) < 0.35) st = 3
      const base = STAGES[st]
      tmpColor.set(base.color)
      const v = hash(k * 11 + j * 0.37)
      tmpColor.offsetHSL((v - 0.5) * 0.025, 0, (v - 0.5) * 0.06)
      tmpColor.convertSRGBToLinear()
      c.bananas.instanceColor!.setXYZ(j, tmpColor.r, tmpColor.g, tmpColor.b)
      c.spots.setX(j, base.spots * (0.75 + v * 0.5))
    }
    c.bananas.instanceColor!.needsUpdate = true
    c.spots.needsUpdate = true
    drawLabel(c.labelCtx, 512, 136, info)
    c.labelTex.needsUpdate = true
    c.holoMat.color.copy(info.flag ? C.red : C.mint)
    // plate
    const p = c.plateCtx
    p.clearRect(0, 0, 256, 96)
    p.fillStyle = 'rgba(30,20,10,0.78)'
    p.font = `700 46px ${FONT_MONO}`
    p.fillText(info.id, 12, 64)
    c.plateTex.needsUpdate = true
  }

  /* ---------- scanner gantry ---------- */
  const gantry = new THREE.Group()
  scene.add(gantry)
  const pillarGeo = new RoundedBoxGeometry(0.24, 2.35, 0.3, 4, 0.05)
  for (const z of [-1.0, 1.0]) {
    const p = new THREE.Mesh(pillarGeo, graphite)
    p.position.set(0, 2.35 / 2, z)
    p.castShadow = true
    gantry.add(p)
    // inner light-curtain emitters
    const dots = new THREE.InstancedMesh(new THREE.SphereGeometry(0.009, 8, 8), glow(C.mint, 2.2), 14)
    for (let i = 0; i < 14; i++) dots.setMatrixAt(i, new THREE.Matrix4().makeTranslation(0, 0.98 + i * 0.075, z * 0.85))
    gantry.add(dots)
    const base = new THREE.Mesh(new RoundedBoxGeometry(0.5, 0.06, 0.5, 2, 0.02), darkSteel)
    base.position.set(0, 0.03, z)
    gantry.add(base)
  }
  const beam = new THREE.Mesh(new RoundedBoxGeometry(0.52, 0.34, 2.34, 4, 0.06), graphite)
  beam.position.set(0, 2.42, 0)
  beam.castShadow = true
  gantry.add(beam)
  for (const x of [0.262, -0.262]) {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.02, 2.0), glow(C.gold, 1.6))
    strip.position.set(x, 2.33, 0)
    gantry.add(strip)
  }
  // wordmark plate
  {
    const { ctx, tex } = canvasTexture(512, 64)
    ctx.font = `700 40px ${FONT_MONO}`
    ctx.fillStyle = 'rgba(236,244,238,0.85)'
    ctx.fillText('RIPEVISION · SCAN-01', 20, 46)
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.11), new THREE.MeshBasicMaterial({ map: tex, transparent: true }))
    m.position.set(0.263, 2.47, 0.35)
    m.rotation.y = Math.PI / 2
    gantry.add(m)
  }
  const head = new THREE.Mesh(new RoundedBoxGeometry(0.44, 0.13, 0.95, 3, 0.04), darkSteel)
  head.position.set(0, 2.19, 0)
  gantry.add(head)
  // ESP32-CAM style lens module
  const lens = new THREE.Group()
  lens.position.set(0, 2.1, -0.2)
  gantry.add(lens)
  {
    const pcb = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.012, 0.26), new THREE.MeshStandardMaterial({ color: 0x0f3d24, roughness: 0.5, metalness: 0.2 }))
    lens.add(pcb)
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.08, 32), new THREE.MeshStandardMaterial({ color: 0x0b0b0b, roughness: 0.25, metalness: 0.6 }))
    barrel.position.y = -0.045
    lens.add(barrel)
    const glass = new THREE.Mesh(
      new THREE.SphereGeometry(0.048, 32, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2),
      new THREE.MeshPhysicalMaterial({ color: 0x101820, roughness: 0.04, metalness: 0.2, clearcoat: 1, envMapIntensity: 2.5 }),
    )
    glass.position.y = -0.085
    lens.add(glass)
  }
  const lensRingMat = glow(C.mint, 3)
  const lensRing = new THREE.Mesh(new THREE.TorusGeometry(0.074, 0.007, 12, 48), lensRingMat)
  lensRing.rotation.x = Math.PI / 2
  lensRing.position.y = -0.088
  lens.add(lensRing)
  const flashMat = glow(0xffffff, 0)
  const flash = new THREE.Mesh(new THREE.CircleGeometry(0.018, 16), flashMat)
  flash.rotation.x = Math.PI / 2
  flash.position.set(0.075, -0.012, 0.09)
  lens.add(flash)
  const flashLight = new THREE.PointLight(0xe8fff6, 0, 3.5, 2)
  flashLight.position.set(0, 1.9, -0.2)
  gantry.add(flashLight)
  // Ethylene (MQ-style) sensor
  const sensor = new THREE.Group()
  sensor.position.set(0, 2.1, 0.24)
  gantry.add(sensor)
  {
    const can = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.075, 32, 1, true), steel)
    can.position.y = -0.045
    sensor.add(can)
    const mesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.066, 0.066, 0.076, 24, 6, true),
      new THREE.MeshBasicMaterial({ color: 0x222222, wireframe: true, transparent: true, opacity: 0.6 }),
    )
    mesh.position.y = -0.045
    sensor.add(mesh)
    const cap = new THREE.Mesh(new THREE.CircleGeometry(0.063, 32), new THREE.MeshStandardMaterial({ color: 0x333333, metalness: 0.6, roughness: 0.5 }))
    cap.rotation.x = Math.PI / 2
    cap.position.y = -0.083
    sensor.add(cap)
  }
  const sensorRingMat = glow(C.amber, 2.5)
  const sensorRing = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.006, 12, 48), sensorRingMat)
  sensorRing.rotation.x = Math.PI / 2
  sensorRing.position.y = -0.005
  sensor.add(sensorRing)
  // status beacon
  const beaconMat = glow(C.mint, 3)
  const beacon = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.12, 24), beaconMat)
  beacon.position.set(0, 2.65, 0.95)
  gantry.add(beacon)
  const beaconLight = new THREE.PointLight(0x7cf2c4, 0.6, 3, 2)
  beaconLight.position.set(0, 2.75, 0.95)
  gantry.add(beaconLight)

  // scan beam
  const beamM = beamMat()
  const scanBeam = new THREE.Mesh(new THREE.PlaneGeometry(1.26, 1.18), beamM)
  scanBeam.rotation.y = Math.PI / 2
  scanBeam.position.set(0, BELT_Y + 1.18 / 2 + 0.02, 0)
  gantry.add(scanBeam)
  const laserMat = glow(C.mint, 6)
  const laser = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.01, 1.26), laserMat)
  gantry.add(laser)

  /* ---------- ethylene particles ---------- */
  const GAS = mobile ? 160 : 280
  const gasGeo = new THREE.BufferGeometry()
  const gasPos = new Float32Array(GAS * 3)
  const gasA = new Float32Array(GAS)
  const gasSeed = Array.from({ length: GAS }, (_, i) => [hash(i * 1.1), hash(i * 2.3), hash(i * 3.7)])
  gasGeo.setAttribute('position', new THREE.BufferAttribute(gasPos, 3))
  gasGeo.setAttribute('aA', new THREE.BufferAttribute(gasA, 1))
  const gasMat = pointsMat(new THREE.Color('#FFA24C'), 3.2)
  const gas = new THREE.Points(gasGeo, gasMat)
  gas.frustumCulled = false
  scene.add(gas)

  /* ---------- data stream + dashboard ---------- */
  const PANEL_POS = new THREE.Vector3(2.9, 3.85, -2.6)
  const streamCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 2.6, 0),
    new THREE.Vector3(0.4, 3.3, -0.4),
    new THREE.Vector3(1.4, 3.9, -1.3),
    PANEL_POS.clone().add(new THREE.Vector3(-1.25, -0.2, 0.2)),
  ])
  const LUT = streamCurve.getSpacedPoints(256)
  const DATA = mobile ? 180 : 320
  const dataGeo = new THREE.BufferGeometry()
  const dataPos = new Float32Array(DATA * 3)
  const dataA = new Float32Array(DATA)
  dataGeo.setAttribute('position', new THREE.BufferAttribute(dataPos, 3))
  dataGeo.setAttribute('aA', new THREE.BufferAttribute(dataA, 1))
  const dataMat = pointsMat(C.mint.clone(), 2.4)
  const data = new THREE.Points(dataGeo, dataMat)
  data.frustumCulled = false
  scene.add(data)
  const tube = new THREE.Mesh(
    new THREE.TubeGeometry(streamCurve, 80, 0.006, 6, false),
    new THREE.MeshBasicMaterial({ color: C.mint, transparent: true, opacity: 0.25, toneMapped: false, blending: THREE.AdditiveBlending, depthWrite: false }),
  )
  scene.add(tube)

  const dash = canvasTexture(1024, 600)
  const panel = new THREE.Mesh(
    new THREE.PlaneGeometry(2.7, 2.7 * (600 / 1024)),
    new THREE.MeshBasicMaterial({ map: dash.tex, transparent: true, toneMapped: false, depthWrite: false, side: THREE.DoubleSide }),
  )
  panel.position.copy(PANEL_POS)
  panel.lookAt(new THREE.Vector3(7.5, 4.0, 5.5))
  scene.add(panel)
  const panelMat = panel.material as THREE.MeshBasicMaterial

  /* ---------- background: pallet stacks + ceiling lights ---------- */
  {
    // pallet stacks of empty crates, deep in the warehouse
    const stackMat = new THREE.MeshStandardMaterial({ map: wood.map, color: 0x7a5f45, roughness: 0.9 })
    const stacks = new THREE.InstancedMesh(crateGeo, stackMat, 160)
    const m = new THREE.Matrix4()
    const sc = new THREE.Vector3(1.15, 1.15, 1.15)
    const q = new THREE.Quaternion()
    const v = new THREE.Vector3()
    let n = 0
    for (const row of [-8.5, -11.5]) {
      for (let i = 0; i < 14; i++) {
        const bx = -22 + i * 3.4 + (row < -10 ? 1.2 : 0)
        const h = 2 + Math.floor(hash(i * 3 + row) * 4)
        for (let k = 0; k < h; k++) for (let c = 0; c < 2; c++) {
          if (n >= 160) break
          v.set(bx + c * 1.06, k * 0.4 * 1.15, row + (hash(i + k * 7 + c) - 0.5) * 0.08)
          q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), (hash(i * 9 + k + c) - 0.5) * 0.06)
          m.compose(v, q, sc)
          stacks.setMatrixAt(n++, m)
        }
      }
    }
    stacks.count = n
    stacks.castShadow = false
    stacks.receiveShadow = true
    scene.add(stacks)
    const lampMat = glow(0xfff1d6, 2.2)
    for (let i = 0; i < 8; i++) {
      const lamp = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.04, 0.12), lampMat)
      lamp.position.set(-16 + i * 4.6, 8, -1.5 + (i % 2) * 3)
      scene.add(lamp)
    }
  }

  /* ---------- camera rail ---------- */
  const rail = new CameraRail([
    { p: 0.0, pos: [-7.8, 3.4, 8.6], tgt: [0.6, 1.25, 0] },
    { p: 0.16, pos: [-4.2, 2.3, 4.9], tgt: [0, 1.45, 0] },
    { p: 0.3, pos: [2.1, 1.3, 3.0], tgt: [-0.1, 1.75, -0.05] },
    { p: 0.47, pos: [3.9, 2.1, 3.1], tgt: [1.9, 1.15, 0] },
    { p: 0.64, pos: [-1.35, 1.5, -2.35], tgt: [0, 1.75, 0.15] },
    { p: 0.82, pos: [7.2, 4.4, 5.6], tgt: [1.9, 2.9, -1.6] },
    { p: 1.0, pos: [10.5, 8.5, 10.5], tgt: [1.6, 1.3, -0.4] },
  ])
  const camPos = new THREE.Vector3()
  const camTgt = new THREE.Vector3()
  const tmpV = new THREE.Vector3()

  /* ---------- per-frame ---------- */
  let lastScanned = -1
  let lastStatT = 0
  let lastDashT = 0
  const history: number[] = []
  let lastHistK = -1
  const SCANNED_BASE = 1240

  stage.onFrame = ({ t, dt, p, pointer }) => {
    // chapter weights
    const cCapture = windowed(p, 0.12, 0.2, 0.34, 0.4)
    const cAssess = windowed(p, 0.34, 0.42, 0.52, 0.58)
    const cSense = windowed(p, 0.53, 0.6, 0.7, 0.76)
    const cSend = windowed(p, 0.71, 0.78, 0.92, 0.98)

    // belt travel: gentle idle creep + scroll-scrubbed travel
    const off = 3.1 + t * 0.22 + p * 30
    beltTex.offset.x = -(off / 0.45) % 1

    // crates
    let nearest: Crate | null = null
    let nearestX = 99
    for (let i = 0; i < N; i++) {
      const c = crates[i]
      const w = i * SPACING + off
      const cycle = Math.floor(w / LOOP)
      const x = w - cycle * LOOP - LOOP / 2
      const k = cycle * N + N / 2 - i
      if (k !== c.k) applyCrate(c, k)
      const endFade = smooth((LOOP / 2 - Math.abs(x)) / 1.6)
      c.group.position.set(x, BELT_Y, 0)
      c.group.scale.setScalar(Math.max(0.001, endFade))
      if (Math.abs(x) < Math.abs(nearestX)) {
        nearestX = x
        nearest = c
      }
      // hologram + label after the crate clears the scanner
      const scanning = 1 - smooth(Math.abs(x) / 0.55)
      const after = smooth((x - 0.7) / 0.6) * (1 - smooth((x - 6.5) / 2.5))
      const vis = Math.max(scanning * 0.9, after)
      c.holoMat.opacity = vis * (0.55 + 0.45 * Math.sin(t * 8 + i) * scanning + 0.2)
      c.holoMat.color.copy(scanning > after ? C.mint : c.info.flag ? C.red : C.mint)
      c.holo.visible = vis > 0.01
      const lm = c.label.material as THREE.SpriteMaterial
      lm.opacity = after * (0.85 + cAssess * 0.15)
      c.label.visible = lm.opacity > 0.01
      c.label.position.y = 0.92 + (1 - after) * 0.2 + Math.sin(t * 1.6 + i) * 0.015
    }

    // scanner response to the crate under it
    const presence = nearest ? 1 - smooth(Math.abs(nearestX) / 0.7) : 0
    const info = nearest?.info
    const flagNow = !!info?.flag && nearestX > 0 && nearestX < 2.5
    beamM.uniforms.uTime.value = t
    beamM.uniforms.uI.value = 0.22 + presence * 0.55 + cCapture * 0.25
    beamM.uniforms.uColor.value.copy(C.mint)
    laser.position.set(Math.sin(t * 2.4) * 0.28 * presence, BELT_Y + 0.02 + presence * 0.33, 0)
    laserMat.emissiveIntensity = 1.5 + presence * 3.5
    const shutter = Math.exp(-Math.pow(nearestX / 0.06, 2))
    flashMat.emissiveIntensity = shutter * 12 + cCapture * Math.max(0, Math.sin(t * 9)) * 4
    flashLight.intensity = shutter * 6
    lensRingMat.emissiveIntensity = 2 + presence * 3 + cCapture * 3
    sensorRingMat.emissiveIntensity = 1.5 + cSense * 5 + presence * (info ? info.ppm : 0) * 0.8
    const beaconCol = flagNow ? C.red : C.mint
    beaconMat.emissive.copy(beaconCol)
    beaconMat.emissiveIntensity = flagNow ? 3 + Math.max(0, Math.sin(t * 10)) * 6 : 2.5
    beaconLight.color.copy(beaconCol)
    beaconLight.intensity = flagNow ? 1.5 + Math.sin(t * 10) : 0.5

    // ethylene particles rise from the crate under the scanner into the sensor
    const gasStrength = clamp(presence * (info ? 0.25 + info.ppm / 4 : 0) + cSense * 0.9, 0, 1.4)
    gasMat.uniforms.uI.value = gasStrength
    const src = tmpV.set(nearestX * 0.4, BELT_Y + 0.33, 0)
    for (let i = 0; i < GAS; i++) {
      const [a, b, s] = gasSeed[i]
      const f = (a + t * (0.18 + s * 0.2)) % 1
      const ang = b * Math.PI * 2 + t * (0.6 + s) + f * 5
      const rad = (1 - f) * (0.28 + s * 0.2)
      const y = lerp(src.y, 2.0, Math.pow(f, 0.9))
      const z = lerp(src.z + (b - 0.5) * 0.4, 0.24, f * f)
      gasPos[i * 3] = lerp(src.x + (a - 0.5) * 0.6, 0, f * f) + Math.cos(ang) * rad * 0.3
      gasPos[i * 3 + 1] = y
      gasPos[i * 3 + 2] = z + Math.sin(ang) * rad * 0.3
      gasA[i] = Math.sin(f * Math.PI) * 0.8
    }
    gasGeo.attributes.position.needsUpdate = true
    gasGeo.attributes.aA.needsUpdate = true

    // scan ordinal → stats
    const kNow = Math.floor(off / SPACING) // crate k crosses the scanner when off = k·SPACING
    const scanned = SCANNED_BASE + kNow
    const recent: ReturnType<typeof crateInfo>[] = []
    let flagged = 0
    let ripeSum = 0
    for (let j = 9; j >= 0; j--) {
      const ci = crateInfo(kNow - j)
      recent.push(ci)
    }
    for (let j = 0; j < 40; j++) {
      const ci = crateInfo(kNow - j)
      if (ci.flag) flagged++
      ripeSum += [22, 55, 86, 97][ci.stage]
    }
    const pulse = Math.exp(-Math.pow((off % SPACING) / 0.5, 2))

    // data stream
    const dataI = 0.35 + cSend * 1.1 + pulse * 0.6
    dataMat.uniforms.uI.value = dataI
    for (let i = 0; i < DATA; i++) {
      const s = hash(i * 7.31)
      const f = (s + t * (0.16 + hash(i * 2.2) * 0.1) * (1 + cSend)) % 1
      const pt = LUT[Math.floor(f * 255)]
      dataPos[i * 3] = pt.x + (hash(i * 5.5) - 0.5) * 0.08
      dataPos[i * 3 + 1] = pt.y + (hash(i * 6.6) - 0.5) * 0.08
      dataPos[i * 3 + 2] = pt.z + (hash(i * 8.8) - 0.5) * 0.08
      dataA[i] = Math.sin(f * Math.PI) * (0.5 + hash(i) * 0.5)
    }
    dataGeo.attributes.position.needsUpdate = true
    dataGeo.attributes.aA.needsUpdate = true
    ;(tube.material as THREE.MeshBasicMaterial).opacity = 0.12 + cSend * 0.35
    panelMat.opacity = 0.55 + cSend * 0.45
    panel.position.y = PANEL_POS.y + Math.sin(t * 0.8) * 0.05

    if (kNow !== lastHistK) {
      for (let k = lastHistK < 0 ? kNow - 30 : lastHistK + 1; k <= kNow; k++) history.push(crateInfo(k).ppm)
      while (history.length > 32) history.shift()
      lastHistK = kNow
    }
    if (scanned !== lastScanned || t - lastDashT > 0.5) {
      lastDashT = t
      drawDashboard(dash.ctx, 1024, 600, {
        scanned,
        flagged,
        avgRipe: ripeSum / 40,
        ppm: info ? info.ppm * (0.6 + presence * 0.4) : 0.4,
        history,
        recent,
        blink: Math.floor(t * 2) % 2 === 0,
      })
      dash.tex.needsUpdate = true
      lastScanned = scanned
    }

    if (onStats && t - lastStatT > 0.15) {
      lastStatT = t
      onStats({ scanned, flagged, ppm: info ? info.ppm : 0, current: presence > 0.3 && info ? info : null })
    }

    // camera
    rail.sample(p, camPos, camTgt)
    const aspect = camera.aspect
    if (aspect < 1.1) {
      // portrait: pull back along the view ray so the gantry stays framed
      tmpV.subVectors(camPos, camTgt).multiplyScalar(1 + (1.1 - aspect) * 1.7)
      camTgt.y -= (1.1 - aspect) * 0.6
      camPos.copy(camTgt).add(tmpV)
    }
    const par = 1 - smooth((p - 0.05) / 0.2) * 0.6
    camPos.x += pointer.x * 0.35 * par
    camPos.y += -pointer.y * 0.18 * par
    camPos.y += Math.sin(t * 0.4) * 0.03
    camera.position.copy(camPos)
    camera.lookAt(camTgt)
    void dt
  }

  return {
    setProgress: (p: number) => stage.setProgress(p),
    snap: (p: number) => stage.snap(p),
    dispose: () => stage.dispose(),
  }
}
