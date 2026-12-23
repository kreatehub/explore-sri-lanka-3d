import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { gameFor, info, type GameId } from '../src/engine/games/info'
import type { SantaLevel, TaxiLevel } from '../src/engine/games/Rides'
import type { DansalaLevel } from '../src/engine/games/Dansala'
import type { TempleLevel } from '../src/engine/games/Temple'
const G = JSON.parse(readFileSync('public/world/colombo/games.json', 'utf8')) as { santa: SantaLevel[]; taxi: TaxiLevel[]; poya: TempleLevel[]; dansala: DansalaLevel[] }
const D = (a: readonly number[], b: readonly number[]) => Math.hypot(a[0] - b[0], a[1] - b[1])
describe('season games', () => {
  it('gives every season and time of day its own game', () => { expect(['christmas', 'vesak', 'poya', 'everyday'].map(s => gameFor(s as 'christmas', 21))).toEqual(['santa', 'dansala', 'poya', 'lantern']); expect(['christmas', 'vesak', 'poya', 'everyday'].map(s => gameFor(s as 'christmas', 10.5))).toEqual(['santa', 'dansala', 'poya', 'taxi']) })
  it('has different names, and texts for day and night', () => { const ids: GameId[] = ['santa', 'dansala', 'poya', 'taxi', 'lantern']; expect(new Set(ids.map(i => info(i, true).title)).size).toBe(5); for (const i of ['santa', 'dansala', 'poya'] as const) expect(info(i, true).about).not.toBe(info(i, false).about) })
  it('has six levels each with unique ids', () => { const all = Object.values(G).flat(); expect(all).toHaveLength(24); expect(new Set(all.map(l => l.id)).size).toBe(24) })
  it('leaves enough homes and time for the gift run', () => { for (const l of G.santa) { expect(l.doors.length).toBe(l.kerbs.length); expect(l.need).toBeLessThan(l.doors.length); expect(l.limit).toBeGreaterThan(l.length / 8) } })
  it('joins each taxi leg to the next', () => { for (const l of G.taxi) { expect(l.legs).toHaveLength(l.need * 2); l.legs.forEach((g, i) => { expect(!!g.to).toBe(i % 2 === 1); if (i) expect(D(l.legs[i - 1].path.at(-1)!, g.path[0])).toBeLessThan(90) }) } })
  it('puts a tree near the end of every temple walk, with flowers to spare', () => { for (const l of G.poya) { expect(D(l.tree, l.route.at(-1)!)).toBeLessThan(95); expect(l.flowers.length).toBeGreaterThan(l.need) } })
  it('has a settled place for every dansala', () => { for (const l of G.dansala) { expect(l.site).toHaveLength(3); expect(D(l.site, l.route.at(-1)!)).toBeLessThan(100) } })
})
