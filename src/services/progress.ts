import { DAY, NIGHT, SEASONS, type SeasonId } from '../engine/season/season'
import PEOPLE from '../../pipeline/people.json'
import { DEFAULTS, type Settings } from '../engine/settings'
export interface Spot { id: string; label: string; x: number; z: number; yaw: number }
export interface Progress { last_city: string | null; last_location: { x: number; z: number; yaw: number } | null; saved_locations: Spot[]; visited: string[] }
const get = <T,>(k: string, d: T): T => { try { const v = localStorage.getItem(k); return v ? { ...d, ...JSON.parse(v) } : d } catch { return d } }
const set = (k: string, v: unknown) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch { /* private mode: play on without saving */ } }
/** same shape as the user_progress table, kept on this device until accounts are added */
export const loadProgress = () => get<Progress>('esl3d.progress', { last_city: null, last_location: null, saved_locations: [], visited: [] })
export const saveProgress = (p: Progress) => set('esl3d.progress', p)
export interface Trophies { stars: Record<string, number>; best: Record<string, number> }
export const loadTrophies = () => get<Trophies>('esl3d.lantern', { stars: {}, best: {} })
export const award = (t: Trophies, id: string, stars: number, score: number): Trophies => { const n = { stars: { ...t.stars, [id]: Math.max(stars, t.stars[id] ?? 0) }, best: { ...t.best, [id]: Math.max(score, t.best[id] ?? 0) } }; set('esl3d.lantern', n); return n }
/** a shared link can choose the mood: ?season=christmas&time=night */
const link = (): Partial<Settings> => { try { const q = new URLSearchParams(location.search), s = q.get('season'), t = q.get('time'); return { ...(SEASONS.some(k => k.id === s) ? { season: s as SeasonId, hour: NIGHT } : {}), ...(t === 'day' ? { hour: DAY } : t === 'night' ? { hour: NIGHT } : {}) } } catch { return {} } }
export const loadSettings = (): Settings => { const s = { ...get<Settings>('esl3d.settings', DEFAULTS), ...link() }; return { ...s, person: s.person in PEOPLE ? s.person : DEFAULTS.person } }
export const saveSettings = (s: Settings) => { set('esl3d.settings', s); try { if (location.search) history.replaceState(null, '', location.pathname + location.hash) } catch { /* sandboxed page */ } }
