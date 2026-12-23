import * as THREE from 'three'
import type { Game } from '../Game'
import { Glows, poolMaterial } from '../lantern/fx'
import type { PersonId, Rig } from '../people/library'
import { starGeometry } from '../season/models'
import { shared } from '../world/materials'
import { Kit } from '../world/kit'
import { ANG, clock, ease, Path, Round, type Level, type Mark, type PlayState, type XZ } from './Round'
import { giftGeometry, Tuk } from './Tuk'
export interface SantaLevel extends Level { doors: XZ[]; kerbs: XZ[]; stars: XZ[]; limit: number }
export interface TaxiLevel extends Level { legs: { to: string; path: XZ[] }[] }
const CAST: PersonId[] = ['office', 'kurta', 'knit', 'tourist', 'purple', 'suit', 'tunic', 'jacket', 'track', 'denim'], ARROWS = 9, UP = new THREE.Vector3(0, 1, 0)
/** anything driven: the tuk-tuk, its driver, and arrows painted along the way ahead */
abstract class Ride extends Round {
  drives = true; band = .95; readonly tuk: Tuk; protected path!: Path; protected charge = 1; private arrows: THREE.InstancedMesh; private seat = 0; private M = new THREE.Matrix4(); private Q = new THREE.Quaternion(); private P = new THREE.Vector3(); private S = new THREE.Vector3(); private trail = 0; private last = 0
  constructor(g: Game, level: Level, rich: boolean, santa: boolean) {
    super(g, level, rich); this.tuk = new Tuk(santa); this.root.add(this.tuk.root); const s = new THREE.Shape([[0, 1.7], [1.15, -.5], [1.15, -1.6], [0, .5], [-1.15, -1.6], [-1.15, -.5]].map(p => new THREE.Vector2(p[0], p[1])))
    this.arrows = new THREE.InstancedMesh(new THREE.ShapeGeometry(s).rotateX(-Math.PI / 2).rotateY(Math.PI), new THREE.MeshBasicMaterial({ color: santa ? '#ffd257' : '#8ff0c0', transparent: true, opacity: .92, side: THREE.DoubleSide, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }), ARROWS); this.arrows.frustumCulled = false; this.arrows.renderOrder = 2; this.root.add(this.arrows)
  }
  steer(dt: number, m: { x: number; y: number }) { const run = this.phase === 'run'; this.tuk.step(dt, this.g.player, run ? m : { x: 0, y: -1 }); if (!run && Math.abs(this.tuk.v) < .4) this.tuk.v = 0; const r = this.g.rig; if (Math.abs(this.tuk.v) > .6) r.yaw += ANG(this.g.player.heading + (this.tuk.v < -.5 ? 0 : 0) - r.yaw) * ease(3.2, dt) }
  act1() { if (this.phase !== 'run' || this.tuk.turbo > 0) return; if (this.charge < 1) { this.toast(this.empty); return } this.charge = 0; this.tuk.turbo = 3.6; this.g.audio.whoosh() }
  protected empty = ''
  protected drive(dt: number) {
    const p = this.g.player, f = Math.sin(p.heading), c = Math.cos(p.heading), w = this.g.world, y1 = w.groundAt(p.x + f, p.z + c)?.y ?? p.y, y0 = w.groundAt(p.x - f, p.z - c)?.y ?? p.y; this.seat += (Math.max(-.2, Math.min(.2, Math.atan2(y0 - y1, 2))) - this.seat) * ease(6, dt); this.tuk.draw(dt, p, this.night, this.seat)
    const a = this.g.avatar, b = a.body; a.root.position.set(p.x + f * .06, p.y - .3 + .01, p.z + c * .06); if (b) { a.root.updateMatrixWorld(true); b.sit(p.heading, true) } this.g.audio.engine(this.phase === 'run' ? Math.abs(this.tuk.v) : null)
    if (this.tuk.turbo > 0 && (this.trail -= dt) < 0) { this.trail = .04; this.burst(p.x - f * 1.5, p.y + .5, p.z - c * 1.5, this.colours[this.last++ % 5], 3, 1.4, .3) }
    const at = this.path.project(p.x, p.z), t = shared.uTime.value; for (let i = 0; i < ARROWS; i++) { const s = (Math.floor((at.s + 5) / 7) + 1 + i) * 7, q = this.path.at(s), g = w.groundAt(q.x, q.z), k = s < this.path.total - 2 && g && this.phase === 'run' ? .75 + .2 * Math.sin(t * 6 - i * .9) : 0; this.arrows.setMatrixAt(i, this.M.compose(this.P.set(q.x, (g?.y ?? 0) + .09, q.z), this.Q.setFromAxisAngle(UP, Math.atan2(q.dx, q.dz)), this.S.setScalar(k))) } this.arrows.instanceMatrix.needsUpdate = true
    return at
  }
  protected ahead(yaw: number) { const p = this.g.player, q = this.path.project(p.x, p.z), a = this.path.at(q.s + 16); return { left: this.path.total - q.s + q.d, bearing: this.bearing(a.x, a.z, yaw) } }
  dispose() { this.g.audio.engine(null); super.dispose() }
}

