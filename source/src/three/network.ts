import * as THREE from 'three'
import { Stage, isMobile } from './engine'

/* =====================================================================
   "Where we work": a tilted 3D schematic of Maharashtra with Pune as the
   hub. Solid arcs = connected today, dashed arcs = being explored.
   ===================================================================== */

export interface Place {
  key: string
  name: string
  note: string
  lat: number
  lon: number
  kind: 'hub' | 'live' | 'next'
  side?: 'top' | 'right' | 'left' | 'bottom'
}

// Rough state outline (lon, lat) — schematic, not survey-accurate.
const OUTLINE: [number, number][] = [
  [72.7, 20.2], [72.8, 19.6], [72.85, 19.0], [73.0, 18.3], [73.15, 17.6], [73.3, 17.0], [73.5, 16.3], [73.7, 15.8],
  [74.2, 15.75], [74.4, 16.2], [74.8, 16.55], [75.4, 16.75], [76.0, 17.1], [76.6, 17.3], [77.3, 17.6], [77.5, 18.3],
  [77.9, 18.9], [78.4, 19.3], [79.2, 19.2], [79.9, 18.7], [80.5, 19.0], [80.7, 19.8], [80.9, 20.6], [80.6, 21.3],
  [80.2, 21.65], [79.4, 21.6], [78.6, 21.55], [77.8, 21.45], [76.9, 21.5], [76.2, 21.3], [75.4, 21.6], [74.6, 21.95],
  [74.0, 22.0], [73.7, 21.6], [73.4, 21.0], [73.0, 20.5],
]

const C_LON = 76.6
const C_LAT = 18.9
const toXZ = (lon: number, lat: number) => new THREE.Vector3((lon - C_LON) * 0.95, 0, -(lat - C_LAT))

const ARC_VERT = /* glsl */ `
  varying vec2 vUv;
  void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`
const ARC_FRAG = /* glsl */ `
  uniform float uTime; uniform float uDashed; uniform vec3 uColor; uniform float uLen; uniform float uSeed;
  varying vec2 vUv;
  void main(){
    float x = vUv.x;
    float base;
    if (uDashed > 0.5) {
      base = step(0.45, fract(x * uLen * 6.0 - uTime * 0.6)) * 0.55;
    } else {
      base = 0.38;
      float head = fract(uTime * 0.28 + uSeed);
      float d = x - head;
      base += smoothstep(0.18, 0.0, abs(d)) * 1.3 * step(d, 0.0) + smoothstep(0.02, 0.0, abs(d)) * 1.2;
    }
    float ends = smoothstep(0.0, 0.04, x) * smoothstep(1.0, 0.96, x);
    gl_FragColor = vec4(uColor * (0.6 + base), base * ends);
  }`

