import * as THREE from 'three'
import { GLTFLoader, type GLTFParser } from 'three/addons/loaders/GLTFLoader.js'
import { clone } from 'three/addons/utils/SkeletonUtils.js'
import { hatGeometry } from '../season/models'
import people from '../../../pipeline/people.json'
/** Rigged people and motion capture from Microsoft Rocketbox (MIT); the jump is from the CMU motion capture database. */
export type PersonId = keyof typeof people
export interface Person { model: string; sex: 'm' | 'f'; label: string; play?: boolean }
export const PEOPLE = people as Record<PersonId, Person>
export const PLAYABLE = (Object.keys(people) as PersonId[]).filter(k => PEOPLE[k].play)
export interface ClipInfo { len: number; stride?: number; off?: number; apex?: number; on?: number }
export interface Motions { clips: Map<string, THREE.AnimationClip>; info: Record<string, ClipInfo> }

/** Decodes embedded WebP straight from the buffer: no blob URLs, so it also works under a strict content policy. */
const textures = (parser: GLTFParser) => ({
  name: 'EXT_texture_webp', async loadTexture(i: number) {
    const j = parser.json, d = j.textures[i], s = d.extensions?.EXT_texture_webp?.source ?? d.source, im = j.images[s], buf: ArrayBuffer = await parser.getDependency('bufferView', im.bufferView)
    const t = new THREE.Texture(await createImageBitmap(new Blob([buf], { type: im.mimeType }), { colorSpaceConversion: 'none' })); t.flipY = false; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 4; t.needsUpdate = true; return t
  },
})
export class Library {
  private loader = new GLTFLoader().register(p => textures(p) as never); private models = new Map<string, Promise<THREE.Group>>(); private motion = new Map<string, Promise<Motions>>(); private dead = false
  constructor(private base: string) {}
  private get(f: string) { return this.loader.loadAsync(new URL(`${this.base}people/${f}.glb`, document.baseURI).href) }
  model(id: PersonId) {
    let m = this.models.get(id); if (!m) this.models.set(id, m = this.get(id).then(g => { const s = g.scene as THREE.Group; s.traverse(o => { const k = o as THREE.SkinnedMesh; if (k.isMesh) { k.castShadow = k.receiveShadow = true; k.frustumCulled = false; const a = k.material as THREE.MeshStandardMaterial; a.envMapIntensity = .8; if (a.normalScale) a.normalScale.set(.9, .9); if (a.alphaTest) a.alphaToCoverage = true } }); if (this.dead) free(s); return s })); return m
  }
  motions(sex: 'm' | 'f') { let m = this.motion.get(sex); if (!m) this.motion.set(sex, m = this.get(`motions_${sex}`).then(g => ({ clips: new Map(g.animations.map(a => [a.name, a])), info: (g.scene.userData.info ?? {}) as Motions['info'] }))); return m }
  private worn = false; private rigs = new Set<Rig>()
  /** Santa hats for everyone whose head is free */
  hats(on: boolean) { this.worn = on; for (const r of this.rigs) r.hat(on) }
  async rig(id: PersonId) { const p = PEOPLE[id], [s, m] = await Promise.all([this.model(id), this.motions(p.sex)]); const r = new Rig(clone(s) as THREE.Group, m, p.sex); this.rigs.add(r); r.gone = () => this.rigs.delete(r); if (!NOHAT.includes(id)) r.fits = true; r.hat(this.worn); return r }
  dispose() { this.dead = true; for (const m of this.models.values()) void m.then(free, () => {}) }
}
function free(s: THREE.Object3D) { s.traverse(o => { const k = o as THREE.SkinnedMesh; if (k.isMesh) { k.geometry.dispose(); const a = k.material as THREE.MeshStandardMaterial; a.map?.dispose(); a.normalMap?.dispose(); a.dispose(); k.skeleton?.dispose() } }) }