interface Home { x: number; y: number; z: number; placed: boolean; done: boolean; hue: number; beam: THREE.Mesh; arch: THREE.Object3D | null; rig: Rig | null; busy: boolean; who: PersonId; turn: number }
interface Fly { m: THREE.Mesh; from: THREE.Vector3; to: Home; t: number }
/** a candy cane arch with a wreath, put up at every door that waits for a present */
function archGeometry() {
  const k = new Kit(), red = '#e02638', white = '#fff6ea', R = .82; for (const s of [-1, 1]) for (let i = 0; i < 9; i++) k.add(new THREE.CylinderGeometry(.075, .075, .19, 10), i % 2 ? white : red, [s * R, .095 + i * .185, 0])
  for (let i = 0; i < 14; i++) { const a = (i + .5) / 14 * Math.PI; k.add(new THREE.CylinderGeometry(.075, .075, .2, 10), i % 2 ? red : white, [Math.cos(a) * R, 1.7 + Math.sin(a) * R, 0], [0, 0, a]) }
  k.add(new THREE.TorusGeometry(.27, .09, 8, 22), '#23894a', [0, 2.12, 0]); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283; k.add(new THREE.SphereGeometry(.045, 8, 6), '#ff4848', [Math.cos(a) * .27, 2.12 + Math.sin(a) * .27, .085]) } k.box(.2, .1, .1, '#ffcf4a', 0, 1.8, .07); return k.geo()
}
const GIFTS = [['#d92b3f', '#ffd35a'], ['#2b9a55', '#fff2da'], ['#2f6fd0', '#ffd35a'], ['#f0b429', '#c01f2e'], ['#a63fae', '#fff2da']]
/** Christmas. A present for every door before the clock runs out. */
export class SantaGame extends Ride {
  readonly id = 'santa' as const; readonly homes: Home[]; readonly stars: { x: number; y: number; z: number; placed: boolean; got: boolean }[]; left: number; streak = 0; best = 0; late = 0; private since = 0; private fly: Fly[] = []; private gifts = GIFTS.map(c => giftGeometry(c[0], c[1])); private mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .5, emissive: '#ffffff', emissiveIntensity: 0 }); private starM: THREE.InstancedMesh; private glow: Glows; private cool = 0; private arch = archGeometry(); private archMat = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }); private pool: THREE.InstancedMesh; private readonly dark: boolean; private m = new THREE.Matrix4(); private score = 0; private hand = new THREE.Vector3()
  protected empty = 'Catch four gold stars to fill the turbo'
  constructor(g: Game, readonly level: SantaLevel, rich: boolean, night: boolean) {
    super(g, level, rich, true); this.dark = night; this.left = level.limit; this.path = new Path(level.route); const at = night ? level.doors : level.kerbs, col = ['#ff5d6c', '#ffd257', '#74e79a']
    this.homes = at.map(([x, z], i) => ({ x, z, y: 0, placed: false, done: false, hue: i % 5, beam: this.beam(col[i % 3], .8, night ? 24 : 16), arch: null, rig: null, busy: false, who: CAST[i % CAST.length], turn: 0 })); this.stars = level.stars.map(([x, z]) => ({ x, z, y: 0, placed: false, got: false }))
    this.starM = new THREE.InstancedMesh(starGeometry(.42, .18, .14), new THREE.MeshBasicMaterial({ color: '#ffd23e', vertexColors: true, toneMapped: false }), this.stars.length); this.starM.frustumCulled = false; this.glow = new Glows(this.stars.length + this.homes.length); this.pool = new THREE.InstancedMesh(new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2), poolMaterial(), this.homes.length); this.pool.frustumCulled = false; this.pool.setColorAt(0, new THREE.Color(0)); this.root.add(this.starM, this.glow.mesh, this.pool)
    g.festive.host({ x: level.route.at(-1)![0], z: level.route.at(-1)![1] }); this.toast(night ? 'Throw a present to every glowing door!' : 'Throw a present to everyone who waves!')
  }
  get given() { return this.homes.filter(h => h.done).length }
  /** the closest door still waiting */
  private next() { const p = this.g.player; let b: Home | null = null, d = 1e9; for (const h of this.homes) if (!h.done && h.placed) { const q = Math.hypot(h.x - p.x, h.z - p.z); if (q < d) { d = q; b = h } } return b ? { h: b, d } : null }
  act2() {
    if (this.phase !== 'run' || this.cool > 0) return; this.cool = .35; const n = this.next(), p = this.g.player; if (!n || n.d > 21) { this.streak = 0; this.toast(this.dark ? 'Too far. Get closer to a glowing door.' : 'Too far. Get closer to someone who waves.'); return }
    n.h.done = true; const m = new THREE.Mesh(this.gifts[n.h.hue], this.mat); m.castShadow = true; this.root.add(m); this.fly.push({ m, from: new THREE.Vector3(p.x, p.y + 1.7, p.z), to: n.h, t: 0 }); this.g.audio.puff(); this.streak = this.since < 13 ? this.streak + 1 : 1; this.since = 0; this.best = Math.max(this.best, this.streak); this.score += 100 + Math.min(5, this.streak) * 30 + (n.d < 9 ? 50 : 0); this.left += 1.5
    const g = this.given, k = this.level.need; this.toast(g === k ? `That is enough! Hurry to ${this.level.name}` : this.streak > 2 ? `${this.streak} in a row!` : n.d < 9 ? 'Perfect throw!' : 'Merry Christmas!')
  }
  protected tick(dt: number) {
    const p = this.g.player, w = this.g.world, t = shared.uTime.value, cam = this.g.cam.position; this.cool -= dt; this.since += dt; this.drive(dt); if (this.phase === 'run') { this.left -= dt; if (this.left <= 0) { this.left = 0; this.lose() } else if (this.left < 20) this.toast(this.dark ? 'Twenty seconds to midnight!' : 'Twenty seconds left!', 'late') }
    let rigs = this.homes.filter(h => h.rig || h.busy).length
    this.homes.forEach((h, i) => {
      const d = Math.hypot(h.x - p.x, h.z - p.z); if (!h.placed) { this.place(h, .3); if (h.placed) { const q = this.path.at(this.path.project(h.x, h.z).s); h.turn = Math.atan2(q.x - h.x, q.z - h.z) } }
      const u = (h.beam.material as THREE.ShaderMaterial).uniforms.uA; h.beam.visible = h.placed && !h.done && d < 240; h.beam.position.set(h.x, h.y, h.z); u.value = (this.dark ? .42 : .75) * (d < 21 ? 1.5 + .4 * Math.sin(t * 9) : 1)
      if (this.dark) { if (h.placed && !h.arch) { h.arch = new THREE.Mesh(this.arch, this.archMat); h.arch.position.set(h.x, h.y, h.z); h.arch.rotation.y = h.turn; this.root.add(h.arch) } }
      else {
        if (h.placed && !h.rig && !h.busy && d < 85 && rigs < (this.rich ? 9 : 5)) { rigs++; h.busy = true; void this.g.lib.rig(h.who).then(r => { h.busy = false; if (this.dead) { r.dispose(); return } h.rig = r; this.root.add(r.root); r.play('wave', true) }).catch(() => { h.busy = false }) } if (h.rig && d > 110) { h.rig.dispose(); h.rig = null }
        if (h.rig) { const r = h.rig; h.turn += ANG(Math.atan2(p.x - h.x, p.z - h.z) - h.turn) * ease(4, dt); r.root.position.set(h.x, h.y, h.z); r.root.rotation.y = h.turn; if (Math.hypot(h.x - cam.x, h.z - cam.z) < 70) { r.pose(dt, 0); r.contact(() => h.y) } }
      }
      this.pool.setMatrixAt(i, this.m.makeScale(3.2, 1, 3.2).setPosition(h.x, h.y + .08, h.z)); this.pool.setColorAt(i, new THREE.Color(h.done ? '#ffb45e' : '#ff7a5e').multiplyScalar(h.placed ? this.night * (h.done ? .4 : .3) : 0)); this.glow.set(this.stars.length + i, h.x, h.placed && this.dark ? h.y + 2.1 : -90, h.z, 2.6, .5, h.done ? .4 : .16, .12)
    }); this.pool.instanceMatrix.needsUpdate = this.pool.instanceColor!.needsUpdate = true
    this.stars.forEach((s, i) => { if (!s.placed) { const g = w.groundAt(s.x, s.z); if (g) { s.y = g.y; s.placed = true } } if (s.placed && !s.got && this.phase === 'run' && Math.hypot(s.x - p.x, s.z - p.z) < 1.9) { s.got = true; this.score += 20; const was = this.charge; this.charge = Math.min(1, this.charge + .25); this.g.audio.chime(3 + i % 5); this.burst(s.x, s.y + 1, s.z, this.colours[1], 8, 2); if (was < 1 && this.charge >= 1) this.toast('Turbo is ready') } const k = s.placed && !s.got ? 1 : 0, y = s.y + .95 + Math.sin(t * 3 + i) * .1; this.starM.setMatrixAt(i, this.m.makeRotationY(t * 2.4 + i).scale(new THREE.Vector3(k, k, k)).setPosition(s.x, y, s.z)); this.glow.set(i, s.x, k ? y : -90, s.z, 1.5, .5 * this.night, .36 * this.night, .06) }); this.starM.instanceMatrix.needsUpdate = true; this.glow.flush(this.g.renderer.domElement.height)
    for (let i = this.fly.length - 1; i >= 0; i--) { const f = this.fly[i], h = f.to; f.t += dt / .7; const k = Math.min(1, f.t), y = h.y + (this.dark ? .02 : 1); f.m.position.lerpVectors(f.from, this.hand.set(h.x, y, h.z), k); f.m.position.y += Math.sin(k * Math.PI) * 2.3; f.m.rotation.set(k < 1 ? k * 7 : 0, h.turn + k * 5, 0); f.m.scale.setScalar(1.15); if (k === 1) { this.fly.splice(i, 1); this.g.audio.chime(this.streak + 2); this.burst(h.x, h.y + 1, h.z, this.colours[h.hue], 22, 3.4, .45); h.rig?.play('dance', true); if (!this.dark) f.m.position.y = h.y + .02 } }
    this.mat.emissiveIntensity = .06 * this.night; this.archMat.color.setScalar(.55 + .45 * this.night)
    const end = this.level.route.at(-1)!; if (this.phase === 'run' && Math.hypot(p.x - end[0], p.z - end[1]) < 13) { if (this.given >= this.level.need) { this.late = this.left; const b = this.g.festive.big.find(q => q.id === 'host'); if (b) this.focus = { x: b.x, y: b.y, z: b.z, h: 13 * b.r / 3.9 }; this.fireworks = true; this.win(`Every present is on time. Merry Christmas from ${this.level.name}!`) } else if ((this.nag -= dt) < 0) { this.nag = 5; this.toast(`${this.level.need - this.given} more presents to give. Turn back to the lights.`) } }
  }
  state(yaw: number): PlayState {
    const L = this.level, n = this.given, won = this.phase === 'ending' || this.phase === 'won', a = this.ahead(yaw), back = n < L.need && a.left < 25 ? this.next() : null, goals: [string, boolean][] = [['Reached the church in time', won], ['Gave 9 in 10 presents', n >= Math.ceil(this.homes.length * .9)], ['Four in a row or more', this.best >= 4]], end = L.route.at(-1)!
    return { phase: this.phase, ...this.said, meter: { name: this.dark ? 'Time to midnight' : 'Time to lunch', v: Math.min(100, this.left / L.limit * 100), text: clock(this.left) }, have: n, need: L.need, what: 'presents', note: this.charge >= 1 ? 'Turbo ready' : `Turbo ${Math.round(this.charge * 4)}/4 stars`, goal: back ? 'Next present' : L.name, dist: back ? back.d : a.left, bearing: back ? this.bearing(back.h.x, back.h.z, yaw) : a.bearing, goals, stars: won ? goals.filter(g => g[1]).length : 0, score: Math.round(this.score + (won ? this.late * 10 : 0)),
      marks: [...this.homes.map(h => ({ x: h.x, z: h.z, k: h.done ? 'lit' as const : 'folk' as const })), { x: end[0], z: end[1], k: 'goal' as const }] }
  }
  dispose() { for (const h of this.homes) h.rig?.dispose(); for (const g of this.gifts) g.dispose(); this.g.festive.host(null); super.dispose() }
}

