import * as THREE from 'three'
import type { Game } from '../Game'
import type { PersonId, Rig } from '../people/library'
import { shared } from '../world/materials'
import { clock, type Level as Base, type PlayState as Shown } from '../games/Round'
import { beamMaterial, Glows, lanternGeometry, poolMaterial, shadowMaterial } from './fx'

export interface Level extends Base { lanterns: [number, number][]; people: [number, number][]; shadows: number; every: number; drain: number }
export interface Goals { reach: boolean; lamps: boolean; crowd: boolean }
export interface PlayState extends Omit<Shown, 'goals'> { goals: Shown['goals']; flame: number; parade: number; need: number; folk: number; lit: number; lamps: number; flash: number }

interface Lamp { x: number; y: number; z: number; lit: number; on: boolean; placed: boolean }
interface Folk { id: PersonId; x: number; y: number; z: number; head: number; speed: number; follow: boolean; rig: Rig | null; busy: boolean; acc: number; scared: number; far: number; hue: number; placed: boolean; hx: number; hy: number; hz: number }
interface Shade { x: number; y: number; z: number; life: number; born: number; mesh: THREE.Mesh; seed: number; dying: boolean }
const CAST: PersonId[] = ['knit', 'kurta', 'track', 'office', 'purple', 'jacket', 'tunic', 'bluejacket', 'tourist', 'suit', 'officer', 'denim']
const HUES = ['#ffb347', '#ff7d6b', '#ffd86b', '#7fe0c3', '#ff8fc0', '#9fc4ff'].map(c => new THREE.Color(c)), WHITE = new THREE.Color('#fff'), ANG = (a: number) => Math.atan2(Math.sin(a), Math.cos(a)), clamp = THREE.MathUtils.clamp
export const CALL_R = 18, FLASH_R = 13, FLASH_COST = 10, LAMP_FUEL = 17, SAFE_R = 9, REACH = 15, SPEED = 1.15, STEP = .35, SPARKS = 420

