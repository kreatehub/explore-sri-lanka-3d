import { unpack, type TileMeta } from './format'
import { buildBuildings, Sink } from './buildings'
import { GROUND } from './layers'

/** Fetches, decodes and meshes one tile off the main thread. */
export interface TileJob { id: number; url: string; ox: number; oz: number }
const SCALE: Record<string, number> = { road: 1 / 5, walk: 1 / 2.4, rail: 1 / 3, sand: 1 / 5, grass: 1 / 5, paved: 1 / 4, urban: 1 / 6, path: 1 / 2.4, pitch: 1 / 7, bare: 1 / 6, pool: 1 / 3 }

export async function buildTile(res: Response, ox: number, oz: number) {
  const { meta, arrays: A } = await unpack<TileMeta>(res)
  const nv = A.pos.length / 3, pos = new Float32Array(A.pos.length), uv = new Float32Array(nv * 2), nor = new Float32Array(A.pos.length), lay = new Float32Array(nv * 2), tint = new Float32Array(nv * 3).fill(1)
  for (let i = 0; i < pos.length; i++) pos[i] = A.pos[i] / 100
  const idx = new Uint32Array(A.idx), triClass = new Uint8Array(idx.length / 3)
  for (const [name, start, count] of meta.groups) {
    const l = GROUND.indexOf(name as never), s = SCALE[name] ?? .2
    triClass.fill(l, start / 3, (start + count) / 3)
    for (let k = start; k < start + count; k++) { const v = idx[k]; lay[v * 2] = l; uv[v * 2] = (pos[v * 3] + ox) * s; uv[v * 2 + 1] = (pos[v * 3 + 2] + oz) * s }
  }
  for (let v = 0; v < nv; v++) nor[v * 3 + 1] = 1
  const n2 = 400, cellStart = new Uint32Array(n2 + 1), C = A.cells
  for (let k = 0; k < C.length; k += 3) cellStart[C[k] + 1] += C[k + 2]
  for (let k = 0; k < n2; k++) cellStart[k + 1] += cellStart[k]
  const fill = cellStart.slice(), cellTris = new Uint32Array(cellStart[n2])
  for (let k = 0; k < C.length; k += 3) for (let t = 0; t < C[k + 2]; t++) cellTris[fill[C[k]]++] = C[k + 1] + t

  const S = new Sink()
  buildBuildings(meta.buildings, A.rings, S)

  // kerbs, sea walls and bridge parapets
  const K = new Sink(), sk = A.skirt, grey = [.62, .6, .56], pale = [.8, .78, .72]
  for (let k = 0; k < sk.length; k += 7) {
    const [x0, y0, z0, x1, y1, z1] = [0, 1, 2, 3, 4, 5].map(q => sk[k + q] / 100), kind = sk[k + 6], L = Math.hypot(x1 - x0, z1 - z0) || 1, n = [(z1 - z0) / L, 0, -(x1 - x0) / L], lo = kind === 1 ? -2.4 : 0, hi = kind === 0 ? .14 : kind === 2 ? .95 : 0
    const c = kind === 0 ? pale : grey, w = kind === 1 ? .55 : 1
    K.quad([x0, y0 + lo, z0], [x1, y1 + lo, z1], [x1, y1 + hi, z1], [x0, y0 + hi, z0], n, 0, 0, L * .4, (hi - lo) * .4, c.map(q => q * w), GROUND.indexOf(kind ? 'paved' : 'walk'))
    if (kind === 2) { const o = [n[0] * .12, n[2] * .12]; for (const s of [-1, 1]) K.quad([x0, y0 + hi, z0], [x1, y1 + hi, z1], [x1 + o[0] * s, y1 + hi - .02, z1 + o[1] * s], [x0 + o[0] * s, y0 + hi - .02, z0 + o[1] * s], [0, 1, 0], 0, 0, L * .4, .1, c, GROUND.indexOf('paved')) }
  }
  // painted lines, zebra crossings, rails, sleepers
  const Q = A.quads, nq = Q.length / 13, qp = new Float32Array(nq * 12), qc = new Float32Array(nq * 12), qi = new Uint32Array(nq * 6), QC = [[.82, .82, .78], [.85, .62, .12], [.42, .36, .32], [.2, .17, .15]], QY = [.02, .02, .17, .05]
  for (let q = 0; q < nq; q++) {
    const c = Q[q * 13 + 12]
    for (let v = 0; v < 4; v++) { for (let a = 0; a < 3; a++) { qp[q * 12 + v * 3 + a] = Q[q * 13 + v * 3 + a] + (a === 1 ? QY[c] : 0); qc[q * 12 + v * 3 + a] = QC[c][a] } }
    qi.set([q * 4, q * 4 + 2, q * 4 + 1, q * 4, q * 4 + 3, q * 4 + 2], q * 6)
  }
  // worn asphalt: strips that follow each mapped street, as wide as the mapped road is
  const cw = 500 / 20, roadY = (x: number, z: number) => { const cx = Math.floor(x / cw), cz = Math.floor(z / cw); if (cx < 0 || cz < 0 || cx > 19 || cz > 19) return null; const c = cz * 20 + cx; for (let k = cellStart[c]; k < cellStart[c + 1]; k++) { const t = cellTris[k]; if (triClass[t]) continue; const [a, b, d] = [idx[t * 3] * 3, idx[t * 3 + 1] * 3, idx[t * 3 + 2] * 3], x0 = pos[a], z0 = pos[a + 2], x1 = pos[b] - x0, z1 = pos[b + 2] - z0, x2 = pos[d] - x0, z2 = pos[d + 2] - z0, D = x1 * z2 - x2 * z1; if (Math.abs(D) < 1e-9) continue; const u = ((x - x0) * z2 - x2 * (z - z0)) / D, v = (x1 * (z - z0) - (x - x0) * z1) / D; if (u >= -1e-4 && v >= -1e-4 && u + v <= 1.0002) return pos[a + 1] + u * (pos[b + 1] - pos[a + 1]) + v * (pos[d + 1] - pos[a + 1]) } return null }
  const wp: number[] = [], wa: number[] = [], wi: number[] = []; let seed = 0
  for (const [, q] of meta.streets) {
    seed += 17.3; let s = 0, prev = -1; for (let i = 0; i + 3 < q.length; i += 2) { const dx = q[i + 2] - q[i], dz = q[i + 3] - q[i + 1], L = Math.hypot(dx, dz); if (L < .5) continue; const n = Math.max(1, Math.ceil(L / 6)), ux = dx / L, uz = dz / L
      for (let k = i ? 1 : 0; k <= n; k++) { const x = q[i] + dx * k / n, z = q[i + 1] + dz * k / n, y = roadY(x, z); if (y === null) { prev = -1; continue } const w = [0, 0]; for (const e of [0, 1]) { const g = e ? 1 : -1; for (let d = .5; d < 11; d += .5) { if (roadY(x - uz * g * d, z + ux * g * d) === null) break; w[e] = d } } if (w[0] + w[1] < 2 || w[0] > 10 || w[1] > 10) { prev = -1; continue }
        const v = wp.length / 3; for (const e of [0, 1]) { const g = e ? 1 : -1, d = w[e]; wp.push(x - uz * g * d, y + .012, z + ux * g * d); wa.push(g * d, s + L * k / n + seed, (w[0] + w[1]) / 2) } if (prev >= 0) wi.push(prev, prev + 1, v, prev + 1, v + 1, v); prev = v } s += L }
  }
  const copy = (k: string) => new Float32Array(A[k] as Float32Array)
  return {
    meta, ground: { pos, uv, nor, lay, tint, idx }, triClass, cellStart, cellTris, buildings: S.data(), skirt: K.data(), quads: { pos: qp, col: qc, idx: qi }, wear: { pos: new Float32Array(wp), at: new Float32Array(wa), idx: new Uint32Array(wi) }, rings: new Int32Array(A.rings as Int32Array),
    trees: copy('trees'), signals: copy('signals'),
  }
}
export type TileData = Awaited<ReturnType<typeof buildTile>>

function buffers(o: unknown, out: Set<ArrayBufferLike> = new Set()) {
  if (ArrayBuffer.isView(o)) out.add(o.buffer)
  else if (o && typeof o === 'object' && !Array.isArray(o)) for (const v of Object.values(o)) buffers(v, out)
  return out
}
if (typeof WorkerGlobalScope !== 'undefined' && self instanceof WorkerGlobalScope)
  self.onmessage = async (e: MessageEvent<TileJob>) => {
    const { id, url, ox, oz } = e.data
    try {
      const res = await fetch(url); if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`)
      const data = await buildTile(res, ox, oz)
      ;(self as unknown as Worker).postMessage({ id, data }, [...buffers(data)] as ArrayBuffer[])
    } catch (err) { (self as unknown as Worker).postMessage({ id, error: String(err) }) }
  }
