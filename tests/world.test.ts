import { readFileSync, readdirSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { toGeo, toLocal } from '../src/engine/geo'
import { CollisionSet } from '../src/engine/world/collision'
import { PlayerController, RUN, WALK } from '../src/engine/player/PlayerController'
import type { WorldQuery } from '../src/engine/world/World'
import { buildTile } from '../src/engine/world/tile.worker'
import { mergeCities, mergeLandmarks } from '../src/services/catalog'
import PEOPLE from '../pipeline/people.json'
import { unpack, type TileMeta, type CityManifest, type Landmark } from '../src/engine/world/format'

const dir = 'public/world/colombo/', m: CityManifest = JSON.parse(readFileSync(dir + 'city.json', 'utf8')), load = (f: string) => buildTile(new Response(readFileSync(dir + f)), 0, 0)
/** flat test world with optional water beyond x = 10 */
const flat = (c = new CollisionSet(), water = false): WorldQuery => ({ groundAt: x => water && x > 10 ? null : { y: 0, cls: 'road' }, resolve: (p, r, a, b) => c.resolve(p, r, a, b), cast: (...a) => c.cast(...a) })
const run = (p: PlayerController, s: number, i: Partial<{ x: number; y: number; run: boolean; jump: boolean }>, yaw = Math.PI / 2) => { for (let k = 0; k < s * 60; k++) p.step(1 / 60, { x: 0, y: 0, run: false, jump: false, ...i, ...(k ? { jump: false } : {}) }, yaw) }

describe('geography', () => {
  it('round-trips coordinates to better than a centimetre', () => { const p = toLocal(m.origin, 79.8583, 6.927), g = toGeo(m.origin, p.x, p.z); expect(Math.abs(g.lat - 6.927) + Math.abs(g.lon - 79.8583)).toBeLessThan(1e-8) })
  it('puts Lotus Tower on its published coordinates', () => { const l = m.landmarks.find(q => q.id === 'lotus-tower')!; const d = Math.hypot((l.latitude - 6.9270) * 110600, (l.longitude - 79.8583) * 110500); expect(d).toBeLessThan(40); expect(l.height_m).toBe(356) })
  it('has every tile in the grid', () => expect(readdirSync(dir).filter(f => f.startsWith('t_')).length).toBe(m.nx * m.nz))
})
describe('player', () => {
  it('walks and runs at the intended speeds', () => { const p = new PlayerController(flat()); run(p, 3, { y: 1 }); expect(p.speed).toBeCloseTo(WALK, 1); run(p, 3, { y: 1, run: true }); expect(p.speed).toBeCloseTo(RUN, 1) })
  it('cannot run through a wall, at any angle', () => { for (const yaw of [Math.PI / 2, 1.2, 1.9]) { const c = new CollisionSet(); c.edge(5, -50, 5, 50, -1, 6); const p = new PlayerController(flat(c)); run(p, 5, { y: 1, run: true }, yaw); expect(p.x).toBeLessThan(5) } })
  it('stops at the water', () => { const p = new PlayerController(flat(undefined, true)); run(p, 5, { y: 1, run: true }); expect(p.x).toBeLessThanOrEqual(10) })
  it('jumps and lands', () => { const p = new PlayerController(flat()); let top = 0; for (let k = 0; k < 90; k++) { p.step(1 / 60, { x: 0, y: 0, run: false, jump: k === 0 }, 0); top = Math.max(top, p.y) } expect(top).toBeGreaterThan(.6); expect(top).toBeLessThan(1); expect(p.grounded).toBe(true); expect(p.y).toBeCloseTo(0, 3) })
})
describe('tiles', () => {
  it('decodes and meshes real tiles without bad numbers', async () => {
    for (const f of ['t_7_5.bin', 't_4_4.bin', 't_9_10.bin', 't_1_5.bin']) { const t = await load(f); for (const a of [t.ground.pos, t.buildings.pos, t.buildings.nor, t.skirt.pos, t.quads.pos]) expect(a.every(Number.isFinite)).toBe(true); expect(t.ground.idx.every(i => i < t.ground.pos.length / 3)).toBe(true); expect(t.buildings.idx.every(i => i < t.buildings.pos.length / 3)).toBe(true) }
  })
  it('keeps building walls facing outwards', async () => { // sample points just outside a wall must be further from the footprint centre on convex buildings
    const t = await load('t_7_5.bin'), b = t.meta.buildings; expect(b.length).toBeGreaterThan(20); let off = 0, good = 0, all = 0
    for (const q of b) { const n = q[8][0]; if (n === 4) { const P = Array.from({ length: 4 }, (_, k) => [t.rings[(off + k) * 2], t.rings[(off + k) * 2 + 1]]), cx = P.reduce((a, p) => a + p[0], 0) / 4, cz = P.reduce((a, p) => a + p[1], 0) / 4; P.forEach((p, k) => { const e = P[(k + 1) % 4], nx = e[1] - p[1], nz = -(e[0] - p[0]); all++; if (nx * ((p[0] + e[0]) / 2 - cx) + nz * ((p[1] + e[1]) / 2 - cz) > 0) good++ }) } off += q[8].reduce((a, c) => a + c, 0) }
    expect(good / all).toBeGreaterThan(.98)
  })
})
describe('accuracy', () => {
  it('takes at least 90% of building heights from a measurement or the map', () => { const s = m.stats; expect((s.h_sat + s.h_mapped + s.h_floors) / s.total).toBeGreaterThan(.9) })
  it('contains no invented street furniture', async () => { const t = await unpack<TileMeta>(new Response(readFileSync(dir + 't_7_5.bin'))); for (const k of ['lamps', 'poles', 'tuk', 'wires']) expect(t.arrays[k]?.length ?? 0).toBe(0) })
})
describe('people', () => {
  const glb = (f: string) => { const b = readFileSync(`public/people/${f}.glb`), n = b.readUInt32LE(12); return { j: JSON.parse(b.subarray(20, 20 + n).toString()), bin: b.subarray(28 + n) } }
  it('has a model for everyone, on the skeleton the motions use', () => { for (const [id, p] of Object.entries(PEOPLE)) { const bones = new Set(glb(id).j.nodes.map((n: { name: string }) => n.name)), mo = glb(`motions_${p.sex}`).j; const used = new Set<string>(mo.animations.flatMap((a: { channels: { target: { node: number } }[] }) => a.channels.map(c => mo.nodes[c.target.node].name))); for (const b of used) expect(bones.has(b), `${id} ${b}`).toBe(true) } })
  it('has gaits that match how fast the player moves', () => { for (const s of ['m', 'f']) { const i = glb(`motions_${s}`).j.scenes[0].extras.info, v = (g: string) => i[g].stride / i[g].len; expect(v('walk')).toBeGreaterThan(1.2); expect(v('walk')).toBeLessThan(WALK * 1.1); expect(v('run')).toBeGreaterThan(RUN * .95); expect(i.jump.on).toBeGreaterThan(i.jump.off) } })
})
describe('catalog', () => {
  it('merges database text but never moves a landmark', () => { const l = [{ id: 'a', description: 'old', latitude: 1, longitude: 2 } as Landmark]; mergeLandmarks(l, [{ id: 'a', description: 'new', latitude: 9 }]); expect(l[0]).toMatchObject({ description: 'new', latitude: 1 }) })
  it('falls back to bundled cities', () => expect(mergeCities(null)).toHaveLength(6))
})
