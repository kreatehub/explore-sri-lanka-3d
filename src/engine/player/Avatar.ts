import * as THREE from 'three'
import type { Library, PersonId, Rig } from '../people/library'
export interface Motion { speed: number; grounded: boolean; vy: number; dt: number; turn: number; pitch: number; heading: number; ground(x: number, z: number): number | null }
export type Emote = 'wave' | 'photo' | 'dance' | 'phone'
const FIDGETS = ['look', 'fidget', 'fidget2']
/** The player's body: captured motion chosen from what the controller is doing. */
export class Avatar {
  readonly root = new THREE.Group(); private rig: Rig | null = null; private id: PersonId | null = null; private want: PersonId | null = null; private still = 0; private next = 7; private since = 9; private was = true; private v0 = 4; private last = 0; stepped = false
  constructor(private lib: Library) {}
  async wear(id: PersonId) { this.want = id; if (this.id === id) return; const r = await this.lib.rig(id); if (this.want !== id) { r.dispose(); return } this.rig?.dispose(); this.rig = r; this.id = id; this.root.add(r.root) }
  emote(e: Emote) { if (!this.rig || !this.was) return; if (this.rig.gesture === e) this.rig.stop(); else this.rig.play(e, e === 'dance' || e === 'phone') }
  get emoting() { return this.rig?.gesture && !FIDGETS.includes(this.rig.gesture) ? this.rig.gesture : null }
  update({ speed, grounded, vy, dt, turn, pitch, heading, ground }: Motion) {
    const r = this.rig; this.stepped = false; if (!r || dt <= 0) return
    if (this.was && !grounded) this.v0 = Math.max(1, vy); if (!this.was && grounded) this.since = 0; else this.since += dt; this.was = grounded
    if (speed > .25 || !grounded) { this.still = 0; this.next = 6 + Math.random() * 6; if (r.gesture) r.stop() } else if (!r.gesture && (this.still += dt) > this.next) { this.still = 0; this.next = 9 + Math.random() * 9; r.play(FIDGETS[Math.floor(Math.random() * 3)]) }
    r.pose(dt, speed, { air: !grounded, vy, v0: this.v0, since: this.since }); this.stepped = r.stepped && grounded; const w = Math.atan2(Math.sin(heading - this.last), Math.cos(heading - this.last)) / dt; this.last = heading
    r.look(dt, heading, r.gesture ? 0 : turn, r.gesture ? 0 : pitch, THREE.MathUtils.clamp(-w * speed * .012, -.2, .2)); r.ground(dt, ground); r.contact(ground)
  }
  get body() { return this.rig }
  /** where the right hand is, for things it carries */
  hand(out: THREE.Vector3) { const b = this.rig?.bone.Bip01_R_Hand; if (!b) return false; b.getWorldPosition(out); return true }
  dispose() { this.want = null; this.rig?.dispose() }
}
