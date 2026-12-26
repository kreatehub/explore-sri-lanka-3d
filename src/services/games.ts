import { useEffect, useState } from 'react'
import type { GameId } from '../engine/games/info'
import type { Level } from '../engine/games/Round'
import type { SeasonId } from '../engine/season/season'
import { DAY, NIGHT } from '../engine/season/season'
import type { Settings } from '../engine/settings'
import type { Trophies } from './progress'
export type Sets = Partial<Record<GameId, Level[]>>
/** one chosen game: which, where, and by day or by night */
export interface Pick { game: GameId; place: string; night: boolean }
/** every game in the city. Lights of Colombo is about a power cut, so it only happens at night */
export const GAMES: { id: GameId; season: SeasonId; when: string; day: boolean; night: boolean; first: 'day' | 'night' }[] = [
  { id: 'santa', season: 'christmas', when: 'Christmas', day: true, night: true, first: 'night' }, { id: 'taxi', season: 'everyday', when: 'Everyday', day: true, night: true, first: 'day' },
  { id: 'dansala', season: 'vesak', when: 'Vesak', day: true, night: true, first: 'night' }, { id: 'poya', season: 'poya', when: 'Poya', day: true, night: true, first: 'night' }, { id: 'lantern', season: 'everyday', when: 'Everyday', day: false, night: true, first: 'night' },
]
export const gameOf = (id: GameId) => GAMES.find(g => g.id === id)!
/** the season and hour a game is played in */
export const moodFor = (s: Settings, p: Pick): Settings => ({ ...s, season: gameOf(p.game).season, hour: p.night ? NIGHT : DAY, cycle: false })
/** a place not finished yet, so the quick Play button keeps bringing new ones; nothing is ever locked */
export const freshPlace = (ls: Level[], t: Trophies) => ls.find(l => !t.stars[l.id]) ?? ls[0]
const get = <T,>(u: string, d: T) => fetch(u).then(r => r.ok ? r.json() as Promise<T> : d).catch(() => d), cache = new Map<string, Promise<Sets>>()
export function loadGames(base: string, city: string): Promise<Sets> {
  const k = base + city, was = cache.get(k); if (was) return was
  const p = Promise.all([get<Level[]>(`${base}world/${city}/lantern.json`, []), get<Sets>(`${base}world/${city}/games.json`, {})]).then(([lantern, more]) => { const all: Sets = { ...more, lantern }; for (const [id, v] of Object.entries(all)) for (const l of v) l.game = id as GameId; if (!lantern.length || !more.santa) cache.delete(k); return all }); cache.set(k, p); return p
}
export function useGames(base: string, city: string) { const [s, set] = useState<Sets>({}); useEffect(() => { let off = false; void loadGames(base, city).then(q => { if (!off) set(q) }); return () => { off = true } }, [base, city]); return s }
