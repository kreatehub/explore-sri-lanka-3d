import * as THREE from 'three'
import type { Game } from '../Game'
import { beamMaterial, Glows } from '../lantern/fx'
import type { Weather } from '../settings'
import { shared } from '../world/materials'
import type { GameId } from './info'
export type XZ = [number, number]
/** what every level has; each game adds its own fields from games.json */
export interface Level { id: string; game?: GameId; title: string; name: string; need: number; length: number; weather: Weather; route: XZ[]; x: number; z: number; y: number; h: number }
export interface Mark { x: number; z: number; k: 'lamp' | 'lit' | 'folk' | 'shadow' | 'goal' }
export interface PlayState { phase: 'run' | 'ending' | 'won' | 'lost'; meter: { name: string; v: number; text: string }; have: number; need: number; what: string; note: string; goal: string; dist: number | null; bearing: number; time: number; toast: string; toastN: number; hurt: number; score: number; stars: number; goals: [string, boolean][]; marks: Mark[] }
export const ANG = (a: number) => Math.atan2(Math.sin(a), Math.cos(a)), clamp = THREE.MathUtils.clamp, ease = (k: number, dt: number) => 1 - Math.exp(-k * dt)
export const clock = (s: number) => `${Math.floor(Math.max(0, s) / 60)}:${String(Math.floor(Math.max(0, s) % 60)).padStart(2, '0')}`
/** a polyline measured along its length */
export class Path {
  readonly len: number[] = [0]; readonly total: number
  constructor(readonly r: XZ[]) { for (let i = 1; i < r.length; i++) this.len.push(this.len[i - 1] + Math.hypot(r[i][0] - r[i - 1][0], r[i][1] - r[i - 1][1])); this.total = this.len.at(-1)! }
  at(s: number) { s = clamp(s, 0, this.total); let i = 0; while (i < this.r.length - 2 && this.len[i + 1] < s) i++; const L = this.len[i + 1] - this.len[i] || 1, t = (s - this.len[i]) / L, [a, b] = [this.r[i], this.r[i + 1]]; return { x: a[0] + (b[0] - a[0]) * t, z: a[1] + (b[1] - a[1]) * t, dx: (b[0] - a[0]) / L, dz: (b[1] - a[1]) / L } }
  project(x: number, z: number, from = 0, to = 1e9) { let d = 1e9, s = from; for (let i = 0; i + 1 < this.r.length; i++) { if (this.len[i + 1] < from || this.len[i] > to) continue; const [a, b] = [this.r[i], this.r[i + 1]], dx = b[0] - a[0], dz = b[1] - a[1], t = clamp(((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1), 0, 1), q = Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t); if (q < d - .01) { d = q; s = this.len[i] + t * (this.len[i + 1] - this.len[i]) } } return { s, d } }
}
const SPARKS = 420
/** One round of a game. The world, the player and the people belong to the explorer; a round adds rules and props, and removes them again. */
export abstract class Round {
  abstract readonly id: GameId; readonly root = new THREE.Group(); phase: PlayState['phase'] = 'run'; time = 0
  /** how fast the player runs, whether they are driving, and how full the band plays */
  pace = 1; drives = false; band = .6
  protected dead = false; protected hurt = 0; protected endT = 0; protected focus: { x: number; y: number; z: number; h: number }; protected nag = 0; protected sparks = new Glows(SPARKS); protected fireworks = true
  private sp: { v: THREE.Vector3; p: THREE.Vector3; t: number; c: THREE.Color; s: number }[] = []; private toastS = ''; private toastN = 0; private told = new Set<string>(); private camFrom = new THREE.Vector3(); private rocket = 0; private tmp = new THREE.Vector3()
  constructor(readonly g: Game, readonly level: Level, readonly rich: boolean) { this.focus = { x: level.x, y: level.y, z: level.z, h: level.h }; this.root.add(this.sparks.mesh) }
  protected abstract tick(dt: number): void
  abstract state(yaw: number): PlayState
  /** the two action buttons */
  act1() {} act2() {}
  /** physics step for games that move the player themselves */
  steer?(dt: number, move: { x: number; y: number }): void
  update(dt: number) {
    this.hurt = Math.max(0, this.hurt - dt * 1.4); if (this.phase === 'run') this.time += dt; else if (this.phase !== 'lost') this.finale(dt); this.tick(dt)
    for (let k = this.sp.length - 1; k >= 0; k--) { const s = this.sp[k]; s.t -= dt * (s.s > 1 ? .5 : 1.5); if (s.t <= 0) { this.sp.splice(k, 1); continue } s.v.multiplyScalar(Math.exp(-1.1 * dt)); s.v.y -= (s.s > 1 ? 3.2 : 4) * dt; s.p.addScaledVector(s.v, dt) }
    for (let k = 0; k < SPARKS; k++) { const s = this.sp[k]; if (s) this.sparks.set(k, s.p.x, s.p.y, s.p.z, s.s * (.5 + s.t), s.c.r * s.t * 1.5, s.c.g * s.t * 1.5, s.c.b * s.t * 1.5); else this.sparks.set(k, 0, -90, 0, 0, 0, 0, 0) } this.sparks.flush(this.g.renderer.domElement.height)
  }
  protected get night() { return shared.uNight.value }
  protected toast(s: string, once?: string) { if (once) { if (this.told.has(once)) return; this.told.add(once) } this.toastS = s; this.toastN++ }
  protected get said() { return { toast: this.toastS, toastN: this.toastN, hurt: this.hurt, time: this.time } }
  protected burst(x: number, y: number, z: number, c: THREE.Color, n: number, v: number, s = .35) { for (let i = 0; i < n && this.sp.length < SPARKS; i++) { const a = Math.random() * 6.283, u = Math.random() * 2 - 1, w = Math.sqrt(1 - u * u), k = v * (.75 + Math.random() * .35); this.sp.push({ p: new THREE.Vector3(x, y, z), v: new THREE.Vector3(Math.cos(a) * w * k, u * k, Math.sin(a) * w * k), t: 1, c, s }) } }
  /** mapped points can fall behind a wall; slide them to the nearest open ground once their tile is in */
  protected place(o: { x: number; y: number; z: number; placed: boolean }, r: number) {
    const w = this.g.world; if (!w.loadedAt(o.x, o.z)) return
    for (let q = 0; q < 9; q += .8) for (let k = 0; k < (q ? 12 : 1); k++) { const p = { x: o.x + Math.cos(k * .524) * q, z: o.z + Math.sin(k * .524) * q }, g = w.groundAt(p.x, p.z); if (!g || g.cls === 'rail' || w.indoors(p.x, p.z) || w.resolve({ ...p }, r, g.y, g.y + 1.8)) continue; o.x = p.x; o.z = p.z; o.y = g.y; o.placed = true; return }
    const g = w.groundAt(o.x, o.z); if (g) { o.y = g.y; o.placed = true }
  }
  protected bearing(x: number, z: number, yaw: number) { return ANG(yaw - Math.atan2(x - this.g.player.x, z - this.g.player.z)) }
  protected beam(c: string, r = .7, h = 26) { const m = new THREE.Mesh(new THREE.CylinderGeometry(r * .7, r, h, 16, 1, true).translate(0, h / 2, 0), beamMaterial(c)); m.renderOrder = 3; this.root.add(m); return m }
  protected ring(c: string, r: number) { const m = new THREE.Mesh(new THREE.RingGeometry(r * .88, r, 48).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: .85, depthWrite: false, side: THREE.DoubleSide, fog: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 })); m.renderOrder = 2; this.root.add(m); return m }
  protected win(say: string) { this.phase = 'ending'; this.g.input.setEnabled(false); this.endT = 0; this.camFrom.copy(this.g.cam.position); this.toast(say); if (this.fireworks) this.g.audio.boom(); else this.g.audio.templeBell(1); if (!this.drives) this.g.avatar.emote(this.fireworks ? 'dance' : 'wave') }
  protected lose() { this.phase = 'lost'; this.g.input.setEnabled(false); this.g.audio.fail() }
  protected colours = ['#ff5d5d', '#ffc84a', '#6fe08c', '#6fb8ff', '#ff8fc0'].map(c => new THREE.Color(c))
  private finale(dt: number) {
    this.endT += dt; const L = this.focus; if (this.fireworks && (this.rocket -= dt) < 0 && this.endT < 30) { this.rocket = .5 + Math.random() * .5; const a = Math.random() * 6.28, r = 8 + Math.random() * 26; this.burst(L.x + Math.cos(a) * r, L.y + L.h + 14 + Math.random() * 22, L.z + Math.sin(a) * r, this.colours[Math.floor(Math.random() * 5)], 54, 14, 2.4); this.g.audio.pop(.8) }
    if (this.endT > 7 && this.phase === 'ending') this.phase = 'won'
  }
  /** at the end the camera lifts off and circles what the player reached */
  camera() {
    if (this.phase !== 'ending' && this.phase !== 'won') return; const L = this.focus, p = this.g.player, t = THREE.MathUtils.smootherstep(this.endT, 0, 5), a = Math.atan2(p.z - L.z, p.x - L.x) + this.endT * .035, R = 15 + L.h * .9, x = L.x + Math.cos(a) * R, z = L.z + Math.sin(a) * R, c = this.g.cam
    c.position.set(this.camFrom.x + (x - this.camFrom.x) * t, this.camFrom.y + (L.y + 6 + L.h * .55 - this.camFrom.y) * t, this.camFrom.z + (z - this.camFrom.z) * t); c.lookAt(this.tmp.set(p.x + (L.x - p.x) * t, p.y + 1.4 + (L.y + L.h * .45 - p.y - 1.4) * t, p.z + (L.z - p.z) * t))
  }
  dispose() { this.dead = true; this.root.traverse(o => { const m = o as THREE.Mesh; if (m.geometry && !(o as THREE.SkinnedMesh).isSkinnedMesh) { m.geometry.dispose(); for (const a of [m.material].flat() as THREE.MeshBasicMaterial[]) { a?.map?.dispose(); a?.dispose?.() } } }); this.root.removeFromParent() }
}