const NOHAT: PersonId[] = ['tunic', 'officer']; let hatGeo: THREE.BufferGeometry | null = null, hatMat: THREE.MeshStandardMaterial | null = null
const GAITS = ['stroll', 'walk', 'jog', 'run'], damp = THREE.MathUtils.damp, Q = new THREE.Quaternion(), P = new THREE.Quaternion(), D = new THREE.Quaternion(), A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3(), T = new THREE.Vector3(), X = new THREE.Vector3()
const Y = new THREE.Vector3(0, 1, 0)
/** soft dark patch where a shoe meets the ground; shared by everyone */
let patch: { geo: THREE.PlaneGeometry; mat: THREE.MeshBasicMaterial } | null = null
function contactPatch() {
  if (!patch) {
    const n = 32, d = new Uint8Array(n * n * 4); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const q = Math.min(1, Math.hypot(x - 15.5, y - 15.5) / 15.5); d[(y * n + x) * 4 + 3] = 150 * (1 - q) * (1 - q) * (1 + 2 * q) }
    const map = new THREE.DataTexture(d, n, n); map.minFilter = map.magFilter = THREE.LinearFilter; map.needsUpdate = true
    patch = { geo: new THREE.PlaneGeometry(.3, .52).rotateX(-Math.PI / 2) as THREE.PlaneGeometry, mat: new THREE.MeshBasicMaterial({ map, color: 0, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }) }
  }
  return new THREE.Mesh(patch.geo, patch.mat)
}
/** One captured body. Gaits share a phase and advance by distance travelled, so planted feet stay planted. */
export class Rig {
  private mixer: THREE.AnimationMixer; private act = new Map<string, THREE.AnimationAction>(); private w = new Map<string, number>(); readonly bone: Record<string, THREE.Object3D> = {}
  phase = Math.random(); private base = 'idle'; private over: { name: string; loop: boolean; t: number; out: boolean } | null = null; private ow = 0; private move = 0; private blink = 1 + Math.random() * 4; private lids: { b: THREE.Object3D; open: THREE.Vector3; shut: THREE.Vector3 }[] = []; private jaw?: THREE.Object3D; private jawQ = new THREE.Quaternion(); private t = Math.random() * 10
  private yaw = 0; private pitch = 0; private lean = 0; private drop = 0; private foot = { L: 0, R: 0 }; air = 0; stepped = false
  constructor(readonly root: THREE.Group, private m: Motions, readonly sex: 'm' | 'f') {
    root.traverse(o => { this.bone[o.name] = o }); this.mixer = new THREE.AnimationMixer(root); this.jaw = this.bone.Bip01_MJaw; if (this.jaw) this.jawQ.copy(this.jaw.quaternion)
    for (const s of ['L', 'R']) { const b = this.bone[`Bip01_${s}EyeBlinkTop`], c = this.bone[`Bip01_${s}EyeBlinkBottom`]; if (b && c) this.lids.push({ b, open: b.position.clone(), shut: b.position.clone().lerp(c.position, .82) }) }
  }
  fits = false; gone = () => {}; private cap: THREE.Mesh | null = null
  hat(on: boolean) {
    if (!this.fits || !on && !this.cap) return; if (this.cap) { this.cap.visible = on; return }
    // measure the head from the vertices it moves, so one hat fits every hairstyle
    let top = -1e9; const pts: THREE.Vector3[] = [], head = this.bone.Bip01_Head; if (!head) return; const V = new THREE.Vector3(), I = new THREE.Matrix4()
    this.root.traverse(o => { const k = o as THREE.SkinnedMesh; if (!k.isSkinnedMesh) return; const b = k.skeleton.bones.findIndex(q => q === head || q.name === 'Bip01_Head'), g = k.geometry, si = g.attributes.skinIndex, sw = g.attributes.skinWeight, ps = g.attributes.position; if (b < 0) return; for (let i = 0; i < ps.count; i += 2) if (si.getX(i) === b && sw.getX(i) > .6) { pts.push(V.fromBufferAttribute(ps, i).applyMatrix4(k.bindMatrix).clone()); I.copy(k.skeleton.boneInverses[b]) } }); if (pts.length < 20) return
    for (const p of pts) top = Math.max(top, p.y); const lo = Math.min(...pts.map(p => p.y)), H = Math.min(.3, top - lo), ring = pts.filter(p => p.y > top - H * .42 && p.y < top - H * .24), x0 = Math.min(...ring.map(p => p.x)), x1 = Math.max(...ring.map(p => p.x)), z0 = Math.min(...ring.map(p => p.z)), z1 = Math.max(...ring.map(p => p.z)); if (!ring.length) return
    hatGeo ??= hatGeometry(); hatMat ??= new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .95, side: THREE.DoubleSide }); const m = this.cap = new THREE.Mesh(hatGeo, hatMat); m.castShadow = true
    const W = Math.max(.085, (x1 - x0) / 2) * 1.0, D = Math.max(.09, Math.min(.118, (z1 - z0) / 2)), M = new THREE.Matrix4().compose(new THREE.Vector3((x0 + x1) / 2, top - H * .4, z1 - D * 1.02), new THREE.Quaternion().setFromEuler(new THREE.Euler(-.1, .5, .04)), new THREE.Vector3(Math.min(.12, W * 1.06), .155, D * 1.04)); M.premultiply(I); m.matrixAutoUpdate = false; m.matrix.copy(M); head.add(m)
  }
  private patches = [contactPatch(), contactPatch()]
  /** darken the ground under each shoe, fading as it lifts */
  contact(ground?: (x: number, z: number) => number | null) {
    this.patches.forEach((m, i) => {
      const s = i ? 'R' : 'L', foot = this.bone[`Bip01_${s}_Foot`], toe = this.bone[`Bip01_${s}_Toe0`]; if (!foot || !toe) return; if (!m.parent) this.root.add(m)
      foot.getWorldPosition(A); toe.getWorldPosition(B); const y = ground?.((A.x + B.x) / 2, (A.z + B.z) / 2) ?? this.root.matrixWorld.elements[13], k = 1 - Math.max(0, Math.min(A.y - .1, B.y) - y) / .3; m.visible = k > .05; if (!m.visible) return
      C.set((A.x + B.x) / 2, y + .012, (A.z + B.z) / 2); this.root.worldToLocal(C); this.root.worldToLocal(A); this.root.worldToLocal(B); m.position.copy(C); m.rotation.y = Math.atan2(B.x - A.x, B.z - A.z); m.scale.setScalar(.5 + .5 * k)
    })
  }
  private action(n: string) { let a = this.act.get(n); if (!a) { const c = this.m.clips.get(n) ?? this.m.clips.get('idle')!; a = this.mixer.clipAction(c); a.play(); a.setEffectiveWeight(0); a.timeScale = 0; this.act.set(n, a) } return a }
  has(n: string) { return this.m.clips.has(n) }
  info(n: string) { return this.m.info[n] ?? { len: 1 } }
  speedOf(g: string) { const i = this.info(g); return (i.stride ?? 1.4) / i.len }
  /** what the body does while standing */
  stance(n: string) { if (this.base !== n) { this.base = n } }
  get gesture() { return this.over && !this.over.out ? this.over.name : null }
  play(name: string, loop = false) { if (!this.has(name)) return; this.over = { name, loop, t: 0, out: false }; this.action(name).time = 0 }
  stop() { if (this.over) this.over.out = true }
  private times = new Map<string, number>()
  pose(dt: number, speed: number, jump: { air: boolean; vy: number; v0: number; since: number } | null = null) {
    this.t += dt; const want = new Map<string, number>(), add = (n: string, w: number) => { if (w > .001) want.set(n, (want.get(n) ?? 0) + w) }
    // locomotion: blend the two gaits either side of the current speed
    this.move = damp(this.move, speed > .12 ? 1 : 0, 9, dt); const sp = GAITS.map(g => this.speedOf(g)); let k = 0; while (k < 2 && speed > sp[k + 1]) k++
    const f = THREE.MathUtils.clamp((speed - sp[k]) / (sp[k + 1] - sp[k]), 0, 1), stride = this.info(GAITS[k]).stride! * (1 - f) + this.info(GAITS[k + 1]).stride! * f, prev = this.phase, slow = Math.min(1, .55 + .45 * speed / sp[0]); this.phase = (this.phase + speed / (stride * slow) * dt) % 1
    this.stepped = speed > .4 && this.air < .3 && Math.floor(prev * 2) !== Math.floor(this.phase * 2)
    let L = 1; const J = this.info('jump')
    if (jump && this.has('jump')) { const up = jump.air, landed = !up && jump.since < J.len - J.on!; this.air = damp(this.air, up ? 1 : landed && speed < 3 ? Math.max(0, 1 - jump.since / .5) : 0, up ? 22 : 12, dt); if (this.air > .002) { const t = up ? J.off! + (J.on! - J.off!) * THREE.MathUtils.clamp((1 - jump.vy / jump.v0) / 2, 0, 1) : Math.min(J.len, J.on! + jump.since); this.times.set('jump', t); add('jump', this.air); L -= this.air } }
    if (this.over) { const o = this.over, n = this.info(o.name).len; o.t += dt; if (!o.loop && o.t > n - .35) o.out = true; this.ow = damp(this.ow, o.out ? 0 : 1, 7, dt); this.times.set(o.name, o.loop ? o.t % n : Math.min(o.t, n)); add(o.name, L * this.ow); L *= 1 - this.ow; if (o.out && this.ow < .01) { this.over = null; this.ow = 0 } }
    const stand = this.info(this.base).len; this.times.set(this.base, this.over?.name === this.base ? this.times.get(this.base)! : this.t % stand); add(this.base, L * (1 - this.move)); add(GAITS[k], L * this.move * (1 - f)); add(GAITS[k + 1], L * this.move * f)
    for (const n of want.keys()) this.action(n)
    let sum = 0; for (const [n] of this.act) { const w = damp(this.w.get(n) ?? 0, want.get(n) ?? 0, 16, dt), z = w < .004 ? 0 : w; this.w.set(n, z); sum += z } if (!sum) { this.w.set('idle', 1); this.action('idle'); sum = 1 }
    for (const [n, a] of this.act) { const w = this.w.get(n)! / sum; a.enabled = w > 0; a.setEffectiveWeight(w); if (w > 0) a.time = GAITS.includes(n) ? this.phase * this.info(n).len : this.times.get(n) ?? 0 } this.mixer.update(0)
    // eyelids and jaw are not in the captures, so they get their own small motion
    this.blink -= dt; if (this.blink < -.16) this.blink = 1.6 + Math.random() * 4.5; const b = this.blink < 0 ? Math.sin(-this.blink / .16 * Math.PI) : 0; for (const l of this.lids) l.b.position.lerpVectors(l.open, l.shut, b)
    if (this.jaw) { const talk = /^(talk|phone|laugh)/.test(this.gesture ?? (this.move < .3 ? this.base : '')) ? Math.max(0, Math.sin(this.t * 11) * .5 + Math.sin(this.t * 6.3) * .5) * Math.max(0, Math.sin(this.t * .9) + .5) : 0; this.jaw.quaternion.copy(this.jawQ).multiply(Q.setFromAxisAngle(X.set(0, 0, 1), -talk * .09)) }
  }
  /** rotate a bone about a world axis on top of the captured pose */
  private twist(n: string, axis: THREE.Vector3, a: number) { const b = this.bone[n]; if (!b?.parent || Math.abs(a) < 1e-4) return; b.parent.getWorldQuaternion(P); D.setFromAxisAngle(axis, a); b.quaternion.premultiply(Q.copy(P).invert().multiply(D).multiply(P)) }
  /** both hands in front, as if carrying a tray, a pot or handlebars */
