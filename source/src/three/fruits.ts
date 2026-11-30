import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { clamp, lerp, smooth, hash, canvasTexture } from './engine'

/* =====================================================================
   Procedural fruit + crate geometry shared by the hero and the fruit carousel.
   Everything is built in code — no model files to download.
   ===================================================================== */

/** One banana finger: a 7-sided tapered, bent cylinder (bananas have ridges). Stem end at origin. */
export function bananaGeometry(L = 0.2, r = 0.024) {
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
    let cr = 1, cg = 1, cb = 1
    if (t < 0.12) { cr = 0.55; cg = 0.62; cb = 0.32 }
    if (t > 0.955) { cr = cg = cb = 0.2 }
    colors[i * 3] = cr
    colors[i * 3 + 1] = cg
    colors[i * 3 + 2] = cb
  }
  g.setAttribute('color', new THREE.BufferAttribute(colors, 3))
  g.computeVertexNormals()
  const stemY = R * Math.sin(-0.5 * bend)
  const stemX = R * Math.cos(-0.5 * bend) - R
  g.translate(-stemX, -stemY, 0)
  return g
}

/** A hand of bananas (5 fingers fanned off a crown), sized ~1 unit tall. */
export function bananaHand() {
  const g = new THREE.Group()
  const finger = bananaGeometry(1.0, 0.12)
  const mat = new THREE.MeshPhysicalMaterial({ color: '#F3CB3A', vertexColors: true, roughness: 0.5, clearcoat: 0.25, clearcoatRoughness: 0.6, sheen: 0.3 })
  for (let f = 0; f < 5; f++) {
    const m = new THREE.Mesh(finger, mat)
    const k = f - 2
    m.rotation.set(k * 0.16, 0, -0.55 - Math.abs(k) * 0.05)
    m.position.set(0, -Math.abs(k) * 0.015, k * 0.17)
    m.castShadow = true
    g.add(m)
  }
  const crown = new THREE.Mesh(
    new THREE.CylinderGeometry(0.035, 0.06, 0.2, 10),
    new THREE.MeshStandardMaterial({ color: '#6E7F3A', roughness: 0.8 }),
  )
  crown.rotation.z = 0.5
  crown.position.set(-0.05, 0.06, 0)
  g.add(crown)
  return g
}

/** Tomato: lobed, slightly flattened sphere with a 5-leaf calyx. ~1 unit wide. */
export function tomato(color = '#E2483A') {
  const g = new THREE.Group()
  const geo = new THREE.SphereGeometry(0.5, 64, 40)
  const p = geo.attributes.position
  const v = new THREE.Vector3()
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i)
    const phi = Math.atan2(v.z, v.x)
    const up = v.y / 0.5 // -1..1
    const side = Math.sqrt(Math.max(0, 1 - up * up))
    const lobe = 1 + 0.045 * Math.cos(phi * 5) * side * (0.6 + up * 0.4)
    v.x *= lobe
    v.z *= lobe
    v.y *= 0.8
    v.y -= 0.09 * Math.exp(-Math.pow((1 - up) * 3.2, 2)) // shoulder dimple at the stem
    p.setXYZ(i, v.x, v.y, v.z)
  }
  geo.computeVertexNormals()
  const body = new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ color, roughness: 0.28, clearcoat: 0.8, clearcoatRoughness: 0.18 }))
  body.castShadow = true
  g.add(body)
  const leafMat = new THREE.MeshStandardMaterial({ color: '#3C8A3E', roughness: 0.7, side: THREE.DoubleSide })
  const leafGeo = new THREE.SphereGeometry(1, 12, 6)
  leafGeo.scale(0.2, 0.018, 0.045)
  leafGeo.translate(0.17, 0, 0)
  for (let i = 0; i < 5; i++) {
    const l = new THREE.Mesh(leafGeo, leafMat)
    l.rotation.set(0, (i / 5) * Math.PI * 2 + 0.3, -0.35)
    l.position.y = 0.33
    g.add(l)
  }
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.03, 0.12, 8), leafMat)
  stem.position.y = 0.39
  stem.rotation.z = 0.2
  g.add(stem)
  return g
}

