import * as THREE from 'three'
import { unpack, type CityManifest, type Landmark } from './format'
import type { TileData } from './tile.worker'
import { createMaterials, type Materials } from './materials'
import { arrayGeometry, facadeMesh } from './meshes'
import { speciesGeometry } from './vegetation'
import { propGeometry, type PropKind } from './props'
import { signMesh } from './signs'
import { CollisionSet } from './collision'
import { GROUND } from './layers'
import { BUILDERS, type Built } from '../landmarks'
import type { Quality } from '../settings'
import type { Sky } from './sky'

export interface GroundHit { y: number; cls: string }
/** What the character controller and camera need from ANY geographic backend. Swap the renderer, keep the player. */
export interface WorldQuery {
  groundAt(x: number, z: number): GroundHit | null
  resolve(p: { x: number; z: number }, r: number, y0: number, y1: number): boolean
  cast(ax: number, ay: number, az: number, bx: number, by: number, bz: number): number
}
interface Tile { i: number; j: number; ox: number; oz: number; data: TileData; group: THREE.Group; col: CollisionSet; trees: { mesh: THREE.InstancedMesh; id: number }[]; sign: THREE.Mesh | null; near: boolean }
const UPY = new THREE.Vector3(0, 1, 0), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), P = new THREE.Vector3(), S = new THREE.Vector3()
const FARCOL: Record<string, string> = { house: '#d8c8ac', shop: '#d9cdb8', apartment: '#ddd5c6', office: '#c4cdd2', colonial: '#e0d3ba', industrial: '#a9adaa', public: '#dcd5c6', temple: '#efeadb', kovil: '#d9a08a', mosque: '#e9e8dd', church: '#ebe6d8' }

