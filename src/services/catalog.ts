import { CITIES, type City } from '../data/cities'
import type { Landmark } from '../engine/world/format'
/** City and landmark text comes from Supabase when configured, otherwise from the bundled files.
 *  Geometry and positions always come from the validated world build, never from edited text. */
const URL_ = import.meta.env.VITE_SUPABASE_URL as string | undefined, KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined
export const backendConfigured = !!(URL_ && KEY)
async function rows<T>(table: string, query: string): Promise<T[] | null> {
  if (!URL_ || !KEY) return null
  try { const { createClient } = await import('@supabase/supabase-js'); const { data, error } = await createClient(URL_, KEY).from(table).select(query); if (error) throw error; return data as T[] } catch (e) { console.warn(`Supabase ${table} unavailable, using bundled data`, e); return null }
}
export const mergeCities = (r: Partial<City>[] | null) => !r ? CITIES : CITIES.map(c => { const q = r.find(x => x.id === c.id); return q ? { ...c, name: q.name ?? c.name, description: q.description ?? c.description, thumbnail: q.thumbnail || c.thumbnail } : c })
export const loadCities = async () => mergeCities(await rows<Partial<City>>('cities', 'id,name,description,thumbnail,available_status'))
export function mergeLandmarks(base: Landmark[], r: Partial<Landmark>[] | null) { if (r) for (const l of base) { const q = r.find(x => x.id === l.id); if (q) { l.description = q.description ?? l.description; l.image_url = q.image_url ?? l.image_url; l.accuracy_status = q.accuracy_status ?? l.accuracy_status } } return base }
export const enrichLandmarks = async (city: string, base: Landmark[]) => mergeLandmarks(base, (await rows<Partial<Landmark> & { city_id: string }>('landmarks', 'id,city_id,description,image_url,accuracy_status'))?.filter(l => l.city_id === city) ?? null)