/** Lights of Colombo. The rules live here; the world, the player and the people are the ones the explorer already uses. */
export class LanternGame {
  readonly id = 'lantern' as const; readonly drives = false; readonly pace = SPEED; act1() { this.call() } act2() { this.flash() }
  get band() { return .35 + Math.min(1, this.parade / 8) }
  readonly root = new THREE.Group(); phase: PlayState['phase'] = 'run'; flame = 100; time = 0; kills = 0
  readonly lamps: Lamp[]; readonly folk: Folk[]; readonly shades: Shade[] = []
  private trail: { x: number; y: number; z: number }[] = []; private line: Folk[] = []; private bodies: THREE.InstancedMesh; private poles: THREE.InstancedMesh; private pools: THREE.InstancedMesh; private glow: Glows; private sparks = new Glows(SPARKS); private sp: { v: THREE.Vector3; p: THREE.Vector3; t: number; c: THREE.Color; s: number }[] = []
  private lights: THREE.PointLight[] = []; private beam: THREE.Mesh; private ring: THREE.Mesh; private ringT = 9; private ringR = 0; private spawnT = 0; private callCd = 0; private flashCd = 0; private flashV = 0; private hurt = 0; private toastS = ''; private toastN = 0; private told = new Set<string>(); private endT = 0; private wave = 0; private len: number[] = [0]; private rocket = 0; private dead = false; private camFrom = new THREE.Vector3(); private M = new THREE.Matrix4(); private Q = new THREE.Quaternion(); private S = new THREE.Vector3(); private P = new THREE.Vector3(); private C = new THREE.Color(); private frame = 0; private sky: { x: number; y: number; z: number; v: number; h: number }[] = []; private nag = 0
  constructor(private g: Game, readonly level: Level, private cap: number, private rich: boolean) {
    const L = level; this.lamps = L.lanterns.map(([x, z]) => ({ x, z, y: 0, lit: 0, on: false, placed: false }))
    this.folk = L.people.map(([x, z], i) => ({ id: CAST[(i + L.need) % CAST.length], x, z, y: 0, head: Math.random() * 6, speed: 0, follow: false, rig: null, busy: false, acc: 0, scared: 0, far: 1e9, hue: i % HUES.length, placed: false, hx: x, hy: -50, hz: z }))
    for (let i = 1; i < L.route.length; i++) this.len.push(this.len[i - 1] + Math.hypot(L.route[i][0] - L.route[i - 1][0], L.route[i][1] - L.route[i - 1][1]))
    const n = this.lamps.length + this.folk.length + 1, sky = 70, geo = lanternGeometry(); this.bodies = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 2, 1.8), vertexColors: true, fog: false, toneMapped: false }), n + sky); for (let i = 0; i < n + sky; i++) this.bodies.setColorAt(i, this.C.set('#000'))
    this.poles = new THREE.InstancedMesh(new THREE.CylinderGeometry(.035, .05, 2.75, 7).translate(0, 1.375, 0), new THREE.MeshStandardMaterial({ color: '#8d7448', roughness: .8 }), this.lamps.length)
    this.pools = new THREE.InstancedMesh(new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2), poolMaterial(), n); for (let i = 0; i < n; i++) this.pools.setColorAt(i, this.C.set('#000')); this.pools.renderOrder = 2
    this.glow = new Glows(n + sky); for (const m of [this.bodies, this.poles, this.pools]) m.frustumCulled = false
    const end = L.route.at(-1)!; this.beam = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 2.6, 90, 20, 1, true).translate(0, 45, 0), beamMaterial('#ff6f91')); this.beam.position.set(end[0], 0, end[1])
    this.ring = new THREE.Mesh(new THREE.RingGeometry(.86, 1, 48).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#ffd59a', transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false })); this.ring.visible = false
    for (let i = 0; i < (rich ? 4 : 2); i++) { const l = new THREE.PointLight('#ffb468', 0, 30, 1.5); this.lights.push(l); this.root.add(l) }
    this.root.add(this.bodies, this.poles, this.pools, this.glow.mesh, this.sparks.mesh, this.beam, this.ring); shared.uBlack.value = 1; for (const z of shared.uZones.value) z.set(0, 0, 0, 0)
    this.toast(L.need > 3 ? `Bring ${L.need} people to ${L.name}` : 'The power is out. Run to the glowing lanterns and light them.')
  }
  private toast(s: string, once?: string) { if (once) { if (this.told.has(once)) return; this.told.add(once) } this.toastS = s; this.toastN++ }
  get parade() { return this.line.length }

  /** shout for everyone close by */
  call() {
    if (this.phase !== 'run' || this.callCd > 0) return; this.callCd = .9; const p = this.g.player; this.ringT = 0; this.ringR = CALL_R; (this.ring.material as THREE.MeshBasicMaterial).color.set('#8fe3d0'); this.g.audio.call(); this.g.emote('wave')
    let n = 0; for (const f of this.folk) if (!f.follow && f.placed && Math.hypot(f.x - p.x, f.z - p.z) < CALL_R) { this.join(f); n++ } if (!n) this.toast('Nobody close enough to hear you')
  }
  private join(f: Folk) { f.follow = true; f.scared = 0; this.line.push(f); this.g.rig.dist = Math.min(11, this.g.rig.dist + .45); f.rig?.play('wave'); this.g.audio.chime(this.line.length); this.burst(f.x, f.y + 1.4, f.z, HUES[f.hue], 10, 2.2); const n = this.level.need - this.line.length; this.toast(n > 0 ? `${n} more to go` : n === 0 ? `That is enough. Lead them to ${this.level.name}!` : 'Your parade grows') }
  /** spend flame to burn away the dark */
  flash() {
    if (this.phase !== 'run' || this.flashCd > 0) return; if (this.flame <= FLASH_COST + 2) { this.toast('Your flame is too low to flash'); return }
    this.flashCd = .7; this.flame -= FLASH_COST; this.flashV = 1; this.ringT = 0; this.ringR = FLASH_R; (this.ring.material as THREE.MeshBasicMaterial).color.set('#ffd59a'); this.g.audio.whoosh(); const p = this.g.player
    for (const s of this.shades) if (!s.dying && Math.hypot(s.x - p.x, s.z - p.z) < FLASH_R) this.kill(s)
  }
  private kill(s: Shade) { s.dying = true; this.kills++; this.flame = Math.min(100, this.flame + 4); this.burst(s.x, s.y + 1.2, s.z, this.C.set('#9b8cff').clone(), 14, 3); this.g.audio.puff() }
  private burst(x: number, y: number, z: number, c: THREE.Color, n: number, v: number, s = .35) { for (let i = 0; i < n && this.sp.length < SPARKS; i++) { const a = Math.random() * 6.283, u = Math.random() * 2 - 1, w = Math.sqrt(1 - u * u), k = v * (.75 + Math.random() * .35); this.sp.push({ p: new THREE.Vector3(x, y, z), v: new THREE.Vector3(Math.cos(a) * w * k, u * k, Math.sin(a) * w * k), t: 1, c, s }) } }

  /** mapped points can fall behind a wall; slide them to the nearest open ground once their tile is in */
  private place(o: { x: number; y: number; z: number; placed: boolean }, r: number) {
    const w = this.g.world; if (!w.loadedAt(o.x, o.z)) return
    for (let q = 0; q < 9; q += .8) for (let k = 0; k < (q ? 12 : 1); k++) { const p = { x: o.x + Math.cos(k * .524) * q, z: o.z + Math.sin(k * .524) * q }, g = w.groundAt(p.x, p.z); if (!g || g.cls === 'rail' || w.indoors(p.x, p.z) || w.resolve({ ...p }, r, g.y, g.y + 1.8)) continue; o.x = p.x; o.z = p.z; o.y = g.y; o.placed = true; return }
    const g = w.groundAt(o.x, o.z); if (g) { o.y = g.y; o.placed = true }
  }
  private guide(px: number, pz: number) {
    const R = this.level.route; let best = 1e9, at = 0; for (let i = 0; i + 1 < R.length; i++) { const dx = R[i + 1][0] - R[i][0], dz = R[i + 1][1] - R[i][1], L = this.len[i + 1] - this.len[i] || 1, s = clamp(((px - R[i][0]) * dx + (pz - R[i][1]) * dz) / (L * L), 0, 1), d = Math.hypot(px - R[i][0] - dx * s, pz - R[i][1] - dz * s); if (d < best - .01) { best = d; at = this.len[i] + s * L } }
    const T = this.len.at(-1)!, to = Math.min(T, at + 14); let i = 0; while (i < R.length - 2 && this.len[i + 1] < to) i++; const t = (to - this.len[i]) / (this.len[i + 1] - this.len[i] || 1); return { x: R[i][0] + (R[i + 1][0] - R[i][0]) * t, z: R[i][1] + (R[i + 1][1] - R[i][1]) * t, left: T - at + best }
  }

  update(dt: number) {
    const p = this.g.player, w = this.g.world, L = this.level; this.frame++; this.callCd -= dt; this.flashCd -= dt; this.flashV = Math.max(0, this.flashV - dt * 1.8); this.hurt = Math.max(0, this.hurt - dt * 1.4)
    const last = this.trail[0]; if (!last || Math.hypot(p.x - last.x, p.z - last.z) > STEP) { this.trail.unshift({ x: p.x, y: p.y, z: p.z }); if (this.trail.length > 120) this.trail.pop() }
    if (this.phase === 'run') {
      this.time += dt; this.flame -= L.drain * dt * (1 - Math.min(.35, this.line.length * .03))
      if (this.flame <= 0) { this.flame = 0; this.phase = 'lost'; this.g.input.setEnabled(false); this.g.audio.fail() } else if (this.flame < 25) this.toast('Your flame is dying. Find a lantern!', `low${Math.floor(this.time / 25)}`)
    }
    // lanterns
    for (const l of this.lamps) {
      if (!l.placed) { this.place(l, .3); continue }
      if (!l.on && this.phase === 'run' && Math.hypot(l.x - p.x, l.z - p.z) < 3.4) { l.on = true; this.flame = Math.min(100, this.flame + LAMP_FUEL); this.burst(l.x, l.y + 2.6, l.z, HUES[0], 16, 2.6); const n = this.lamps.filter(q => q.on).length; this.g.audio.chime(n + 2); if (n === 1) this.toast('Lit! Lanterns feed your flame and keep shadows away.', 'lit1') }
      l.lit += ((l.on ? 1 : 0) - l.lit) * (1 - Math.exp(-2.4 * dt))
    }
    this.people(dt); this.dark(dt)
    const G = this.guide(p.x, p.z), end = L.route.at(-1)!
    if (this.phase === 'run' && Math.hypot(p.x - end[0], p.z - end[1]) < REACH) { if (this.line.length >= L.need) this.win(); else if ((this.nag -= dt) < 0) { this.nag = 5; this.toast(`The way in needs ${L.need} lanterns. Find ${L.need - this.line.length} more.`) } }
    if (this.phase === 'ending' || this.phase === 'won') this.finale(dt)
    this.draw(dt, w.groundAt(end[0], end[1])?.y ?? L.y); return G
  }
  private people(dt: number) {
    const p = this.g.player, w = this.g.world, cam = this.g.cam.position; let rigs = this.folk.filter(f => f.rig || f.busy).length; const party = this.phase === 'ending' || this.phase === 'won'
    for (const f of this.folk) {
      f.far = Math.hypot(f.x - p.x, f.z - p.z); if (!f.placed) { this.place(f, .35); continue }
      if (!f.rig && !f.busy && (f.follow || f.far < 75) && rigs < this.cap) { rigs++; f.busy = true; void this.g.lib.rig(f.id).then(r => { f.busy = false; if (this.dead) { r.dispose(); return } f.rig = r; r.root.scale.setScalar(.97 + f.hue * .012); this.root.add(r.root) }).catch(() => { f.busy = false }) }
      if (f.rig && !f.follow && f.far > 105) { f.rig.dispose(); f.rig = null }
      f.scared = Math.max(0, f.scared - dt); let want = 0, tx = f.x, tz = f.z
      if (f.follow) {
        const i = this.line.indexOf(f), back = 1.3 + Math.floor(i / 2) * 1.3, t = this.trail[Math.min(this.trail.length - 1, Math.round(back / STEP))] ?? p, u = this.trail[Math.min(this.trail.length - 1, Math.round(back / STEP) + 2)] ?? t, h = Math.hypot(t.x - u.x, t.z - u.z) || 1, s = (i % 2 ? .6 : -.6) * (this.line.length === 1 ? 0 : 1); tx = t.x + (t.z - u.z) / h * s; tz = t.z - (t.x - u.x) / h * s
        const d = Math.hypot(tx - f.x, tz - f.z); want = d < .3 ? 0 : Math.min(8, d * 2.4); if (d > 45) { f.x = tx; f.z = tz }
      } else if (this.phase === 'run' && f.far < 4 && f.scared <= 0) this.join(f)
      f.speed += (want - f.speed) * (1 - Math.exp(-7 * dt)); if (f.speed < .12 && !want) f.speed = 0
      const d = Math.hypot(tx - f.x, tz - f.z) || 1; let face = f.head
      if (want > 0) { const k = Math.min(d, f.speed * dt), q = { x: f.x + (tx - f.x) / d * k, z: f.z + (tz - f.z) / d * k }; w.resolve(q, .24, f.y, f.y + 1.7); const g = w.groundAt(q.x, q.z); if (g) { f.x = q.x; f.z = q.z; f.y += (g.y - f.y) * (1 - Math.exp(-14 * dt)) } if (f.speed > .4) face = Math.atan2(tx - f.x, tz - f.z) }
      else if (f.far < 22) face = party ? Math.atan2(this.level.x - f.x, this.level.z - f.z) : f.follow ? p.heading : Math.atan2(p.x - f.x, p.z - f.z)
      f.head += ANG(face - f.head) * (1 - Math.exp(-8 * dt)); const r = f.rig; if (!r) { f.hx = f.x; f.hy = f.y + 1.1; f.hz = f.z; continue }
      r.root.position.set(f.x, f.y, f.z); r.root.rotation.y = f.head; r.root.visible = true; f.acc += dt; const D = Math.hypot(f.x - cam.x, f.z - cam.z); if (D > 16 && (this.frame + f.hue) % (D > 40 ? 4 : 2)) continue
      if (party && f.speed < .3 && r.gesture !== 'dance') r.play('dance', true); else if (f.speed > .5 && r.gesture) r.stop()
      r.pose(f.acc, f.speed); if (D < 14 && this.rich) r.ground(f.acc, (x, z) => w.groundAt(x, z)?.y ?? null); r.contact((x, z) => w.groundAt(x, z)?.y ?? null); f.acc = 0; const hand = r.bone.Bip01_R_Hand; if (hand) { hand.getWorldPosition(this.P); f.hx = this.P.x; f.hy = this.P.y - .3; f.hz = this.P.z }
    }
  }
  private dark(dt: number) {
    const L = this.level, p = this.g.player, w = this.g.world
    if (this.phase === 'run' && L.shadows && this.time > 7 && (this.spawnT -= dt) < 0 && this.shades.filter(s => !s.dying).length < L.shadows) {
      this.spawnT = L.every * (.75 + Math.random() * .5); const a = p.heading + (Math.random() - .5) * 3.4, r = 24 + Math.random() * 8, x = p.x + Math.sin(a) * r, z = p.z + Math.cos(a) * r
      if (!this.lamps.some(l => l.on && Math.hypot(l.x - x, l.z - z) < SAFE_R + 4)) { const m = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 2.9), shadowMaterial(shared.uTime)); (m.material as THREE.ShaderMaterial).uniforms.uSeed.value = Math.random(); this.root.add(m); this.shades.push({ x, z, y: w.groundAt(x, z)?.y ?? p.y, life: 1, born: 0, mesh: m, seed: Math.random() * 9, dying: false }); this.g.audio.dread(); this.toast(matchMedia('(pointer: coarse)').matches ? 'A shadow! Tap Flash when it is close.' : 'A shadow! Press E to flash when it is close.', 'shadow') }
    }
    const v = 4 + this.level.need * .13
    for (let i = this.shades.length - 1; i >= 0; i--) {
      const s = this.shades[i]; s.born += dt; if (this.phase !== 'run' && !s.dying) s.dying = true
      let t: { x: number; z: number } = p, best = Math.hypot(p.x - s.x, p.z - s.z) + (this.line.length ? 5 : 0), who: Folk | null = null; for (const f of this.line) { const d = Math.hypot(f.x - s.x, f.z - s.z); if (d < best) { best = d; t = f; who = f } }
      if (s.dying) s.life -= dt * 2.2
      else {
        const d = Math.hypot(t.x - s.x, t.z - s.z) || 1, sway = Math.sin(s.born * 2.3 + s.seed) * 1.3, k = v * dt * Math.min(1, s.born); s.x += ((t.x - s.x) / d * k) + (t.z - s.z) / d * sway * dt; s.z += ((t.z - s.z) / d * k) - (t.x - s.x) / d * sway * dt
        if (this.lamps.some(l => l.on && Math.hypot(l.x - s.x, l.z - s.z) < SAFE_R)) this.kill(s)
        else if (d < 1.25) { s.dying = true; this.hurt = 1; this.g.audio.dread(); if (who) { who.follow = false; who.scared = 2.5; this.line.splice(this.line.indexOf(who), 1); this.g.rig.dist = Math.max(5, this.g.rig.dist - .45); this.toast('A shadow put out a lantern. Call them back!') } else { this.flame -= 16; this.toast('The shadow bit into your flame') } }
        else if (d > 75) s.dying = true
      }
      if (s.life <= 0) { this.root.remove(s.mesh); s.mesh.geometry.dispose(); (s.mesh.material as THREE.Material).dispose(); this.shades.splice(i, 1); continue }
      const gy = w.groundAt(s.x, s.z)?.y; if (gy !== undefined) s.y += (gy - s.y) * (1 - Math.exp(-6 * dt)); const u = (s.mesh.material as THREE.ShaderMaterial).uniforms; u.uLife.value = Math.min(1, s.born * 1.2) * s.life; s.mesh.position.set(s.x, s.y + 1.45 + Math.sin(s.born * 3) * .12, s.z); s.mesh.rotation.y = Math.atan2(this.g.cam.position.x - s.x, this.g.cam.position.z - s.z)
    }
  }
  private win() { this.phase = 'ending'; this.g.input.setEnabled(false); this.endT = 0; this.camFrom.copy(this.g.cam.position); this.beam.visible = false; this.g.audio.boom(); this.toast(`${this.level.name} is lit!`); this.g.avatar.emote('dance'); for (let i = 0; i < 70; i++) { const a = Math.random() * 6.28, r = 8 + Math.random() * 70; this.sky.push({ x: this.level.x + Math.cos(a) * r, z: this.level.z + Math.sin(a) * r, y: this.level.y - 2 - Math.random() * 26, v: 2 + Math.random() * 2.4, h: i % HUES.length }) } }
  private finale(dt: number) {
    this.endT += dt; const L = this.level; this.wave = Math.min(3200, this.wave + dt * (25 + this.endT * 75)); shared.uZones.value[0].set(L.x, L.z, this.wave, 1); this.g.power = Math.min(1, this.endT / 3)
    for (const s of this.sky) s.y += s.v * dt
    if ((this.rocket -= dt) < 0 && this.endT < 40) { this.rocket = .45 + Math.random() * .5; const a = Math.random() * 6.28, r = 12 + Math.random() * 30; this.burst(L.x + Math.cos(a) * r, L.y + Math.max(38, Math.min(170, L.h * .75)) + Math.random() * 30, L.z + Math.sin(a) * r, HUES[Math.floor(Math.random() * HUES.length)], 54, 15, 2.6); this.g.audio.pop() }
    if (this.endT > 9 && this.phase === 'ending') this.phase = 'won'
  }
  /** at the end the camera lifts off to watch the lights come back */
  camera() {
    if (this.phase !== 'ending' && this.phase !== 'won') return; const L = this.level, p = this.g.player, t = THREE.MathUtils.smootherstep(this.endT, 0, 6.5), dx = p.x - L.x, dz = p.z - L.z, h = Math.hypot(dx, dz) || 1, up = 16 + Math.min(60, L.h * .22), away = 26 + Math.min(150, L.h * .5), c = this.g.cam, a = Math.atan2(dz, dx) + this.endT * .012
    const x = L.x + Math.cos(a) * (h + away), z = L.z + Math.sin(a) * (h + away); c.position.set(this.camFrom.x + (x - this.camFrom.x) * t, this.camFrom.y + (p.y + up - this.camFrom.y) * Math.sqrt(t), this.camFrom.z + (z - this.camFrom.z) * t); c.lookAt(this.P.set(p.x + (L.x - p.x) * t, p.y + 1.4 + (L.y + L.h * .42 - p.y) * t, p.z + (L.z - p.z) * t))
  }
  private draw(dt: number, ey: number) {
    const p = this.g.player, T = shared.uTime.value, M = this.M, Q = this.Q, S = this.S, P = this.P, C = this.C; let i = 0
    const put = (x: number, y: number, z: number, k: number, hue: THREE.Color, on: number, pool: number, gy: number, spin: number, ember = 0) => {
      const fl = .9 + .1 * Math.sin(T * 9 + i * 2.7) * Math.sin(T * 5.3 + i), b = .16 + on * .84 * fl; this.bodies.setMatrixAt(i, M.compose(P.set(x, y, z), Q.setFromEuler(new THREE.Euler(Math.sin(T * 1.7 + i) * .07, spin, Math.cos(T * 1.4 + i) * .07)), S.setScalar(k))); this.bodies.setColorAt(i, C.copy(hue).lerp(WHITE, .12).multiplyScalar(b))
      this.pools.setMatrixAt(i, M.compose(P.set(x, gy + .07, z), Q.identity(), S.set(pool * fl, 1, pool * fl))); this.pools.setColorAt(i, C.copy(hue).multiplyScalar(.34 * on)); const e = Math.max(on * fl, ember); this.glow.set(i, x, y, z, k * (1 + on * 1.6 + ember * 1.3), hue.r * e * .75, hue.g * e * .62, hue.b * e * .5); i++
    }
    this.lamps.forEach((l, n) => { const y = l.placed ? l.y : -60; this.poles.setMatrixAt(n, M.makeTranslation(l.x, y, l.z)); put(l.x, y + 2.62, l.z, 1.5, HUES[n % 3 === 1 ? 1 : 0], l.lit, 1 + l.lit * 8, y, n + T * .25, l.on ? 0 : .42 + .3 * Math.sin(T * 3.2 + n)) })
    for (const f of this.folk) put(f.hx, f.placed ? f.hy : -60, f.hz, .8, HUES[f.hue], f.follow ? 1 : 0, 1.6, f.y, f.head)
    const hand = this.g.avatar.hand(P); const fk = .35 + .65 * this.flame / 100; put(hand ? P.x : p.x, hand ? P.y - .32 : p.y + 1, hand ? P.z : p.z, .95, HUES[0], this.phase === 'lost' ? 0 : fk, 2.5 + 4.5 * fk, p.y, p.heading)
    const base = this.lamps.length + this.folk.length + 1; for (let n = 0; n < 70; n++) { const s = this.sky[n], v = s && s.y > this.level.y ? 1 : 0; this.bodies.setMatrixAt(base + n, M.compose(P.set(s?.x ?? 0, v ? s.y : -90, s?.z ?? 0), Q.identity(), S.setScalar(3))); if (v) { const h = HUES[s.h]; this.bodies.setColorAt(base + n, C.copy(h).multiplyScalar(1)); this.glow.set(base + n, s.x + Math.sin(T * .4 + n) * 2, s.y, s.z, 6, h.r * .5, h.g * .42, h.b * .35) } else this.glow.set(base + n, 0, -90, 0, 0, 0, 0, 0) }
    for (const m of [this.bodies, this.poles, this.pools]) { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true }
    for (let k = this.sp.length - 1; k >= 0; k--) { const s = this.sp[k]; s.t -= dt * (s.s > 1 ? .5 : 1.5); if (s.t <= 0) { this.sp.splice(k, 1); continue } s.v.multiplyScalar(Math.exp(-1.1 * dt)); s.v.y -= (s.s > 1 ? 3.2 : 4) * dt; s.p.addScaledVector(s.v, dt) } for (let k = 0; k < SPARKS; k++) { const s = this.sp[k]; if (s) this.sparks.set(k, s.p.x, s.p.y, s.p.z, s.s * (.5 + s.t), s.c.r * s.t * 1.5, s.c.g * s.t * 1.5, s.c.b * s.t * 1.5); else this.sparks.set(k, 0, -90, 0, 0, 0, 0, 0) }
    const H = this.g.renderer.domElement.height; this.glow.flush(H); this.sparks.flush(H)
    const back = 1 + Math.min(4.5, this.line.length * .5) /* light the backs the camera sees */, fl = .92 + .08 * Math.sin(T * 11) * Math.sin(T * 7.3), own = this.phase === 'lost' ? 0 : (7 + 20 * this.flame / 100 + Math.min(12, this.line.length)) * fl + this.flashV * 90; this.lights[0].position.set(p.x - Math.sin(this.g.rig.yaw) * back, p.y + 2.7, p.z - Math.cos(this.g.rig.yaw) * back); this.lights[0].intensity = own; this.lights[0].distance = 22 + this.flashV * 18
    const near = this.lamps.filter(l => l.lit > .05).sort((a, b) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(b.x - p.x, b.z - p.z)); this.lights.slice(1).forEach((l, k) => { const q = near[k]; l.intensity = q ? 26 * q.lit : 0; if (q) l.position.set(q.x, q.y + 2.9, q.z) })
    if (this.phase !== 'ending' && this.phase !== 'won') this.lamps.slice(0, 15).forEach((l, k) => shared.uZones.value[k + 1].set(l.x, l.z, l.lit * 48, 1))
    this.beam.position.y = ey; (this.beam.material as THREE.ShaderMaterial).uniforms.uA.value = this.line.length >= this.level.need ? .6 + .2 * Math.sin(T * 4) : .22
    this.ringT += dt; this.ring.visible = this.ringT < .6; if (this.ring.visible) { const k = this.ringT / .6, r = this.ringR * (1 - (1 - k) * (1 - k)); this.ring.position.set(p.x, p.y + .25, p.z); this.ring.scale.set(r, 1, r); (this.ring.material as THREE.MeshBasicMaterial).opacity = (1 - k) * .8 }
  }
  get goals(): Goals { return { reach: this.phase === 'ending' || this.phase === 'won', lamps: this.lamps.filter(l => l.on).length >= Math.ceil(this.lamps.length * .8), crowd: this.line.length >= Math.ceil(this.folk.length * .75) } }
  state(yaw: number): PlayState {
    const p = this.g.player, q = this.guide(p.x, p.z), g = this.goals, lit = this.lamps.filter(l => l.on).length, end = this.level.route.at(-1)!
    return { phase: this.phase, flame: Math.max(0, this.flame), parade: this.line.length, need: this.level.need, folk: this.folk.length, lit, lamps: this.lamps.length, dist: q.left, bearing: ANG(yaw - Math.atan2(q.x - p.x, q.z - p.z)), time: this.time, toast: this.toastS, toastN: this.toastN, flash: this.flashV, hurt: this.hurt, goals: [['Reached the landmark', g.reach], ['Lit 8 in 10 lanterns', g.lamps], ['Gathered 3 in 4 people', g.crowd]], meter: { name: 'Flame', v: Math.max(0, this.flame), text: `${Math.max(0, Math.ceil(this.flame))}` }, have: this.line.length, what: 'in your parade', note: `${lit}/${this.lamps.length} lanterns lit, ${clock(this.time)}`, goal: this.level.name, stars: g.reach ? 1 + +g.lamps + +g.crowd : 0,
      score: Math.round(this.line.length * 200 + lit * 100 + this.kills * 50 + this.flame * 5 + Math.max(0, this.level.length / 3 - this.time) * 8),
      marks: [...this.lamps.map(l => ({ x: l.x, z: l.z, k: l.on ? 'lit' as const : 'lamp' as const })), ...this.folk.filter(f => !f.follow).map(f => ({ x: f.x, z: f.z, k: 'folk' as const })), ...this.shades.filter(s => !s.dying).map(s => ({ x: s.x, z: s.z, k: 'shadow' as const })), { x: end[0], z: end[1], k: 'goal' as const }] }
  }
  dispose() {
    this.dead = true; for (const f of this.folk) f.rig?.dispose(); this.root.traverse(o => { const m = o as THREE.Mesh; if (m.geometry && !(o as THREE.SkinnedMesh).isSkinnedMesh) { m.geometry.dispose(); const a = m.material as THREE.MeshBasicMaterial; a?.map?.dispose(); a?.dispose?.() } }); this.root.removeFromParent(); shared.uBlack.value = 0
  }
}