import type { Line } from '../people/Crowd'
export class World implements WorldQuery {
  readonly root = new THREE.Group(); readonly mats: Materials; manifest!: CityManifest
  private base: string; private worker: Worker; private jobs = new Map<number, (r: { data?: TileData; error?: string }) => void>(); private seq = 0
  private tiles = new Map<string, Tile>(); private pending = new Set<string>(); private failed = new Map<string, number>(); private ready: { k: string; d: TileData; i: number; j: number }[] = []
  private farBoxes = new Map<string, THREE.InstancedMesh>(); private global = new CollisionSet(); private platforms: { ring: [number, number][]; y: number; x0: number; x1: number; z0: number; z1: number }[] = []
  private leafGeo = new Map<string, THREE.BufferGeometry>(); private propGeo = new Map<PropKind, THREE.BufferGeometry>(); private glow: THREE.MeshStandardMaterial[] = [];
  readonly built = new Map<string, Built>(); private sea!: THREE.Mesh; errors = 0
  constructor(private q: Quality, private sky: Sky, baseUrl: string) {
    this.base = baseUrl; this.mats = createMaterials(q.tex, q.aniso)
    this.worker = new Worker(new URL('./tile.worker.ts', import.meta.url), { type: 'module' })
    this.worker.onmessage = e => { const f = this.jobs.get(e.data.id); this.jobs.delete(e.data.id); f?.(e.data) }
    this.worker.onerror = e => { this.errors++; console.error('tile worker', e.message) }
  }
  private url = (f: string) => new URL(`${this.base}world/${this.manifest?.id ?? ''}/${f}`, document.baseURI).href
  async load(city: string, progress: (p: number, msg: string) => void) {
    progress(.05, 'Reading the city plan')
    const r = await fetch(new URL(`${this.base}world/${city}/city.json`, document.baseURI)); if (!r.ok) throw new Error(`City data could not be loaded (HTTP ${r.status})`)
    this.manifest = await r.json(); progress(.15, 'Laying out the skyline')
    const fr = await fetch(this.url('far.bin')); if (!fr.ok) throw new Error(`Skyline data could not be loaded (HTTP ${fr.status})`)
    this.buildFar(await unpack<{ groups: [string, number, number][]; kinds: string[] }>(fr)); progress(.3, 'Raising the landmarks')
    for (const l of this.manifest.landmarks) if (l.model && BUILDERS[l.model]) this.addLandmark(l)
    this.buildDecks()
    this.sea = new THREE.Mesh(new THREE.PlaneGeometry(24000, 24000, 1, 1).rotateX(-Math.PI / 2), this.sky.water); this.sea.renderOrder = -1; this.root.add(this.sea)
  }
  private addLandmark(l: Landmark) {
    const b = BUILDERS[l.model!](l, this.mats); this.built.set(l.id, b); this.root.add(b.group); if (b.glow) this.glow.push(...b.glow)
    for (const w of b.walls) this.global.ring(w.ring, w.y0, w.y1); for (const d of b.discs) this.global.disc(d.x, d.z, d.r, d.y1)
    for (const p of b.platforms) this.platforms.push({ ...p, x0: Math.min(...p.ring.map(q => q[0])), x1: Math.max(...p.ring.map(q => q[0])), z0: Math.min(...p.ring.map(q => q[1])), z1: Math.max(...p.ring.map(q => q[1])) })
  }
  private buildFar({ meta, arrays: A }: Awaited<ReturnType<typeof unpack<{ groups: [string, number, number][]; kinds: string[] }>>>) {
    const pos = new Float32Array(A.pos), col = new Float32Array(pos.length), nor = new Float32Array(pos.length); for (let i = 1; i < nor.length; i += 3) nor[i] = 1
    const cc: Record<string, THREE.Color> = { road: new THREE.Color('#85827a'), grass: new THREE.Color('#6f8a45'), urban: new THREE.Color('#8f8d68') }, land: number[] = []
    for (const [k, s, n] of meta.groups) if (k !== 'lake') { for (let q = s; q < s + n; q++) cc[k].toArray(col, A.idx[q] * 3); land.push(s, n) }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3))
    const idx = new Uint32Array(A.idx), lake = meta.groups.find(q => q[0] === 'lake')!; const lg = g.clone(); g.setIndex(new THREE.BufferAttribute(idx.slice(0, lake[1]), 1)); lg.setIndex(new THREE.BufferAttribute(idx.slice(lake[1], lake[1] + lake[2]), 1))
    const lp = lg.attributes.position; for (let q = lake[1]; q < lake[1] + lake[2]; q++) lp.setY(idx[q], .4)
    const ground = new THREE.Mesh(g, this.mats.farGround); ground.receiveShadow = false; this.root.add(ground, new THREE.Mesh(lg, this.sky.lake))
    // distant buildings, one instanced batch per tile so a batch can hide when the detailed tile arrives
    const B = A.boxes, by = new Map<string, number[]>(), C = 11; for (let o = 0; o < B.length; o += C) { const t = Math.round(B[o + 8]), k = `${Math.floor(t / 100)}_${t % 100}`; const a = by.get(k); if (a) a.push(o); else by.set(k, [o]) }
    const box = new THREE.BoxGeometry(1, 1, 1).translate(0, .5, 0), c = new THREE.Color()
    for (const [k, os] of by) {
      const m = new THREE.InstancedMesh(box, this.mats.far, os.length)
      os.forEach((o, n) => { const f = Math.sqrt(Math.min(1, B[o + 9])); M.compose(P.set(B[o], 0, B[o + 1]), Q.setFromAxisAngle(UPY, -B[o + 4]), S.set(B[o + 2] * 2 * f, B[o + 5], B[o + 3] * 2 * f)); m.setMatrixAt(n, M); const v = .86 + (B[o + 7] % 97) / 97 * .24; m.setColorAt(n, (B[o + 10] >= 0 ? c.setHex(B[o + 10]) : c.set(FARCOL[meta.kinds[B[o + 6]]])).multiplyScalar(v)) })
      m.computeBoundingSphere(); this.farBoxes.set(k, m); this.root.add(m)
    }
  }
  /** elevated expressway from mapped bridge levels */
  private buildDecks() {
    const pos: number[] = [], col: number[] = [], idx: number[] = [], add = (a: number[], b: number[], c: number[], d: number[], s: number[]) => { const n = pos.length / 3; pos.push(...a, ...b, ...c, ...d); for (let q = 0; q < 4; q++) col.push(...s); idx.push(n, n + 1, n + 2, n, n + 2, n + 3) }
    const asphalt = new THREE.Color('#5b5a56').toArray(), conc = new THREE.Color('#b9b5a9').toArray(), dark = new THREE.Color('#8d8a80').toArray()
    for (const d of this.manifest.decks) {
      const L = d.p.map((p, i) => { const a = d.p[Math.max(0, i - 1)], b = d.p[Math.min(d.p.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return { x: p[0], z: p[1], y: Math.max(p[2], 1.8) + .06, c: p[3], pier: p[4], nx: -(b[1] - a[1]) / l, nz: (b[0] - a[0]) / l } }), w = d.w / 2 + .6
      const at = (p: typeof L[0], u: number, h: number) => [p.x + p.nx * u, p.y + h, p.z + p.nz * u]
      for (let i = 0; i < L.length - 1; i++) {
        const a = L[i], b = L[i + 1], t = 1.5; add(at(a, -w, 0), at(a, w, 0), at(b, w, 0), at(b, -w, 0), asphalt); add(at(a, -w, -t), at(b, -w, -t), at(b, w, -t), at(a, w, -t), dark)
        for (const s of [-1, 1]) { add(at(a, s * w, -t), at(a, s * w, .95), at(b, s * w, .95), at(b, s * w, -t), conc); add(at(a, s * (w - .25), 0), at(a, s * (w - .25), .95), at(b, s * (w - .25), .95), at(b, s * (w - .25), 0), conc); add(at(a, s * w, .95), at(a, s * (w - .25), .95), at(b, s * (w - .25), .95), at(b, s * w, .95), conc) }
        if (a.c < 4.2) for (const s of [-1, 1]) { const p = at(a, s * w, 0), q = at(b, s * w, 0); this.global.edge(p[0], p[2], q[0], q[2], -5, a.y + 1) }
        if (a.c > 3 && a.pier && i % 5 === 2) { const r = 1, y0 = a.y - a.c - 1.5, y1 = a.y - 1.4, k = [[-r, -r], [r, -r], [r, r], [-r, r]].map(([u, v]) => [a.x + u, a.z + v]); k.forEach((p, n) => { const q = k[(n + 1) % 4]; add([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], conc) }); const h = [at(a, -w * .8, -1.45), at(a, w * .8, -1.45), at(a, w * .8, -2.6), at(a, -w * .8, -2.6)]; add(h[0], h[1], h[2], h[3], conc); this.global.ring(k, y0, y1) }
      }
    }
    if (!pos.length) return
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals()
    const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .9, side: THREE.DoubleSide })); m.castShadow = m.receiveShadow = true; this.root.add(m)
  }
  private leaf(id: number, lod: 0 | 1) { const k = `${id}_${lod}`; let g = this.leafGeo.get(k); if (!g) this.leafGeo.set(k, g = speciesGeometry(id, lod)); return g }
  private prop(k: PropKind) { let g = this.propGeo.get(k); if (!g) this.propGeo.set(k, g = propGeometry(k)); return g }

  /** stream tiles by distance; returns how many wanted tiles are still missing */
  update(x: number, z: number) {
    const m = this.manifest, T = m.tile, R = this.q.radius, want: { k: string; i: number; j: number; d: number }[] = []
    const rect = (i: number, j: number) => { const ax = m.x0 + i * T, az = m.z0 + j * T; return Math.hypot(Math.max(ax - x, 0, x - ax - T), Math.max(az - z, 0, z - az - T)) }
    const n = Math.ceil(R / T) + 1, ci = Math.floor((x - m.x0) / T), cj = Math.floor((z - m.z0) / T)
    for (let i = Math.max(0, ci - n); i <= Math.min(m.nx - 1, ci + n); i++) for (let j = Math.max(0, cj - n); j <= Math.min(m.nz - 1, cj + n); j++) { const d = rect(i, j); if (d < R) want.push({ k: `${i}_${j}`, i, j, d }) }
    want.sort((a, b) => a.d - b.d); let missing = 0
    for (const w of want) {
      if (this.tiles.has(w.k)) continue; missing++
      if (this.pending.has(w.k) || this.pending.size >= 3 || (this.failed.get(w.k) ?? 0) > performance.now()) continue
      this.pending.add(w.k); const id = ++this.seq
      this.jobs.set(id, r => { if (r.data) this.ready.push({ k: w.k, d: r.data, i: w.i, j: w.j }); else { this.errors++; console.warn('tile', w.k, r.error); this.pending.delete(w.k); this.failed.set(w.k, performance.now() + 4000) } })
      this.worker.postMessage({ id, url: this.url(`t_${w.i}_${w.j}.bin`), ox: m.x0 + w.i * T, oz: m.z0 + w.j * T })
    }
    const nx = this.ready.shift(); if (nx) { this.pending.delete(nx.k); if (rect(nx.i, nx.j) < R + 120) this.addTile(nx.k, nx.i, nx.j, nx.d) }
    for (const [k, t] of this.tiles) {
      const d = rect(t.i, t.j); if (d > R + 160) { this.dropTile(k, t); continue }
      const near = d < this.q.leafNear; if (near !== t.near) { t.near = near; for (const l of t.trees) { l.mesh.geometry = this.leaf(l.id, near ? 0 : 1) } }
      for (const l of t.trees) l.mesh.castShadow = d < 90
    }
    this.sea.position.set(Math.round(x / 50) * 50, 0, Math.round(z / 50) * 50)
    return missing
  }
  private instanced(g: THREE.BufferGeometry, mat: THREE.Material, n: number, set: (i: number) => void, group: THREE.Group, cast = true) {
    if (!n) return null; const m = new THREE.InstancedMesh(g, mat, n); for (let i = 0; i < n; i++) { set(i); m.setMatrixAt(i, M) } m.castShadow = cast; m.receiveShadow = true; m.computeBoundingSphere(); group.add(m); return m
  }
  private addTile(k: string, i: number, j: number, d: TileData) {
    const m = this.manifest, ox = m.x0 + i * m.tile, oz = m.z0 + j * m.tile, g = new THREE.Group(), col = new CollisionSet(), a = this.mats; g.position.set(ox, 0, oz)
    const t: Tile = { i, j, ox, oz, data: d, group: g, col, trees: [], sign: null, near: false }
    if (d.ground.idx.length) { const q = new THREE.Mesh(arrayGeometry(d.ground), a.ground); q.receiveShadow = true; g.add(q) }
    if (d.skirt.idx.length) { const q = new THREE.Mesh(arrayGeometry(d.skirt), a.ground); q.receiveShadow = true; g.add(q); (q.material as THREE.Material).side = THREE.DoubleSide }
    if (d.wear.idx.length) { const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.BufferAttribute(d.wear.pos, 3)); q.setAttribute('aAt', new THREE.BufferAttribute(d.wear.at, 3)); q.setIndex(new THREE.BufferAttribute(d.wear.idx, 1)); const h = new THREE.Mesh(q, a.wear); h.renderOrder = -1; g.add(h) }
    if (d.quads.idx.length) { const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.BufferAttribute(d.quads.pos, 3)); q.setAttribute('color', new THREE.BufferAttribute(d.quads.col, 3)); q.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(d.quads.pos.length).map((_, n) => n % 3 === 1 ? 1 : 0), 3)); q.setIndex(new THREE.BufferAttribute(d.quads.idx, 1)); const h = new THREE.Mesh(q, a.quads); h.receiveShadow = true; g.add(h) }
    if (d.buildings.idx.length) { const b = facadeMesh(d.buildings, a); b.castShadow = b.receiveShadow = true; g.add(b) }
    const up = (x: number, y: number, z: number, ang: number, s = 1) => M.compose(P.set(x, y, z), Q.setFromAxisAngle(UPY, -ang), S.set(s, s, s))
    const T = d.trees, bySp: number[][] = [[], [], [], [], [], []]; for (let o = 0; o < T.length; o += 6) { bySp[T[o + 3]]?.push(o); col.disc(ox + T[o], oz + T[o + 2], T[o + 3] === 1 ? .5 : .28, T[o + 1] + 5) }
    bySp.forEach((os, id) => { const q = this.instanced(this.leaf(id, 1), a.leaves, os.length, n => { const o = os[n], s = T[o + 4]; up(T[o], T[o + 1], T[o + 2], T[o] * 7.7 + T[o + 2] * 3.1, s) }, g, false); if (q) t.trees.push({ mesh: q, id }) })
    const G = d.signals
    this.instanced(this.prop('signal'), a.flat, G.length / 4, n => up(G[n * 4], G[n * 4 + 1], G[n * 4 + 2], G[n * 4 + 3]), g)
    const st = d.meta.stops; this.instanced(this.prop('stop'), a.flat, st.length, n => up(st[n][0], st[n][1], st[n][2], st[n][3]), g)
    for (const s of st) { const c = Math.cos(s[3]), e = Math.sin(s[3]), A = (u: number, v: number) => [ox + s[0] + c * u - e * v, oz + s[2] + e * u + c * v], p = A(-1.65, -.65), q = A(1.65, -.65); col.edge(p[0], p[1], q[0], q[1], s[1], s[1] + 2.4) }
    t.sign = signMesh(d.meta.signs, this.q.tex > 256); if (t.sign) g.add(t.sign)
    // solids
    let off = 0; for (const b of d.meta.buildings) { for (const n of b[8]) { if (!b[10] && b[2] < 2.2) for (let p = 0; p < n; p++) { const u = (off + p) * 2, v = (off + (p + 1) % n) * 2; col.edge(ox + d.rings[u] / 100, oz + d.rings[u + 1] / 100, ox + d.rings[v] / 100, oz + d.rings[v + 1] / 100, b[9] - 3, b[9] + b[1]) } off += n } }
    const wall: number[] = []; for (const l of d.meta.walls) for (let p = 0; p + 3 < l.length; p += 2) { const y = this.tileGround(t, ox + l[p], oz + l[p + 1])?.y ?? 2; col.edge(ox + l[p], oz + l[p + 1], ox + l[p + 2], oz + l[p + 3], y - 2, y + 2); wall.push(l[p], y, l[p + 1], l[p + 2], y, l[p + 3]) }
    if (wall.length) { const q: number[] = []; for (let n = 0; n < wall.length; n += 6) { const [x0, y0, z0, x1, y1, z1] = wall.slice(n, n + 6); q.push(x0, y0 - .5, z0, x1, y1 - .5, z1, x1, y1 + 1.9, z1, x0, y0 - .5, z0, x1, y1 + 1.9, z1, x0, y0 + 1.9, z0) } const b = new THREE.BufferGeometry(); b.setAttribute('position', new THREE.Float32BufferAttribute(q, 3)); b.computeVertexNormals(); const h = new THREE.Mesh(b, new THREE.MeshStandardMaterial({ color: '#d9d2c1', side: THREE.DoubleSide })); h.castShadow = true; g.add(h) }
    g.traverse(o => { o.matrixAutoUpdate = false; o.updateMatrix() }); this.lines.delete(k); this.tiles.set(k, t); this.root.add(g); const f = this.farBoxes.get(k); if (f) f.visible = false
  }
  private dropTile(k: string, t: Tile) {
    const shared = new Set<THREE.BufferGeometry>([...this.leafGeo.values(), ...this.propGeo.values()])
    t.group.traverse(o => { const m = o as THREE.Mesh; if ((o as THREE.InstancedMesh).isInstancedMesh) (o as THREE.InstancedMesh).dispose(); if (m.geometry && !shared.has(m.geometry)) m.geometry.dispose() })
    if (t.sign) { const s = t.sign.material as THREE.MeshStandardMaterial; s.map?.dispose(); s.dispose() }
    this.root.remove(t.group); this.tiles.delete(k); const f = this.farBoxes.get(k); if (f) f.visible = true
  }
  private tileAt(x: number, z: number) { const m = this.manifest; return this.tiles.get(`${Math.floor((x - m.x0) / m.tile)}_${Math.floor((z - m.z0) / m.tile)}`) }
  private tileGround(t: Tile, x: number, z: number): GroundHit | null {
    const lx = x - t.ox, lz = z - t.oz, n = this.manifest.tile / this.manifest.cell, c = Math.floor(lz / this.manifest.cell) * n + Math.floor(lx / this.manifest.cell), d = t.data, p = d.ground.pos, ix = d.ground.idx
    for (let q = d.cellStart[c]; q < d.cellStart[c + 1]; q++) {
      const f = d.cellTris[q] * 3, a = ix[f] * 3, b = ix[f + 1] * 3, e = ix[f + 2] * 3, ax = p[a], az = p[a + 2], ux = p[b] - ax, uz = p[b + 2] - az, vx = p[e] - ax, vz = p[e + 2] - az, wx = lx - ax, wz = lz - az, den = ux * vz - uz * vx; if (Math.abs(den) < 1e-9) continue
      const s = (wx * vz - wz * vx) / den, r = (ux * wz - uz * wx) / den; if (s >= -1e-3 && r >= -1e-3 && s + r <= 1.002) return { y: p[a + 1] + s * (p[b + 1] - p[a + 1]) + r * (p[e + 1] - p[a + 1]), cls: GROUND[d.triClass[d.cellTris[q]]] }
    }
    return null
  }
  groundAt(x: number, z: number): GroundHit | null {
    const t = this.tileAt(x, z); if (!t) return null; let g = this.tileGround(t, x, z)
    for (const p of this.platforms) if (x > p.x0 && x < p.x1 && z > p.z0 && z < p.z1) { let inside = false; for (let i = 0, j = p.ring.length - 1; i < p.ring.length; j = i++) { const [a, b] = p.ring[i], [c, d] = p.ring[j]; if (b > z !== d > z && x < (c - a) * (z - b) / (d - b) + a) inside = !inside } if (inside && (!g || p.y > g.y)) g = { y: p.y, cls: 'paved' } }
    return g
  }
  private sets(x: number, z: number) { const T = this.manifest.tile, r = [this.global]; for (const t of this.tiles.values()) if (x > t.ox - 80 && x < t.ox + T + 80 && z > t.oz - 80 && z < t.oz + T + 80) r.push(t.col); return r }
  resolve(p: { x: number; z: number }, r: number, y0: number, y1: number) { let h = false; for (const s of this.sets(p.x, p.z)) h = s.resolve(p, r, y0, y1) || h; return h }
  cast(ax: number, ay: number, az: number, bx: number, by: number, bz: number) { return Math.min(...this.sets(ax, az).map(s => s.cast(ax, ay, az, bx, by, bz))) }
  /** long sight line across every loaded tile */
  castFrom(ax: number, ay: number, az: number, bx: number, by: number, bz: number) { return Math.min(this.global.cast(ax, ay, az, bx, by, bz), ...[...this.tiles.values()].map(t => t.col.cast(ax, ay, az, bx, by, bz))) }
  loadedAt(x: number, z: number) { return !!this.tileAt(x, z) }
  get tileCount() { return this.tiles.size }
  streetAt(x: number, z: number): string | null {
    const t = this.tileAt(x, z); if (!t) return null; const lx = x - t.ox, lz = z - t.oz; let best = 28, name: string | null = null
    for (const [n, p] of t.data.meta.streets) for (let i = 0; i + 3 < p.length; i += 2) { const dx = p[i + 2] - p[i], dz = p[i + 3] - p[i + 1], s = Math.max(0, Math.min(1, ((lx - p[i]) * dx + (lz - p[i + 1]) * dz) / (dx * dx + dz * dz || 1))), d = Math.hypot(lx - p[i] - dx * s, lz - p[i + 1] - dz * s); if (d < best) { best = d; name = n } }
    return name
  }
  private lines = new Map<string, Line[]>()
  /** centre lines of named streets that pass within r metres */
  streetsNear(x: number, z: number, r: number) {
    const out: Line[] = []; for (const [k, t] of this.tiles) {
      if (x < t.ox - r || z < t.oz - r || x > t.ox + this.manifest.tile + r || z > t.oz + this.manifest.tile + r) continue
      let ls = this.lines.get(k); if (!ls) this.lines.set(k, ls = t.data.meta.streets.map(([, q]) => { const p = q.map((v, i) => v + (i % 2 ? t.oz : t.ox)), len = [0]; for (let i = 2; i < p.length; i += 2) len.push(len.at(-1)! + Math.hypot(p[i] - p[i - 2], p[i + 1] - p[i - 1])); return { p, len, total: len.at(-1)! } }).filter(l => l.total > 4))
      for (const l of ls) for (let i = 0; i + 3 < l.p.length; i += 2) { const dx = l.p[i + 2] - l.p[i], dz = l.p[i + 3] - l.p[i + 1], s = Math.max(0, Math.min(1, ((x - l.p[i]) * dx + (z - l.p[i + 1]) * dz) / (dx * dx + dz * dz || 1))); if (Math.hypot(x - l.p[i] - dx * s, z - l.p[i + 1] - dz * s) < r) { out.push(l); break } }
    } return out
  }
  /** true inside any mapped building; walls are solid, but nothing may be placed behind them */
  indoors(x: number, z: number) {
    for (const l of this.manifest.landmarks) for (const f of Object.values(l.footprints)) { const [cx, cz, hx, hz, a] = f.obb, dx = x - cx, dz = z - cz; if (Math.abs(dx * Math.cos(a) + dz * Math.sin(a)) < hx && Math.abs(dz * Math.cos(a) - dx * Math.sin(a)) < hz) return true }
    for (const t of this.tiles.values()) {
      const px = x - t.ox, pz = z - t.oz; if (px < -150 || pz < -150 || px > this.manifest.tile + 150 || pz > this.manifest.tile + 150) continue; const R = t.data.rings; let off = 0
      for (const b of t.data.meta.buildings) {
        const n = b[8].reduce((a, c) => a + c, 0), o = b[7], reach = Math.hypot(o[2], o[3]) + 1; if (b[2] > 2.5 || b[10] || Math.hypot(px - o[0], pz - o[1]) > reach) { off += n; continue }
        let v = false; for (const c of b[8]) { for (let k = 0; k < c; k++) { const i = (off + k) * 2, j = (off + (k + 1) % c) * 2, az = R[i + 1] / 100, bz = R[j + 1] / 100; if (az > pz !== bz > pz && px < (R[j] - R[i]) / 100 * (pz - az) / (bz - az) + R[i] / 100) v = !v } off += c } if (v) return true
      }
    }
    return false
  }
  freeSpot(x: number, z: number, minR: number, prefer = 0, sight?: { y: number; r: number; max: number }) {
    for (let r = minR; r < (sight?.max ?? minR + 160); r += 3) for (let k = 0; k < 20; k++) { const a = prefer + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * Math.PI / 10, p = { x: x + Math.cos(a) * r, z: z + Math.sin(a) * r }, g = this.groundAt(p.x, p.z); if (!g || g.cls === 'road' || g.cls === 'rail' || g.cls === 'pool') continue; const q = { ...p }; if (!this.resolve(q, 1.2, g.y, g.y + 1.8) && this.cast(p.x, g.y + 1.6, p.z, p.x - Math.cos(a) * 9, g.y + 2, p.z - Math.sin(a) * 9) > .98 && !this.indoors(p.x, p.z) && (!sight || this.cast(p.x, g.y + 1.6, p.z, p.x + Math.cos(a) * 5, g.y + 2, p.z + Math.sin(a) * 5) > .98 && this.castFrom(p.x + Math.cos(a) * 4, g.y + 2.2, p.z + Math.sin(a) * 4, x, sight.y, z) > 1 - sight.r / r)) return { ...p, y: g.y } }
    return null
  }
  /** outer wall lines of low buildings: ring in world metres, eave height, stable seed */
  eavesNear(x: number, z: number, r: number) {
    const out: { p: number[]; y: number; seed: number; d: number }[] = []; for (const t of this.tiles.values()) { const R = t.data.rings; let off = 0; for (const b of t.data.meta.buildings) { const n = b[8].reduce((a, c) => a + c, 0), d = Math.hypot(t.ox + b[7][0] - x, t.oz + b[7][1] - z); if (d < r + Math.hypot(b[7][2], b[7][3]) && b[1] > 2.4 && b[1] < 34 && b[2] < 1 && !b[10]) { const p: number[] = []; for (let k = 0; k < b[8][0]; k++) p.push(t.ox + R[(off + k) * 2] / 100, t.oz + R[(off + k) * 2 + 1] / 100); out.push({ p, y: b[9] + b[1], seed: b[6], d }) } off += n } } return out.sort((a, b) => a.d - b.d)
  }
  /** mapped and measured trees: x, ground y, z, species, scale, turn */
  treesNear(x: number, z: number, r: number) { const out: [number, number, number, number, number, number][] = []; for (const t of this.tiles.values()) { const T = t.data.trees; for (let o = 0; o < T.length; o += 6) { const X = t.ox + T[o], Z = t.oz + T[o + 2]; if (Math.hypot(X - x, Z - z) < r) out.push([X, T[o + 1], Z, T[o + 3], T[o + 4], T[o] * 7.7 + T[o + 2] * 3.1]) } } return out.sort((a, b) => Math.hypot(a[0] - x, a[2] - z) - Math.hypot(b[0] - x, b[2] - z)) }
  setNight(n: number) { this.glow[0] && (this.glow[0].emissiveIntensity = n * .16); this.glow.slice(1).forEach(m => m.emissiveIntensity = n * .9); for (const t of this.tiles.values()) if (t.sign) (t.sign.material as THREE.MeshStandardMaterial).emissiveIntensity = n * .75 }
  dispose() { this.worker.terminate(); for (const [k, t] of [...this.tiles]) this.dropTile(k, t); this.root.traverse(o => { const m = o as THREE.Mesh; m.geometry?.dispose() }); for (const m of Object.values(this.mats)) m.dispose() }
}
