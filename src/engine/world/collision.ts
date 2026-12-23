/** 2D collision: wall edges and round obstacles in a spatial hash. Heights let the camera pass above low roofs. */
export interface Edge { ax: number; az: number; bx: number; bz: number; y0: number; y1: number }
export interface Disc { x: number; z: number; r: number; y1: number }
const CS = 12, key = (i: number, j: number) => (i + 4096) * 8192 + (j + 4096)
export class CollisionSet {
  private e = new Map<number, Edge[]>(); private d = new Map<number, Disc[]>()
  private put<T>(m: Map<number, T[]>, o: T, x0: number, z0: number, x1: number, z1: number) { for (let i = Math.floor(x0 / CS); i <= Math.floor(x1 / CS); i++) for (let j = Math.floor(z0 / CS); j <= Math.floor(z1 / CS); j++) { const k = key(i, j), a = m.get(k); if (a) a.push(o); else m.set(k, [o]) } }
  edge(ax: number, az: number, bx: number, bz: number, y0: number, y1: number) { this.put(this.e, { ax, az, bx, bz, y0, y1 }, Math.min(ax, bx), Math.min(az, bz), Math.max(ax, bx), Math.max(az, bz)) }
  disc(x: number, z: number, r: number, y1: number) { this.put(this.d, { x, z, r, y1 }, x - r, z - r, x + r, z + r) }
  ring(r: ArrayLike<number>[], y0: number, y1: number) { r.forEach((p, i) => { const q = r[(i + 1) % r.length]; this.edge(p[0], p[1], q[0], q[1], y0, y1) }) }
  /** push a circle out of everything solid between its feet and head */
  resolve(p: { x: number; z: number }, r: number, y0: number, y1: number) {
    let hit = false
    for (let it = 0; it < 4; it++) {
      let any = false
      for (let i = Math.floor((p.x - r) / CS); i <= Math.floor((p.x + r) / CS); i++) for (let j = Math.floor((p.z - r) / CS); j <= Math.floor((p.z + r) / CS); j++) {
        const k = key(i, j)
        for (const e of this.e.get(k) ?? []) {
          if (e.y1 < y0 + .35 || e.y0 > y1) continue
          const dx = e.bx - e.ax, dz = e.bz - e.az, t = Math.max(0, Math.min(1, ((p.x - e.ax) * dx + (p.z - e.az) * dz) / (dx * dx + dz * dz || 1))), nx = p.x - e.ax - dx * t, nz = p.z - e.az - dz * t, q = Math.hypot(nx, nz)
          if (q < r - 1e-4) { if (q < 1e-5) { p.x += dz * .01; p.z -= dx * .01 } else { p.x += nx / q * (r - q); p.z += nz / q * (r - q) } any = hit = true }
        }
        for (const c of this.d.get(k) ?? []) { if (c.y1 < y0 + .35) continue; const nx = p.x - c.x, nz = p.z - c.z, q = Math.hypot(nx, nz), R = r + c.r; if (q < R - 1e-4) { const m = q || 1; p.x += nx / m * (R - q); p.z += nz / m * (R - q); any = hit = true } }
      }
      if (!any) break
    }
    return hit
  }
  /** first wall hit along a 3D segment, as a 0..1 fraction (1 = clear) */
  cast(ax: number, ay: number, az: number, bx: number, by: number, bz: number) {
    let best = 1; const dx = bx - ax, dz = bz - az, seen = new Set<Edge>(), n = Math.max(1, Math.ceil(Math.hypot(dx, dz) / (CS * .5)))
    for (let s = 0; s <= n; s++) for (const e of this.e.get(key(Math.floor((ax + dx * s / n) / CS), Math.floor((az + dz * s / n) / CS))) ?? []) {
      if (seen.has(e)) continue; seen.add(e)
      const ex = e.bx - e.ax, ez = e.bz - e.az, den = dx * ez - dz * ex; if (Math.abs(den) < 1e-9) continue
      const t = ((e.ax - ax) * ez - (e.az - az) * ex) / den, u = ((e.ax - ax) * dz - (e.az - az) * dx) / den, y = ay + (by - ay) * t
      if (t >= 0 && t < best && u >= 0 && u <= 1 && y < e.y1 && y > e.y0) best = t
    }
    return best
  }
}
