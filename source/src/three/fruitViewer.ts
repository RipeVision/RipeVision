import * as THREE from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { bananaHand, papaya, tomato } from './fruits'
import { isMobile } from './engine'

export type FruitKind = 'banana' | 'papaya' | 'tomato'

/** A transparent canvas showing one slowly turning 3D fruit, resting near the bottom edge. */
export function createFruitViewer(canvas: HTMLCanvasElement, kind: FruitKind) {
  const mobile = isMobile()
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2))
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.NeutralToneMapping
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  const scene = new THREE.Scene()
  const pmrem = new THREE.PMREMGenerator(renderer)
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  scene.environmentIntensity = 0.8
  pmrem.dispose()
  const camera = new THREE.PerspectiveCamera(26, 0.6, 0.1, 50)

  scene.add(new THREE.HemisphereLight(0xffffff, 0x444444, 0.6))
  const key = new THREE.DirectionalLight(0xffffff, 2.6)
  key.position.set(2, 5, 3)
  key.castShadow = true
  key.shadow.mapSize.set(1024, 1024)
  key.shadow.radius = 8
  key.shadow.camera.left = key.shadow.camera.bottom = -1.5
  key.shadow.camera.right = key.shadow.camera.top = 1.5
  scene.add(key)
  const rim = new THREE.DirectionalLight(0xffffff, 1.4)
  rim.position.set(-3, 2, -2)
  scene.add(rim)

  const ground = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), new THREE.ShadowMaterial({ opacity: 0.22 }))
  ground.rotation.x = -Math.PI / 2
  ground.receiveShadow = true
  scene.add(ground)

  const pivot = new THREE.Group()
  scene.add(pivot)
  let model: THREE.Object3D
  let lift = 0
  if (kind === 'banana') {
    model = bananaHand()
    model.scale.setScalar(0.95)
    model.rotation.set(0, 0, 0)
    model.position.x = -0.38
    lift = 0.18
  } else if (kind === 'papaya') {
    model = papaya()
    model.scale.setScalar(0.95)
    model.rotation.set(0, 0, 0.12)
    lift = 0.8
  } else {
    model = tomato()
    model.scale.setScalar(1.3)
    lift = 0.53
  }
  model.position.y = lift
  const holder = new THREE.Group()
  holder.add(model)
  pivot.add(holder)

  camera.position.set(0, 1.1, 5.6)
  camera.lookAt(0, 0.92, 0)

  const resize = () => {
    const w = canvas.clientWidth || 1, h = canvas.clientHeight || 1
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
  }
  const ro = new ResizeObserver(resize)
  ro.observe(canvas)
  resize()

  let raf = 0
  let visible = false
  let spin = kind === 'banana' ? 0.4 : kind === 'papaya' ? 1.2 : 2.1
  let last = performance.now()
  const loop = () => {
    if (!visible) return
    raf = requestAnimationFrame(loop)
    const now = performance.now()
    const dt = Math.min(0.05, (now - last) / 1000)
    last = now
    spin += dt * 0.45
    pivot.rotation.y = spin
    model.position.y = lift + Math.sin(now / 900) * 0.03
    renderer.render(scene, camera)
  }
  const io = new IntersectionObserver(([e]) => {
    const v = e?.isIntersecting ?? false
    if (v && !visible) { visible = true; last = performance.now(); loop() }
    else if (!v) { visible = false; cancelAnimationFrame(raf) }
  }, { rootMargin: '100px' })
  io.observe(canvas)

  return {
    dispose() {
      visible = false
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      scene.traverse((o) => {
        const m = o as THREE.Mesh
        m.geometry?.dispose?.()
        const mat = m.material as THREE.Material | THREE.Material[] | undefined
        if (Array.isArray(mat)) mat.forEach((x) => x.dispose())
        else mat?.dispose?.()
      })
      renderer.dispose()
    },
  }
}
