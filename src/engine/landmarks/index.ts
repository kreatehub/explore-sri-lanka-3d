import * as THREE from 'three'
import type { Landmark, Footprint } from '../world/format'
import type { Materials } from '../world/materials'
import { Kit, kandyanRoof } from '../world/kit'
import { Sink } from '../world/buildings'
import { F } from '../world/layers'
import { facadeMesh } from '../world/meshes'

/** Hand-made landmark reconstructions. Position, plan size and heading always come from the mapped footprint. */
export interface Built { group: THREE.Group; walls: { ring: [number, number][]; y0: number; y1: number }[]; discs: { x: number; z: number; r: number; y1: number }[]; platforms: { ring: [number, number][]; y: number }[]; glow?: THREE.MeshStandardMaterial[] }
type Builder = (l: Landmark, m: Materials) => Built
const C = (h: string) => new THREE.Color(h), lin = (h: string) => C(h).toArray(), std = (o: THREE.MeshStandardMaterialParameters = {}) => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .7, ...o })
const shadow = (g: THREE.Object3D) => { g.traverse(o => { if ((o as THREE.Mesh).isMesh) { o.castShadow = o.receiveShadow = true } }); return g }
const obbRing = ([x, z, hx, hz, a]: Footprint['obb'], grow = 0): [number, number][] => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => { const u = i * (hx + grow), v = j * (hz + grow); return [x + Math.cos(a) * u - Math.sin(a) * v, z + Math.sin(a) * u + Math.cos(a) * v] })
/** group whose local x axis follows the footprint's long side */
const placed = (f: Footprint, y: number) => { const g = new THREE.Group(); g.position.set(f.obb[0], y, f.obb[1]); g.rotation.y = -f.obb[4]; return g }
function extrude(S: Sink, f: Footprint, y0: number, y1: number, floors: number, bay: number, col: number[], ground: number, up: number, roof: number, roofCol: number[], para = .8) {
  const v = [f.ring, ...f.holes], fh = (y1 - y0) / floors
  v.forEach(r => { const A = THREE.ShapeUtils.area(r.map(p => new THREE.Vector2(...p))), ccw = r === f.ring ? A > 0 : A < 0; r.forEach((a, i) => { const b = r[(i + 1) % r.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < .05) return; const s = ccw ? 1 : -1, n = [(b[1] - a[1]) / L * s, 0, -(b[0] - a[0]) / L * s], nb = Math.max(1, Math.round(L / bay)), q = (ya: number, yb: number, v0: number, v1: number, l: number) => S.quad([a[0], ya, a[1]], [b[0], ya, b[1]], [b[0], yb, b[1]], [a[0], yb, a[1]], n, 0, v0, nb, v1, col, l, i * .01); q(y0 - 1.5, y0, 0, .3, F.trim); q(y0, y0 + fh, 0, 1, L < 1.5 ? F.plain : ground); if (floors > 1) q(y0 + fh, y1, 1, floors, L < 1.5 ? F.plain : up); q(y1, y1 + para, 0, para / 3, F.trim) }) })
  const flat = v.flat(), i0 = flat.map(p => S.v(p[0], y1, p[1], 0, 1, 0, p[0] * .3, p[1] * .3, roofCol, roof, 0)), V = v.map(r => r.map(p => new THREE.Vector2(...p)))
  for (const t of THREE.ShapeUtils.triangulateShape(V[0], V.slice(1))) { const [p, q, w] = t.map(i => flat[i]), cr = (q[0] - p[0]) * (w[1] - p[1]) - (q[1] - p[1]) * (w[0] - p[0]); S.idx.push(i0[t[0]], i0[t[cr > 0 ? 2 : 1]], i0[t[cr > 0 ? 1 : 2]]) }
}

