import * as THREE from 'three'
import type { World } from '../world/World'
import { type Library, type PersonId, type Rig } from './library'
/** Ambient street life. People follow mapped streets, keep to the footway where one is mapped, and stop to talk, phone or take photos. They are simulated, not real data. */
interface Ped { rig: Rig; x: number; y: number; z: number; head: number; speed: number; pace: number; line: Line | null; at: number; dir: 1 | -1; side: 1 | -1; off: number; scan: number; mate: Ped | null; stay: number; act: string; greet: number; acc: number; far: number; seen: boolean }
export type Line = { p: number[]; len: number[]; total: number }
const CAST: PersonId[] = ['denim', 'knit', 'track', 'office', 'kurta', 'purple', 'jacket', 'tunic', 'suit', 'tourist', 'officer', 'bluejacket'], ANG = (a: number) => Math.atan2(Math.sin(a), Math.cos(a))
export const lineAt = (l: Line, s: number, out: { x: number; z: number; dx: number; dz: number }) => { let i = 0; while (i < l.len.length - 2 && l.len[i + 1] < s) i++; const d = l.len[i + 1] - l.len[i] || 1, t = (s - l.len[i]) / d, x0 = l.p[i * 2], z0 = l.p[i * 2 + 1], x1 = l.p[i * 2 + 2], z1 = l.p[i * 2 + 3]; out.x = x0 + (x1 - x0) * t; out.z = z0 + (z1 - z0) * t; out.dx = (x1 - x0) / d; out.dz = (z1 - z0) / d; return out }
export class Crowd {
  readonly root = new THREE.Group(); readonly all: Ped[] = []; private want = 0; private busy = 0; private dead = false; private tick = 0; private fr = new THREE.Frustum(); private M = new THREE.Matrix4(); private S = new THREE.Sphere(new THREE.Vector3(), 1.4); private o = { x: 0, z: 0, dx: 0, dz: 1 }; private n = 0; private settled = false
  constructor(private lib: Library, private w: World, private max: number) {}
  setTime(night: number, rain: number) { this.want = Math.round(this.max * (1 - night * .5) * (1 - rain * .45)) }
  /** drop everyone, for example after travelling */
  clear() { for (const p of this.all) p.far = 1e9; this.settled = false }
  private spot(px: number, pz: number, near: number, far: number): { x: number; y: number; z: number; line: Line; at: number; side: 1 | -1; off: number } | null {
    const ls = this.w.streetsNear(px, pz, far); if (!ls.length) return null
    for (let k = 0; k < 14; k++) { const l = ls[Math.floor(Math.random() * ls.length)]; if (l.total < 12) continue; const at = Math.random() * l.total, side = Math.random() < .5 ? 1 : -1, q = lineAt(l, at, this.o), off = this.footway(q.x, q.z, q.dx, q.dz, side), x = q.x - q.dz * side * off, z = q.z + q.dx * side * off, d = Math.hypot(x - px, z - pz); if (d < near || d > far) continue
      const g = this.w.groundAt(x, z); if (!g || g.cls === 'rail' || g.cls === 'pool' || this.w.indoors(x, z)) continue; const c = { x, z }; if (this.w.resolve(c, .3, g.y, g.y + 1.7) && Math.hypot(c.x - x, c.z - z) > .3) continue; if (d < 45 && this.settled && this.visible(c.x, g.y, c.z)) continue; if (this.all.some(p => p.far < 1e8 && Math.hypot(p.x - x, p.z - z) < 1.6)) continue; return { x: c.x, y: g.y, z: c.z, line: l, at, side, off } }
    return null
  }
  /** distance from the centre line to a comfortable walking line */
  private footway(x: number, z: number, dx: number, dz: number, side: number) { let road = 0; for (let d = 1; d < 13; d += .5) { const g = this.w.groundAt(x - dz * side * d, z + dx * side * d); if (!g) break; if (g.cls === 'walk' || g.cls === 'paved') return d + .8; if (g.cls === 'road') road = d; else if (d - road > 1.5) break } return Math.max(1.2, road + .25) }
  private visible(x: number, y: number, z: number) { this.S.center.set(x, y + .9, z); return this.fr.intersectsSphere(this.S) }
  private async spawn(px: number, pz: number) {
    const s = this.spot(px, pz, this.settled ? 20 : 6, 62); if (!s) return; this.busy++
    try {
      const pair = Math.random() < .3, ids = pair ? [this.pick(), this.pick()] : [this.pick()], rigs = await Promise.all(ids.map(i => this.lib.rig(i))); if (this.dead) { rigs.forEach(r => r.dispose()); return }
      const peds = rigs.map((rig, i): Ped => { const walk = !pair && Math.random() < .78, sc = .96 + Math.random() * .07; rig.root.scale.setScalar(sc); return { rig, x: s.x, y: s.y, z: s.z, head: 0, speed: 0, pace: rig.speedOf('walk') * (.86 + Math.random() * .24), line: walk ? s.line : null, at: s.at, dir: Math.random() < .5 ? 1 : -1, side: s.side, off: s.off + (Math.random() - .5) * .7, scan: 0, mate: null, stay: walk ? 25 + Math.random() * 60 : 20 + Math.random() * 40, act: walk ? 'walk' : pair ? (i ? 'listen' : 'talk') : ['phone', 'text', 'photo', 'idle'][Math.floor(Math.random() * 4)], greet: 0, acc: 0, far: 0, seen: false } })
      const h = Math.random() * 6.28; if (pair) { const [a, b] = peds; a.mate = b; b.mate = a; b.x = a.x + Math.sin(h) * 1.15; b.z = a.z + Math.cos(h) * 1.15; const q = { x: b.x, z: b.z }, g = this.w.groundAt(b.x, b.z); if (!g || Math.abs(g.y - a.y) > .3 || this.w.indoors(b.x, b.z) || this.w.resolve(q, .3, a.y, a.y + 1.7)) { peds[1].rig.dispose(); peds.length = 1; a.mate = null; a.act = 'text' } else b.y = g.y; a.head = h; b.head = h + Math.PI } else { const q = lineAt(s.line, s.at, this.o), t = Math.atan2(q.dx, q.dz); peds[0].head = peds[0].line ? (peds[0].dir > 0 ? t : t + Math.PI) : Math.atan2(q.x - s.x, q.z - s.z) }
      for (const p of peds) { p.rig.stance(p.act === 'walk' ? 'idle' : p.act); if (p.line) p.speed = p.pace; this.place(p); this.root.add(p.rig.root); this.all.push(p) }
    } finally { this.busy-- }
  }
  private pick() { const used = new Map<PersonId, number>(); for (const p of this.all) { const k = p.rig.root.name as PersonId; used.set(k, (used.get(k) ?? 0) + 1) } return CAST.map(c => [(used.get(c) ?? 0) + Math.random() * 1.6 + (c === 'officer' ? .8 : 0), c] as const).sort((a, b) => a[0] - b[0])[0][1] }
  private place(p: Ped) { p.rig.root.position.set(p.x, p.y, p.z); p.rig.root.rotation.y = p.head }
  update(dt: number, px: number, pz: number, py: number, cam: THREE.Camera, waving: boolean) {
    this.fr.setFromProjectionMatrix(this.M.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)); this.tick += dt; this.n++
    if (this.tick > .25) { this.tick = 0; const live = this.all.length + this.busy; if (live < this.want && this.busy < 3) void this.spawn(px, pz).catch(() => {}); else if (live >= this.want * .8) this.settled = true }
    for (let i = this.all.length - 1; i >= 0; i--) { const p = this.all[i]; if (p.far < 1e8) p.far = Math.hypot(p.x - px, p.z - pz); if (p.far > 105 || (this.all.length > this.want + 2 && p.far > 40 && !p.seen)) { if (p.mate) p.mate.mate = null; p.rig.dispose(); this.all.splice(i, 1) } }
    this.all.forEach((p, i) => {
      const seen = p.seen = this.visible(p.x, p.y, p.z); this.think(p, dt, px, pz, py, waving); p.acc += dt; p.rig.root.visible = seen || p.far < 16
      // far or hidden people think every frame but are posed less often
      const every = !seen ? 8 : p.far < 22 ? 1 : p.far < 45 ? 2 : 3; if ((this.n + i) % every) { this.place(p); return }
      this.place(p); p.rig.pose(p.acc, p.speed); if (seen && p.far < 40) { const near = p.far < 5.5 && !p.mate, t = p.mate ?? (near ? { x: px, z: pz } : null); p.rig.look(p.acc, p.head, t ? ANG(Math.atan2(t.x - p.x, t.z - p.z) - p.head) : 0, 0, 0); if (p.far < 14) p.rig.ground(p.acc, (x, z) => this.w.groundAt(x, z)?.y ?? null); p.rig.contact((x, z) => this.w.groundAt(x, z)?.y ?? null) } p.acc = 0
    })
  }
  private think(p: Ped, dt: number, px: number, pz: number, py: number, waving: boolean) {
    let v = 0; const dx = p.x - px, dz = p.z - pz, d = Math.hypot(dx, dz) || 1e-3; p.greet -= dt
    if (waving && d < 11 && p.greet < 0 && this.w.cast(p.x, p.y + 1.5, p.z, px, py + 1.5, pz) > .97) { p.greet = 9 + Math.random() * 4; setTimeout(() => { if (!this.dead) p.rig.play('wave') }, 350 + Math.random() * 700) }
    const greeting = p.greet > 6 || p.rig.gesture === 'wave'
    if (greeting) p.head += ANG(Math.atan2(-dx, -dz) - p.head) * (1 - Math.exp(-5 * dt))
    else if (p.line) {
      p.stay -= dt; const q = lineAt(p.line, p.at, this.o); if (p.at <= .5 && p.dir < 0 || p.at >= p.line.total - .5 && p.dir > 0) this.join(p, q.x, q.z)
      p.scan -= dt; if (p.scan < 0) { p.scan = 1.6; p.off += (this.footway(q.x, q.z, q.dx, q.dz, p.side) - p.off) * .6 }
      const a = lineAt(p.line, THREE.MathUtils.clamp(p.at + p.dir * 2.6, 0, p.line.total), this.o), tx = a.x - a.dz * p.side * p.off, tz = a.z + a.dx * p.side * p.off; let want = Math.atan2(tx - p.x, tz - p.z); v = p.pace
      for (const o of this.all) if (o !== p) { const ox = o.x - p.x, oz = o.z - p.z, r = Math.hypot(ox, oz); if (r < 1.8 && r > .01 && Math.cos(Math.atan2(ox, oz) - want) > .3) { want += .55; if (r < .75) v *= .5 } }
      if (d < 2.2 && Math.cos(Math.atan2(-dx, -dz) - want) > .2) { want += (Math.sin(Math.atan2(-dx, -dz) - want) > 0 ? -1 : 1) * .7; if (d < 1) v = 0 }
      p.head += ANG(want - p.head) * (1 - Math.exp(-4.5 * dt)); p.at = THREE.MathUtils.clamp(p.at + p.dir * p.speed * dt, 0, p.line.total); if (p.stay < 0) { p.stay = 7 + Math.random() * 12; p.line = null; p.act = Math.random() < .5 ? 'text' : 'look'; p.rig.stance(p.act === 'text' ? 'text' : 'idle'); if (p.act === 'look') p.rig.play('look') }
    } else if (!p.mate && (p.stay -= dt) < 0) { const ls = this.w.streetsNear(p.x, p.z, 25); if (ls.length) this.take(p, ls[Math.floor(Math.random() * ls.length)]) ; p.stay = 30 + Math.random() * 60; p.rig.stance('idle') }
    else if (p.mate && (p.stay -= dt) < 0) { p.stay = 9 + Math.random() * 10; const sw: Record<string, string> = { talk: 'listen', listen: Math.random() < .5 ? 'talk' : 'talk2', talk2: 'listen' }; p.act = sw[p.act] ?? 'listen'; p.mate.act = p.act === 'listen' ? 'talk' : 'listen'; p.mate.stay = p.stay + 1; for (const q of [p, p.mate]) q.rig.stance(q.act) }
    p.speed += (v - p.speed) * (1 - Math.exp(-6 * dt)); if (p.speed < .03) p.speed = 0
    const c = { x: p.x + Math.sin(p.head) * p.speed * dt, z: p.z + Math.cos(p.head) * p.speed * dt }; if (d < .55) { c.x += dx / d * dt * 1.4; c.z += dz / d * dt * 1.4 }
    if (p.speed || d < .55) { if (this.w.resolve(c, .28, p.y, p.y + 1.7) && p.line) p.off = Math.max(.6, p.off - dt * .8); const g = this.w.groundAt(c.x, c.z); if (g && Math.abs(g.y - p.y) < 1) { p.x = c.x; p.z = c.z; p.y += (g.y - p.y) * (1 - Math.exp(-14 * dt)) } else if (p.line) { p.dir = -p.dir as 1 | -1; p.side = -p.side as 1 | -1 } }
  }
  private take(p: Ped, l: Line) { let b = 1e9, at = 0; for (let s = 0; s <= l.total; s += 2) { const q = lineAt(l, s, this.o), r = Math.hypot(q.x - p.x, q.z - p.z); if (r < b) { b = r; at = s } } const q = lineAt(l, at, this.o); p.line = l; p.at = at; p.side = (p.x - q.x) * -q.dz + (p.z - q.z) * q.dx > 0 ? 1 : -1; p.dir = at < 3 ? 1 : at > l.total - 3 ? -1 : Math.cos(Math.atan2(q.dx, q.dz) - p.head) > 0 ? 1 : -1; p.off = this.footway(q.x, q.z, q.dx, q.dz, p.side); p.scan = 1 }
  /** at the end of a street carry on into one that meets it, or turn back */
  private join(p: Ped, x: number, z: number) { const c = this.w.streetsNear(x, z, 14).filter(l => l !== p.line && l.total > 10); if (c.length) this.take(p, c[Math.floor(Math.random() * c.length)]); else { p.dir = -p.dir as 1 | -1; p.at += p.dir } }
  dispose() { this.dead = true; for (const p of this.all) p.rig.dispose(); this.all.length = 0 }
}
