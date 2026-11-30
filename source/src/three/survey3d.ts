import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { Stage, clamp, lerp, smooth, hash, isMobile } from './engine'

export interface SurveyState {
  /** per-respondent option index (or -1 for the intro cloud) */
  assign: number[] | null
  options: { label: string; color: string }[]
}

const PITCH = 0.3
let FOOT = 3 // cubes per side of a column layer (2 on phones)

function columnSlot(col: number, nCols: number, slot: number, colPitch: number) {
  const layer = Math.floor(slot / (FOOT * FOOT))
  const inLayer = slot % (FOOT * FOOT)
  const gx = inLayer % FOOT
  const gz = Math.floor(inLayer / FOOT)
  const cx = (col - (nCols - 1) / 2) * colPitch
  const c0 = (FOOT - 1) / 2
  return new THREE.Vector3(cx + (gx - c0) * PITCH, 0.15 + layer * PITCH, (gz - c0) * PITCH)
}

export function createSurvey3D(
  canvas: HTMLCanvasElement,
  states: SurveyState[],
  count: number,
  onLabels: (s: number, weight: number, cols: { x: number; y: number }[]) => void,
) {
  const mobile = isMobile()
  FOOT = mobile ? 2 : 3
  const stage = new Stage(canvas, { bloom: { strength: 0.35, radius: 0.35, threshold: 0.88 }, env: true, fov: 34, exposure: 1.05 })
  stage.damping = 3.4
  const { scene, camera } = stage
  scene.background = new THREE.Color(0x070a08)
  scene.fog = new THREE.Fog(0x070a08, 9, 26)
  scene.environmentIntensity = 0.5

  scene.add(new THREE.HemisphereLight(0xe9f2ea, 0x0a0e0b, 0.7))
  const key = new THREE.DirectionalLight(0xfff0d6, 2.2)
  key.position.set(4, 8, 6)
  scene.add(key)
  const rim = new THREE.DirectionalLight(0x7cf2c4, 1.4)
  rim.position.set(-5, 3, -6)
  scene.add(rim)

  // floor: subtle radial glow + grid rings
  const floorMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { uTime: { value: 0 } },
    vertexShader: `varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.0); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: `varying vec3 vW; uniform float uTime;
      void main(){
        float r = length(vW.xz);
        float rings = smoothstep(0.035, 0.0, abs(fract(r*1.25 - uTime*0.05)-0.5)-0.47);
        float gx = smoothstep(0.02,0.0, abs(fract(vW.x/0.3)-0.5)-0.48);
        float gz = smoothstep(0.02,0.0, abs(fract(vW.z/0.3)-0.5)-0.48);
        float fade = 1.0 - smoothstep(1.0, 9.0, r);
        vec3 col = mix(vec3(0.49,0.95,0.77), vec3(0.95,0.76,0.19), 0.3);
        float a = (rings*0.035 + max(gx,gz)*0.012)*fade + (1.0-smoothstep(0.0,5.0,r))*0.006;
        gl_FragColor = vec4(col, a);
      }`,
  })
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), floorMat)
  floor.rotation.x = -Math.PI / 2
  scene.add(floor)

  // tokens
  const geo = new RoundedBoxGeometry(0.25, 0.25, 0.25, 3, 0.05)
  const mat = new THREE.MeshPhysicalMaterial({ roughness: 0.28, metalness: 0.05, clearcoat: 0.6, clearcoatRoughness: 0.3 })
  const mesh = new THREE.InstancedMesh(geo, mat, count)
  mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(count * 3), 3)
  scene.add(mesh)

  // ambient dust
  const DUST = mobile ? 200 : 420
  const dustGeo = new THREE.BufferGeometry()
  const dp = new Float32Array(DUST * 3)
  for (let i = 0; i < DUST; i++) {
    dp[i * 3] = (hash(i) - 0.5) * 18
    dp[i * 3 + 1] = hash(i * 2.1) * 6
    dp[i * 3 + 2] = (hash(i * 3.3) - 0.5) * 14
  }
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dp, 3))
  const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: 0x9fe9c8, size: 0.025, transparent: true, opacity: 0.45, depthWrite: false }))
  scene.add(dust)

  // precompute layouts
  const colPitch = mobile ? 0.82 : 1.25
  const maxCols = Math.max(...states.map((s) => s.options.length))
  const halfW = ((maxCols - 1) * colPitch + FOOT * PITCH) / 2 + 0.35
  const layouts = states.map((st) => {
    const pos: THREE.Vector3[] = []
    const col: THREE.Color[] = []
    const colTops: THREE.Vector3[] = []
    if (!st.assign) {
      // fibonacci sphere
      const R = 1.35
      for (let j = 0; j < count; j++) {
        const y = 1 - (j / (count - 1)) * 2
        const r = Math.sqrt(1 - y * y)
        const th = j * 2.39996323
        pos.push(new THREE.Vector3(Math.cos(th) * r * R, 1.75 + y * R, Math.sin(th) * r * R))
        col.push(new THREE.Color(j % 5 === 0 ? '#F4C430' : '#7CF2C4').convertSRGBToLinear())
      }
      return { pos, col, colTops, nCols: 0 }
    }
    const nCols = st.options.length
    const fill = new Array(nCols).fill(0)
    for (let j = 0; j < count; j++) {
      const o = st.assign[j]
      if (o < 0) {
        pos.push(new THREE.Vector3((hash(j) - 0.5) * 10, -2, -6))
        col.push(new THREE.Color('#333'))
        continue
      }
      pos.push(columnSlot(o, nCols, fill[o]++, colPitch))
      col.push(new THREE.Color(st.options[o].color).convertSRGBToLinear())
    }
    for (let c = 0; c < nCols; c++) {
      const layers = Math.ceil(fill[c] / (FOOT * FOOT))
      colTops.push(new THREE.Vector3((c - (nCols - 1) / 2) * colPitch, 0.15 + layers * PITCH + 0.2, 0.45))
    }
    return { pos, col, colTops, nCols }
  })

  const S = states.length
  const m4 = new THREE.Matrix4()
  const q = new THREE.Quaternion()
  const e = new THREE.Euler()
  const v = new THREE.Vector3()
  const sc = new THREE.Vector3()
  const cA = new THREE.Color()
  const rotY = new THREE.Matrix4()
  const tmp = new THREE.Vector3()
  const proj = new THREE.Vector3()

  stage.onFrame = ({ t, p, pointer }) => {
    floorMat.uniforms.uTime.value = t
    dust.rotation.y = t * 0.01
    const offX = camera.aspect > 1.25 ? Math.min(2.2, (camera.aspect - 1.25) * 2.2 + 1.1) : 0
    floor.position.x = offX
    const x = p * (S - 1)
    const i = Math.min(S - 2, Math.floor(x))
    const f = x - i
    const A = layouts[i]
    const B = layouts[i + 1]
    const cloudSpin = t * 0.18
    rotY.makeRotationY(cloudSpin)

    for (let j = 0; j < count; j++) {
      const d = hash(j * 1.913) * 0.35
      const ef = smooth((f - 0.22 - d * 0.5) / (0.42))
      const pa = tmp.copy(A.pos[j])
      if (!states[i].assign) pa.sub(v.set(0, 1.75, 0)).applyMatrix4(rotY).add(v.set(0, 1.75, 0))
      const pb = B.pos[j]
      const px = lerp(pa.x, pb.x, ef)
      const pz = lerp(pa.z, pb.z, ef)
      const lift = Math.sin(ef * Math.PI) * (0.6 + hash(j * 4.1) * 0.9)
      const py = lerp(pa.y, pb.y, ef) + lift
      // idle float in cloud / gentle bob in columns
      const bob = states[ef < 0.5 ? i : i + 1].assign ? Math.sin(t * 1.2 + j) * 0.006 : Math.sin(t * 0.8 + j * 0.7) * 0.05
      e.set(ef * Math.PI * (hash(j * 2.7) > 0.5 ? 2 : -2), ef * Math.PI * 2 * (hash(j * 5.3) - 0.5), 0)
      q.setFromEuler(e)
      const s = 1 - Math.sin(ef * Math.PI) * 0.25
      m4.compose(v.set(px + offX, py + bob, pz), q, sc.set(s, s, s))
      mesh.setMatrixAt(j, m4)
      cA.copy(A.col[j]).lerp(B.col[j], ef)
      mesh.instanceColor!.setXYZ(j, cA.r, cA.g, cA.b)
    }
    mesh.instanceMatrix.needsUpdate = true
    mesh.instanceColor!.needsUpdate = true

    // camera
    const az = Math.sin(t * 0.12) * 0.12 + (p - 0.5) * (camera.aspect < 1 ? 0.12 : 0.5) + pointer.x * 0.1
    const tanH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.aspect
    const dist = Math.max(8.2, halfW / tanH) + (states[Math.round(x)].assign ? 0 : -0.4)
    camera.position.set(Math.sin(az) * dist, 2.7 - pointer.y * 0.25, Math.cos(az) * dist)
    camera.lookAt(offX * 0.35, camera.aspect < 1 ? 1.7 : 1.15, 0)
    camera.updateMatrixWorld()

    // labels for the nearest states
    for (let s2 = 0; s2 < S; s2++) {
      const dd = Math.abs(x - s2)
      const w = 1 - smooth((dd - 0.12) / 0.18)
      const L = layouts[s2]
      const cols = L.colTops.map((c) => {
        proj.copy(c).setX(c.x + offX).project(camera)
        return { x: (proj.x * 0.5 + 0.5) * 100, y: (-proj.y * 0.5 + 0.5) * 100 }
      })
      onLabels(s2, clamp(w), cols)
    }
  }

  return {
    setProgress: (p: number) => stage.setProgress(p),
    snap: (p: number) => stage.snap(p),
    dispose: () => stage.dispose(),
  }
}
