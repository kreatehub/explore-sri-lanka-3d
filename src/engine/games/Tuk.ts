import * as THREE from 'three'
import type { PlayerController } from '../player/PlayerController'
import { Kit } from '../world/kit'
import { ANG, clamp, ease } from './Round'
const TOP = 11.5, TURBO = 17
const slab = (p: number[][], w: number, bevel = .05) => { const s = new THREE.Shape(p.map(q => new THREE.Vector2(q[0], q[1]))), g = new THREE.ExtrudeGeometry(s, { depth: w - bevel * 2, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 3, curveSegments: 8 }); return g.translate(0, 0, -(w - bevel * 2) / 2).rotateY(-Math.PI / 2) }
/** gift box with a ribbon */
export function giftGeometry(box: string, tie: string) { const k = new Kit(); k.box(.42, .34, .42, box).box(.435, .345, .09, tie).box(.09, .345, .435, tie); for (const s of [-1, 1]) k.add(new THREE.TorusGeometry(.075, .025, 6, 12), tie, [s * .07, .4, 0], [0, 0, s * .6]); return k.geo() }
/** A three-wheeler, front towards +z, with room for a driver and two in the back. */
export class Tuk {
  readonly root = new THREE.Group(); v = 0; turbo = 0; skid = 0; private body = new THREE.Group(); private wheels: THREE.Group[] = []; private lean = 0; private dip = 0; private t = 0; private lamp = new THREE.SpotLight('#ffe2b0', 0, 46, .62, .7, 1.2); private bulbs: THREE.Mesh | null = null; private tail: THREE.MeshBasicMaterial; private head: THREE.MeshBasicMaterial
  constructor(santa: boolean) {
    const c = santa ? '#c01f2e' : '#1f8a4c', trim = santa ? '#f3ead6' : '#f2c230', k = new Kit(), dark = '#17191b', steel = '#aeb4b6'
    k.add(slab([[-1.36, .42], [-1.42, .74], [-1.36, 1.06], [-.52, 1.06], [-.44, .52], [.5, .5], [.7, 1.04], [.92, 1.08], [1.12, .92], [1.24, .66], [1.2, .5], [1, .4], [-1.2, .36]], 1.26, .07), c)
    k.add(slab([[-1.43, .66], [-1.44, .76], [-.47, .76], [-.46, .66]], 1.275, .01), trim).add(slab([[.6, .66], [.65, .76], [1.2, .76], [1.235, .66]], 1.275, .01), trim)
    k.add(slab([[.74, 1.72], [.34, 1.86], [-.92, 1.85], [-1.34, 1.66], [-1.45, 1.04], [-1.37, 1.04], [-1.27, 1.6], [-.9, 1.77], [.34, 1.78], [.72, 1.64]], 1.3, .02), dark)
    k.box(.74, .3, .02, '#8fa6ad', 0, 1.24, -1.415).box(1.3, .05, .05, steel, 0, .42, 1.2).box(1.24, .06, .06, steel, 0, .38, -1.44)
    k.box(1.02, .13, .5, '#3a2622', 0, .58, -.86).add(new THREE.BoxGeometry(1.02, .52, .12), '#3a2622', [0, .92, -1.18], [-.16, 0, 0]).box(.62, .12, .38, '#3a2622', 0, .6, .12)
    for (const x of [-.56, .56]) { k.add(new THREE.CylinderGeometry(.025, .025, .68, 8), steel, [x, 1.36, .76], [-.1, 0, 0]).add(new THREE.CylinderGeometry(.022, .022, .8, 8), steel, [x * 1.04, 1.42, -.5]); k.add(new THREE.BoxGeometry(.05, .13, .1), dark, [x * 1.28, 1.3, .8]).add(new THREE.CylinderGeometry(.012, .012, .2, 5), steel, [x * 1.16, 1.24, .8], [0, 0, 1.2]) }
    k.add(new THREE.CylinderGeometry(.03, .04, .62, 8), dark, [0, .92, .6], [.42, 0, 0]).add(new THREE.CylinderGeometry(.02, .02, .66, 8), dark, [0, 1.17, .49], [0, 0, Math.PI / 2]).add(new THREE.TorusGeometry(.32, .07, 8, 16, Math.PI), c, [0, .27, 1.02], [0, Math.PI / 2, 0], [1, 1, 1.6]).box(.5, .13, .02, '#f4f0e4', 0, .46, 1.265)
    const paint = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .5, metalness: .1, clearcoat: .85, clearcoatRoughness: .12, envMapIntensity: 1.8, side: THREE.DoubleSide }), m = new THREE.Mesh(k.geo(), paint); m.castShadow = m.receiveShadow = true; this.body.add(m)
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(1.1, .62), new THREE.MeshStandardMaterial({ color: '#bfe0e6', transparent: true, opacity: .16, roughness: .05, side: THREE.DoubleSide, depthWrite: false })); glass.position.set(0, 1.37, .76); glass.rotation.x = -.1; this.body.add(glass)
    this.head = new THREE.MeshBasicMaterial({ color: '#fff3cf', toneMapped: false }); this.tail = new THREE.MeshBasicMaterial({ color: '#7a1010', toneMapped: false }); const dot = (mat: THREE.Material, r: number, x: number, y: number, z: number) => { const q = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), mat); q.position.set(x, y, z); q.scale.z = .5; this.body.add(q); return q }
    if (!santa) dot(this.head, .13, 0, .86, 1.2); else { for (const x of [-.3, .3]) dot(this.head, .09, x, .9, 1.17) } for (const x of [-.5, .5]) dot(this.tail, .065, x, .92, -1.45)
    if (santa) {
      const nose = dot(new THREE.MeshBasicMaterial({ color: '#ff2a2a', toneMapped: false }), .15, 0, .84, 1.26); nose.scale.z = 1; const a = new Kit(), horn = '#8a5a34', tube = (p: number[][], r: number) => a.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map(q => new THREE.Vector3(...q as [number, number, number]))), 12, r, 7), horn)
      for (const s of [-1, 1]) { tube([[s * .34, 1.8, .55], [s * .46, 2.05, .52], [s * .74, 2.24, .5], [s * .86, 2.56, .5]], .042); tube([[s * .5, 2.1, .52], [s * .44, 2.3, .54], [s * .47, 2.5, .55]], .033); tube([[s * .72, 2.22, .5], [s * .98, 2.28, .5], [s * 1.08, 2.44, .5]], .032) }
      const sack = new THREE.SphereGeometry(.56, 20, 14), v = sack.attributes.position; for (let i = 0; i < v.count; i++) { const y = v.getY(i), q = 1 + .06 * Math.sin(Math.atan2(v.getZ(i), v.getX(i)) * 7); v.setXYZ(i, v.getX(i) * q, y * (y < 0 ? .72 : .92), v.getZ(i) * q) } sack.computeVertexNormals(); a.add(sack, '#a41a28', [0, 2.2, -.62]).add(new THREE.TorusGeometry(.3, .075, 8, 20).rotateX(Math.PI / 2), '#f6f1e8', [0, 2.62, -.62]); a.add(giftGeometry('#2f9e58', '#ffd35a'), '#2f9e58', [.1, 2.58, -.7], [.2, .5, .25], .7).add(giftGeometry('#f3ead6', '#c01f2e'), '#f3ead6', [-.16, 2.6, -.52], [-.2, .1, -.3], .62).add(giftGeometry('#e8b43c', '#c01f2e'), '#e8b43c', [.05, 2.64, -.44], [.3, .9, .1], .5)
      const q = new THREE.Mesh(a.geo(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .85 })); q.castShadow = true; this.body.add(q)
      const b = new Kit(), cs = ['#ff4040', '#ffc83c', '#43e277', '#4fb0ff']; let n = 0; for (const x of [-.67, .67]) for (let z = -1.3; z < .75; z += .2) b.add(new THREE.SphereGeometry(.035, 8, 6), cs[n++ % 4], [x, 1.78 - (z < -.95 ? (-.95 - z) * .5 : 0) - (z > .35 ? (z - .35) * .25 : 0) - .03 * (n % 2), z]); for (let x = -.55; x < .6; x += .2) b.add(new THREE.SphereGeometry(.035, 8, 6), cs[n++ % 4], [x, 1.7, .8]); this.bulbs = new THREE.Mesh(b.geo(), new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false })); this.body.add(this.bulbs)
    }
    const w = new Kit(); w.add(new THREE.TorusGeometry(.2, .075, 10, 22), '#141516').add(new THREE.CylinderGeometry(.15, .15, .1, 16).rotateX(Math.PI / 2), '#c9ced0').add(new THREE.BoxGeometry(.24, .04, .112), '#6a7072').add(new THREE.BoxGeometry(.04, .24, .112), '#6a7072'); const wg = w.geo().rotateY(Math.PI / 2), wm = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .7 })
    for (const [x, z] of [[0, 1.02], [-.52, -.86], [.52, -.86]]) { const q = new THREE.Group(), r = new THREE.Mesh(wg, wm); r.castShadow = true; q.add(r); q.position.set(x, .275, z); this.wheels.push(q); this.root.add(q) }
    this.lamp.position.set(0, 1, 1.2); this.lamp.target.position.set(0, -.3, 11); this.root.add(this.body, this.lamp, this.lamp.target)
  }
  /** one physics step: throttle, brake and steering onto the player's position */
  step(dt: number, p: PlayerController, m: { x: number; y: number }) {
    const back = m.y < -.35, gas = back ? 0 : Math.min(1, Math.hypot(m.x, m.y)), top = this.turbo > 0 ? TURBO : TOP, want = back ? (this.v > .3 ? 0 : -3.4) : gas * top, d = want - this.v
    this.v += clamp(d, -(back ? 17 : 6.5) * dt, (this.turbo > 0 ? 15 : 7) * dt); const rate = 2.35 * Math.min(1, Math.abs(this.v) / 3.5) * (1 - .4 * Math.min(1, Math.abs(this.v) / TURBO)) * Math.sign(this.v); p.heading = ANG(p.heading - m.x * rate * dt)
    const x = p.x, z = p.z; p.roll(dt, Math.sin(p.heading) * this.v, Math.cos(p.heading) * this.v, .66); const got = Math.hypot(p.x - x, p.z - z) / (dt || 1); if (p.bumped && got < Math.abs(this.v) * .8) { this.dip = Math.min(1, this.dip + Math.abs(this.v) * .02); this.v = Math.sign(this.v) * Math.max(Math.min(1.2, Math.abs(this.v)), got) }
    this.lean += (m.x * Math.abs(this.v) / TOP * .085 - this.lean) * ease(7, dt); this.skid = Math.abs(m.x) * Math.abs(this.v) / TOP; this.wheels[0].rotation.y = -m.x * .42
  }
  draw(dt: number, p: PlayerController, night: number, tilt: number) {
    this.t += dt; this.turbo = Math.max(0, this.turbo - dt); this.dip *= Math.exp(-6 * dt); const buzz = Math.sin(this.t * 62) * .0035 + Math.sin(this.t * 9) * .006 * Math.min(1, Math.abs(this.v) / 5); this.root.position.set(p.x, p.y, p.z); this.root.rotation.set(tilt, p.heading, 0, 'YXZ'); this.body.position.y = buzz - this.dip * .05; this.body.rotation.z = this.lean; this.body.rotation.x = -this.dip * .06
    this.wheels.forEach(w => { w.children[0].rotation.x += this.v * dt / .275 }); this.lamp.intensity = night * 210; this.head.color.set('#fff3cf').multiplyScalar(.75 + night * 2.4); this.tail.color.set('#ff2020').multiplyScalar(.45 + night * 1.8); if (this.bulbs) (this.bulbs.material as THREE.MeshBasicMaterial).color.setScalar((.8 + .35 * Math.sin(this.t * 6)) * (1 + 2 * night))
  }
}
