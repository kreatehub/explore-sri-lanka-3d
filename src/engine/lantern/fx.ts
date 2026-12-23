import * as THREE from 'three'
import { ConvexGeometry } from 'three/addons/geometries/ConvexGeometry.js'

/** Paper lantern in the shape of a Vesak atapattama: eight triangles, six squares, paper tails. */
export function lanternGeometry() {
  const v: THREE.Vector3[] = []; for (const a of [-1, 1]) for (const b of [-1, 1]) v.push(new THREE.Vector3(a, b, 0), new THREE.Vector3(a, 0, b), new THREE.Vector3(0, a, b))
  const g = new ConvexGeometry(v).scale(.2, .2, .2) as THREE.BufferGeometry, pos = [...g.attributes.position.array], nor = g.attributes.normal, col: number[] = []
  for (let i = 0; i < nor.count; i++) { const square = Math.max(Math.abs(nor.getX(i)), Math.abs(nor.getY(i)), Math.abs(nor.getZ(i))) > .9; col.push(...(square ? [1, .93, .74] : [1, .42, .3])) }
  for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + .4, x = Math.cos(a) * .13, z = Math.sin(a) * .13, w = .035, dx = -Math.sin(a) * w, dz = Math.cos(a) * w, q = [[x - dx, -.17, z - dz], [x + dx, -.17, z + dz], [x + dx, -.52, z + dz], [x - dx, -.52, z - dz]]; for (const i of [0, 1, 2, 0, 2, 3, 0, 2, 1, 0, 3, 2]) { pos.push(...q[i]); col.push(1, .7, .45) } }
  g.dispose(); const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); o.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); return o
}
/** soft additive dots with their own size and colour */
export class Glows {
  readonly mesh: THREE.Points; private p: Float32Array; private c: Float32Array; private s: Float32Array
  constructor(readonly n: number) {
    const g = new THREE.BufferGeometry(); this.p = new Float32Array(n * 3); this.c = new Float32Array(n * 3); this.s = new Float32Array(n)
    g.setAttribute('position', new THREE.BufferAttribute(this.p, 3)); g.setAttribute('aC', new THREE.BufferAttribute(this.c, 3)); g.setAttribute('aS', new THREE.BufferAttribute(this.s, 1))
    this.mesh = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uH: { value: 600 } },
      vertexShader: 'attribute vec3 aC; attribute float aS; uniform float uH; varying vec3 vC; void main(){ vC=aC; vec4 m=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; gl_PointSize=aS<=0.?0.:clamp(aS*uH/max(.1,-m.z),1.5,uH*.8); }',
      fragmentShader: 'varying vec3 vC; void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.) discard; float a=1.-d; gl_FragColor=vec4(vC*(a*a*.75+pow(a,8.)*1.4),1.); }' })); this.mesh.frustumCulled = false; this.mesh.renderOrder = 5
  }
  set(i: number, x: number, y: number, z: number, size: number, r: number, g: number, b: number) { this.p[i * 3] = x; this.p[i * 3 + 1] = y; this.p[i * 3 + 2] = z; this.c[i * 3] = r; this.c[i * 3 + 1] = g; this.c[i * 3 + 2] = b; this.s[i] = size }
  flush(h: number) { (this.mesh.material as THREE.ShaderMaterial).uniforms.uH.value = h; for (const k of ['position', 'aC', 'aS']) this.mesh.geometry.attributes[k].needsUpdate = true }
}
export function poolMaterial() {
  const n = 64, d = new Uint8Array(n * n * 4); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const q = Math.max(0, 1 - Math.hypot(x - 31.5, y - 31.5) / 31.5), v = q * q * (3 - 2 * q) * 255, i = (y * n + x) * 4; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255 }
  const t = new THREE.DataTexture(d, n, n); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true
  return new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, fog: false })
}
/** a wisp of living dark: smoke body, cold rim, two pale eyes */
export function shadowMaterial(time: { value: number }) {
  return new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { uTime: time, uSeed: { value: 0 }, uLife: { value: 1 } }, vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec2 v; uniform float uTime,uSeed,uLife; float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){ vec2 p=v*2.-1.; float t=uTime*1.6+uSeed*9.; float w=n(vec2(p.x*2.5+uSeed*7.,p.y*2.2-t))*.6+n(vec2(p.x*6.,p.y*5.-t*1.8))*.3; float body=1.-length(vec2(p.x*(1.25-.35*p.y),(p.y-.08)*.95)); float a=smoothstep(.02,.34,body+(w-.45)*.55*(1.1-p.y*.6)); a*=smoothstep(-1.,-.55,p.y); a*=smoothstep(1.-uLife,1.25-uLife,w+.25);
        float rim=smoothstep(.75,.1,a)*a; vec3 c=mix(vec3(.012,.01,.03),vec3(.42,.32,1.),rim*1.9); vec2 e=vec2(abs(p.x)-.2,p.y-.3+.03*sin(t*.7)); float blink=step(.06,fract(t*.11)); float eye=smoothstep(.085,.05,length(e*vec2(1.,1.7+(1.-blink)*8.))); c=mix(c,vec3(.85,.95,1.),eye); gl_FragColor=vec4(c,max(a*.94,eye*a)); }` })
}
export const beamMaterial = (c: string) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uC: { value: new THREE.Color(c) }, uA: { value: .5 } }, vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying vec2 v; uniform vec3 uC; uniform float uA; void main(){ gl_FragColor=vec4(uC*uA*pow(1.-v.y,1.6),1.); }' })