const lotus: Builder = l => {
  const f = Object.values(l.footprints)[0], g = new THREE.Group(), y = l.y; g.position.set(l.x, 0, l.z)
  const k = new Kit(), shaftR = (h: number) => 6.6 + 9.5 * Math.exp(-h / 26) // slender stem flaring into the base
  // podium: inverted lotus, stepped terraces inside the 83 m footprint
  k.lathe([[0, y], [41, y], [41, y + .5], [39.5, y + .5], [39.5, y + 6], [40.6, y + 6.4], [40.6, y + 7.4], [36, y + 7.6], [35, y + 12.4], [36, y + 12.8], [36, y + 13.6], [30, y + 13.8], [25, y + 18.5], [21, y + 19.4], [15, y + 25]], (_x, yy) => C(yy > y + 13.5 ? '#dfe6dc' : '#ece9df'), 0, 0, 0, 64)
  for (let i = 0; i < 48; i++) { const a = i / 48 * Math.PI * 2; k.box(.5, 5.4, 1.1, '#c9d2c8', Math.cos(a) * 39.6, y + .5, Math.sin(a) * 39.6, -a) }
  // fluted stem
  const H0 = 14, H1 = 212, stem = new THREE.CylinderGeometry(1, 1, H1 - H0, 72, 60, true), p = stem.attributes.position
  for (let i = 0; i < p.count; i++) { const h = p.getY(i) + (H1 - H0) / 2 + H0, a = Math.atan2(p.getZ(i), p.getX(i)), r = shaftR(h) * (1 + .13 * Math.pow(Math.abs(Math.cos(a * 4)), 3)); p.setXYZ(i, Math.cos(a) * r, h + y, Math.sin(a) * r) } stem.computeVertexNormals()
  k.add(stem, (x, yy, z) => { const a = Math.atan2(z, x), rib = Math.pow(Math.abs(Math.cos(a * 4)), 3); return C('#7fa98a').lerp(C('#d6e3d2'), rib * .85).multiplyScalar(.86 + .16 * (yy / 215)) })
  // decks inside the bud
  k.lathe([[7.4, 205], [12, 212], [15.5, 219], [17.5, 224]].map(q => [q[0], q[1] + y]), '#5d8f6c', 0, 0, 0, 48)
  k.lathe([[16.6, 244], [15, 249], [10.5, 253], [6, 255.5], [4.4, 262], [3.6, 264]].map(q => [q[0], q[1] + y]), '#cfc9d6', 0, 0, 0, 48)
  // antenna mast, banded for aviation
  for (let i = 0; i < 9; i++) { const h0 = 262 + i * (94 / 9), r = 2.3 * Math.pow(.79, i); k.cyl(r, r * .82, 94 / 9, i % 2 ? '#f2f0ea' : '#c9392f', 0, y + h0, 0, 12) }
  const body = new THREE.Mesh(k.geo(), std({ roughness: .55 })); body.name = 'lotus-body'
  const glassG = new THREE.Mesh(new THREE.CylinderGeometry(18.6, 17.4, 20, 48, 5, true).translate(0, y + 234, 0), new THREE.MeshStandardMaterial({ color: '#35505c', roughness: .08, metalness: .55, emissive: '#ffb45a', emissiveIntensity: 0 }))
  const rings = new Kit(); for (let i = 0; i < 6; i++) rings.cyl(18.3 + i * .24, 18.35 + i * .24, .5, '#e9e6ee', 0, y + 224 + i * 4, 0, 48)
  const podGlass = new THREE.Mesh(new THREE.CylinderGeometry(39.75, 39.75, 3.4, 64, 1, true).translate(0, y + 2.6, 0), new THREE.MeshStandardMaterial({ color: '#4c6a70', roughness: .1, metalness: .4, emissive: '#ffcf8a', emissiveIntensity: 0 }))
  // petals: three whorls of curved leaves, violet at the base and pink at the tips
  const petals: number[] = [], pc: number[] = [], pi: number[] = [], NU = 8, NV = 14
  const whorl = (n: number, off: number, y0: number, h: number, r0: number, belly: number, tip: number, w: number, cA: string, cB: string) => {
    for (let q = 0; q < n; q++) {
      const a0 = (q + off) / n * Math.PI * 2, b = petals.length / 3, A = C(cA), B = C(cB)
      for (let j = 0; j <= NV; j++) for (let i = 0; i <= NU; i++) { const t = j / NV, u = i / NU * 2 - 1, wd = w * Math.pow(Math.sin(Math.PI * Math.min(1, .13 + t * .87)), .62), r = r0 + (belly - r0) * Math.sin(Math.min(1, t * 1.45) * Math.PI / 2) + (tip - belly) * Math.max(0, (t - .55) / .45) ** 2 - u * u * .9, a = a0 + u * wd / Math.max(r, 8), c = A.clone().lerp(B, t * t * .9 + .1 * (1 - u * u)); petals.push(Math.cos(a) * r, y + y0 + t * h, Math.sin(a) * r); pc.push(c.r, c.g, c.b) }
      for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) { const s = b + j * (NU + 1) + i; pi.push(s, s + NU + 1, s + 1, s + 1, s + NU + 1, s + NU + 2) }
    }
  }
  whorl(8, 0, 209, 40, 9, 22.5, 18, 8.2, '#4b2a86', '#e2659f'); whorl(8, .5, 207, 33, 8.5, 23.6, 22.6, 8.4, '#3c2478', '#c94f9c'); whorl(8, 0, 206, 20, 8, 21.4, 25, 7.4, '#3f6f58', '#8d5fb4')
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.Float32BufferAttribute(petals, 3)); pg.setAttribute('color', new THREE.Float32BufferAttribute(pc, 3)); pg.setIndex(pi); pg.computeVertexNormals()
  const pm = std({ side: THREE.DoubleSide, roughness: .38, emissive: '#c23c9a', emissiveIntensity: 0 }), petal = new THREE.Mesh(pg, pm)
  g.add(body, glassG, new THREE.Mesh(rings.geo(), std()), podGlass, petal); shadow(g)
  return { group: g, walls: [{ ring: f.ring, y0: y - 2, y1: y + 14 }], discs: [], platforms: [], glow: [pm, glassG.material as THREE.MeshStandardMaterial, podGlass.material as THREE.MeshStandardMaterial] }
}