export function createNetwork(
  canvas: HTMLCanvasElement,
  places: Place[],
  onLabels: (pts: { key: string; x: number; y: number; vis: boolean }[]) => void,
) {
  const mobile = isMobile()
  const stage = new Stage(canvas, { bloom: { strength: 0.75, radius: 0.55, threshold: 0.55 }, fov: 34, exposure: 1.0 })
  stage.damping = 3
  const { scene, camera } = stage
  scene.background = new THREE.Color('#0F1A14')
  scene.fog = new THREE.Fog('#0F1A14', 14, 26)

  scene.add(new THREE.HemisphereLight(0xdfeee4, 0x0a120e, 1.2))
  const key = new THREE.DirectionalLight(0xfff2dc, 1.6)
  key.position.set(-4, 8, 6)
  scene.add(key)

  /* ---- state slab ---- */
  const shape = new THREE.Shape(OUTLINE.map(([lon, lat]) => {
    const v = toXZ(lon, lat)
    return new THREE.Vector2(v.x, -v.z)
  }))
  const slabGeo = new THREE.ExtrudeGeometry(shape, { depth: 0.16, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 3 })
  slabGeo.rotateX(-Math.PI / 2)
  const slab = new THREE.Mesh(slabGeo, [
    new THREE.MeshStandardMaterial({ color: '#1F3B2C', roughness: 0.85 }),
    new THREE.MeshStandardMaterial({ color: '#142A1F', roughness: 0.9 }),
  ])
  slab.position.y = -0.16
  scene.add(slab)

  // glowing coastline / border
  const edgePts = OUTLINE.map(([lon, lat]) => toXZ(lon, lat).setY(0.035))
  edgePts.push(edgePts[0].clone())
  const edge = new THREE.Line(new THREE.BufferGeometry().setFromPoints(edgePts), new THREE.LineBasicMaterial({ color: '#8FD19E', transparent: true, opacity: 0.55 }))
  scene.add(edge)

  // dot grid inside the state
  const poly = OUTLINE.map(([lon, lat]) => toXZ(lon, lat))
  const inside = (x: number, z: number) => {
    let c = false
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const a = poly[i], b = poly[j]
      if ((a.z > z) !== (b.z > z) && x < ((b.x - a.x) * (z - a.z)) / (b.z - a.z) + a.x) c = !c
    }
    return c
  }
  const dots: number[] = []
  const step = mobile ? 0.2 : 0.15
  for (let x = -4.2; x <= 4.2; x += step) for (let z = -3.4; z <= 3.4; z += step) if (inside(x, z)) dots.push(x, 0.02, z)
  const dotGeo = new THREE.BufferGeometry()
  dotGeo.setAttribute('position', new THREE.Float32BufferAttribute(dots, 3))
  scene.add(new THREE.Points(dotGeo, new THREE.PointsMaterial({ color: '#6FA383', size: 0.028, transparent: true, opacity: 0.55, depthWrite: false })))

  // sea glow on the west
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    vertexShader: `varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.0); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: `varying vec3 vW; void main(){ float a = smoothstep(-1.0, -7.0, vW.x) * 0.12; float r = 1.0 - smoothstep(4.0, 13.0, length(vW.xz)); gl_FragColor = vec4(0.17, 0.39, 0.44, a * r); }`,
  }))
  sea.rotation.x = -Math.PI / 2
  sea.position.y = -0.2
  scene.add(sea)

  /* ---- places ---- */
  const hub = places.find((p) => p.kind === 'hub')!
  const hubPos = toXZ(hub.lon, hub.lat)
  const YELLOW = new THREE.Color('#E2B93B')
  const MINT = new THREE.Color('#8FD19E')
  const pulses: { mesh: THREE.Mesh; mat: THREE.MeshBasicMaterial; t0: number; speed: number; max: number }[] = []
  const anchors: { key: string; pos: THREE.Vector3 }[] = []

  for (const p of places) {
    const pos = toXZ(p.lon, p.lat)
    const isHub = p.kind === 'hub'
    const col = isHub ? YELLOW : p.kind === 'live' ? MINT : new THREE.Color('#C9D6CC')
    const r = isHub ? 0.11 : 0.065
    const dot = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16), new THREE.MeshBasicMaterial({ color: col.clone().multiplyScalar(isHub ? 1.6 : 1.25) }))
    dot.position.copy(pos).setY(r * 0.7)
    scene.add(dot)
    // pillar
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, isHub ? 0.5 : 0.28, 6), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.5 }))
    pillar.position.copy(pos).setY((isHub ? 0.5 : 0.28) / 2)
    if (p.kind !== 'next') scene.add(pillar)
    // pulse rings
    const rings = isHub ? 3 : p.kind === 'live' ? 2 : 1
    for (let i = 0; i < rings; i++) {
      const mat = new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false })
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.9, 1, 48), mat)
      ring.rotation.x = -Math.PI / 2
      ring.position.copy(pos).setY(0.03)
      scene.add(ring)
      pulses.push({ mesh: ring, mat, t0: i / rings, speed: isHub ? 0.45 : 0.32, max: isHub ? 0.75 : 0.42 })
    }
    anchors.push({ key: p.key, pos: pos.clone().setY(isHub ? 0.12 : 0.08) })
  }

  /* ---- arcs ---- */
  const arcMats: THREE.ShaderMaterial[] = []
  places.filter((p) => p.kind !== 'hub').forEach((p, i) => {
    const end = toXZ(p.lon, p.lat)
    const start = hubPos.clone()
    const dist = start.distanceTo(end)
    const mid = start.clone().lerp(end, 0.5).setY(0.35 + dist * 0.28)
    const curve = new THREE.QuadraticBezierCurve3(start.setY(0.06), mid, end.setY(0.06))
    const mat = new THREE.ShaderMaterial({
      vertexShader: ARC_VERT,
      fragmentShader: ARC_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uDashed: { value: p.kind === 'next' ? 1 : 0 },
        uColor: { value: (p.kind === 'next' ? new THREE.Color('#C9D6CC') : MINT).clone() },
        uLen: { value: dist },
        uSeed: { value: i * 0.27 },
      },
    })
    arcMats.push(mat)
    scene.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 64, p.kind === 'next' ? 0.012 : 0.018, 6, false), mat))
  })

  /* ---- camera + loop ---- */
  // frame the cities, not the whole state
  const box = new THREE.Box3()
  for (const p of places) box.expandByPoint(toXZ(p.lon, p.lat))
  const tgt = box.getCenter(new THREE.Vector3()).add(new THREE.Vector3(0, 0, 0.25))
  const size = box.getSize(new THREE.Vector3())
  const proj = new THREE.Vector3()
  let lastSig = ''
  stage.onFrame = ({ t, p, pointer }) => {
    for (const m of arcMats) m.uniforms.uTime.value = t
    for (const ps of pulses) {
      const k = (t * ps.speed + ps.t0) % 1
      const s = 0.05 + k * ps.max
      ps.mesh.scale.setScalar(s)
      ps.mat.opacity = (1 - k) * 0.55
    }
    const tanV = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
    const halfW = size.x / 2 + (camera.aspect < 1 ? 2.3 : 1.5)
    const halfH = (size.z / 2 + 0.9) * 0.82
    const dist = Math.max(halfH / tanV, halfW / (tanV * camera.aspect))
    const az = -0.32 + (p - 0.5) * 0.35 + pointer.x * 0.1 + Math.sin(t * 0.15) * 0.03
    const el = 0.92 - (p - 0.5) * 0.12 - pointer.y * 0.05
    camera.position.set(tgt.x + Math.sin(az) * Math.cos(el) * dist, Math.sin(el) * dist, tgt.z + Math.cos(az) * Math.cos(el) * dist)
    camera.lookAt(tgt)
    camera.updateMatrixWorld()
    const pts = anchors.map((a) => {
      proj.copy(a.pos).project(camera)
      return { key: a.key, x: (proj.x * 0.5 + 0.5) * 100, y: (-proj.y * 0.5 + 0.5) * 100, vis: proj.z < 1 }
    })
    const sig = pts.map((q) => q.x.toFixed(2) + q.y.toFixed(2)).join()
    if (sig !== lastSig) { lastSig = sig; onLabels(pts) }
  }

  return {
    setProgress: (v: number) => stage.setProgress(v),
    snap: (v: number) => stage.snap(v),
    dispose: () => stage.dispose(),
  }
}
