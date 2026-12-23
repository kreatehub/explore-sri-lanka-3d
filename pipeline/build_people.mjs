// Rocketbox people (MIT) and motion capture (Rocketbox MIT, CMU mocap) to compact glTF.
// node pipeline/build_people.mjs <rocketbox Assets dir> <cmu bvh dir>
import * as THREE from 'three'; import { readFileSync, existsSync, mkdirSync, statSync } from 'node:fs'
import { Document, NodeIO } from '@gltf-transform/core'; import { EXTTextureWebP, KHRMeshQuantization } from '@gltf-transform/extensions'; import { quantize, resample, prune, dedup } from '@gltf-transform/functions'
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js'; import { BVHLoader } from 'three/addons/loaders/BVHLoader.js'; import { globSync } from 'node:fs'; import { loadFbx } from './fbx.mjs'
const [A, CMU] = process.argv.slice(2), here = new URL('.', import.meta.url).pathname, out = here + '../public/people/', cache = here + 'cache/people/'; mkdirSync(out, { recursive: true }); console.warn = () => {}
const people = JSON.parse(readFileSync(here + 'people.json')), io = new NodeIO().registerExtensions([EXTTextureWebP, KHRMeshQuantization]), S = .01
const save = async (doc, f) => { await io.write(out + f, doc); console.log(f, (statSync(out + f).size / 1024).toFixed(0) + ' KB') }

async function person(id, p) {
  const o = loadFbx(globSync(`${A}/Avatars/*/${p.model}/Export/${p.model}.fbx`)[0]); o.updateMatrixWorld(true); let m; o.traverse(n => { if (n.isSkinnedMesh && (!m || n.geometry.attributes.position.count > m.geometry.attributes.position.count)) m = n })
  const doc = new Document(), buf = doc.createBuffer(); doc.createExtension(EXTTextureWebP).setRequired(true); const scene = doc.createScene(id), root = doc.createNode(id); scene.addChild(root)
  const g0 = m.geometry.clone(); g0.applyMatrix4(m.bindMatrix); g0.deleteAttribute('color'); const bones = m.skeleton.bones, nodes = new Map(), v = new THREE.Vector3()
  // rest pose from the bind matrices, in metres
  const W = new Map(bones.map((b, i) => { const w = m.skeleton.boneInverses[i].clone().invert(); return [b, w.setPosition(v.setFromMatrixPosition(w).multiplyScalar(S))] }))
  const all = []; o.traverse(n => { if (n.isBone && n.name !== 'Bip01_Footsteps') all.push(n) }); for (const b of all) if (!W.has(b)) { const w = b.matrixWorld.clone(); W.set(b, w.setPosition(v.setFromMatrixPosition(w).multiplyScalar(S))) }
  for (const b of all) { const par = W.has(b.parent) ? b.parent : null, l = (par ? W.get(par).clone().invert() : new THREE.Matrix4()).multiply(W.get(b)), t = new THREE.Vector3(), q = new THREE.Quaternion(), s = new THREE.Vector3(); l.decompose(t, q, s); const n = doc.createNode(b.name).setTranslation(t.toArray()).setRotation(q.toArray()); nodes.set(b, n); (par ? nodes.get(par) : root).addChild(n) }
  const ibm = new Float32Array(bones.length * 16); bones.forEach((b, i) => ibm.set(W.get(b).clone().invert().elements, i * 16))
  const skin = doc.createSkin(id).setInverseBindMatrices(doc.createAccessor().setType('MAT4').setArray(ibm).setBuffer(buf)).setSkeleton(nodes.get(all[0])); bones.forEach(b => skin.addJoint(nodes.get(b)))
  const mesh = doc.createMesh(id), mats = [].concat(m.material); let tris = 0
  for (let mi = 0; mi < mats.length; mi++) {
    const part = /_(body|head|opacity)/.exec(mats[mi].name)?.[1] ?? 'body', gs = g0.groups.length ? g0.groups.filter(g => g.materialIndex === mi) : [{ start: 0, count: g0.attributes.position.count }]; if (!gs.length) continue
    const g = new THREE.BufferGeometry(); for (const k of ['position', 'normal', 'uv', 'skinIndex', 'skinWeight']) { const a = g0.attributes[k], n = a.itemSize, arr = new Float32Array(gs.reduce((s, q) => s + q.count, 0) * n); let at = 0; for (const q of gs) for (let i = q.start; i < q.start + q.count; i++) for (let c = 0; c < n; c++) arr[at++] = a.array[i * n + c]; g.setAttribute(k, new THREE.BufferAttribute(arr, n)) }
    const w = mergeVertices(g, 1e-3), P = w.attributes; for (let i = 0; i < P.position.array.length; i++) P.position.array[i] *= S; for (let i = 1; i < P.uv.array.length; i += 2) P.uv.array[i] = 1 - P.uv.array[i]
    for (let i = 0; i < P.skinWeight.count; i++) { let s = 0; for (let c = 0; c < 4; c++) s += P.skinWeight.array[i * 4 + c]; for (let c = 0; c < 4; c++) P.skinWeight.array[i * 4 + c] /= s || 1 }
    const acc = (t, a) => doc.createAccessor().setType(t).setArray(a).setBuffer(buf), mat = doc.createMaterial(part).setRoughnessFactor(part === 'body' ? .86 : .62).setMetallicFactor(0)
    for (const kind of ['color', 'normal']) { const f = `${cache}${id}_${part}_${kind}.webp`; if (!existsSync(f)) continue; const t = doc.createTexture(`${part}_${kind}`).setMimeType('image/webp').setImage(readFileSync(f)); if (kind === 'color') mat.setBaseColorTexture(t); else mat.setNormalTexture(t) }
    if (part === 'opacity') mat.setAlphaMode('MASK').setAlphaCutoff(.35).setDoubleSided(true)
    mesh.addPrimitive(doc.createPrimitive().setMaterial(mat).setIndices(acc('SCALAR', P.position.count < 65536 ? Uint16Array.from(w.index.array) : Uint32Array.from(w.index.array))).setAttribute('POSITION', acc('VEC3', P.position.array)).setAttribute('NORMAL', acc('VEC3', P.normal.array)).setAttribute('TEXCOORD_0', acc('VEC2', P.uv.array)).setAttribute('JOINTS_0', acc('VEC4', Uint8Array.from(P.skinIndex.array))).setAttribute('WEIGHTS_0', acc('VEC4', P.skinWeight.array))); tris += w.index.count / 3
  }
  root.addChild(doc.createNode(id + '_mesh').setMesh(mesh).setSkin(skin)); await doc.transform(dedup(), quantize({ quantizePosition: 14, quantizeNormal: 10, quantizeTexcoord: 12, quantizeWeight: 8 }), prune({ keepLeaves: true })); console.log(id, tris, 'tris', bones.length, 'bones'); await save(doc, id + '.glb')
}

