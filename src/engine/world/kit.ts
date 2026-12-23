import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
/** Small modelling kit: accumulates coloured primitives and merges them into one mesh. */
export class Kit {
  private parts: THREE.BufferGeometry[] = []
  add(g: THREE.BufferGeometry, color: THREE.ColorRepresentation | ((x: number, y: number, z: number) => THREE.Color), pos: number[] = [0, 0, 0], rot: number[] = [0, 0, 0], scale: number | number[] = 1) {
    g = g.index ? g.toNonIndexed() : g.clone(); for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k)
    const s = typeof scale === 'number' ? [scale, scale, scale] : scale
    g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(...pos), new THREE.Quaternion().setFromEuler(new THREE.Euler(rot[0], rot[1], rot[2])), new THREE.Vector3(...s)))
    const p = g.attributes.position, c = new Float32Array(p.count * 3), f = typeof color === 'function' ? null : new THREE.Color(color)
    for (let i = 0; i < p.count; i++) (f ?? (color as (x: number, y: number, z: number) => THREE.Color)(p.getX(i), p.getY(i), p.getZ(i))).toArray(c, i * 3)
    g.setAttribute('color', new THREE.BufferAttribute(c, 3)); this.parts.push(g); return this
  }
  box(w: number, h: number, d: number, c: THREE.ColorRepresentation, x = 0, y = 0, z = 0, ry = 0) { return this.add(new THREE.BoxGeometry(w, h, d), c, [x, y + h / 2, z], [0, ry, 0]) }
  cyl(r0: number, r1: number, h: number, c: THREE.ColorRepresentation, x = 0, y = 0, z = 0, seg = 10) { return this.add(new THREE.CylinderGeometry(r1, r0, h, seg), c, [x, y + h / 2, z]) }
  lathe(prof: number[][], c: Parameters<Kit['add']>[1], x = 0, y = 0, z = 0, seg = 32) { return this.add(new THREE.LatheGeometry(prof.map(p => new THREE.Vector2(p[0], p[1])), seg), c, [x, y, z]) }
  geo() { const g = mergeGeometries(this.parts)!; this.parts.forEach(p => p.dispose()); this.parts = []; return g }
}
/** Two-tier Kandyan style hipped roof centred on the origin, long axis on x */
export function kandyanRoof(k: Kit, hx: number, hz: number, y: number, rise: number, col: string, tiers = 2) {
  const tier = (x0: number, z0: number, x1: number, z1: number, ya: number, yb: number) => {
    const A = [[-x0, ya, -z0], [x0, ya, -z0], [x0, ya, z0], [-x0, ya, z0]], B = [[-x1, yb, -z1], [x1, yb, -z1], [x1, yb, z1], [-x1, yb, z1]], v: number[] = []
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; v.push(...A[i], ...B[j], ...A[j], ...A[i], ...B[i], ...B[j], ...A[i], ...A[j], ...B[j], ...A[i], ...B[j], ...B[i]) }
    v.push(...B[0], ...B[2], ...B[1], ...B[0], ...B[3], ...B[2]); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.computeVertexNormals(); k.add(g, col)
  }
  if (tiers === 1) return tier(hx, hz, Math.max(.2, hx - hz * .92), .12, y, y + rise)
  // shallow eaves flaring into a steep crown, the double slope of Kandyan halls
  tier(hx, hz, hx - hz * .36, hz * .64, y, y + rise * .24); tier(hx - hz * .36, hz * .64, Math.max(.3, hx - hz * .85), .14, y + rise * .24, y + rise)
}