/** Papaya: lathe-turned pear shape, green→orange skin with streaks. ~1.6 units long. */
export function papaya() {
  const g = new THREE.Group()
  const pts: THREE.Vector2[] = []
  const N = 40
  for (let i = 0; i <= N; i++) {
    const t = i / N // 0 bottom (blossom end) → 1 top (stem)
    const r = 0.47 * Math.pow(Math.sin(Math.PI * Math.min(1, t * 0.92 + 0.04)), 0.7) * (1.05 - t * 0.38) + 0.015
    pts.push(new THREE.Vector2(r, t * 1.6 - 0.8))
  }
  const geo = new THREE.LatheGeometry(pts, 72)
  const p = geo.attributes.position
  const col = new Float32Array(p.count * 3)
  const green = new THREE.Color('#5E9A3A')
  const yellow = new THREE.Color('#F4B23C')
  const orange = new THREE.Color('#EE8A2E')
  const c = new THREE.Color()
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i)
    const t = (y + 0.8) / 1.6
    const phi = Math.atan2(z, x)
    // ridges
    const rr = 1 + 0.025 * Math.cos(phi * 5)
    p.setXYZ(i, x * rr, y, z * rr)
    const streak = Math.max(0, Math.sin(phi * 5 + 0.6)) * smooth((t - 0.35) / 0.5)
    c.copy(orange).lerp(yellow, smooth(t / 0.7))
    c.lerp(green, clamp(smooth((t - 0.62) / 0.3) * 0.9 + streak * 0.55))
    col[i * 3] = c.r
    col[i * 3 + 1] = c.g
    col[i * 3 + 2] = c.b
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3))
  geo.computeVertexNormals()
  const body = new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.38, clearcoat: 0.45, clearcoatRoughness: 0.35 }))
  body.castShadow = true
  g.add(body)
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.05, 0.1, 10), new THREE.MeshStandardMaterial({ color: '#4E6B2C', roughness: 0.8 }))
  stem.position.y = 0.84
  g.add(stem)
  return g
}

/* ---------------- crate ---------------- */

export function woodTexture(base = '#d9b98c') {
  const { ctx, tex } = canvasTexture(256, 128)
  ctx.fillStyle = base
  ctx.fillRect(0, 0, 256, 128)
  for (let i = 0; i < 70; i++) {
    const y = hash(i * 3.7) * 128
    ctx.strokeStyle = `rgba(${140 + hash(i) * 40},${100 + hash(i * 2) * 30},60,${0.1 + hash(i * 5) * 0.18})`
    ctx.lineWidth = 0.5 + hash(i * 7) * 2
    ctx.beginPath()
    ctx.moveTo(0, y)
    for (let x = 0; x <= 256; x += 16) ctx.lineTo(x, y + Math.sin(x * 0.03 + i) * 2.5)
    ctx.stroke()
  }
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping
  return tex
}

export const CRATE = { W: 0.9, D: 0.62, H: 0.34 }

export function crateGeometry() {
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

/** Local matrices for the banana fingers that fill one crate, plus each finger's hand index. */
export function crateFillMatrices(seed: number) {
  const out: THREE.Matrix4[] = []
  const handOf: number[] = []
  const centers: THREE.Vector3[] = []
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
    centers.push(new THREE.Vector3(hx, hy + 0.04, hz))
    for (let f = 0; f < 5; f++) {
      const fz = (f - 2) * 0.044
      e.set(-0.15 + (f - 2) * 0.06 + tilt, (f - 2) * 0.09, -Math.PI / 2 + 0.25)
      q.setFromEuler(e)
      const hq = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), yaw)
      q.premultiply(hq)
      v.set(-0.09, Math.abs(f - 2) * -0.008, fz).applyQuaternion(hq).add(new THREE.Vector3(hx, hy, hz))
      m.compose(v, q, s)
      out.push(m.clone())
      handOf.push(h)
    }
  })
  return { mats: out, handOf, centers }
}
