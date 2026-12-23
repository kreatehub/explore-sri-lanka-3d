import { ShapeUtils, Vector2 } from 'three'
import { F } from './layers'
import type { BuildingRow } from './format'

/** Growable vertex sink for the facade material. */
export class Sink {
  pos: number[] = []; nor: number[] = []; uv: number[] = []; tint: number[] = []; lay: number[] = []; idx: number[] = []
  private n = 0
  v(x: number, y: number, z: number, nx: number, ny: number, nz: number, u: number, w: number, c: number[], l: number, seed: number) {
    this.pos.push(x, y, z); this.nor.push(nx, ny, nz); this.uv.push(u, w); this.tint.push(c[0], c[1], c[2]); this.lay.push(l, seed); return this.n++
  }
  /** a,b along the bottom, c,d the matching top corners */
  quad(a: number[], b: number[], c: number[], d: number[], n: number[], u0: number, v0: number, u1: number, v1: number, col: number[], l: number, seed = 0) {
    const i = this.v(a[0], a[1], a[2], n[0], n[1], n[2], u0, v0, col, l, seed)
    this.v(b[0], b[1], b[2], n[0], n[1], n[2], u1, v0, col, l, seed); this.v(c[0], c[1], c[2], n[0], n[1], n[2], u1, v1, col, l, seed); this.v(d[0], d[1], d[2], n[0], n[1], n[2], u0, v1, col, l, seed)
    // choose the winding that agrees with the supplied normal
    const e = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], f = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
    const cr = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]]
    if (cr[0] * n[0] + cr[1] * n[1] + cr[2] * n[2] >= 0) this.idx.push(i, i + 1, i + 2, i, i + 2, i + 3); else this.idx.push(i, i + 2, i + 1, i, i + 3, i + 2)
  }
  box(cx: number, cz: number, hx: number, hz: number, y0: number, y1: number, ang: number, col: number[], l: number, us = .3) {
    const c = Math.cos(ang), s = Math.sin(ang), P = (a: number, b: number, y: number) => [cx + c * a * hx - s * b * hz, y, cz + s * a * hx + c * b * hz]
    const S = [[-1, -1, 1, -1, 0, -1], [1, -1, 1, 1, 1, 0], [1, 1, -1, 1, 0, 1], [-1, 1, -1, -1, -1, 0]]
    for (const [ax, az, bx, bz, nx, nz] of S) {
      const w = 2 * (nx ? hz : hx)
      this.quad(P(ax, az, y0), P(bx, bz, y0), P(bx, bz, y1), P(ax, az, y1), [c * nx - s * nz, 0, s * nx + c * nz], 0, 0, w * us, (y1 - y0) * us, col, l)
    }
    this.quad(P(-1, -1, y1), P(1, -1, y1), P(1, 1, y1), P(-1, 1, y1), [0, 1, 0], 0, 0, 2 * hx * us, 2 * hz * us, col, l)
    this.quad(P(-1, -1, y0), P(1, -1, y0), P(1, 1, y0), P(-1, 1, y0), [0, -1, 0], 0, 0, 2 * hx * us, 2 * hz * us, col, l)
  }
  /** surface of revolution; prof = [radius, y][] */
  lathe(cx: number, cz: number, prof: number[][], seg: number, col: number[], l: number) {
    for (let k = 0; k < prof.length - 1; k++) for (let i = 0; i < seg; i++) {
      const a = i / seg * Math.PI * 2, b = (i + 1) / seg * Math.PI * 2, [r0, y0] = prof[k], [r1, y1] = prof[k + 1], m = (a + b) / 2
      const sl = Math.hypot(r1 - r0, y1 - y0) || 1, ny = (r0 - r1) / sl, nh = (y1 - y0) / sl
      this.quad([cx + r0 * Math.cos(a), y0, cz + r0 * Math.sin(a)], [cx + r0 * Math.cos(b), y0, cz + r0 * Math.sin(b)], [cx + r1 * Math.cos(b), y1, cz + r1 * Math.sin(b)], [cx + r1 * Math.cos(a), y1, cz + r1 * Math.sin(a)],
        [Math.cos(m) * nh, ny, Math.sin(m) * nh], 0, 0, 1, 1, col, l)
    }
  }
  data() {
    return { pos: new Float32Array(this.pos), nor: new Float32Array(this.nor), uv: new Float32Array(this.uv), tint: new Float32Array(this.tint), lay: new Float32Array(this.lay), idx: new Uint32Array(this.idx) }
  }
}
export type SinkData = ReturnType<Sink['data']>