/** An ordinary working day: fares, real destinations, and the clock. */
export class TaxiGame extends Ride {
  readonly id = 'taxi' as const; band = 1.35; leg = 0; left = 0; fares = 0; money = 0; quick = 0; private spots: { x: number; y: number; z: number; placed: boolean }[]; private hoop: THREE.Mesh; private pillar: THREE.Mesh; private rider: Rig | null = null; private want = -1; private where: 'kerb' | 'seat' | 'out' = 'kerb'; private hop = 0; private legT = 0; private bye: { r: Rig; x: number; y: number; z: number; h: number; t: number }[] = []
  protected empty = 'Deliver a passenger to fill the turbo'
  constructor(g: Game, readonly level: TaxiLevel, rich: boolean) {
    super(g, level, rich, false); this.fireworks = false; this.path = new Path(level.legs[0].path); this.spots = level.legs.map(l => { const q = new Path(l.path), e = q.at(q.total); return { x: e.x + e.dz * 3.6, z: e.z - e.dx * 3.6, y: 0, placed: false } }); this.hoop = this.ring('#8ff0c0', 6); this.pillar = this.beam('#6ff0b0', 1.4, 60); this.left = 20 + this.path.total / 6; this.toast('A passenger is waving. Follow the arrows and stop in the ring.')
  }
  private get seated() { return this.leg % 2 === 1 }
  act2() { if (this.phase === 'run') { this.g.audio.horn(); if (!this.seated && this.rider) this.rider.play('wave') } }
  private load(i: number) { this.want = i; this.where = 'kerb'; void this.g.lib.rig(CAST[(i / 2 + this.level.need) % CAST.length]).then(r => { if (this.dead || this.want !== i) { r.dispose(); return } this.rider = r; this.root.add(r.root); r.play('wave', true) }).catch(() => {}) }
  protected tick(dt: number) {
    const p = this.g.player, w = this.g.world, L = this.level, end = this.path.at(this.path.total), gy = w.groundAt(end.x, end.z)?.y ?? p.y, d = Math.hypot(end.x - p.x, end.z - p.z), s = this.spots[this.leg], t = shared.uTime.value; this.drive(dt); this.legT += dt
    this.hoop.position.set(end.x, gy + .1, end.z); this.hoop.scale.setScalar(1 + .05 * Math.sin(t * 5)); this.pillar.position.set(end.x, gy, end.z); (this.pillar.material as THREE.ShaderMaterial).uniforms.uA.value = (.35 + .4 * (1 - this.night)) * (d < 14 ? .1 : 1); this.hoop.visible = this.pillar.visible = this.phase === 'run'
    if (s && !s.placed) this.place(s, .35); const even = this.leg - this.leg % 2; if (this.want !== even && this.phase === 'run' && even < L.legs.length && (d < 130 || this.seated)) this.load(even)
    const f = Math.sin(p.heading), c = Math.cos(p.heading), r = this.rider
    if (r) {
      if (this.where === 'kerb') { const h = Math.atan2(p.x - s.x, p.z - s.z); r.root.position.set(s.x, s.y, s.z); r.root.rotation.y = h; r.pose(dt, 0); r.contact(() => s.y) }
      else { this.hop = Math.min(1, this.hop + dt * 2.4); const q = this.spots[this.leg - 1] ?? s, k = this.hop, X = p.x - f * .92 - c * .24, Z = p.z - c * .92 + f * .24; r.root.position.set(q.x + (X - q.x) * k, (q.y + (p.y - .3 - q.y) * k) + Math.sin(k * 3.14) * .5, q.z + (Z - q.z) * k); r.root.rotation.y = p.heading; r.pose(dt, 0); if (k > .5) { r.root.updateMatrixWorld(true); r.sit(p.heading) } }
    }
    for (let i = this.bye.length - 1; i >= 0; i--) { const b = this.bye[i]; b.t += dt; b.r.root.position.set(b.x, b.y, b.z); b.h += ANG(Math.atan2(p.x - b.x, p.z - b.z) - b.h) * ease(5, dt); b.r.root.rotation.y = b.h; b.r.pose(dt, 0); b.r.contact(() => b.y); if (b.t > 14 && Math.hypot(b.x - p.x, b.z - p.z) > 40) { b.r.dispose(); this.bye.splice(i, 1) } }
    if (this.phase !== 'run') return; this.left -= dt; if (this.left <= 0) { this.left = 0; this.lose(); return } if (this.left < 15) this.toast('Fifteen seconds left!', `late${this.leg}`)
    if (d > 6.5) return; if (Math.abs(this.tuk.v) > 2.2) { this.toast('Brake! Stop in the ring.', `stop${this.leg}`); return } const l = L.legs[this.leg]
    if (!this.seated) { if (!r) return; this.leg++; this.where = 'seat'; this.hop = 0; r.stop(); r.stance('idle'); const n = L.legs[this.leg]; this.path = new Path(n.path); this.legT = 0; this.left += this.path.total / 7.6 + 8; this.g.audio.chime(3); this.toast(`To ${n.to}, please!`) }
    else {
      const fast = this.legT < this.path.total / 9, pay = Math.round((120 + this.path.total * .14) / 10) * 10 + (fast ? 100 : 0); this.money += pay; this.fares++; if (fast) this.quick++; this.charge = 1; this.g.audio.chime(6); this.burst(p.x, p.y + 1.8, p.z, this.colours[1], 26, 3.2, .4); if (r) { const e = s.placed ? s : { x: p.x + c * 1.6, y: p.y, z: p.z - f * 1.6 }; r.play('wave', true); this.bye.push({ r, x: e.x, y: e.y, z: e.z, h: p.heading, t: 0 }); this.rider = null }
      if (this.leg + 1 >= L.legs.length) { this.focus = { x: p.x, y: p.y, z: p.z, h: 9 }; this.win(`${l.to}. Thank you! That was the last fare.`); return }
      this.leg++; this.legT = 0; this.path = new Path(L.legs[this.leg].path); this.left += this.path.total / 7.6 + 10; this.toast(`${fast ? 'Fast ride! ' : ''}Rs ${pay} earned. The next passenger is waving.`)
    }
  }
  state(yaw: number): PlayState {
    const L = this.level, won = this.phase === 'ending' || this.phase === 'won', a = this.ahead(yaw), end = this.path.at(this.path.total), goals: [string, boolean][] = [['Delivered every passenger', won], ['Half the rides were fast', this.quick >= Math.ceil(L.need / 2)], ['Every ride was fast', this.quick >= L.need]], marks: Mark[] = [{ x: end.x, z: end.z, k: this.seated ? 'goal' : 'folk' }]
    return { phase: this.phase, ...this.said, meter: { name: 'Time left', v: Math.min(100, this.left / 90 * 100), text: clock(this.left) }, have: this.fares, need: L.need, what: 'fares', note: `Rs ${this.money.toLocaleString('en')} earned${this.charge >= 1 ? ', turbo ready' : ''}`, goal: this.seated ? L.legs[this.leg].to : 'Passenger', dist: a.left, bearing: a.bearing, goals, stars: won ? goals.filter(g => g[1]).length : 0, score: Math.round(this.money + (won ? this.left * 5 : 0)), marks }
  }
  dispose() { this.want = -1; this.rider?.dispose(); for (const b of this.bye) b.r.dispose(); super.dispose() }
}
