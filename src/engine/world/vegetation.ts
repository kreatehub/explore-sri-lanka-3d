import * as THREE from 'three'
/** Species geometry: one merged mesh each (trunk + leaf cards) using the shared foliage atlas. */
type V3 = [number, number, number]
class G {
  p: number[] = []; n: number[] = []; u: number[] = []; c: number[] = []; i: number[] = []
  quad(P: V3[], N: V3[], uv: number[], cols: V3[]) { const b = this.p.length / 3; P.forEach((v, k) => { this.p.push(...v); this.n.push(...N[k]); this.u.push(uv[k * 2], uv[k * 2 + 1]); this.c.push(...cols[k]) }); this.i.push(b, b + 1, b + 2, b, b + 2, b + 3) }
  tube(path: V3[], rad: number[], seg: number, col: V3) {
    for (let k = 0; k < path.length - 1; k++) for (let s = 0; s < seg; s++) {
      const P: V3[] = [], N: V3[] = []; for (const [q, t] of [[k, s], [k, s + 1], [k + 1, s + 1], [k + 1, s]]) { const a = -t / seg * Math.PI * 2, c = Math.cos(a), d = Math.sin(a); P.push([path[q][0] + c * rad[q], path[q][1], path[q][2] + d * rad[q]]); N.push([c, 0, d]) }
      this.quad(P, N, [.52, .54, .98, .54, .98, .98, .52, .98], [col, col, col, col])
    }
  }
  geo() { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); g.setIndex(this.i); return g }
}
const rng = (s: number) => () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296 }
const LEAF = [.01, .01, .49, .01, .49, .49, .01, .49], FROND = [.505, .02, .505, .48, .985, .48, .985, .02], BAN = [.02, .55, .02, .95, .48, .95, .48, .55]
function crown(g: G, r: () => number, c: V3, R: V3, cards: number, size: number, lo: V3, hi: V3) {
  cards = Math.round(cards)
  for (let k = 0; k < cards; k++) {
    const y = 1 - 2 * (k + .5) / cards, a = k * 2.39996 + r() * .5, q = Math.sqrt(1 - y * y), d = .72 + r() * .3, n: V3 = [Math.cos(a) * q, y, Math.sin(a) * q], o = new THREE.Vector3(c[0] + n[0] * R[0] * d, c[1] + n[1] * R[1] * d, c[2] + n[2] * R[2] * d)
    const e = new THREE.Euler(r() * 6, r() * 6, r() * 6), s = size * (.75 + r() * .5), X = new THREE.Vector3(1, 0, 0).applyEuler(e).multiplyScalar(s), Y = new THREE.Vector3(0, 1, 0).applyEuler(e).multiplyScalar(s)
    const sh = .5 + .5 * ((y + 1) / 2), col = lo.map((v, i) => v + (hi[i] - v) * sh * (.8 + r() * .35)) as V3, P = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => o.clone().addScaledVector(X, i).addScaledVector(Y, j).toArray() as V3)
    const N = P.map(v => new THREE.Vector3(v[0] - c[0], (v[1] - c[1]) * 1.3 + R[1] * .35, v[2] - c[2]).normalize().toArray() as V3); g.quad(P, N, LEAF, [col, col, col, col])
  }
}
function fronds(g: G, r: () => number, top: V3, n: number, len: number, wid: number, uv: number[], droop: number, seg: number, col: V3) {
  for (let k = 0; k < n; k++) {
    const a = k * 2.39996, lift = .75 - 1.25 * (k / n) + r() * .2, L = len * (.85 + r() * .25), c = Math.cos(a), s = Math.sin(a), px = -s * wid, pz = c * wid; let x = 0, y = 0, ang = lift; const pts: [number, number, number][] = [[0, 0, 0]]
    for (let q = 1; q <= seg; q++) { x += Math.cos(ang) * L / seg; y += Math.sin(ang) * L / seg; ang -= droop / seg * (1 + q * .25); pts.push([x, y, q / seg]) }
    const sh = .72 + r() * .4, C = col.map(v => v * sh) as V3
    for (let q = 0; q < seg; q++) { const [x0, y0, t0] = pts[q], [x1, y1, t1] = pts[q + 1], P = (x_: number, y_: number, w: number): V3 => [top[0] + c * x_ + px * w, top[1] + y_ - Math.abs(w) * wid * .3, top[2] + s * x_ + pz * w], U = (t: number, v: number) => [uv[0] + (uv[4] - uv[0]) * t, v ? uv[3] : uv[1]]
      const N: V3 = [c * .35, .9, s * .35]; g.quad([P(x0, y0, -1), P(x1, y1, -1), P(x1, y1, 1), P(x0, y0, 1)], [N, N, N, N], [...U(t0, 0), ...U(t1, 0), ...U(t1, 1), ...U(t0, 1)], [C, C, C, C]) }
  }
}
const BARK: V3 = [.62, .56, .48], PALM: V3 = [.78, .72, .62]
/** index = species id written by the pipeline; lod 0 = near, 1 = distant */
export function speciesGeometry(id: number, lod: 0 | 1) {
  const g = new G(), r = rng(id * 31 + 7), q = lod ? .45 : 1, z = lod ? 1.45 : 1, sg = lod ? 4 : 7
  if (id === 0) { // coconut palm
    g.tube([[0, -.3, 0], [.12, 1.2, 0], [.45, 5, .1], [.95, 9.6, .2]], [.3, .19, .15, .13], sg, PALM); fronds(g, r, [.95, 9.6, .2], lod ? 9 : 19, 4.6, lod ? 1.5 : 1.05, FROND, 1.75, lod ? 2 : 4, [.52, .72, .34])
    if (!lod) for (let k = 0; k < 6; k++) { const a = k * 1.05, x = .95 + Math.cos(a) * .3, w = .2 + Math.sin(a) * .3; g.tube([[x, 9.0, w], [x, 9.2, w], [x, 9.42, w]], [.05, .16, .05], 5, [.62, .78, .3]) }
  } else if (id === 1) { // rain tree (mara): low, very wide umbrella
    g.tube([[0, -.3, 0], [0, 2, 0], [.2, 4, .1]], [.62, .42, .36], sg, BARK); for (let k = 0; k < (lod ? 3 : 6); k++) { const a = k / (lod ? 3 : 6) * 6.28; g.tube([[.2, 3.6, .1], [Math.cos(a) * 2.6, 6, Math.sin(a) * 2.6], [Math.cos(a) * 5, 7.6, Math.sin(a) * 5]], [.26, .17, .07], 4, BARK) }
    crown(g, r, [0, 8.2, 0], [6.8, 1.9, 6.8], 74 * q, 1.75 * z, [.2, .33, .14], [.5, .68, .3])
  } else if (id === 2) { // mango / jak: dense dome
    g.tube([[0, -.3, 0], [0, 1.6, 0], [.15, 3.6, 0]], [.36, .25, .18], sg, BARK); crown(g, r, [0, 5.3, 0], [3, 2.7, 3], 52 * q, 1.35 * z, [.14, .28, .12], [.4, .6, .24])
  } else if (id === 3) { // frangipani (araliya)
    for (let k = 0; k < 4; k++) { const a = k * 1.57 + .4; g.tube([[0, -.2, 0], [Math.cos(a) * .5, 1.2, Math.sin(a) * .5], [Math.cos(a) * 1.2, 2.5, Math.sin(a) * 1.2]], [.15, .1, .06], 4, [.7, .68, .62]) } crown(g, r, [0, 3, 0], [1.8, 1, 1.8], 26 * q, .75 * z, [.3, .46, .2], [.62, .78, .4]); crown(g, r, [0, 3.35, 0], [1.7, .8, 1.7], 9 * q, .26, [1.4, 1.2, .95], [1.9, 1.6, 1.5])
  } else if (id === 4) { // banana clump
    for (const [x, w, h] of [[0, 0, 2.4], [.7, .4, 1.8], [-.5, .6, 1.5]] as V3[]) { g.tube([[x, -.1, w], [x, h, w]], [.14, .09], 5, [.62, .74, .42]); fronds(g, r, [x, h, w], lod ? 4 : 7, 1.9, .34 * z, BAN, 1.5, lod ? 2 : 3, [.62, .82, .42]) }
  } else { // ashoka / mast tree: narrow column
    g.tube([[0, -.2, 0], [0, 2, 0]], [.14, .1], 5, BARK); crown(g, r, [0, 5, 0], [.95, 3.9, .95], 34 * q, .8 * z, [.12, .26, .12], [.32, .52, .22])
  }
  return g.geo()
}
export function grassTuft() { const g = new G(), r = rng(3), n: V3 = [0, 1, 0]; for (let k = 0; k < 10; k++) { const a = r() * 6.28, x = (r() - .5) * .5, z = (r() - .5) * .5, h = .07 + r() * .1, c = Math.cos(a) * .012, s = Math.sin(a) * .012, l = (r() - .5) * .09, v = .8 + r() * .5, lo: V3 = [.13 * v, .23 * v, .05 * v], hi: V3 = [.27 * v, .4 * v, .1 * v]; g.quad([[x - c, 0, z - s], [x + c, 0, z + s], [x + l + c * .2, h, z + l], [x + l - c * .2, h, z + l]], [n, n, n, n], [.6, .6, .6, .6, .6, .6, .6, .6], [lo, lo, hi, hi]) } return g.geo() }
