import * as THREE from 'three'
import type { WorldQuery } from '../world/World'
export class CameraRig {
  yaw = 0; pitch = -.08; first = false; dist = 4.4; private cur = 4.4; private t = new THREE.Vector3(); private init = false; bob = 0
  constructor(readonly cam: THREE.PerspectiveCamera, private w: WorldQuery) {}
  look(dx: number, dy: number, s: number, inv: boolean) { this.yaw -= dx * .0024 * s; this.pitch = THREE.MathUtils.clamp(this.pitch - dy * .0021 * s * (inv ? -1 : 1), -1.15, 1.25) }
  zoom(d: number) { this.dist = THREE.MathUtils.clamp(this.dist * (1 + d * .12), 2, 14) }
  snap() { this.init = false }
  /** yaw 0 looks along +z; forward = (sin yaw, cos yaw) */
  update(p: { x: number; y: number; z: number }, dt: number, speed: number, fov: number) {
    const cp = Math.cos(this.pitch), f = [Math.sin(this.yaw) * cp, Math.sin(this.pitch), Math.cos(this.yaw) * cp], T = this.t, k = this.init ? 1 - Math.exp(-16 * dt) : 1; this.init = true
    if (this.first) { this.bob += speed * dt * 4.4; const b = Math.sin(this.bob) * .018 * Math.min(1, speed / 2); T.set(p.x + Math.sin(this.yaw) * .1, T.y + (p.y + 1.62 - T.y) * Math.min(1, k * 1.6), p.z + Math.cos(this.yaw) * .1); this.cam.position.set(T.x, T.y + b, T.z); this.cam.lookAt(T.x + f[0], T.y + b + f[1], T.z + f[2]) }
    else {
      const sx = -Math.cos(this.yaw) * .32, sz = Math.sin(this.yaw) * .32; T.x += (p.x + sx - T.x) * k; T.z += (p.z + sz - T.z) * k; T.y += (p.y + 1.5 - T.y) * (1 - Math.exp(-(k === 1 ? 1e3 : 9) * dt))
      const D = this.dist, h = this.w.cast(T.x, T.y, T.z, T.x - f[0] * D, T.y - f[1] * D, T.z - f[2] * D), want = Math.max(.6, h < 1 ? h * D - .3 : D); this.cur = want < this.cur ? want : this.cur + (want - this.cur) * (1 - Math.exp(-5 * dt))
      const c = this.cam.position.set(T.x - f[0] * this.cur, T.y - f[1] * this.cur, T.z - f[2] * this.cur), g = this.w.groundAt(c.x, c.z), lo = (g ? g.y : .2) + .28; if (c.y < lo) c.y = lo
      this.cam.lookAt(T.x + f[0] * 3, T.y + f[1] * 3 + .1, T.z + f[2] * 3)
    }
    const w = fov + (this.first ? 8 : 0) + Math.min(6, Math.max(0, speed - 2) * 1.4); if (Math.abs(this.cam.fov - w) > .05) { this.cam.fov += (w - this.cam.fov) * Math.min(1, dt * 6); this.cam.updateProjectionMatrix() }
  }
}