const FACE = /Bip01_(?!.*(Clavicle|UpperArm|Forearm|Hand|Finger|Thigh|Calf|Foot$|Toe|Spine|Neck|Head$|Pelvis))|Footsteps/
/** clip -> { times, tracks: {bone: quaternion[]}, root: vec3[] } sampled evenly */
function sample(o, clip, fps, t0 = 0, t1 = clip.duration) {
  const N = Math.max(2, Math.round((t1 - t0) * fps) + 1), T = Array.from({ length: N }, (_, i) => t0 + (t1 - t0) * i / (N - 1)), q = {}, it = {}; let root = []
  for (const t of clip.tracks) { const [n, prop] = t.name.split('.'); if (n === 'Bip01' && prop === 'position') { const f = t.createInterpolant(); root = T.map(x => new THREE.Vector3(...f.evaluate(x)).multiplyScalar(S)) } if (prop === 'quaternion' && n !== 'MotionExtractionHelper' && !(FACE.test(n) && n !== 'Bip01')) { const f = t.createInterpolant(); q[n] = T.map(x => new THREE.Quaternion().fromArray(f.evaluate(x)).normalize()) } }
  return { T: T.map(x => x - t0), q, root, len: t1 - t0 }
}
function pose(o, s, i) { o.traverse(b => { if (b.isBone) { if (s.q[b.name]) b.quaternion.copy(s.q[b.name][i]); if (b.name === 'Bip01') b.position.copy(s.root[i]).multiplyScalar(1 / S) } }); o.updateMatrixWorld(true) }
const lerpLoop = (s, f) => { const N = s.T.length, L = N - 1; return s } // loops from the library already close
function crossLoop(s, sec) { // make a trimmed take loop by melting its tail into the lead-in
  const N = s.T.length, k = Math.round(sec / (s.len / (N - 1))), n = N - k, m = i => { const a = i / k; return a * a * (3 - 2 * a) }; const T = s.T.slice(0, n), r = { T, q: {}, root: s.root.slice(0, n).map(v => v.clone()), len: T[n - 1] }
  for (const [b, q] of Object.entries(s.q)) r.q[b] = q.slice(0, n).map((x, i) => i < k ? q[Math.min(N - 1, n - 1 + i)].clone().slerp(x, m(i)) : x.clone()); for (let i = 0; i < k; i++) r.root[i] = s.root[Math.min(N - 1, n - 1 + i)].clone().lerp(s.root[i], m(i)); return r
}
function inPlace(s) { const a = s.root[0].clone(), b = s.root.at(-1), n = s.root.length - 1, d = Math.hypot(b.x - a.x, b.z - a.z); s.root = s.root.map((v, i) => new THREE.Vector3(v.x - a.x - (b.x - a.x) * i / n, v.y, v.z - a.z - (b.z - a.z) * i / n)); s.stride = d; return s }
/** start every gait at the same moment (left foot furthest forward), so blends never cross legs */
function align(o, s) { const n = s.T.length - 1; let best = -1e9, k = 0, L, R; o.traverse(b => { if (b.name === 'Bip01_L_Foot') L = b; if (b.name === 'Bip01_R_Foot') R = b }); const v = new THREE.Vector3(), w = new THREE.Vector3(); for (let i = 0; i < n; i++) { pose(o, s, i); const d = L.getWorldPosition(v).z - R.getWorldPosition(w).z; if (d > best) { best = d; k = i } } const roll = a => Array.from({ length: n + 1 }, (_, i) => a[(i + k) % n]); for (const b in s.q) s.q[b] = roll(s.q[b]); s.root = roll(s.root); return s }

