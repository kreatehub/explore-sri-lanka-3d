import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import type { Level } from '../src/engine/lantern/LanternGame'
import { nextLevel, unlocked } from '../src/ui/Lantern'
const read = (f: string) => JSON.parse(readFileSync(`public/world/colombo/${f}`, 'utf8')), levels = read('lantern.json') as Level[], city = read('city.json')
describe('Lights of Colombo levels', () => {
  it('has one level for every landmark', () => expect(levels.map(l => l.id).sort()).toEqual(city.landmarks.map((l: { id: string }) => l.id).sort()))
  it('keeps every point inside the mapped area', () => { for (const l of levels) for (const [x, z] of [...l.route, ...l.lanterns, ...l.people]) { expect(x).toBeGreaterThan(city.x0); expect(x).toBeLessThan(city.x0 + city.nx * city.tile); expect(z).toBeGreaterThan(city.z0); expect(z).toBeLessThan(city.z0 + city.nz * city.tile) } })
  it('has more people than it asks for', () => { for (const l of levels) expect(l.people.length).toBeGreaterThan(l.need) })
  it('unlocks one level at a time', () => { const t = { stars: { [levels[0].id]: 1 }, best: {} }; expect(levels.map((_, i) => unlocked(levels, t, i)).filter(Boolean)).toHaveLength(2); expect(nextLevel(levels, t)).toBe(levels[1]) })
})