const wtc: Builder = (l, m) => {
  const f = Object.values(l.footprints)[0], S = new Sink(), g = new THREE.Group(), y = l.y, [cx, cz, hx, , a] = f.obb, white = lin('#dfe2e0'), P = 19
  extrude(S, f, y, y + P, 5, 3.8, lin('#dcd8cc'), F.lobby, F.ribbon, F.slab, lin('#b5b1a6'))
  for (const s of [-1, 1]) { // twin 39-storey towers, chamfered square plan
    const x = cx + Math.cos(a) * s * hx * .5, z = cz + Math.sin(a) * s * hx * .5, r = 16.5, ch = 5.2, plan = [[-r + ch, -r], [r - ch, -r], [r, -r + ch], [r, r - ch], [r - ch, r], [-r + ch, r], [-r, r - ch], [-r, -r + ch]].map(([u, v]) => [x + Math.cos(a) * u - Math.sin(a) * v, z + Math.sin(a) * u + Math.cos(a) * v] as [number, number])
    const top = y + l.height_m! - 9; extrude(S, { ring: plan, holes: [], obb: f.obb }, y + P, top, 35, 3.4, white, F.ribbon, F.ribbon, F.slab, lin('#a8a59c'), 1.5)
    const inner = plan.map(([u, v]) => [x + (u - x) * .72, z + (v - z) * .72] as [number, number]); extrude(S, { ring: inner, holes: [], obb: f.obb }, top, top + 6, 1, 3.4, white, F.curtain, F.curtain, F.slab, lin('#8f8d86'), .6); S.box(x, z, .25, .25, top + 6, y + l.height_m!, a, lin('#c8cac8'), F.trim)
    for (let q = 1; q < 6; q++) S.box(x, z, r + .25, r - ch + .1, y + P + q * 20.6, y + P + q * 20.6 + .7, a, white, F.trim)
  }
  g.add(facadeMesh(S.data(), m)); return { group: shadow(g) as THREE.Group, walls: [{ ring: f.ring, y0: y - 2, y1: y + P }], discs: [], platforms: [] }
}