/** CMU jump, moved onto this skeleton by matching world-space limb rotations */
function jump(ref) {
  const { clip, skeleton } = new BVHLoader().parse(readFileSync(`${CMU}/16_01.bvh`, 'utf8')), src = {}, B = skeleton.bones; B.forEach(b => src[b.name] ??= b); const root = new THREE.Group(); root.add(B[0]); root.updateMatrixWorld(true)
  const map = { Bip01_Pelvis: ['Hips'], Bip01_Spine: ['LowerBack'], Bip01_Spine1: ['Spine'], Bip01_Spine2: ['Spine1'], Bip01_Neck: ['Neck1'], Bip01_Head: ['Head'] }; for (const [s, l] of [['L', 'Left'], ['R', 'Right']]) Object.assign(map, { [`Bip01_${s}_Clavicle`]: [l + 'Shoulder', l + 'Arm', `Bip01_${s}_UpperArm`], [`Bip01_${s}_UpperArm`]: [l + 'Arm', l + 'ForeArm', `Bip01_${s}_Forearm`], [`Bip01_${s}_Forearm`]: [l + 'ForeArm', l + 'Hand', `Bip01_${s}_Hand`], [`Bip01_${s}_Hand`]: [l + 'ForeArm', l + 'Hand', `Bip01_${s}_Hand`, `Bip01_${s}_Forearm`], [`Bip01_${s}_Thigh`]: [l + 'UpLeg', l + 'Leg', `Bip01_${s}_Calf`], [`Bip01_${s}_Calf`]: [l + 'Leg', l + 'Foot', `Bip01_${s}_Foot`], [`Bip01_${s}_Foot`]: [l + 'Foot', l + 'ToeBase', `Bip01_${s}_Toe0`] })
  const T = {}; ref.traverse(b => { if (b.isBone) T[b.name] = b }); const wp = b => b.getWorldPosition(new THREE.Vector3()), wq = b => b.getWorldQuaternion(new THREE.Quaternion()), rest = {}
  for (const [t, [s, c, tc, from]] of Object.entries(map)) { let a = new THREE.Quaternion(); if (c) a.setFromUnitVectors(wp(T[tc]).sub(wp(T[from ?? t])).normalize(), wp(src[c]).sub(wp(src[s])).normalize()); rest[t] = { s, inv: wq(src[s]).invert(), a, r: wq(T[t]) } }
  const mix = new THREE.AnimationMixer(root); mix.clipAction(clip).play(); const fps = 30, N = Math.floor(clip.duration * fps), ys = [], xs = []; for (let i = 0; i <= N; i++) { mix.setTime(i / fps); root.updateMatrixWorld(true); ys.push(wp(src.Hips).y) }
  let apex = ys.indexOf(Math.max(...ys)); const base = ys[0], k = .895 / base, low = (a, b) => { let m = a; for (let i = a; i < b; i++) if (ys[i] < ys[m]) m = i; return m }, crouch = low(Math.max(0, apex - 25), apex), land = low(apex, Math.min(N, apex + 25)); let off = crouch; while (ys[off] < base) off++; let on = apex; while (ys[on] > base) on++
  const i0 = Math.max(0, crouch - 6), i1 = Math.min(N, land + 16); console.log('jump frames', { N, i0, crouch, off, apex, on, land, i1, rise: ((ys[apex] - base) * k).toFixed(2) })
  const s = { T: [], q: {}, root: [], len: (i1 - i0) / fps }, Y = new THREE.Quaternion(); for (const t in map) s.q[t] = []; s.q.Bip01 = []
  const restRoot = wq(T.Bip01), pr = T.Bip01.parent; pr.updateMatrixWorld(true)
  for (let i = i0; i <= i1; i++) {
    mix.setTime(i / fps); root.updateMatrixWorld(true); if (i === i0) { const f = new THREE.Vector3(0, 0, 1).applyQuaternion(wq(src.Hips)); Y.setFromAxisAngle(new THREE.Vector3(0, 1, 0), -Math.atan2(f.x, f.z)) }
    const world = { Bip01: restRoot.clone() }; for (const t of Object.keys(map)) { const r = rest[t]; world[t] = Y.clone().multiply(wq(src[r.s])).multiply(r.inv).multiply(r.a).multiply(r.r) }
    s.q.Bip01.push(wq(pr).invert().multiply(restRoot)); T.Bip01.quaternion.copy(s.q.Bip01.at(-1)); T.Bip01.updateMatrixWorld(true)
    const walk = b => { if (world[b.name] && b.name !== 'Bip01') { b.quaternion.copy(wq(b.parent).invert().multiply(world[b.name])); s.q[b.name].push(b.quaternion.clone()) } b.updateMatrixWorld(true); b.children.forEach(walk) }; walk(T.Bip01)
    const y = i > off && i < on ? .895 : Math.min(.91, ys[i] * k); s.root.push(new THREE.Vector3(0, y, 0)); s.T.push((i - i0) / fps) // height above ground comes from the game's own physics
  }
  s.marks = { off: (off - i0) / fps, apex: (apex - i0) / fps, on: (on - i0) / fps }; return s
}

