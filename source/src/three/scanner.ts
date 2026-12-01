import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { Stage, CameraRail, clamp, lerp, smooth, windowed, hash, canvasTexture, roundRect, FONT_SANS, isMobile } from './engine'
import { bananaGeometry, crateGeometry, crateFillMatrices, woodTexture, tomato, papaya, CRATE } from './fruits'

/* =====================================================================
   Hero scene: a person holds the RipeVision prototype, points it at a
   crate, captures a frame, and the camera dives into the device screen.
   Scroll progress p (0..1) drives everything.
   ===================================================================== */

export const RIPENESS = [
  { key: 'Unripe', color: '#5FA544' },
  { key: 'Semi-ripe', color: '#B8B83A' },
  { key: 'Ripe', color: '#E9B323' },
  { key: 'Overripe', color: '#9A6B2A' },
] as const

// visible top-layer hands → their ripeness stage (illustrative scan)
const HAND_STAGE = [2, 2, 1, 2, 2, 2, 2, 2, 2, 3, 2, 2, 2, 2]
const FINGER_COL = ['#8DBE4A', '#D4CC46', '#F3C935', '#C08A30']

export const TIMELINE = {
  raise: [0.02, 0.2] as const,
  aim: [0.18, 0.36] as const,
  flash: 0.42,
  read: [0.46, 0.66] as const,
  dive: [0.66, 0.93] as const,
}


export interface ScannerHandle {
  setProgress: (p: number) => void
  snap: (p: number) => void
  dispose: () => void
}

function limb(r: number, a: THREE.Vector3, b: THREE.Vector3, mat: THREE.Material) {
  const len = a.distanceTo(b)
  const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, Math.max(0.001, len), 6, 14), mat)
  m.position.copy(a).add(b).multiplyScalar(0.5)
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize())
  m.castShadow = true
  return m
}