const museum: Builder = (l, m) => {
  const f = Object.values(l.footprints)[0], S = new Sink(), g = new THREE.Group(), y = l.y, white = lin('#f7f4ea'), H = 12.4
  extrude(S, f, y, y + H, 2, 4.1, white, F.arcade, F.colonialUp, F.slab, lin('#b9b2a2'), 1.1)
  f.ring.forEach((p, i) => { const q = f.ring[(i + 1) % f.ring.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]); if (L < 3) return; const an = Math.atan2(q[1] - p[1], q[0] - p[0]), mx = (p[0] + q[0]) / 2, mz = (p[1] + q[1]) / 2; S.box(mx, mz, L / 2 + .35, .42, y + H / 2 - .2, y + H / 2 + .15, an, white, F.trim); S.box(mx, mz, L / 2 + .5, .62, y + H - .2, y + H + .22, an, white, F.trim); for (let d = 1; d < L; d += 2.2) { const t = d / L; S.box(p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, .2, .2, y + H + 1.1, y + H + 1.75, an, white, F.trim) } })
  // the mapped footprint projects towards Sir Marcus Fernando Mawatha: that is the entrance porch
  const A = f.ring[2], B = f.ring[5], an = Math.atan2(B[1] - A[1], B[0] - A[0]), mx = (A[0] + B[0]) / 2, mz = (A[1] + B[1]) / 2, g2 = new THREE.Group(); g2.position.set(mx, y, mz); g2.rotation.y = -an
  const k = new Kit(); for (const x of [-5.2, -1.8, 1.8, 5.2]) k.cyl(.42, .34, 5.2, '#f7f4ea', x, .3, 7.2, 14).box(1.1, .35, 1.1, '#f7f4ea', x, 5.4, 7.2); k.box(13, .3, 9, '#cfc8b8', 0, 0, 3).box(13.2, .7, 9, '#f7f4ea', 0, 5.75, 3).box(13.2, 1, .25, '#f7f4ea', 0, 6.4, 7.4)
  k.add(new THREE.CylinderGeometry(0, 6.4, 2.5, 3), '#f7f4ea', [0, y * 0 + H + 2.2, .3], [0, Math.PI / 6 + Math.PI, 0], [1.35, 1, .16])
  g2.add(new THREE.Mesh(k.geo(), std())); g.add(facadeMesh(S.data(), m), g2)
  const co = Math.cos(an), si = Math.sin(an), W = (u: number, v: number): [number, number] => [mx + co * u - si * v, mz + si * u + co * v]
  return { group: shadow(g) as THREE.Group, walls: [{ ring: f.ring, y0: y - 2, y1: y + H }, ...f.holes.map(h => ({ ring: h, y0: y - 2, y1: y + H }))], discs: [-5.2, -1.8, 1.8, 5.2].map(x => ({ x: W(x, 7.2)[0], z: W(x, 7.2)[1], r: .45, y1: y + 6 })), platforms: [{ ring: [W(-6.5, -1.5), W(6.5, -1.5), W(6.5, 7.5), W(-6.5, 7.5)], y: y + .3 }] }
}

function lion(k: Kit, x: number, z: number, face: number) { // seated stone lion
  const s = '#a9a294', c = Math.cos(face), d = Math.sin(face), at = (u: number, v: number, w: number) => [x + c * u - d * w, v, z + d * u + c * w]
  k.box(1.5, .9, 1, '#8f897c', x, 0, z, -face); k.add(new THREE.SphereGeometry(.42, 10, 8), s, at(-.2, 1.3, 0), [0, -face, 0], [1.25, 1, .85]).add(new THREE.CylinderGeometry(.24, .36, .95, 9), s, at(.18, 1.6, 0), [0, -face, 0]).add(new THREE.SphereGeometry(.38, 10, 8), '#978f80', at(.2, 2.18, 0)).add(new THREE.SphereGeometry(.25, 9, 7), s, at(.46, 2.2, 0)); for (const w of [-.2, .2]) k.add(new THREE.CylinderGeometry(.09, .11, .8, 6), s, at(.45, 1.28, w))
}
const independence: Builder = l => {
  const f = Object.values(l.footprints)[0], g = placed(f, l.y), [cx, cz, hx, hz, a] = f.obb, k = new Kit(), stone = '#c9c1b0', H = 7.2, discs: Built['discs'] = []
  k.box(hx * 2, .32, hz * 2, '#b5ad9c', 0, 0, 0).box(hx * 2 - 1.2, .3, hz * 2 - 1.2, '#c6beac', 0, .3, 0)
  const nx = 12, X = hx - 1.8, rows = [-hz + 1.6, -hz * .42, hz * .42, hz - 1.6]
  for (let i = 0; i < nx; i++) for (const z of rows) { const x = -X + i * 2 * X / (nx - 1); k.box(.95, .7, .95, stone, x, .6, z).cyl(.36, .33, 1.5, stone, x, 1.3, z, 8).box(.74, .55, .74, '#d6cfbe', x, 2.6, z).cyl(.33, .31, 2.2, stone, x, 3.15, z, 8).box(.7, .3, .7, '#d6cfbe', x, 5.3, z).add(new THREE.CylinderGeometry(.85, .36, .9, 4), '#d6cfbe', [x, 6.05, z], [0, Math.PI / 4, 0]).box(1.5, .3, 1.1, stone, x, 6.5, z); discs.push({ x: cx + Math.cos(a) * x - Math.sin(a) * z, z: cz + Math.sin(a) * x + Math.cos(a) * z, r: .5, y1: l.y + H }) }
  k.box(hx * 2 - 1.4, .55, hz * 2 - 1.4, '#bdb5a3', 0, 6.75, 0); kandyanRoof(k, hx + .9, hz + .9, 7.3, 6.4, '#7c5a48')
  for (let i = 0; i < 9; i++) for (const s of [-1, 1]) { const x = -X + (i + .5) * 2 * X / 9, z = s * (hz + 1.5); lion(k, x, z, s > 0 ? Math.PI / 2 : -Math.PI / 2); discs.push({ x: cx + Math.cos(a) * x - Math.sin(a) * z, z: cz + Math.sin(a) * x + Math.cos(a) * z, r: .75, y1: l.y + 2.4 }) }
  g.add(new THREE.Mesh(k.geo(), std({ roughness: .85 }))); return { group: shadow(g) as THREE.Group, walls: [], discs, platforms: [{ ring: obbRing(f.obb), y: l.y + .32 }, { ring: obbRing(f.obb, -.6), y: l.y + .6 }] }
}