hold(h: number, k = 1) {
    const f = new THREE.Vector3(Math.sin(h), 0, Math.cos(h)), r = new THREE.Vector3(Math.cos(h), 0, -Math.sin(h)), m = new THREE.Vector3(); this.root.getWorldPosition(m)
    for (const s of ['L', 'R']) { const U = `Bip01_${s}_UpperArm`, F = `Bip01_${s}_Forearm`, H = `Bip01_${s}_Hand`, b = this.bone[U]; if (!b) continue; const side = Math.sign(b.getWorldPosition(T).sub(m).dot(r)) || 1; this.aim(U, F, f.clone().multiplyScalar(.42 * k).addScaledVector(r, side * .16).setY(-1)); this.aim(F, H, f.clone().addScaledVector(r, -side * .32).setY(-.1 + (k - 1) * 1.4)) }
  }
  /** point a limb segment along a world direction */
  private aim(n: string, child: string, d: THREE.Vector3) { const b = this.bone[n], c = this.bone[child]; if (!b?.parent || !c) return; const w = c.getWorldPosition(new THREE.Vector3()).sub(b.getWorldPosition(new THREE.Vector3())).normalize(), q = new THREE.Quaternion().setFromUnitVectors(w, d.normalize()), p = b.parent.getWorldQuaternion(new THREE.Quaternion()); b.quaternion.premultiply(p.clone().invert().multiply(q).multiply(p)); b.updateMatrixWorld(true) }
  /** folded onto a seat, facing h */
  sit(h: number, drive = false) { const f = new THREE.Vector3(Math.sin(h), 0, Math.cos(h)), r = new THREE.Vector3(Math.cos(h), 0, -Math.sin(h)); for (const [s, o] of [['L', 1], ['R', -1]] as const) { this.aim(`Bip01_${s}_Thigh`, `Bip01_${s}_Calf`, f.clone().addScaledVector(r, o * .12).setY(-.14)); this.aim(`Bip01_${s}_Calf`, `Bip01_${s}_Foot`, f.clone().multiplyScalar(.12).setY(-1)) } this.hold(h, drive ? .95 : .55); for (const p of this.patches) p.visible = false }
  /** turn the head towards a point of interest and lean into bends */
  look(dt: number, heading: number, yaw: number, pitch: number, lean: number) {
    const out = Math.abs(yaw) > 1.9; this.yaw = damp(this.yaw, out ? 0 : THREE.MathUtils.clamp(yaw, -1.05, 1.05), 6, dt); this.pitch = damp(this.pitch, out ? 0 : THREE.MathUtils.clamp(pitch, -.5, .45), 6, dt); this.lean = damp(this.lean, lean, 7, dt)
    const f = X.set(Math.sin(heading), 0, Math.cos(heading)).clone(), r = new THREE.Vector3(Math.cos(heading), 0, -Math.sin(heading)); this.root.updateMatrixWorld(true); this.twist('Bip01_Spine', f, this.lean); this.root.updateMatrixWorld(true)
    for (const [n, w] of [['Bip01_Spine2', .18], ['Bip01_Neck', .32], ['Bip01_Head', .5]] as const) { this.twist(n, Y, this.yaw * w); if (n !== 'Bip01_Spine2') this.twist(n, r, -this.pitch * w); this.bone[n]?.updateMatrixWorld(true) }
  }
  /** keep both soles on kerbs, steps and slopes */
  ground(dt: number, h: (x: number, z: number) => number | null) {
    const y = this.root.getWorldPosition(T).y, hips = this.bone.Bip01; if (!hips) return; this.root.updateMatrixWorld(true); const on = 1 - Math.min(1, this.air * 1.5)
    for (const s of ['L', 'R'] as const) { this.bone[`Bip01_${s}_Foot`].getWorldPosition(A); const g = h(A.x, A.z), d = g === null ? 0 : THREE.MathUtils.clamp(g - y, -.34, .34); this.foot[s] = damp(this.foot[s], d * on, 18, dt) }
    const low = Math.min(0, this.foot.L, this.foot.R); this.drop = damp(this.drop, low, 14, dt); if (Math.max(Math.abs(this.foot.L), Math.abs(this.foot.R), -this.drop) < .004) return
    hips.position.y += this.drop; hips.updateMatrixWorld(true)
    for (const s of ['L', 'R'] as const) { const up = this.foot[s] - this.drop; if (Math.abs(up) > .003) this.reach(this.bone[`Bip01_${s}_Thigh`], this.bone[`Bip01_${s}_Calf`], this.bone[`Bip01_${s}_Foot`], up) }
  }
  private reach(a: THREE.Object3D, b: THREE.Object3D, c: THREE.Object3D, up: number) {
    a.getWorldPosition(A); b.getWorldPosition(B); c.getWorldPosition(C); const keep = c.getWorldQuaternion(new THREE.Quaternion()), goal = C.clone(); goal.y += up; const l1 = A.distanceTo(B), l2 = B.distanceTo(C), d = THREE.MathUtils.clamp(A.distanceTo(goal), Math.abs(l1 - l2) + .01, l1 + l2 - .002)
    const ax = B.clone().sub(A).cross(C.clone().sub(B)); if (ax.lengthSq() < 1e-7) ax.crossVectors(B.clone().sub(A), new THREE.Vector3(0, 0, 1).applyQuaternion(this.root.getWorldQuaternion(new THREE.Quaternion()))); ax.normalize()
    const cur = Math.PI - A.clone().sub(B).angleTo(C.clone().sub(B)), want = Math.PI - Math.acos(THREE.MathUtils.clamp((l1 * l1 + l2 * l2 - d * d) / (2 * l1 * l2), -1, 1)); this.spin(b, ax, want - cur); b.updateMatrixWorld(true); c.getWorldPosition(C)
    D.setFromUnitVectors(C.sub(A).normalize(), goal.sub(A).normalize()); a.parent!.getWorldQuaternion(P); a.quaternion.premultiply(Q.copy(P).invert().multiply(D).multiply(P)); a.updateMatrixWorld(true); c.parent!.getWorldQuaternion(P); c.quaternion.copy(P.invert().multiply(keep)); c.updateMatrixWorld(true)
  }
  private spin(b: THREE.Object3D, axis: THREE.Vector3, a: number) { b.parent!.getWorldQuaternion(P); D.setFromAxisAngle(axis, a); b.quaternion.premultiply(Q.copy(P).invert().multiply(D).multiply(P)) }
  dispose() { this.gone(); this.mixer.stopAllAction(); this.mixer.uncacheRoot(this.root); this.root.removeFromParent(); this.root.traverse(o => (o as THREE.SkinnedMesh).skeleton?.dispose()) }
}
