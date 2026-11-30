import * as THREE from 'three'
import { Stage, hash, isMobile } from './engine'
import { levels } from '../lib/audio'

const NOISE = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857; vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z); vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`

/** A particle "voice orb" that breathes at rest and ripples with the playing interview. */
export function createOrb(canvas: HTMLCanvasElement) {
  const mobile = isMobile()
  const stage = new Stage(canvas, { bloom: { strength: 0.9, radius: 0.7, threshold: 0.1 }, fov: 40 })
  const { scene, camera } = stage
  scene.background = new THREE.Color(0x070a08)
  camera.position.set(0, 0, 6.2)

  const N = mobile ? 9000 : 18000
  const pos = new Float32Array(N * 3)
  const seed = new Float32Array(N)
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2
    const r = Math.sqrt(1 - y * y)
    const th = i * 2.39996323
    pos[i * 3] = Math.cos(th) * r
    pos[i * 3 + 1] = y
    pos[i * 3 + 2] = Math.sin(th) * r
    seed[i] = hash(i)
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1))
  const uniforms = {
    uTime: { value: 0 },
    uBass: { value: 0 },
    uMid: { value: 0 },
    uHigh: { value: 0 },
    uPR: { value: Math.min(devicePixelRatio, 1.75) },
  }
  const mat = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: NOISE + `
      attribute float aSeed; uniform float uTime, uBass, uMid, uHigh, uPR; varying float vGlow; varying float vMix;
      void main(){
        vec3 p = position;
        float n = snoise(p*1.6 + vec3(0.0, uTime*0.25, 0.0));
        float n2 = snoise(p*4.0 + uTime*0.6);
        float amp = 0.12 + uBass*0.55 + uMid*0.25;
        vec3 d = p * (1.55 + n*amp + n2*(0.03 + uHigh*0.25));
        vGlow = 0.35 + smoothstep(-0.4, 0.9, n)*0.65;
        vMix = smoothstep(-0.6, 0.8, n2 + p.y*0.4);
        vec4 mv = modelViewMatrix*vec4(d,1.0);
        gl_PointSize = (1.1 + aSeed*1.6 + uBass*2.0) * uPR * (5.0 / -mv.z);
        gl_Position = projectionMatrix*mv;
      }`,
    fragmentShader: `varying float vGlow; varying float vMix; uniform float uBass;
      void main(){
        float d = length(gl_PointCoord-0.5); float a = smoothstep(0.5,0.0,d);
        vec3 mint = vec3(0.49,0.95,0.77); vec3 gold = vec3(0.95,0.76,0.19);
        vec3 c = mix(mint, gold, vMix);
        gl_FragColor = vec4(c*a*vGlow*(0.55+uBass*0.8), a*vGlow);
      }`,
  })
  const pts = new THREE.Points(geo, mat)
  scene.add(pts)

  // orbit rings
  const ringMat = new THREE.MeshBasicMaterial({ color: 0x7cf2c4, transparent: true, opacity: 0.08, blending: THREE.AdditiveBlending, depthWrite: false })
  const rings: THREE.Mesh[] = []
  for (let i = 0; i < 3; i++) {
    const r = new THREE.Mesh(new THREE.TorusGeometry(1.95 + i * 0.16, 0.004, 8, 160), ringMat)
    r.rotation.set(1.15 + (i - 1) * 0.3, i * 0.5, 0)
    rings.push(r)
    scene.add(r)
  }

  const lv = [0, 0, 0, 0]
  const sm = [0, 0, 0]
  stage.onFrame = ({ t, dt, pointer }) => {
    levels(lv)
    const k = 1 - Math.exp(-10 * dt)
    sm[0] += (lv[0] - sm[0]) * k
    sm[1] += (lv[1] - sm[1]) * k
    sm[2] += (lv[2] - sm[2]) * k
    uniforms.uTime.value = t
    uniforms.uBass.value = sm[0]
    uniforms.uMid.value = sm[1]
    uniforms.uHigh.value = sm[2]
    pts.rotation.y = t * 0.08 + pointer.x * 0.3
    pts.rotation.x = Math.sin(t * 0.1) * 0.2 + pointer.y * 0.2
    rings.forEach((r, i) => {
      r.rotation.z = t * (0.05 + i * 0.03) * (i % 2 ? -1 : 1)
      r.scale.setScalar(1 + sm[0] * 0.08 * (i + 1))
    })
    ringMat.opacity = 0.06 + sm[2] * 0.3
  }

  return { dispose: () => stage.dispose() }
}