function buddha(k: Kit, x: number, y: number, z: number, s: number, face: number, col: string) { // seated in dhyana mudra
  const at = (u: number, v: number, w: number) => [x + s * (Math.cos(face) * u - Math.sin(face) * w), y + s * v, z + s * (Math.sin(face) * u + Math.cos(face) * w)], sp = new THREE.SphereGeometry(1, 10, 8)
  k.add(sp, col, at(.12, .2, 0), [0, -face, 0], [.5 * s, .2 * s, .72 * s]).add(new THREE.CylinderGeometry(.34, .3, .8, 10), col, at(0, .66, 0), [0, -face, 0], [.72 * s, s, s]).add(sp, col, at(0, 1.02, 0), [0, -face, 0], [.24 * s, .16 * s, .42 * s]).add(sp, col, at(.02, 1.36, 0), [0, 0, 0], .2 * s).add(sp, col, at(0, 1.57, 0), [0, 0, 0], [.09 * s, .1 * s, .09 * s])
}
const gangaramaya: Builder = l => {
  const g = new THREE.Group(), y = l.y, walls: Built['walls'] = [], ids = Object.keys(l.footprints), F0 = l.footprints[ids[0]]
  Object.values(l.footprints).forEach((f, i) => {
    const [, , hx, hz] = f.obb, k = new Kit(), q = placed(f, y); walls.push({ ring: f.ring, y0: y - 2, y1: y + (i ? 6 : 2) })
    if (f === F0) { // stepped terrace of seated Buddhas between small bell stupas
      for (let t = 0; t < 4; t++) k.box(hx * 2 - 1 - t * 4.4, .95, hz * 2 - 1 - t * 4.4, t % 2 ? '#bcb4a2' : '#c8c0ae', 0, t * .95, 0)
      for (let t = 0; t < 3; t++) { const X = hx - 1.7 - t * 2.2, Z = hz - 1.7 - t * 2.2, n = Math.floor(X * 2 / 3.1); for (let j = 0; j <= n; j++) for (const s of [-1, 1]) { const x = -X + j * 2 * X / n; if (j % 2) buddha(k, x, .95 * (t + 1), s * Z, 1.05, s * Math.PI / 2, '#c2ae7c'); else k.lathe([[.72, 0], [.72, .15], [.62, .2], [.66, .55], [.5, 1], [.2, 1.2], [.15, 1.4], [.02, 2]], '#b0a896', x, .95 * (t + 1), s * Z, 12) } }
      k.lathe([[3, 0], [3, .4], [2.6, .5], [2.75, 1.6], [2.2, 3], [1, 3.8], [.8, 4], [.8, 4.6], [.4, 4.9], [.04, 8]], '#f5f2e8', 0, 3.8, 0, 28)
    } else { // image houses: whitewashed walls, verandah pillars, two-tier tiled roof
      const X = hx - 1.6, Z = hz - 1.6, h = 5.2; k.box(hx * 2, .5, hz * 2, '#b9ae98', 0, 0, 0).box(X * 2 - 1.6, h, Z * 2 - 1.6, '#f6f1e2', 0, .5, 0); for (const s of [-1, 1]) { const n = Math.max(3, Math.round(X * 2 / 2.7)); for (let j = 0; j <= n; j++) k.cyl(.2, .17, h - .4, '#efe6cd', -X + j * 2 * X / n, .5, s * Z, 8).box(.5, .25, .5, '#c9973e', -X + j * 2 * X / n, h, s * Z); const m2 = Math.max(2, Math.round(Z * 2 / 2.7)); for (let j = 1; j < m2; j++) k.cyl(.2, .17, h - .4, '#efe6cd', s * X, .5, -Z + j * 2 * Z / m2, 8); k.box(1.8, 3, .12, '#6e2f1c', 0, .5, s * (Z - .78)); for (const x of [-.55, .55]) k.box(.9, 1.5, .1, '#54705c', x * X, 1.7, s * (Z - .78)) }
      kandyanRoof(k, hx + .4, hz + .4, h + .5, Math.min(6, hz * .62), '#a4502f'); k.cyl(.12, .02, 1.6, '#e0ae3c', 0, h + .5 + Math.min(6, hz * .62), 0, 8)
    }
    q.add(new THREE.Mesh(k.geo(), std())); g.add(q)
  })
  return { group: shadow(g) as THREE.Group, walls, discs: [], platforms: [] }
}