export function createScanner(canvas: HTMLCanvasElement): ScannerHandle {
  const mobile = isMobile()
  const stage = new Stage(canvas, { shadows: true, env: true, fov: 34, exposure: 1.0 })
  stage.damping = 3.6
  const { scene, camera, renderer } = stage
  camera.near = 0.008
  camera.far = 60
  renderer.toneMapping = THREE.NeutralToneMapping
  const BG = new THREE.Color('#DCE6D3')
  scene.background = BG
  scene.fog = new THREE.Fog(BG, 9, 22)
  scene.environmentIntensity = 0.55

  scene.add(new THREE.HemisphereLight(0xffffff, 0xd8e0d4, 1.1))
  const sun = new THREE.DirectionalLight(0xfff4e6, 2.1)
  sun.position.set(2.5, 6, 4.5)
  sun.castShadow = true
  sun.shadow.mapSize.set(mobile ? 1024 : 2048, mobile ? 1024 : 2048)
  sun.shadow.camera.left = -3.5
  sun.shadow.camera.right = 3.5
  sun.shadow.camera.top = 3
  sun.shadow.camera.bottom = -2
  sun.shadow.bias = -0.0004
  sun.shadow.radius = 4
  scene.add(sun)

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ opacity: 0.13 }))
  floor.rotation.x = -Math.PI / 2
  floor.receiveShadow = true
  scene.add(floor)
  // soft round "stage" under the scene
  const disc = new THREE.Mesh(
    new THREE.CircleGeometry(3.4, 64),
    new THREE.MeshBasicMaterial({ color: '#CCDABF', transparent: true, opacity: 0.9 }),
  )
  disc.rotation.x = -Math.PI / 2
  disc.position.y = 0.001
  scene.add(disc)

  /* ---------------- person (styled after the lookbook boy) ---------------- */
  const person = new THREE.Group()
  person.position.set(-1.15, 0, 0)
  scene.add(person)
  const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z)

  // fabric textures drawn in code: ribbed charcoal knit, light washed denim
  const knitTex = (() => {
    const { ctx, tex } = canvasTexture(128, 128)
    ctx.fillStyle = '#4A4B4E'
    ctx.fillRect(0, 0, 128, 128)
    for (let x = 0; x < 128; x += 8) {
      ctx.fillStyle = 'rgba(0,0,0,0.28)'
      ctx.fillRect(x, 0, 2, 128)
      ctx.fillStyle = 'rgba(255,255,255,0.06)'
      ctx.fillRect(x + 3, 0, 3, 128)
    }
    for (let i = 0; i < 400; i++) {
      ctx.fillStyle = `rgba(${hash(i) > 0.5 ? '255,255,255' : '0,0,0'},0.05)`
      ctx.fillRect(hash(i * 1.3) * 128, hash(i * 2.7) * 128, 2, 3)
    }
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping
    tex.repeat.set(6, 3)
    return tex
  })()
  const denimTex = (() => {
    const { ctx, tex } = canvasTexture(128, 128)
    ctx.fillStyle = '#93AFCF'
    ctx.fillRect(0, 0, 128, 128)
    for (let i = 0; i < 128; i += 3) {
      ctx.strokeStyle = `rgba(60,90,130,${0.08 + hash(i) * 0.08})`
      ctx.beginPath()
      ctx.moveTo(i, 0)
      ctx.lineTo(i + 40, 128)
      ctx.stroke()
    }
    for (let i = 0; i < 300; i++) {
      ctx.fillStyle = 'rgba(255,255,255,0.08)'
      ctx.fillRect(hash(i * 3.1) * 128, hash(i * 4.3) * 128, 1, 4)
    }
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping
    tex.repeat.set(3, 4)
    return tex
  })()
  const mSkin = new THREE.MeshStandardMaterial({ color: '#C99372', roughness: 0.6 })
  const mKnit = new THREE.MeshStandardMaterial({ map: knitTex, bumpMap: knitTex, bumpScale: 1.2, roughness: 0.95 })
  const mDenim = new THREE.MeshStandardMaterial({ map: denimTex, roughness: 0.9 })
  const mShoe = new THREE.MeshStandardMaterial({ color: '#9C9E9F', roughness: 0.7 })
  const mSole = new THREE.MeshStandardMaterial({ color: '#F1F0EC', roughness: 0.6 })
  const mHair = new THREE.MeshStandardMaterial({ color: '#1F1915', roughness: 0.85 })

  const lathe = (pts: [number, number][], mat: THREE.Material, seg = 32) => {
    const m = new THREE.Mesh(new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg), mat)
    m.castShadow = true
    return m
  }

  // wide-leg jeans with a soft break over the shoes
  for (const z of [-0.105, 0.105]) {
    const leg = lathe([[0.128, 0.06], [0.132, 0.08], [0.128, 0.3], [0.112, 0.52], [0.1, 0.72], [0.105, 0.86], [0.11, 0.95], [0, 0.97]], mDenim)
    leg.position.z = z
    leg.scale.set(1.12, 1, 0.95)
    person.add(leg)
    const sole = new THREE.Mesh(new RoundedBoxGeometry(0.31, 0.04, 0.13, 3, 0.018), mSole)
    sole.position.set(0.1, 0.02, z)
    sole.castShadow = true
    person.add(sole)
    const upper = new THREE.Mesh(new THREE.CapsuleGeometry(0.052, 0.17, 6, 16), mShoe)
    upper.rotation.z = Math.PI / 2
    upper.scale.set(0.95, 1, 1.15)
    upper.position.set(0.11, 0.075, z)
    upper.castShadow = true
    person.add(upper)
  }
  const seat = new THREE.Mesh(new THREE.SphereGeometry(0.2, 32, 16), mDenim)
  seat.scale.set(0.78, 0.55, 1.18)
  seat.position.y = 0.94
  person.add(seat)

  // oversized crew knit
  const torso = lathe([[0, 0.86], [0.2, 0.87], [0.215, 0.9], [0.205, 1.05], [0.215, 1.22], [0.2, 1.36], [0.15, 1.45], [0.075, 1.5], [0, 1.5]], mKnit, 40)
  torso.scale.set(0.78, 1, 1.2)
  person.add(torso)
  const hem = new THREE.Mesh(new THREE.TorusGeometry(0.205, 0.022, 10, 40), mKnit)
  hem.rotation.x = Math.PI / 2
  hem.scale.set(0.78, 1.2, 1)
  hem.position.y = 0.895
  person.add(hem)
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.016, 10, 28), mKnit)
  collar.rotation.x = Math.PI / 2
  collar.position.set(0.01, 1.5, 0)
  person.add(collar)

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.056, 0.12, 16), mSkin)
  neck.position.set(0.01, 1.54, 0)
  person.add(neck)

  // head group: face, ears, nose and a mop of curls
  const head = new THREE.Group()
  head.position.set(0.02, 1.68, 0)
  person.add(head)
  // one continuous head shape: the lower half narrows into a jaw and chin, so there is no seam
  const skullGeo = new THREE.SphereGeometry(0.112, 48, 36)
  {
    const sp = skullGeo.attributes.position
    const hv = new THREE.Vector3()
    for (let i = 0; i < sp.count; i++) {
      hv.fromBufferAttribute(sp, i)
      const low = smooth(-hv.y / 0.112) // 0 at the middle, 1 at the bottom
      hv.z *= 1 - 0.28 * low
      hv.x = hv.x * (1 - 0.12 * low) + 0.022 * low
      hv.y -= 0.012 * low
      sp.setXYZ(i, hv.x, hv.y, hv.z)
    }
    skullGeo.computeVertexNormals()
  }
  const skull = new THREE.Mesh(skullGeo, mSkin)
  skull.scale.set(1.02, 1.12, 0.92)
  skull.castShadow = true
  head.add(skull)
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.02, 14, 10), mSkin)
  nose.scale.set(0.9, 1.3, 0.9)
  nose.position.set(0.108, -0.015, 0)
  head.add(nose)
  for (const s of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.022, 12, 10), mSkin)
    ear.scale.set(0.6, 1.2, 0.5)
    ear.position.set(-0.005, -0.01, 0.1 * s)
    head.add(ear)
  }
  const curlGeo = new THREE.IcosahedronGeometry(0.036, 1)
  const CURLS = 320
  const curls = new THREE.InstancedMesh(curlGeo, mHair, CURLS)
  curls.castShadow = true
  const cm = new THREE.Matrix4()
  const dir = new THREE.Vector3()
  let ci = 0
  for (let i = 0; ci < CURLS && i < 520; i++) {
    // fibonacci points on the head, kept to the crown, back and sides
    const yN = 1 - (i / 519) * 2
    const r = Math.sqrt(1 - yN * yN)
    const th = i * 2.39996323
    dir.set(Math.cos(th) * r, yN, Math.sin(th) * r)
    const front = dir.x > 0.35 && dir.y < 0.55
    if (front || (dir.y < 0.25 && dir.x > 0.05) || (dir.y < -0.05 && dir.x > -0.2) || dir.y < -0.45) continue
    const s = 0.75 + hash(i * 1.7) * 0.6
    cm.compose(
      V(dir.x * 0.118, dir.y * 0.13 + 0.025, dir.z * 0.11).addScaledVector(dir, 0.012 + hash(i) * 0.012),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(hash(i * 3) * 6, hash(i * 5) * 6, 0)),
      V(s, s, s),
    )
    curls.setMatrixAt(ci++, cm)
  }
  curls.count = ci
  head.add(curls)

  // arms + device pivot at the shoulders so the whole rig can be raised
  const rig = new THREE.Group()
  rig.position.set(0, 1.4, 0)
  person.add(rig)
  const HANDS_X = 0.62
  const DS = 1.35
  for (const s of [-1, 1]) {
    const sh = V(0, 0, 0.21 * s)
    const el = V(0.27, -0.27, 0.25 * s)
    const wr = V(HANDS_X - 0.07, -0.13, 0.17 * s)
    const hd = V(HANDS_X, -0.11, 0.155 * s)
    const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.085, 20, 14), mKnit)
    shoulder.position.copy(sh)
    rig.add(shoulder)
    rig.add(limb(0.072, sh, el, mKnit))
    rig.add(limb(0.064, el, wr, mKnit))
    const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.058, 0.014, 8, 20), mKnit)
    cuff.position.copy(wr)
    cuff.quaternion.setFromUnitVectors(V(0, 0, 1), wr.clone().sub(el).normalize())
    rig.add(cuff)
    rig.add(limb(0.035, wr, hd, mSkin))
    // hand: flat palm on the device's side, thumb on the back, fingers on the front
    const palm = new THREE.Mesh(new RoundedBoxGeometry(0.085, 0.075, 0.035, 3, 0.015), mSkin)
    palm.position.copy(hd).add(V(0.01, 0, 0.012 * s))
    palm.castShadow = true
    rig.add(palm)
    const thumb = limb(0.014, hd.clone().add(V(-0.03, 0.02, -0.02 * s)), hd.clone().add(V(-0.04, 0.045, -0.05 * s)), mSkin)
    rig.add(thumb)
    const fingers = limb(0.016, hd.clone().add(V(0.045, 0.02, -0.005 * s)), hd.clone().add(V(0.05, -0.03, -0.04 * s)), mSkin)
    rig.add(fingers)
  }

  /* ---------------- the prototype ---------------- */
  const device = new THREE.Group()
  device.position.set(HANDS_X + 0.045, -0.1, 0)
  device.rotation.z = -0.16
  device.scale.setScalar(DS)
  rig.add(device)
  const SW = 0.17, SH = 0.1 // screen size
  const body = new THREE.Mesh(
    new RoundedBoxGeometry(0.06, 0.13, 0.21, 4, 0.018),
    new THREE.MeshPhysicalMaterial({ color: '#F6F7F3', roughness: 0.42, clearcoat: 0.4 }),
  )
  body.castShadow = true
  device.add(body)
  const band = new THREE.Mesh(new THREE.BoxGeometry(0.062, 0.008, 0.212), new THREE.MeshStandardMaterial({ color: '#E2B93B', roughness: 0.5 }))
  band.position.y = -0.052
  device.add(band)
  const glass = new THREE.MeshPhysicalMaterial({ color: '#0D1411', roughness: 0.05, metalness: 0.2, clearcoat: 1 })
  const ringM = new THREE.MeshStandardMaterial({ color: '#B9C0BA', metalness: 0.8, roughness: 0.3 })
  const lensRing = new THREE.Mesh(new THREE.CylinderGeometry(0.027, 0.027, 0.012, 32), ringM)
  lensRing.rotation.z = Math.PI / 2
  lensRing.position.set(0.034, 0.018, 0.05)
  device.add(lensRing)
  const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.019, 0.019, 0.014, 32), glass)
  lens.rotation.z = Math.PI / 2
  lens.position.set(0.036, 0.018, 0.05)
  device.add(lens)
  const grill = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.008, 24), new THREE.MeshStandardMaterial({ color: '#3B4440', roughness: 0.8 }))
  grill.rotation.z = Math.PI / 2
  grill.position.set(0.032, 0.018, -0.045)
  device.add(grill)
  const ledMat = new THREE.MeshBasicMaterial({ color: '#46D18A' })
  const led = new THREE.Mesh(new THREE.SphereGeometry(0.005, 8, 8), ledMat)
  led.position.set(0.031, 0.05, 0)
  device.add(led)
  // screen on the back (faces the person, −x)
  const bezel = new THREE.Mesh(new THREE.PlaneGeometry(SW + 0.014, SH + 0.014), new THREE.MeshBasicMaterial({ color: '#111614' }))
  bezel.rotation.y = -Math.PI / 2
  bezel.position.x = -0.0305
  device.add(bezel)

  const RT_W = 768, RT_H = Math.round((768 * SH) / SW)
  const rt = new THREE.WebGLRenderTarget(RT_W, RT_H, { samples: mobile ? 0 : 4 })
  const feed = new THREE.Mesh(new THREE.PlaneGeometry(SW, SH), new THREE.MeshBasicMaterial({ map: rt.texture, toneMapped: false }))
  feed.rotation.y = -Math.PI / 2
  feed.position.x = -0.0308
  device.add(feed)
  const ui = canvasTexture(RT_W, RT_H)
  const uiPlane = new THREE.Mesh(new THREE.PlaneGeometry(SW, SH), new THREE.MeshBasicMaterial({ map: ui.tex, transparent: true, toneMapped: false, depthWrite: false }))
  uiPlane.rotation.y = -Math.PI / 2
  uiPlane.position.x = -0.0311
  device.add(uiPlane)

  const lensCam = new THREE.PerspectiveCamera(23, SW / SH, 0.05, 20)
  const flashLight = new THREE.PointLight(0xffffff, 0, 3.5, 1.6)
  scene.add(flashLight)

  /* ---------------- table + crate ---------------- */
  const TABLE = { x: 0.95, y: 0.62 }
  const tableMat = new THREE.MeshStandardMaterial({ color: '#F7F7F2', roughness: 0.6 })
  const top = new THREE.Mesh(new RoundedBoxGeometry(1.2, 0.05, 0.86, 2, 0.015), tableMat)
  top.position.set(TABLE.x, TABLE.y - 0.025, 0)
  top.castShadow = top.receiveShadow = true
  scene.add(top)
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, TABLE.y - 0.05, 10), new THREE.MeshStandardMaterial({ color: '#C7CCC5', roughness: 0.4, metalness: 0.5 }))
    leg.position.set(TABLE.x + sx * 0.52, (TABLE.y - 0.05) / 2, sz * 0.36)
    leg.castShadow = true
    scene.add(leg)
  }

  const wood = woodTexture()
  const crateMat = new THREE.MeshStandardMaterial({ map: wood, roughness: 0.85 })
  const crate = new THREE.Group()
  crate.position.set(TABLE.x, TABLE.y, 0)
  crate.rotation.y = 0.12
  scene.add(crate)
  const crateMesh = new THREE.Mesh(crateGeometry(), crateMat)
  crateMesh.castShadow = crateMesh.receiveShadow = true
  crate.add(crateMesh)

  const fill = crateFillMatrices(7)
  const fingers = new THREE.InstancedMesh(
    bananaGeometry(),
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55 }),
    fill.mats.length,
  )
  fingers.castShadow = true
  const ccol = new THREE.Color()
  fill.mats.forEach((m, i) => {
    fingers.setMatrixAt(i, m)
    const st = HAND_STAGE[fill.handOf[i]]
    ccol.set(FINGER_COL[st]).offsetHSL(0, 0, (hash(i * 3.3) - 0.5) * 0.05)
    fingers.setColorAt(i, ccol)
  })
  crate.add(fingers)

  // background crates hint at the other fruits we detect
  const stack = new THREE.Group()
  stack.position.set(2.35, 0, -1.3)
  stack.rotation.y = -0.35
  scene.add(stack)
  const c1 = new THREE.Mesh(crateGeometry(), crateMat)
  c1.castShadow = true
  stack.add(c1)
  const c2 = new THREE.Mesh(crateGeometry(), crateMat)
  c2.position.y = CRATE.H + 0.005
  c2.rotation.y = 0.12
  c2.castShadow = true
  stack.add(c2)
  const tomGeo = (tomato().children[0] as THREE.Mesh).geometry
  const toms = new THREE.InstancedMesh(tomGeo, new THREE.MeshPhysicalMaterial({ color: '#E2483A', roughness: 0.3, clearcoat: 0.7 }), 40)
  const m4 = new THREE.Matrix4()
  let n = 0
  for (let ix = 0; ix < 8; ix++) for (let iz = 0; iz < 5; iz++) {
    const s = 0.1 + hash(n * 2.1) * 0.015
    m4.compose(
      V(-0.36 + ix * 0.103 + (hash(n) - 0.5) * 0.02, 0.27 + hash(n * 5.1) * 0.03, -0.22 + iz * 0.11),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(hash(n * 3) * 0.4, hash(n * 7) * 6, 0)),
      V(s, s, s),
    )
    toms.setMatrixAt(n++, m4)
  }
  toms.castShadow = true
  stack.add(toms)
  const papGroup = new THREE.Group()
  papGroup.position.y = CRATE.H + 0.005
  papGroup.rotation.y = 0.12
  stack.add(papGroup)
  for (let i = 0; i < 4; i++) {
    const pp = papaya()
    pp.scale.setScalar(0.22)
    pp.rotation.set(0, 0, Math.PI / 2 + (hash(i) - 0.5) * 0.2)
    pp.position.set(-0.24 + i * 0.16, 0.23, (hash(i * 4) - 0.5) * 0.18)
    pp.rotation.y = (hash(i * 9) - 0.5) * 0.6
    papGroup.add(pp)
  }

  /* ---------------- screen UI ---------------- */
  const handCenters = fill.centers.map((c) => c.clone())
  const visibleHands = handCenters.map((_, i) => i).filter((i) => handCenters[i].y > 0.2 || (handCenters[i].y > 0.17 && hash(i) > 0.4))
  const boxes: { x: number; y: number; w: number; h: number; st: number }[] = []
  const proj = new THREE.Vector3()
  const tmpA = new THREE.Vector3()
  const tmpB = new THREE.Vector3()

  function captureBoxes() {
    boxes.length = 0
    crate.updateMatrixWorld()
    for (const i of visibleHands) {
      tmpA.copy(handCenters[i]).applyMatrix4(crate.matrixWorld)
      proj.copy(tmpA).project(lensCam)
      tmpB.copy(tmpA).add(V(0, 0.09, 0)).project(lensCam)
      const hh = Math.abs(tmpB.y - proj.y) * RT_H * 0.5 * 2.1
      const cx = (proj.x * 0.5 + 0.5) * RT_W
      const cy = (-proj.y * 0.5 + 0.5) * RT_H
      if (boxes.some((b) => Math.hypot(b.x - cx, b.y - cy) < hh * 1.1)) continue
      boxes.push({ x: cx, y: cy, w: hh * 1.55, h: hh, st: HAND_STAGE[i] })
    }
  }

  let lastKey = ''
  function drawUI(mode: 'live' | 'result', t: number, flash: number, reveal: number) {
    const key = mode + (mode === 'live' ? Math.floor(t * 2) % 2 : Math.round(reveal * 40)) + Math.round(flash * 20)
    if (key === lastKey) return
    lastKey = key
    const { ctx } = ui
    const W = RT_W, H = RT_H
    ctx.clearRect(0, 0, W, H)
    // status bar
    ctx.fillStyle = 'rgba(10,16,13,0.45)'
    ctx.fillRect(0, 0, W, 44)
    ctx.font = `600 20px ${FONT_SANS}`
    ctx.textBaseline = 'middle'
    ctx.fillStyle = '#fff'
    ctx.fillText('RipeVision', 22, 23)
    ctx.textAlign = 'right'
    if (mode === 'live') {
      ctx.fillStyle = Math.floor(t * 2) % 2 ? '#FF5A4E' : 'rgba(255,90,78,0.35)'
      ctx.beginPath()
      ctx.arc(W - 92, 23, 6, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = '#fff'
      ctx.fillText('LIVE', W - 22, 23)
    } else {
      ctx.fillStyle = '#7BE3A8'
      ctx.fillText('✓ CAPTURED', W - 22, 23)
    }
    ctx.textAlign = 'left'

    if (mode === 'live') {
      // corner brackets + reticle
      const m = 70, L = 46
      ctx.strokeStyle = 'rgba(255,255,255,0.95)'
      ctx.lineWidth = 4
      ctx.lineCap = 'round'
      for (const [x, y, dx, dy] of [[m, 70, 1, 1], [W - m, 70, -1, 1], [m, H - 40, 1, -1], [W - m, H - 40, -1, -1]] as const) {
        ctx.beginPath()
        ctx.moveTo(x, y + dy * L)
        ctx.lineTo(x, y)
        ctx.lineTo(x + dx * L, y)
        ctx.stroke()
      }
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.arc(W / 2, H / 2 + 14, 16, 0, Math.PI * 2)
      ctx.stroke()
      ctx.fillStyle = 'rgba(10,16,13,0.5)'
      roundRect(ctx, W / 2 - 110, H - 34 - 32, 220, 36, 18)
      ctx.fill()
      ctx.fillStyle = '#fff'
      ctx.font = `500 17px ${FONT_SANS}`
      ctx.textAlign = 'center'
      ctx.fillText('Aim at the crate', W / 2, H - 48)
      ctx.textAlign = 'left'
    } else {
      ctx.font = `600 15px ${FONT_SANS}`
      boxes.forEach((b, i) => {
        const a = smooth((reveal * (boxes.length + 3) - i) / 3)
        if (a <= 0) return
        const col = RIPENESS[b.st].color
        ctx.globalAlpha = a
        ctx.strokeStyle = col
        ctx.lineWidth = 3
        const s = 0.85 + a * 0.15
        const w = b.w * s, h = b.h * s
        roundRect(ctx, b.x - w / 2, b.y - h / 2, w, h, 8)
        ctx.stroke()
        const label = RIPENESS[b.st].key + ' ' + (86 + Math.round(hash(i * 1.7) * 12)) + '%'
        const tw = ctx.measureText(label).width + 16
        ctx.fillStyle = col
        roundRect(ctx, b.x - w / 2, b.y - h / 2 - 26, tw, 24, 6)
        ctx.fill()
        ctx.fillStyle = b.st === 3 ? '#fff' : '#1B1A10'
        ctx.fillText(label, b.x - w / 2 + 8, b.y - h / 2 - 13)
      })
      ctx.globalAlpha = smooth((reveal - 0.55) / 0.3)
      ctx.fillStyle = 'rgba(255,255,255,0.94)'
      roundRect(ctx, 18, H - 78, W - 36, 60, 14)
      ctx.fill()
      ctx.fillStyle = '#14201A'
      ctx.font = `700 19px ${FONT_SANS}`
      ctx.fillText('Crate RV-0417 · Mostly ripe', 36, H - 56)
      ctx.font = `500 15px ${FONT_SANS}`
      ctx.fillStyle = '#56645C'
      ctx.fillText('1 bunch flagged for review · C₂H₄ 1.8 ppm', 36, H - 32)
      ctx.globalAlpha = 1
    }
    if (flash > 0) {
      ctx.fillStyle = `rgba(255,255,255,${flash})`
      ctx.fillRect(0, 0, W, H)
    }
    ui.tex.needsUpdate = true
  }

  /* ---------------- camera rail ---------------- */
  let rail: CameraRail
  const screenC = new THREE.Vector3()
  const screenN = new THREE.Vector3()
  function buildRail() {
    // pose with the rig fully raised
    rig.rotation.z = 0
    person.updateMatrixWorld(true)
    feed.getWorldPosition(screenC)
    screenN.set(-1, 0, 0).transformDirection(device.matrixWorld)
    const a = camera.aspect
    const tanV = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
    const dFill = Math.min((SH * DS) / 2 / tanV, (SW * DS) / 2 / (tanV * a)) * 0.92
    const near = screenC.clone().addScaledVector(screenN, 0.3).add(V(0, 0.2, 0.08))
    const fillPos = screenC.clone().addScaledVector(screenN, dFill)
    const portrait = a < 0.9
    const C = (p: number, pos: [number, number, number], tgt: [number, number, number]) => ({ p, pos, tgt })
    rail = new CameraRail([
      ...(portrait
        ? [
            C(0, [0.2, 2.5, 13], [-0.1, -0.35, 0]),
            C(0.24, [1.0, 1.9, 7.5], [-0.15, 0.95, 0]),
            C(0.42, [0.4, 1.6, 5.0], [-0.4, 1.15, 0]),
          ]
        : [
            C(0, [0.4, 1.6, 4.8], [-0.05, 1.0, 0]),
            C(0.24, [1.1, 1.55, 3.1], [-0.1, 1.12, 0]),
            C(0.42, [0.35, 1.45, 2.1], [-0.35, 1.25, 0]),
          ]),
      C(0.54, [-0.55, 1.8, 1.85], [-0.45, 1.3, 0]),
      C(0.66, [-1.85, 1.98, 0.95], [screenC.x, screenC.y, screenC.z]),
      C(0.8, [near.x, near.y, near.z], [screenC.x, screenC.y, screenC.z]),
      C(0.94, [fillPos.x, fillPos.y, fillPos.z], [screenC.x, screenC.y, screenC.z]),
      C(1, [fillPos.x, fillPos.y, fillPos.z], [screenC.x, screenC.y, screenC.z]),
    ])
  }
  stage.onResize = () => buildRail()
  buildRail()

  /* ---------------- frame loop ---------------- */
  const camPos = new THREE.Vector3()
  const camTgt = new THREE.Vector3()
  const lensPos = new THREE.Vector3()
  const lensDir = new THREE.Vector3()
  let captured = false
  let vw = 0, vh = 0

  stage.onFrame = ({ t, p, pointer }) => {
    // raise the rig
    const raise = smooth((p - TIMELINE.raise[0]) / (TIMELINE.raise[1] - TIMELINE.raise[0]))
    rig.rotation.z = lerp(-0.62, 0, raise) + Math.sin(t * 1.3) * 0.004 * (1 - smooth((p - 0.6) / 0.1))
    rig.rotation.y = Math.sin(t * 0.7) * 0.006 * (1 - smooth((p - 0.6) / 0.1))
    torso.scale.x = 0.78 + Math.sin(t * 1.6) * 0.006
    head.rotation.z = lerp(0.12, -0.18, raise)
    person.updateMatrixWorld(true)

    // lens camera follows the device
    lens.getWorldPosition(lensPos)
    lensDir.set(1, 0, 0).transformDirection(device.matrixWorld)
    lensCam.position.copy(lensPos)
    lensCam.lookAt(TABLE.x, TABLE.y + 0.16, 0)
    lensCam.updateMatrixWorld()

    const flash = windowed(p, TIMELINE.flash - 0.025, TIMELINE.flash, TIMELINE.flash, TIMELINE.flash + 0.05)
    flashLight.position.copy(lensPos).addScaledVector(lensDir, 0.05)
    flashLight.intensity = flash * 6
    ledMat.color.set(p > TIMELINE.flash ? '#46D18A' : Math.floor(t * 2) % 2 ? '#FF6A5A' : '#5C2A25')

    const nowCaptured = p >= TIMELINE.flash
    if (!nowCaptured || !captured) {
      // render the live feed (and once more on the capture frame, then freeze)
      feed.visible = uiPlane.visible = bezel.visible = false
      renderer.setRenderTarget(rt)
      renderer.render(scene, lensCam)
      renderer.setRenderTarget(null)
      feed.visible = uiPlane.visible = bezel.visible = true
      if (nowCaptured) captureBoxes()
    }
    captured = nowCaptured
    const reveal = smooth((p - TIMELINE.read[0]) / (TIMELINE.read[1] - TIMELINE.read[0]))
    drawUI(captured ? 'result' : 'live', t, flash, reveal)

    // camera
    rail.sample(p, camPos, camTgt)
    const sway = 1 - smooth((p - 0.55) / 0.15)
    camPos.x += pointer.x * 0.18 * sway
    camPos.y += -pointer.y * 0.1 * sway
    camera.position.copy(camPos)
    camera.lookAt(camTgt)
    // shift the frame right during the intro so the headline has room (desktop)
    const w = canvas.clientWidth, h = canvas.clientHeight
    if (w !== vw || h !== vh) { vw = w; vh = h }
    const shift = camera.aspect > 1.1 ? (1 - smooth(p / 0.2)) * 0.25 : 0
    if (shift > 0.001) camera.setViewOffset(vw, vh, -shift * vw, 0, vw, vh)
    else camera.clearViewOffset()
  }

  return {
    setProgress: (p) => stage.setProgress(p),
    snap: (p) => stage.snap(p),
    dispose: () => {
      rt.dispose()
      ui.tex.dispose()
      wood.dispose()
      stage.dispose()
    },
  }
}
