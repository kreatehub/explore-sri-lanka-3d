import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { Kit } from '../world/kit'
import { shared } from '../world/materials'

/** light bulbs: a solid coloured core that reads by day, plus a halo that only shows at night */
export class Bulbs {
  readonly mesh: THREE.Points; n = 0; private g = new THREE.BufferGeometry(); private p: Float32Array; private c: Float32Array; private a: Float32Array; readonly u = { uTime: shared.uTime, uNight: shared.uNight, uH: { value: 600 } }
  constructor(readonly max: number) {
    this.p = new Float32Array(max * 3); this.c = new Float32Array(max * 3); this.a = new Float32Array(max * 3)
    this.g.setAttribute('position', new THREE.BufferAttribute(this.p, 3)); this.g.setAttribute('aC', new THREE.BufferAttribute(this.c, 3)); this.g.setAttribute('aA', new THREE.BufferAttribute(this.a, 3))
    this.mesh = new THREE.Points(this.g, new THREE.ShaderMaterial({ uniforms: this.u, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
      vertexShader: 'attribute vec3 aC; attribute vec3 aA; uniform float uTime,uNight,uH; varying vec3 vC; varying float vK,vR; void main(){ float t=aA.y*6.283; float tw=.72+.28*sin(uTime*(1.3+aA.y)+t*7.); vK=aA.z*tw; vC=aC; vec4 m=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; float s=aA.x*(1.+6.*uNight*aA.z); vR=1.+6.*uNight*aA.z; gl_PointSize=clamp(s*uH/max(.1,-m.z),uNight*aA.z>.2?2.2:0.,uH*.35); }',
      fragmentShader: 'uniform float uNight; varying vec3 vC; varying float vK,vR; void main(){ float d=length(gl_PointCoord-.5)*2.; float core=1.-smoothstep(.75,1.,d*vR*.8); float h=max(0.,1.-d); vec3 c=mix(vC*.62,mix(vC,vec3(1.),.22)*3.4,vK*uNight); vec3 o=c*core+vC*(h*h*h*.55+pow(h,9.)*.5)*vK*uNight; if(max(core,h*vK*uNight)<.01) discard; gl_FragColor=vec4(o,core); }' })); this.mesh.frustumCulled = false; this.mesh.renderOrder = 4
  }
  clear() { this.n = 0 }
  add(x: number, y: number, z: number, c: THREE.Color, size = .09, on = 1) { if (this.n >= this.max) return; const i = this.n++ * 3; this.p[i] = x; this.p[i + 1] = y; this.p[i + 2] = z; this.c[i] = c.r; this.c[i + 1] = c.g; this.c[i + 2] = c.b; this.a[i] = size; this.a[i + 1] = (i * .618034) % 1; this.a[i + 2] = on }
  /** how much power each bulb gets, for the blackout game */
  power(f: (x: number, z: number) => number) { for (let i = 0; i < this.n * 3; i += 3) this.a[i + 2] = f(this.p[i], this.p[i + 2]); this.g.attributes.aA.needsUpdate = true }
  flush() { this.g.setDrawRange(0, this.n); for (const k of ['position', 'aC', 'aA']) this.g.attributes[k].needsUpdate = true }
}
const rnd = (s: number) => () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296 }
export const XMAS = ['#ff3b3b', '#ffc23d', '#3ddc6a', '#4aa8ff', '#ff6fb1'].map(c => new THREE.Color(c)), WARM = new THREE.Color('#ffc069')
export function starGeometry(R = 1, r = .42, d = .22) {
  const p: number[] = [], n = 10; for (let i = 0; i < n; i++) { const A = (k: number) => { const a = k / n * Math.PI * 2 + Math.PI / 2, q = k % 2 ? r : R; return [Math.cos(a) * q, Math.sin(a) * q, 0] }, a = A(i), b = A((i + 1) % n); p.push(...a, ...b, 0, 0, d, ...b, ...a, 0, 0, -d) }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); const c: number[] = [], N = g.attributes.normal; for (let i = 0; i < N.count; i++) { const v = .78 + .22 * Math.abs(N.getX(i)) + (N.getY(i) > 0 ? .12 : 0); c.push(v, v, v) } g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); return g
}
export const TREE_H = 13
/** a fir with real branch layers, baubles, gifts and a star */
export function christmasTree() {
  const r = rnd(11), pos: number[] = [], col: number[] = [], C = new THREE.Color(), tiers = 26
  const tri = (a: number[], b: number[], c: number[], x: THREE.Color, y: THREE.Color) => { pos.push(...a, ...b, ...c); for (const q of [x, y, y]) col.push(q.r, q.g, q.b) }
  for (let t = 0; t < tiers; t++) {
    const f = t / (tiers - 1), y = 1.5 + f * (TREE_H - 2.6), R = 3.9 * Math.pow(1 - f, .86) + .28, n = Math.max(9, Math.round(34 * (1 - f) + 9)), off = r() * 6
    for (let k = 0; k < n; k++) {
      const a = off + k / n * 6.283 + (r() - .5) * .16, L = R * (.84 + r() * .26), dr = .28 * L + r() * .16, w = .2 + .13 * L, px = -Math.sin(a), pz = Math.cos(a), cx = Math.cos(a), cz = Math.sin(a), dark = C.set('#0d3a22').clone().multiplyScalar(.8 + r() * .5), tip = new THREE.Color('#2f7d45').multiplyScalar(.75 + r() * .55), in0 = [cx * .1, y + .5, cz * .1]
      // each branch: spine with paired sprays of needles
      for (let s = 0; s < 3; s++) { const u = .3 + s * .27, v = Math.min(1, u + .43), bx = cx * L * u, by = y + .34 * (1 - u) - dr * u * u, bz = cz * L * u, ex = cx * L * v, ey = y + .34 * (1 - v) - dr * v * v - .05, ez = cz * L * v, W = w * (1.25 - u * .55); tri([bx * .72, by + .16, bz * .72], [ex + px * W, ey - .1, ez + pz * W], [ex, ey + .06, ez], dark, tip); tri([bx * .72, by + .16, bz * .72], [ex, ey + .06, ez], [ex - px * W, ey - .1, ez - pz * W], dark, tip) }
      tri(in0, [cx * L * .5 + px * w * .6, y - dr * .2, cz * L * .5 + pz * w * .6], [cx * L * .5 - px * w * .6, y - dr * .2, cz * L * .5 - pz * w * .6], dark, dark)
    }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals()
  // round the shading so the layers read as one soft volume
  const N = g.attributes.normal, P = g.attributes.position, V = new THREE.Vector3(); for (let i = 0; i < N.count; i++) { V.set(P.getX(i), .9, P.getZ(i)).normalize(); V.x += N.getX(i) * .45; V.y += Math.abs(N.getY(i)) * .45; V.z += N.getZ(i) * .45; V.normalize(); N.setXYZ(i, V.x, V.y, V.z) }
  const core = new Kit(); core.cyl(.34, .2, 3, '#4a3423', 0, -.2, 0, 10); core.add(new THREE.ConeGeometry(2.4, TREE_H - 2.6, 12), '#082615', [0, 1.7 + (TREE_H - 2.6) / 2, 0]); core.cyl(1.5, 1.6, .55, '#8e1f2b', 0, 0, 0, 24); core.cyl(1.66, 1.66, .1, '#e8c46a', 0, .52, 0, 24)
  const G = ['#c8283c', '#1f8f5a', '#e8b84a', '#2f6fc4', '#efe6d2', '#8a3fa0'], q = rnd(5); for (let k = 0; k < 13; k++) { const a = k / 13 * 6.283 + q() * .2, R = 2.45 + q() * .75, s = .5 + q() * .45, h = s * (.6 + q() * .6), x = Math.cos(a) * R, z = Math.sin(a) * R, ry = q() * 3, c = G[k % 6], b = G[(k + 2) % 6]; core.box(s, h, s, c, x, 0, z, ry); core.box(s * 1.02, h * 1.01, s * .16, b, x, 0, z, ry); core.box(s * .16, h * 1.01, s * 1.02, b, x, 0, z, ry); core.add(new THREE.TorusGeometry(s * .13, s * .04, 5, 10), b, [x + .07, h + s * .1, z], [0, ry, .5]); core.add(new THREE.TorusGeometry(s * .13, s * .04, 5, 10), b, [x - .07, h + s * .1, z], [0, ry, -.5]) }
  const balls: THREE.BufferGeometry[] = [], at: { x: number; y: number; z: number; k: number }[] = [], u = rnd(21), bc = ['#d92b3f', '#e9b63f', '#f2ead8', '#2c78c9', '#c23b8a']
  for (let k = 0; k < 120; k++) { const f = Math.pow((k + .5) / 120, 1.25), y = 1.55 + f * (TREE_H - 3), a = k * 2.39996, R = (3.9 * Math.pow(1 - f, .86) + .28) * .93, s = .1 + u() * .08, b = new THREE.SphereGeometry(s, 12, 8).translate(Math.cos(a) * R, y - .28 * R, Math.sin(a) * R), c = new THREE.Color(bc[k % 5]), v = new Float32Array(b.attributes.position.count * 3); for (let i = 0; i < v.length; i += 3) c.toArray(v, i); b.setAttribute('color', new THREE.BufferAttribute(v, 3)); balls.push(b) }
  for (let k = 0; k < 330; k++) { const f = Math.pow(k / 330, 1.1), a = f * 6.283 * 10, R = (3.9 * Math.pow(1 - f, .86) + .28) * (.95 + u() * .08), y = 1.5 + f * (TREE_H - 2.7) - .24 * R + .18; at.push({ x: Math.cos(a) * R, y, z: Math.sin(a) * R, k }) }
  return { fir: g, core: core.geo(), balls: mergeGeometries(balls)!, star: starGeometry(.85, .36, .26).translate(0, TREE_H + .25, 0), lights: at }
}
/** Vesak pandal: a frame of chasing bulbs. Patterns only; no sacred figures are drawn. */
export function pandal() {
  const w = 11, h = 12.5, k = new Kit(), s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(-w / 2, h * .55); s.quadraticCurveTo(-w * .5, h * .78, -w * .26, h * .8); s.quadraticCurveTo(-w * .12, h * .84, 0, h); s.quadraticCurveTo(w * .12, h * .84, w * .26, h * .8); s.quadraticCurveTo(w * .5, h * .78, w / 2, h * .55); s.lineTo(w / 2, 0); s.closePath()
  const g = new THREE.ShapeGeometry(s, 16).translate(0, 1.4, 0); for (const x of [-w / 2, -w / 4, w / 4, w / 2]) { k.cyl(.09, .07, x % 5.5 ? h * .8 : h * .62, '#a98a52', x, 0, -.25, 7); k.add(new THREE.CylinderGeometry(.06, .06, 7, 6), '#a98a52', [x, 3, -1.7], [.48, 0, 0]) } for (let y = 1.2; y < h * .8; y += 2.1) k.add(new THREE.CylinderGeometry(.05, .05, w, 6), '#96794a', [0, y, -.25], [0, 0, Math.PI / 2])
  const mat = new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { uTime: shared.uTime, uNight: shared.uNight, uOn: { value: 1 } }, vertexShader: 'varying vec2 v; void main(){ v=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec2 v; uniform float uTime,uNight,uOn; vec3 pal(float k){ k=mod(floor(k),6.); return k<1.?vec3(1.,.16,.14):k<2.?vec3(1.,.78,.16):k<3.?vec3(.12,.85,.34):k<4.?vec3(.16,.45,1.):k<5.?vec3(1.,.42,.1):vec3(.95,.25,.75); }
      vec4 rose(vec2 p,float R,float dir){ float r=length(p),a=atan(p.y,p.x); if(r>R) return vec4(0.); float st=.24; float ring=floor(r/st); float n=max(6.,floor(6.283*(ring+.5)*st/.25)); n=floor(n/6.)*6.; float id=floor((a/6.283+.5)*n); float ca=(id+.5)/n*6.283-3.1416; vec2 c=vec2(cos(ca),sin(ca))*(ring+.5)*st; float petal=.5+.5*cos(a*(R>2.?12.:8.)+ring*.5); float b=smoothstep(.1,.055,length(p-c)); float ph=ring*.8+dir*uTime*2.2+floor(petal*2.); float on=.35+.65*step(.45,fract(id/6.*1.+ring*.17-dir*uTime*.45)); return vec4(pal(ph)*on,b); }
      void main(){ vec2 p=v-vec2(0.,1.4); vec3 base=mix(vec3(.2,.05,.13),vec3(.09,.05,.2),clamp(p.y/12.,0.,1.)); vec4 q=rose(p-vec2(0.,5.6),3.3,1.); vec3 paint=vec3(0.); float m=0.; if(q.a>0.||length(p-vec2(0.,5.6))<3.3){ m=q.a; paint=q.rgb; base=mix(base,vec3(.36,.1,.12),.6); }
        for(int i=0;i<4;i++){ vec2 c=vec2(i<2?-3.9:3.9,(i==0||i==2)?2.1:7.2); float R=1.35; if(length(p-c)<R){ vec4 s=rose(p-c,R,i<2?-1.:1.); m=s.a; paint=s.rgb; base=mix(base,vec3(.1,.12,.36),.7); } }
        vec2 g=vec2(p.x,p.y); float ed=min(5.5-abs(p.x),min(p.y,20.)); float t=.27; vec2 gi=floor(g/t); if(ed<.8||(p.y>9.4)){ float b=smoothstep(.1,.06,length(fract(g/t)-.5)*t); float k=gi.x+gi.y; m=b; paint=pal(k*.25-uTime*2.5)*(.4+.6*step(.5,fract(k*.125-uTime*.8))); base=vec3(.3,.13,.05); }
        vec3 day=mix(base*1.5,paint*.75+.1,m); vec3 nite=base*.16+paint*m*3.6*uOn*uOn; vec3 c=mix(day,nite,uNight); gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }` })
  return { face: g, frame: k.geo(), mat }
}
/** the Buddhist flag: blue, yellow, red, white, orange, then all five stacked */
export function flagGeometry() {
  const p: number[] = [], c: number[] = [], cs = ['#0b3fae', '#ffd200', '#d8182c', '#ffffff', '#ff7a1a'].map(q => new THREE.Color(q)), rect = (x0: number, y0: number, x1: number, y1: number, k: THREE.Color) => { p.push(x0, y0, 0, x1, y0, 0, x1, y1, 0, x0, y0, 0, x1, y1, 0, x0, y1, 0); for (let i = 0; i < 6; i++) c.push(k.r, k.g, k.b) }
  for (let i = 0; i < 5; i++) { rect(-.45 + i * .15, -.62, -.3 + i * .15, -.02, cs[i]); rect(.3, -.14 - i * .12, .45, -.02 - i * .12, cs[i]) } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.computeVertexNormals(); return g
}
export function lampGeometry() { return new Kit().lathe([[0, 0], [.09, 0], [.13, .04], [.15, .075], [.12, .07], [0, .045]], '#a4532f', 0, 0, 0, 14).geo() }
export function floatGeometry() { const k = new Kit(); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283; k.add(new THREE.ConeGeometry(.17, .62, 4), i % 2 ? '#ffb3cc' : '#ff86ad', [Math.cos(a) * .36, .17, Math.sin(a) * .36], [Math.sin(a) * .8, 0, -Math.cos(a) * .8], [1, 1, 1]) } k.cyl(.17, .15, .34, '#fff0c4', 0, .02, 0, 10); return k.geo() }
/** Santa hat fitted to a unit head: opening radius 1 at y 0 */
export function hatGeometry() {
  const k = new Kit(), red = '#c3172b'; const path = [[0, 0, .98], [.02, .55, .86], [.1, 1.05, .66], [.32, 1.45, .46], [.68, 1.62, .3], [1.02, 1.48, .18], [1.2, 1.18, .1]], seg = 18, p: number[] = []
  const at = (i: number, a: number) => { const [x, y, r] = path[i], q = path[Math.min(path.length - 1, i + 1)], o = path[Math.max(0, i - 1)], t = Math.atan2(q[1] - o[1], q[0] - o[0]) - Math.PI / 2, fold = 1 + .045 * Math.sin(a * 5 + i * 1.7); return [x + Math.cos(a) * r * Math.cos(t) * fold, y + Math.cos(a) * r * Math.sin(t) * fold, Math.sin(a) * r * fold] }
  for (let i = 0; i < path.length - 1; i++) for (let s = 0; s < seg; s++) { const a = s / seg * 6.283, b = (s + 1) / seg * 6.283, A = at(i, a), B = at(i, b), C = at(i + 1, b), D = at(i + 1, a); p.push(...A, ...C, ...B, ...A, ...D, ...C) } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); k.add(g, red)
  const fur = new THREE.TorusGeometry(1, .24, 10, 28).rotateX(Math.PI / 2), v = fur.attributes.position, r = rnd(4); for (let i = 0; i < v.count; i++) v.setXYZ(i, v.getX(i) + (r() - .5) * .05, v.getY(i) + (r() - .5) * .05, v.getZ(i) + (r() - .5) * .05); k.add(fur, '#f6f1e8'); k.add(new THREE.IcosahedronGeometry(.27, 2), '#f6f1e8', [1.22, .95, 0]); return k.geo()
}