const clock: Builder = l => {
  const f = Object.values(l.footprints)[0], g = placed(f, l.y), hx = f.obb[2], k = new Kit(), w = '#efe9da', b = '#cbbfa6'
  k.box(hx * 2, 5, hx * 2, b).box(hx * 2 + .5, .4, hx * 2 + .5, w, 0, 5, 0).box(hx * 1.72, 12, hx * 1.72, w, 0, 5.4, 0).box(hx * 2, .5, hx * 2, b, 0, 17.4, 0).box(hx * 1.62, 4.4, hx * 1.62, w, 0, 17.9, 0).box(hx * 2.05, .5, hx * 2.05, b, 0, 22.3, 0).cyl(1.5, 1.5, 1.1, w, 0, 22.8, 0, 16).cyl(1.15, 1.15, 2, '#6d8b92', 0, 23.9, 0, 12).lathe([[1.6, 0], [1.4, .5], [.8, 1.2], [.1, 1.6], [.05, 3.1]], '#5d6b62', 0, 25.9, 0, 16)
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2, c = Math.cos(a), s = Math.sin(a), R = hx * .81; k.add(new THREE.CylinderGeometry(1.35, 1.35, .14, 28), '#3a3228', [c * R, 20.1, s * R], [0, -a, Math.PI / 2]).add(new THREE.CylinderGeometry(1.2, 1.2, .16, 28), '#fbf8ee', [c * (R + .02), 20.1, s * (R + .02)], [0, -a, Math.PI / 2]).add(new THREE.BoxGeometry(.06, .95, .09), '#1d1a16', [c * (R + .13), 20.45, s * (R + .13)], [0, -a, 0]).add(new THREE.BoxGeometry(.06, .09, .7), '#1d1a16', [c * (R + .13) - s * .28, 20.1, s * (R + .13) + c * .28], [0, -a, 0]); for (let q = 0; q < 3; q++) k.box(.12, 1.7, .8, '#4c5b4e', c * hx * .87, 7 + q * 3.4, s * hx * .87, -a) }
  g.add(new THREE.Mesh(k.geo(), std())); return { group: shadow(g) as THREE.Group, walls: [{ ring: f.ring, y0: l.y - 2, y1: l.y + 22 }], discs: [], platforms: [] }
}
/** model key (landmarks.json "model") -> builder. Add new landmarks here or point "model" at a GLB url. */
export const BUILDERS: Record<string, Builder> = { 'lotus-tower': lotus, wtc, museum, 'independence-hall': independence, gangaramaya, 'clock-tower': clock }