async function motions(sex, list) {
  const doc = new Document(), buf = doc.createBuffer(), scene = doc.createScene('motions'), nodes = {}, info = {}; const node = n => nodes[n] ??= (() => { const x = doc.createNode(n); scene.addChild(x); return x })()
  for (const [name, f, opt = {}] of list) {
    let o, s; if (f === 'JUMP') s = jump(loadFbx(globSync(`${A}/Avatars/*/${sex === 'm' ? 'Wood_Male_01' : 'Business_Female_01'}/Export/*_01.fbx`)[0])); else { o = loadFbx(globSync(`${A}/Animations/*/${f}.max.fbx`)[0]); const c = o.animations[0]; s = sample(o, c, opt.gait ? 30 : 15, opt.from ?? 0, opt.trim ? Math.min(c.duration, (opt.from ?? 0) + opt.trim + 1) : c.duration); inPlace(s); if (opt.gait) align(o, s); else if (opt.trim && c.duration > opt.trim + 1) s = crossLoop(s, 1) }
    const an = doc.createAnimation(name), t = doc.createAccessor().setType('SCALAR').setArray(Float32Array.from(s.T)).setBuffer(buf), add = (n, path, type, arr) => { const sm = doc.createAnimationSampler().setInput(t).setOutput(doc.createAccessor().setType(type).setArray(arr).setBuffer(buf)).setInterpolation('LINEAR'); an.addSampler(sm).addChannel(doc.createAnimationChannel().setTargetNode(node(n)).setTargetPath(path).setSampler(sm)) }
    for (const [b, q] of Object.entries(s.q)) { const a = new Float32Array(q.length * 4); let p = null; q.forEach((x, i) => { if (p && p.dot(x) < 0) x.set(-x.x, -x.y, -x.z, -x.w); a.set(x.toArray(), i * 4); p = x }); add(b, 'rotation', 'VEC4', a) } add('Bip01', 'translation', 'VEC3', Float32Array.from(s.root.flatMap(r => r.toArray())))
    info[name] = { len: +s.len.toFixed(3), ...(opt.gait ? { stride: +s.stride.toFixed(3) } : {}), ...(s.marks ?? {}) }
  }
  scene.setExtras({ info }); await doc.transform(resample({ tolerance: 4e-4 })); // 16-bit rotations
  for (const an of doc.getRoot().listAnimations()) for (const ch of an.listChannels()) if (ch.getTargetPath() === 'rotation') { const o = ch.getSampler().getOutput(); if (o.getArray() instanceof Float32Array) o.setArray(Int16Array.from(o.getArray(), v => Math.round(Math.max(-1, Math.min(1, v)) * 32767))).setNormalized(true) }
  await doc.transform(dedup(), prune({ keepLeaves: true })); console.log(sex, JSON.stringify(info)); await save(doc, `motions_${sex}.glb`)
}
const G = { gait: true }
const jobs = { m: () => motions('m', [['idle', 'm_idle_neutral_02', { trim: 12 }], ['look', 'm_idle_look_around_01'], ['fidget', 'm_idle_stretch_arms_01'], ['fidget2', 'm_idle_scratch_head_01'], ['stroll', 'm_walk_stroll_01', G], ['walk', 'm_walk_neutral_02', G], ['jog', 'm_run_neutral', G], ['run', 'm_run_fast_01', G], ['jump', 'JUMP'], ['talk', 'm_gestic_talk_neutral_01', { trim: 14 }], ['talk2', 'm_gestic_talk_relaxed_01', { trim: 14 }], ['listen', 'm_gestic_listen_neutral_01', { trim: 14 }], ['phone', 'm_cell_phone_talk_01', { trim: 14 }], ['text', 'm_cell_phone_textmessage', { trim: 12, from: 6 }], ['wave', 'm_wave_01'], ['photo', 'm_take_picture'], ['dance', 'm_dancing_cool', { trim: 14 }], ['laugh', 'm_gestic_laugh_low'], ['sit', 'm_sit_chair_idle_neutral_01', { trim: 8 }]]),
  f: () => motions('f', [['idle', 'f_idle_neutral_02', { trim: 10 }], ['look', 'f_idle_look_around_01'], ['fidget', 'f_idle_touch_hair_01'], ['fidget2', 'f_idle_look_around_01'], ['stroll', 'f_walk_stroll_01', G], ['walk', 'f_walk_neutral_02', G], ['jog', 'f_run_neutral', G], ['run', 'f_run_fast_01', G], ['jump', 'JUMP'], ['talk', 'f_gestic_talk_neutral_01', { trim: 14 }], ['talk2', 'f_gestic_talk_relaxed_01', { trim: 14 }], ['listen', 'f_gestic_listen_neutral_01', { trim: 14 }], ['phone', 'f_cell_phone_talk_01', { trim: 14 }], ['text', 'f_cell_phone_textmessage', { trim: 12, from: 4 }], ['wave', 'f_wave_01'], ['photo', 'f_take_picture'], ['dance', 'f_dancing_cool', { trim: 14 }], ['laugh', 'f_gestic_laugh_low']]) }
const only = process.argv[4]; for (const k of ['m', 'f']) if (!only || only === 'motions') await jobs[k](); if (!only || only === 'people') for (const [id, p] of Object.entries(people)) await person(id, p)