const hex = (h: string) => [1, 3, 5].map(i => { const c = parseInt(h.slice(i, i + 2), 16) / 255; return c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4 })
const int = (h: number) => hex('#' + h.toString(16).padStart(6, '0'))
const pal = (...h: string[]) => h.map(hex)
// where no source gives a wall colour: plain off-white plaster, on purpose. Colour is used only when it is known.
const PLASTER = pal('#efe9dc', '#ebe4d4', '#f1ede4', '#e6e0d3', '#e9e6de'), SHEDS = pal('#b9bfc0', '#b4b8b6')
const CLAY = pal('#b5583a', '#a34a32', '#c0684a', '#94452f', '#8a5a48'), SHEET = pal('#9a9c98', '#b3b2aa', '#7d6a5c', '#8c9aa0', '#a4553c'), SLAB = pal('#a8a59c', '#bcb8ae', '#96948c')
const WHITE = hex('#f6f3ea'), DARK = hex('#8b8a84'), GOLD = hex('#d9a73a'), GREEN = hex('#2f8f6b')
const KOVIL = pal('#e2574c', '#f0b429', '#3aa6a0', '#e88bb0', '#5a8ed0')

/** Extrudes every mapped footprint in a tile. Shapes come from data; facade style is an artistic reconstruction. */
export function buildBuildings(rows: BuildingRow[], rings: ArrayLike<number>, S: Sink) {
  let off = 0
  for (const b of rows) {
    const [kind, H, base, floors, , roof, seed, obb, counts, gy, open, , wallHex, roofHex, tiled, shops, look] = b
    const R: number[][][] = counts.map(n => { const r: number[][] = []; for (let k = 0; k < n; k++, off++) r.push([rings[off * 2] / 100, rings[off * 2 + 1] / 100]); return r })
    const rnd = (k: number) => { const x = Math.sin(seed * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x) }, pick = (a: number[][], k: number) => a[Math.floor(rnd(k) * a.length)]
    const y0 = gy + base, top = gy + H, roofCol = roofHex >= 0 ? int(roofHex) : kind === 'industrial' ? SHEET[0] : pick(CLAY, 4), trimCol = look && look.trim ? hex(look.trim) : null, bands = look && look.bands ? look.bands.map(hex) : null
    if (open) { // canopies: roof on posts
      const c = pick(SHEET, 4), lo = top - .25, v2 = R.map(r => r.map(p => new Vector2(p[0], p[1]))), flat = R.flat(), up = flat.map(p => S.v(p[0], top, p[1], 0, 1, 0, p[0] * .25, p[1] * .25, c, F.sheet, 0)), dn = flat.map(p => S.v(p[0], lo, p[1], 0, -1, 0, p[0] * .25, p[1] * .25, WHITE, F.trim, 0))
      for (const t of ShapeUtils.triangulateShape(v2[0], v2.slice(1))) { const [p, q, w] = t.map(i => flat[i]), f = (q[0] - p[0]) * (w[1] - p[1]) - (q[1] - p[1]) * (w[0] - p[0]) > 0 ? [0, 2, 1] : [0, 1, 2]; S.idx.push(...f.map(i => up[t[i]]), ...[f[0], f[2], f[1]].map(i => dn[t[i]])) }
      let px = 1e9, pz = 1e9
      for (const r of R) for (let k = 0; k < r.length; k++) {
        const a = r[k], e = r[(k + 1) % r.length], L = Math.hypot(e[0] - a[0], e[1] - a[1]); if (L < .05) continue; S.quad([a[0], lo, a[1]], [e[0], lo, e[1]], [e[0], top, e[1]], [a[0], top, a[1]], [(e[1] - a[1]) / L, 0, -(e[0] - a[0]) / L], 0, 0, L * .3, .1, WHITE, F.trim)
        const m = Math.max(1, Math.round(L / 9)); for (let q = 0; q < m; q++) { const x = a[0] + (e[0] - a[0]) * q / m, z = a[1] + (e[1] - a[1]) * q / m; if (Math.hypot(x - px, z - pz) < 3) continue; px = x; pz = z; S.box(x, z, .11, .11, gy, lo, obb[4], DARK, F.trim) }
      }
      continue
    }
    const col = wallHex >= 0 ? int(wallHex) : pick(kind === 'industrial' ? SHEDS : PLASTER, 1)
    const bay = kind === 'office' ? 3.6 : kind === 'colonial' ? 3.4 : kind === 'industrial' ? 6 : kind === 'house' ? 3 : 3.2
    const nf = Math.max(1, floors), fh = (H - base) / nf, para = roof ? 0 : kind === 'house' ? .25 : .7
    let up: number, ground: number
    switch (kind) {
      case 'house': up = F.houseWin; ground = F.houseWin; break
      case 'shop': up = F.shopUp; ground = F.publicWin; break
      case 'apartment': up = F.balcony; ground = F.publicWin; break
      case 'office': up = H > 45 ? F.curtain : F.ribbon; ground = F.lobby; break
      case 'colonial': up = F.colonialUp; ground = F.arcade; break
      case 'industrial': up = ground = F.corrugated; break
      case 'temple': case 'mosque': case 'church': up = ground = F.colonialUp; break
      default: up = ground = F.publicWin
    }
    if (look) { if (look.up) up = F[look.up as keyof typeof F]; if (look.ground) ground = F[look.ground as keyof typeof F] }
    const door = R[0].reduce((m, p, k) => { const q = R[0][(k + 1) % R[0].length], l = Math.hypot(q[0] - p[0], q[1] - p[1]); return l > m[0] ? [l, k] : m }, [0, 0])[1]
    R.forEach((r, ri) => {
      for (let k = 0; k < r.length; k++) {
        const a = r[k], c = r[(k + 1) % r.length], L = Math.hypot(c[0] - a[0], c[1] - a[1]); if (L < .05) continue
        const n = [(c[1] - a[1]) / L, 0, -(c[0] - a[0]) / L] // rings wound so this points outward
        const nb = Math.round(L / bay), blank = nb < 1 || (L < 1.9), W = (ya: number, yb: number, u0: number, u1: number, v0: number, v1: number, l: number, cc = col) => {
          const t0 = u0 / Math.max(nb, 1), t1 = u1 / Math.max(nb, 1), p = [a[0] + (c[0] - a[0]) * t0, a[1] + (c[1] - a[1]) * t0], q = [a[0] + (c[0] - a[0]) * t1, a[1] + (c[1] - a[1]) * t1]
          S.quad([p[0], ya, p[1]], [q[0], ya, q[1]], [q[0], yb, q[1]], [p[0], yb, p[1]], n, u0, v0, u1, v1, cc, l, seed / 65535 + k * .013)
        }
        const N = Math.max(nb, 1), foot = y0 - (base ? 0 : 1.2)
        if (!base) S.quad([a[0], foot, a[1]], [c[0], foot, c[1]], [c[0], y0, c[1]], [a[0], y0, a[1]], n, 0, 0, L * .3, .3, DARK, F.trim)
        if (blank) W(y0, top + para, 0, N, 0, nf, F.plain)
        else {
          if (shops.length && ri === 0 && !base && !look) for (let q = 0; q < nb; q++) { const x = a[0] + (c[0] - a[0]) * (q + .5) / nb, z = a[1] + (c[1] - a[1]) * (q + .5) / nb; let s = false; for (let e = 0; e < shops.length; e += 2) if (Math.hypot(shops[e] - x, shops[e + 1] - z) < bay * .75) s = true; W(y0, y0 + fh, q, q + 1, 0, 1, s ? F.shopGlass : ground) }
          else if (kind === 'house' && ri === 0 && k === door) { const m = Math.floor(nb / 2); if (m > 0) W(y0, y0 + fh, 0, m, 0, 1, ground); W(y0, y0 + fh, m, m + 1, 0, 1, F.houseDoor); if (nb - m > 1) W(y0, y0 + fh, m + 1, nb, 0, 1, ground) }
          else W(y0, y0 + fh, 0, N, 0, 1, base ? up : ground)
          if (nf > 1 && bands) for (let q = 0; q < (nf - 1) * 6; q++) W(y0 + fh + q * fh / 6, y0 + fh + (q + 1) * fh / 6, 0, N, 1 + q / 6, 1 + (q + 1) / 6, up, bands[q % bands.length])
          else if (nf > 1) W(y0 + fh, y0 + nf * fh, 0, N, 1, nf, up)
          if (para) W(top, top + para, 0, N, 0, para / 3, F.plain)
        }
        // floor slabs, sun shades and cornices give the walls real depth
        if (L > 2.2 && ri === 0 && (kind === 'shop' || kind === 'apartment' || kind === 'colonial' || kind === 'public' || kind === 'house' && nf > 1)) {
          const d = kind === 'colonial' ? .32 : kind === 'house' ? .4 : kind === 'apartment' ? .75 : .6, last = roof ? nf - 1 : nf
          for (let f = 1; f <= last; f++) {
            if (nf > 9 && f % 2) continue
            const y = y0 + f * fh - (f === 1 && kind === 'shop' ? .25 : .05), t = kind === 'colonial' ? .28 : .13, o = [n[0] * d, n[2] * d], A = [a[0] + o[0], a[1] + o[1]], C = [c[0] + o[0], c[1] + o[1]], sc = trimCol ?? col
            S.quad([a[0], y, a[1]], [c[0], y, c[1]], [C[0], y, C[1]], [A[0], y, A[1]], [0, 1, 0], 0, 0, L * .3, .3, sc, F.trim)
            S.quad([a[0], y - t, a[1]], [c[0], y - t, c[1]], [C[0], y - t, C[1]], [A[0], y - t, A[1]], [0, -1, 0], 0, 0, L * .3, .3, sc, F.trim)
            S.quad([A[0], y - t, A[1]], [C[0], y - t, C[1]], [C[0], y, C[1]], [A[0], y, A[1]], n, 0, 0, L * .3, .1, sc, F.trim)
          }
        }
      }
    })
    const [cx, cz, hx, hz, ang] = obb, co = Math.cos(ang), si = Math.sin(ang), P = (x: number, z: number, y: number) => [cx + co * x - si * z, y, cz + si * x + co * z]
    // anything standing on a roof must have the mapped roof beneath all of it
    const on = (x: number, z: number, r: number) => [[0, 0], [r, r], [-r, r], [r, -r], [-r, -r]].every(([a, c]) => R.reduce((w, q) => q.reduce((v, p, k) => { const e = q[(k + 1) % q.length]; return p[1] > z + c !== e[1] > z + c && x + a < (e[0] - p[0]) * (z + c - p[1]) / (e[1] - p[1]) + p[0] ? !v : v }, w), false))
    if (roof) {
      const ov = kind === 'industrial' ? .3 : .65, ex_ = hx + ov, ez = hz + ov, rise = Math.min(kind === 'industrial' ? ez * .28 : ez * .62, kind === 'temple' ? 5 : 3.6), hip = roof === 2 ? 0 : Math.min(ex_ - .2, ez * .95)
      const y = top - .12, r = ex_ - hip, l = kind === 'industrial' || roofHex >= 0 && !tiled ? F.sheet : F.tiles, sl = Math.hypot(ez, rise), nY = ez / sl, nZ = rise / sl
      const nm = (x: number, z: number, yy: number) => [co * x - si * z, yy, si * x + co * z]
      S.quad(P(-ex_, ez, y), P(ex_, ez, y), P(r, 0, y + rise), P(-r, 0, y + rise), nm(0, nZ, nY), 0, 0, ex_ * .6, sl * .3, roofCol, l)
      S.quad(P(-ex_, -ez, y), P(ex_, -ez, y), P(r, 0, y + rise), P(-r, 0, y + rise), nm(0, -nZ, nY), 0, 0, ex_ * .6, sl * .3, roofCol, l)
      for (const s of [-1, 1]) {
        if (hip) { const m = Math.hypot(hip, rise); S.quad(P(s * ex_, -ez, y), P(s * ex_, ez, y), P(s * r, 0, y + rise), P(s * r, 0, y + rise), nm(s * rise / m, 0, hip / m), 0, 0, ez * .6, sl * .3, roofCol, l) }
        else S.quad(P(s * hx, -ez + ov, y), P(s * hx, ez - ov, y), P(s * hx, 0, y + rise * (1 - ov / ez)), P(s * hx, 0, y + rise * (1 - ov / ez)), nm(s, 0, 0), 0, 0, ez * .6, 1, col, F.plain)
      }
      S.quad(P(-ex_, -ez, y - .06), P(ex_, -ez, y - .06), P(ex_, ez, y - .06), P(-ex_, ez, y - .06), [0, -1, 0], 0, 0, ex_ * .6, ez * .6, WHITE, F.trim)
      if (hip && ex_ > .6) S.box(cx, cz, r + .1, .12, y + rise - .08, y + rise + .1, ang, roofCol, F.trim)
    } else {
      const v2 = R.map(r => r.map(p => new Vector2(p[0], p[1]))), flat = R.flat()
      const isMetal = kind === 'industrial', rc = roofHex >= 0 ? int(roofHex) : isMetal ? SHEET[0] : pick(SLAB, 4), l = isMetal ? F.sheet : F.slab
      if (flat.length > 2) {
        const i0 = flat.map(p => S.v(p[0], top, p[1], 0, 1, 0, p[0] * .25, p[1] * .25, rc, l, 0))
        // raised parts such as footbridges and overhangs need an underside
        const i1 = base ? flat.map(p => S.v(p[0], y0, p[1], 0, -1, 0, p[0] * .25, p[1] * .25, rc, F.slab, 0)) : null
        for (const t of ShapeUtils.triangulateShape(v2[0], v2.slice(1))) {
          const [p, q, w] = t.map(i => flat[i]), cr = (q[0] - p[0]) * (w[1] - p[1]) - (q[1] - p[1]) * (w[0] - p[0]); S.idx.push(i0[t[0]], i0[t[cr > 0 ? 2 : 1]], i0[t[cr > 0 ? 1 : 2]]); if (i1) S.idx.push(i1[t[0]], i1[t[cr > 0 ? 1 : 2]], i1[t[cr > 0 ? 2 : 1]])
        }
      }
    }
    if (kind === 'mosque' && on(cx, cz, 0)) {
      const r = Math.min(hz * .42, 6), y = top + (roof ? 1 : 0), d: number[][] = [[r * .92, y], [r * .92, y + 1.2]]; for (let k = 0; k <= 7; k++) { const t = k / 7 * Math.PI / 2; d.push([Math.cos(t) * r * (1 + .08 * Math.sin(t * 2)), y + 1.2 + Math.sin(t) * r * 1.1]) }
      S.lathe(cx, cz, d, 18, GREEN, F.trim); S.lathe(cx, cz, [[.09, y + 1.2 + r * 1.05], [.05, y + 3 + r * 1.1]], 5, GOLD, F.trim)
      for (const s of [-1, 1]) { const q = P(s * (hx - 1), hz - 1, 0), h = top + 7; S.lathe(q[0], q[2], [[.9, gy], [.8, h], [1.15, h], [1.15, h + .5], [.6, h + .5], [.6, h + 2], [.75, h + 2.1], [.45, h + 3], [.04, h + 4]], 10, WHITE, F.trim) }
    } else if (kind === 'church' && hz > 3 && on(...((q: number[]) => [q[0], q[2], 0] as [number, number, number])(P(hx - 1.5, 0, 0)))) {
      const q = P(hx - 1.5, 0, 0); S.box(q[0], q[2], 1.8, 1.8, gy, top + 6, ang, WHITE, F.colonialUp, .28); S.lathe(q[0], q[2], [[2.5, top + 6], [.05, top + 11]], 4, pick(CLAY, 4), F.tiles); S.box(q[0], q[2], .08, .08, top + 11, top + 12.6, ang, WHITE, F.trim); S.box(q[0], q[2], .5, .08, top + 11.8, top + 12, ang, WHITE, F.trim)
    } else if (kind === 'kovil' && hz > 2.5 && on(...((q: number[]) => [q[0], q[2], 0] as [number, number, number])(P(hx - 1.4, 0, 0)))) { // gopuram: stepped, painted tiers over the entrance
      const q = P(hx - 1.4, 0, 0); let w = Math.min(hz * .8, 4), y = top; for (let k = 0; k < 5; k++) { S.box(q[0], q[2], w * .62, w, y, y + 1.5, ang, KOVIL[(k + seed) % 5], F.publicWin, .5); y += 1.5; w *= .8 } S.lathe(q[0], q[2], [[w * .6, y], [w * .5, y + .8], [.05, y + 1.8]], 8, GOLD, F.trim)
    } else if (kind === 'temple' && !roof && hz > 4 && on(cx, cz, 0)) { // bell-shaped dagoba on larger flat shrine platforms
      const r = Math.min(hz * .5, 5), p: number[][] = [[r * 1.15, top], [r * 1.15, top + .5], [r, top + .5]]; for (let k = 0; k <= 8; k++) { const t = k / 8 * 1.45; p.push([Math.cos(t) * r, top + .7 + Math.sin(t) * r * 1.05]) } p.push([r * .22, top + r * 1.9], [r * .16, top + r * 2.1], [.03, top + r * 3]); S.lathe(cx, cz, p, 22, WHITE, F.trim)
    }
  }
}
