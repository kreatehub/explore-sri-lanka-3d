import type { WorldQuery } from '../world/World'
export const WALK = 1.5, RUN = 5.4, JUMP = 4.6, GRAVITY = 13, RADIUS = .34, HEIGHT = 1.75, STEP = .55
export interface Intent { x: number; y: number; run: boolean; jump: boolean }
/** Kinematic capsule. Depends only on WorldQuery, so any geographic renderer can sit underneath. */
export class PlayerController {
  x = 0; y = 0; z = 0; vx = 0; vy = 0; vz = 0; heading = 0; grounded = true; surface = 'walk'; bumped = false; boost = 1
  constructor(private w: WorldQuery) {}
  place(x: number, z: number, y?: number) { this.x = x; this.z = z; this.y = y ?? this.w.groundAt(x, z)?.y ?? this.y; this.vx = this.vy = this.vz = 0; this.grounded = true }
  get speed() { return Math.hypot(this.vx, this.vz) }
  step(dt: number, i: Intent, camYaw: number) {
    const s = Math.sin(camYaw), c = Math.cos(camYaw), v = i.run ? RUN * this.boost : WALK, tx = (c * i.x + s * i.y) * v, tz = (-s * i.x + c * i.y) * v * 1
    const a = 1 - Math.exp(-(this.grounded ? 11 : 2.2) * dt); this.vx += (tx - this.vx) * a; this.vz += (tz - this.vz) * a
    if (i.jump && this.grounded) { this.vy = JUMP; this.grounded = false }
    // substep so running never tunnels through thin walls
    const n = Math.max(1, Math.ceil(this.speed * dt / (RADIUS * .5))), h = dt / n; this.bumped = false
    for (let k = 0; k < n; k++) this.slide(this.vx * h, this.vz * h)
    const g = this.w.groundAt(this.x, this.z); if (!g) return // tile not streamed in yet: hold still
    this.surface = g.cls
    if (this.grounded) { const d = g.y - this.y; if (d < -STEP) this.grounded = false; else this.y += d * (1 - Math.exp(-18 * dt)) }
    if (!this.grounded) { this.vy -= GRAVITY * dt; this.y += this.vy * dt; if (this.vy <= 0 && this.y <= g.y) { this.y = g.y; this.vy = 0; this.grounded = true } }
    if (Math.hypot(tx, tz) > .1) { const want = Math.atan2(tx, tz); let d = want - this.heading; d = Math.atan2(Math.sin(d), Math.cos(d)); this.heading += d * (1 - Math.exp(-12 * dt)) }
  }
  /** wheels instead of feet: the vehicle decides the velocity, the city still decides what is solid */
  roll(dt: number, vx: number, vz: number, r: number) { this.vx = vx; this.vz = vz; this.vy = 0; this.grounded = true; const n = Math.max(1, Math.ceil(this.speed * dt / .25)), h = dt / n; this.bumped = false; for (let k = 0; k < n; k++) this.slide(this.vx * h, this.vz * h, r); const g = this.w.groundAt(this.x, this.z); if (g) { this.surface = g.cls; this.y += (g.y - this.y) * (1 - Math.exp(-14 * dt)) } }
  private ok(x: number, z: number) { const g = this.w.groundAt(x, z); return !!g && g.y - this.y < STEP + .1 }
  private slide(dx: number, dz: number, r = RADIUS) {
    const p = { x: this.x + dx, z: this.z + dz }; if (this.w.resolve(p, r, this.y, this.y + HEIGHT)) this.bumped = true
    // no ground means water or the edge of the mapped area
    if (this.ok(p.x, p.z)) { this.x = p.x; this.z = p.z } else if (this.ok(p.x, this.z)) { this.x = p.x; this.vz *= .5; this.bumped = true } else if (this.ok(this.x, p.z)) { this.z = p.z; this.vx *= .5; this.bumped = true } else { this.vx = this.vz = 0; this.bumped = true }
  }
}
