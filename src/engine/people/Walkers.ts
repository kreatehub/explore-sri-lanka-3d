import * as THREE from 'three'
import { clone } from 'three/addons/utils/SkeletonUtils.js'
import type { World } from '../world/World'
import { type Library, PEOPLE, type PersonId } from './library'
import { lineAt, type Line } from './Crowd'
/** Many people walking the mapped streets. Each captured walk is baked once into a small texture, so a whole busy pavement costs a few draw calls. They are simulated, not real data. */
const CAST: PersonId[] = ['kurta', 'office', 'denim', 'purple', 'suit', 'knit', 'jacket', 'tourist', 'tunic', 'track', 'bluejacket'], N = 20, W = 1024, ANG = (a: number) => Math.atan2(Math.sin(a), Math.cos(a)), NEAR = 26
interface Kind { stride: number; pace: number; near: THREE.InstancedMesh[]; far: THREE.InstancedMesh[]; dispose(): void }
interface Man { k: number; x: number; y: number; z: number; head: number; pace: number; v: number; ph: number; size: number; line: Line; at: number; dir: 1 | -1; side: 1 | -1; off: number; want: number; scan: number; dodge: number }
const idle = () => new Promise(r => setTimeout(r, 0))
function patch(m: THREE.Material, pos: THREE.Texture, nor: THREE.Texture | null, n: number) {
  m.onBeforeCompile = s => {
    s.uniforms.tPos = { value: pos }; if (nor) s.uniforms.tNor = { value: nor }
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n attribute float aPh; uniform highp sampler2D tPos,tNor; ivec2 cell(float f){ int i=int(mod(f,${N}.))*${n}+gl_VertexID; return ivec2(i%${W},i/${W}); }`)
      .replace('#include <beginnormal_vertex>', `float fa=floor(aPh*${N}.),fk=fract(aPh*${N}.); vec3 objectNormal=normalize(mix(texelFetch(tNor,cell(fa),0).xyz,texelFetch(tNor,cell(fa+1.),0).xyz,fk)*2.-1.);`)
      .replace('#include <begin_vertex>', `float ga=floor(aPh*${N}.); vec3 transformed=mix(texelFetch(tPos,cell(ga),0).xyz,texelFetch(tPos,cell(ga+1.),0).xyz,fract(aPh*${N}.));`)
  }; m.customProgramCacheKey = () => `walk${n}`; return m
}
/** a light version of a body for people far away: vertices that sit within a few centimetres are joined */
function light(g: THREE.BufferGeometry, at: Float32Array) { const ix = g.index!, first = new Map<string, number>(), to = (i: number) => { const k = `${Math.round(at[i * 3] / .055)}_${Math.round(at[i * 3 + 1] / .055)}_${Math.round(at[i * 3 + 2] / .055)}`; let f = first.get(k); if (f === undefined) first.set(k, f = i); return f }, out: number[] = []; for (let i = 0; i < ix.count; i += 3) { const a = to(ix.getX(i)), b = to(ix.getX(i + 1)), c = to(ix.getX(i + 2)); if (a !== b && b !== c && c !== a) out.push(a, b, c) } const q = new THREE.BufferGeometry(); for (const k in g.attributes) q.setAttribute(k, g.attributes[k]); q.setIndex(out); return q }

export class Walkers {
  readonly root = new THREE.Group(); private kinds: Kind[] = []; private all: Man[] = []; private dead = false; private begun = false; private fresh = true; private share = 1; private o = { x: 0, z: 0, dx: 0, dz: 1 }; private M = new THREE.Matrix4(); private Q = new THREE.Quaternion(); private P = new THREE.Vector3(); private S = new THREE.Vector3(); private Y = new THREE.Vector3(0, 1, 0); private fr = new THREE.Frustum(); private B = new THREE.Sphere(new THREE.Vector3(), 1.5); private n = 0
  /** no strollers inside this circle, for example at a food stall */ clear: { x: number; z: number; r: number } | null = null
  constructor(private lib: Library, private w: World, private max: number, private reach: number, private kindsMax: number) {}
  get count() { return this.all.length }
  setTime(night: number, rain: number) { this.share = (1 - night * .25) * (1 - rain * .55) }
  reset() { this.all.length = 0; this.fresh = true }
  private async load() { for (const id of CAST.slice(0, this.kindsMax)) { try { const k = await this.bake(id); if (this.dead) { k?.dispose(); return } if (k) { this.kinds.push(k); this.root.add(...k.near, ...k.far) } } catch { /* the street simply has fewer kinds of people */ } } }
  private async bake(id: PersonId): Promise<Kind | null> {
    const [src, mo] = await Promise.all([this.lib.model(id), this.lib.motions(PEOPLE[id].sex)]), clip = mo.clips.get('walk'), info = mo.info.walk; if (!clip || !info) return null
    const body = clone(src) as THREE.Group, mix = new THREE.AnimationMixer(body), meshes: THREE.SkinnedMesh[] = []; mix.clipAction(clip).play(); body.traverse(o => { if ((o as THREE.SkinnedMesh).isSkinnedMesh) meshes.push(o as THREE.SkinnedMesh) }); const cap = this.max, out: Kind = { stride: info.stride ?? 1.4, pace: (info.stride ?? 1.4) / info.len, near: [], far: [], dispose: () => { for (const f of trash) f() } }, trash: (() => void)[] = []
    const parts = meshes.map(m => { const n = m.geometry.attributes.position.count, h = Math.ceil(n * N / W); return { m, n, h, p: new Uint16Array(W * h * 4), q: new Uint8Array(W * h * 4), at: new Float32Array(n * 3) } }), V = new THREE.Vector3(), H = THREE.DataUtils.toHalfFloat
    for (let f = 0; f < N; f++) {
      mix.setTime(f / N * clip.duration); body.updateMatrixWorld(true)
      for (const { m, n, p, q, at } of parts) {
        m.skeleton.update(); const g = new THREE.BufferGeometry(), a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { m.getVertexPosition(i, V).applyMatrix4(m.matrixWorld); a[i * 3] = V.x; a[i * 3 + 1] = V.y; a[i * 3 + 2] = V.z; const k = (f * n + i) * 4; p[k] = H(V.x); p[k + 1] = H(V.y); p[k + 2] = H(V.z); p[k + 3] = H(1) }
        if (!f) at.set(a); g.setAttribute('position', new THREE.BufferAttribute(a, 3)); g.setIndex(m.geometry.index); g.computeVertexNormals(); const N3 = g.attributes.normal; seams(at, N3 as THREE.BufferAttribute, m); for (let i = 0; i < n; i++) { const k = (f * n + i) * 4; q[k] = N3.getX(i) * 127.5 + 127.5; q[k + 1] = N3.getY(i) * 127.5 + 127.5; q[k + 2] = N3.getZ(i) * 127.5 + 127.5; q[k + 3] = 255 }
      }
      if (f & 1) await idle(); if (this.dead) return null
    }
    for (const { m, n, h, p, q, at } of parts) {
      const tp = new THREE.DataTexture(p, W, h, THREE.RGBAFormat, THREE.HalfFloatType), tn = new THREE.DataTexture(q, W, h); tp.needsUpdate = tn.needsUpdate = true; const g = new THREE.BufferGeometry(); for (const k of ['position', 'normal', 'uv']) g.setAttribute(k, m.geometry.attributes[k]); g.setIndex(m.geometry.index); const mat = patch((m.material as THREE.MeshStandardMaterial).clone(), tp, tn, n), dep = patch(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }), tp, null, n), far = light(g, at)
      for (const [geo, to] of [[g, out.near], [far, out.far]] as const) { const G = to === out.near ? geo.clone() : geo; G.setAttribute('aPh', new THREE.InstancedBufferAttribute(new Float32Array(cap), 1).setUsage(THREE.DynamicDrawUsage)); const im = new THREE.InstancedMesh(G, mat, cap); im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); im.customDepthMaterial = dep; im.count = 0; im.frustumCulled = false; im.castShadow = im.receiveShadow = true; to.push(im); trash.push(() => { G.dispose(); im.dispose() }) }
      trash.push(() => { tp.dispose(); tn.dispose(); mat.dispose(); dep.dispose() })
    }
    return out
  }
  /** a comfortable line to walk, measured from the middle of the street */
  private footway(x: number, z: number, dx: number, dz: number, side: number) { let road = 0; for (let d = 1; d < 13; d += .6) { const g = this.w.groundAt(x - dz * side * d, z + dx * side * d); if (!g) break; if (g.cls === 'walk' || g.cls === 'paved') return d + .7; if (g.cls === 'road') road = d; else if (d - road > 1.5) break } return Math.max(1.3, road + .55) }
  /** the kind of person seen least so far, so the street stays varied */
  private rare() { const n = this.kinds.map(() => Math.random() * 2.5); for (const p of this.all) if (p.k < n.length) n[p.k]++; return n.indexOf(Math.min(...n)) }
  private ok(x: number, z: number) { const g = this.w.groundAt(x, z); if (!g || g.cls === 'rail' || g.cls === 'pool' || this.w.indoors(x, z)) return null; return this.w.resolve({ x, z }, .25, g.y, g.y + 1.7) ? null : g }
  private spawn(px: number, pz: number) {
    const R = this.reach, ls = this.w.streetsNear(px, pz, R); if (!ls.length) return
    for (let k = 0; k < 10; k++) {
      const l = ls[Math.floor(Math.random() * ls.length)], at = Math.random() * l.total, q = lineAt(l, at, this.o), d0 = Math.hypot(q.x - px, q.z - pz); if (l.total < 12 || d0 > R || d0 < (this.fresh ? 5 : 32)) continue; if (this.clear && Math.hypot(q.x - this.clear.x, q.z - this.clear.z) < this.clear.r + 6) continue
      const side = Math.random() < .5 ? 1 : -1, off = this.footway(q.x, q.z, q.dx, q.dz, side) + Math.random() * 1.1 - .2, x = q.x - q.dz * side * off, z = q.z + q.dx * side * off; this.B.center.set(x, 3, z); if (!this.fresh && d0 < 70 && this.fr.intersectsSphere(this.B)) continue; const g = this.ok(x, z); if (!g) continue
      const kind = this.rare(), dir = Math.random() < .5 ? 1 : -1, base = { k: kind, x, y: g.y, z, head: Math.atan2(q.dx, q.dz) + (dir < 0 ? Math.PI : 0), pace: this.kinds[kind].pace * (.84 + Math.random() * .26), v: 0, ph: Math.random(), size: .95 + Math.random() * .08, line: l, at, dir, side, off, want: off, scan: Math.random() * 1.5, dodge: 0 } as Man; base.v = base.pace; this.all.push(base)
      // friends often walk side by side
      if (Math.random() < .35 && this.all.length < this.max) { const o2 = off + .75, x2 = q.x - q.dz * side * o2, z2 = q.z + q.dx * side * o2, g2 = this.ok(x2, z2); if (g2) this.all.push({ ...base, k: this.rare(), x: x2, z: z2, y: g2.y, off: o2, want: o2, ph: Math.random(), size: .95 + Math.random() * .08, scan: 1.5 }) }
      return
    }
  }
  /** speed: how fast the player moves, so people step out of the way of a tuk-tuk */
  update(dt: number, px: number, pz: number, speed: number, cam: THREE.Camera) {
    if (!this.begun) { this.begun = true; void this.load() } if (!this.kinds.length || !this.root.visible) return; this.n++; this.fr.setFromProjectionMatrix(this.M.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse))
    const want = Math.round(this.max * this.share * this.kinds.length / this.kindsMax); for (let i = this.fresh ? 12 : 1; i-- && this.all.length < want;) this.spawn(px, pz); if (this.all.length >= want * .9) this.fresh = false
    for (const k of this.kinds) for (const m of [...k.near, ...k.far]) m.count = 0
    for (let i = this.all.length - 1; i >= 0; i--) {
      const p = this.all[i], dx = p.x - px, dz = p.z - pz, d = Math.hypot(dx, dz) || .01; if (d > this.reach + 25 || p.k >= this.kinds.length || this.all.length > want + 4 && d > 45) { this.all.splice(i, 1); continue }
      this.B.center.set(p.x, p.y + .9, p.z); const seen = this.fr.intersectsSphere(this.B), q = lineAt(p.line, p.at, this.o); if (p.at <= .5 && p.dir < 0 || p.at >= p.line.total - .5 && p.dir > 0) this.join(p, q.x, q.z)
      p.scan -= dt; if (p.scan < 0) { p.scan = 1.2 + Math.random() * .8; const a = lineAt(p.line, p.at, this.o), f = this.footway(a.x, a.z, a.dx, a.dz, p.side); if (Math.abs(f - p.want) > 1.4) p.want = f + Math.random() * .6 } p.off += (p.want - p.off) * (1 - Math.exp(-1.2 * dt))
      const near = d < 3 + speed * .55, a = lineAt(p.line, THREE.MathUtils.clamp(p.at + p.dir * 2.4, 0, p.line.total), this.o); p.dodge += ((near ? 1 : 0) - p.dodge) * (1 - Math.exp(-(near ? 8 : 1.5) * dt)); const out = p.off + p.dodge * (speed > 4 ? 1.5 : .5); let h = Math.atan2(a.x - a.dz * p.side * out - p.x, a.z + a.dx * p.side * out - p.z), v = p.pace; if (speed <= 4 && d < 2 && Math.cos(Math.atan2(-dx, -dz) - h) > .2) h += Math.sin(Math.atan2(-dx, -dz) - h) > 0 ? -.8 : .8
      p.head += ANG(h - p.head) * (1 - Math.exp(-5 * dt)); v *= .35 + .65 * Math.max(0, Math.cos(ANG(h - p.head))); p.v += (v - p.v) * (1 - Math.exp(-6 * dt)); let mx = Math.sin(p.head) * p.v * dt, mz = Math.cos(p.head) * p.v * dt; const gap = speed > 4 ? 1.6 : .55; if (d < gap) { mx += dx / d * dt * (speed > 4 ? 6 : 1.4); mz += dz / d * dt * (speed > 4 ? 6 : 1.4) }
      p.at = THREE.MathUtils.clamp(p.at + p.dir * p.v * dt, 0, p.line.total); p.ph = (p.ph + p.v * dt / this.kinds[p.k].stride / p.size) % 1
      if (d < 45 || (this.n + i) % 5 === 0) { const c = { x: p.x + mx, z: p.z + mz }; if (this.w.resolve(c, .26, p.y, p.y + 1.7)) p.want = p.off = Math.max(.8, p.off - dt); const g = this.w.groundAt(c.x, c.z); if (g && Math.abs(g.y - p.y) < 1) { p.x = c.x; p.z = c.z; p.y += (g.y - p.y) * (1 - Math.exp(-14 * dt * (d < 45 ? 1 : 5))) } else { p.dir = -p.dir as 1 | -1; p.side = -p.side as 1 | -1 } } else { p.x += mx; p.z += mz }
      if (this.clear && Math.hypot(p.x - this.clear.x, p.z - this.clear.z) < this.clear.r) { if (seen) { p.dir = -p.dir as 1 | -1; p.head += Math.PI; p.x -= mx * 2; p.z -= mz * 2 } else { this.all.splice(i, 1); continue } }
      if (!seen && d > 14) continue; this.M.compose(this.P.set(p.x, p.y, p.z), this.Q.setFromAxisAngle(this.Y, p.head), this.S.setScalar(p.size)); for (const m of d < NEAR ? this.kinds[p.k].near : this.kinds[p.k].far) { m.setMatrixAt(m.count, this.M); m.geometry.attributes.aPh.setX(m.count++, p.ph) }
    }
    for (const k of this.kinds) for (const m of [...k.near, ...k.far]) { m.visible = m.count > 0; if (m.count) { m.instanceMatrix.needsUpdate = true; m.geometry.attributes.aPh.needsUpdate = true } }
  }
  private join(p: Man, x: number, z: number) {
    const c = this.w.streetsNear(x, z, 14).filter(l => l !== p.line && l.total > 10); if (!c.length) { p.dir = -p.dir as 1 | -1; p.at += p.dir; return }
    const l = c[Math.floor(Math.random() * c.length)]; let b = 1e9, at = 0; for (let s = 0; s <= l.total; s += 2) { const q = lineAt(l, s, this.o), r = Math.hypot(q.x - p.x, q.z - p.z); if (r < b) { b = r; at = s } } const q = lineAt(l, at, this.o); p.line = l; p.at = at; p.side = (p.x - q.x) * -q.dz + (p.z - q.z) * q.dx > 0 ? 1 : -1; p.dir = at < 3 ? 1 : at > l.total - 3 ? -1 : Math.cos(Math.atan2(q.dx, q.dz) - p.head) > 0 ? 1 : -1; p.want = this.footway(q.x, q.z, q.dx, q.dz, p.side); p.scan = 1
  }
  dispose() { this.dead = true; for (const k of this.kinds) k.dispose() }
}
/** share the light direction across texture seams, so cloth looks smooth */
const joins = new WeakMap<object, Int32Array>()
function seams(at: Float32Array, nor: THREE.BufferAttribute, m: THREE.SkinnedMesh) { let j = joins.get(m); const n = nor.count; if (!j) { j = new Int32Array(n); const f = new Map<string, number>(); for (let i = 0; i < n; i++) { const k = `${at[i * 3].toFixed(4)}_${at[i * 3 + 1].toFixed(4)}_${at[i * 3 + 2].toFixed(4)}`, q = f.get(k); if (q === undefined) f.set(k, i); j[i] = q ?? i } joins.set(m, j) } const a = nor.array as Float32Array; for (let i = 0; i < n; i++) if (j[i] !== i) for (let c = 0; c < 3; c++) a[j[i] * 3 + c] += a[i * 3 + c]; for (let i = 0; i < n; i++) { const b = j[i] * 3, l = j[i] === i ? Math.hypot(a[b], a[b + 1], a[b + 2]) || 1 : 1; for (let c = 0; c < 3; c++) a[i * 3 + c] = a[b + c] / l } }
