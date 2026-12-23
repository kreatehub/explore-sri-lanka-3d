import type { Origin } from '../geo'
/** Tile container: gzip( u32 jsonLength | json | aligned typed arrays ). Written by pipeline/build_city.py */
export type Arr = Int32Array | Uint32Array | Float32Array
export interface Packed<M> { meta: M; arrays: Record<string, Arr> }

export type BuildingRow = [kind: string, height: number, base: number, floors: number, heightSource: 0 | 1 | 2 | 3, roof: 0 | 1 | 2, seed: number,
  obb: [number, number, number, number, number], rings: number[], ground: number, open: 0 | 1, name: string | 0,
  /** 0xrrggbb from the map or a photo, or -1 */ wall: number, /** from the map or satellite, or -1 */ roofColour: number, tiled: 0 | 1, /** x, z of mapped shops along the walls */ shops: number[], look: Look | 0]
export interface Look { up?: string; ground?: string; trim?: string; bands?: string[]; photo?: string; credit?: string; note?: string }
export interface TileMeta {
  i: number; j: number
  groups: [string, number, number][]
  buildings: BuildingRow[]
  signs: [x: number, y: number, z: number, nx: number, nz: number, w: number, text: string, cat: string, h: number][]
  stops: [number, number, number, number, string][]
  streets: [string, number[]][]
  walls: number[][]
}
export interface Footprint { ring: [number, number][]; holes: [number, number][][]; obb: [number, number, number, number, number] }
export interface Landmark {
  id: string; name: string; local_name: string; city_id: string; category: string; latitude: number; longitude: number
  description: string; history: string; accuracy_status: string; model_note: string; source: string; model: string | null
  height_m?: number; radius: number; x: number; y: number; z: number; footprints: Record<string, Footprint>
  image_url?: string; image_credit?: string
}
export interface CityManifest {
  id: string; origin: Origin; x0: number; z0: number; tile: number; cell: number; nx: number; nz: number; release: string
  bbox: [number, number, number, number]
  stats: { total: number; osm: number; ml: number; h_mapped: number; h_floors: number; h_sat: number; h_est: number; gone: number; capped: number; height_year: number; roof_sat: number; roof_mapped: number; wall_mapped: number; looks: number; type_mapped: number; type_business: number; type_none: number; shopfronts: number; roads: number; roads_fitted: number; roads_width_mapped: number; trees_mapped: number; trees_canopy: number }
  decks: { w: number; n: string | null; p: [x: number, z: number, y: number, clearance: number, pier: number][] }[]
  landmarks: Landmark[]
}

export async function unpack<M>(res: Response): Promise<Packed<M>> {
  let buf = await res.arrayBuffer()
  const head = new Uint8Array(buf, 0, 2)
  if (head[0] === 0x1f && head[1] === 0x8b)
    buf = await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
  const n = new DataView(buf).getUint32(0, true)
  const meta = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n)))
  const arrays: Record<string, Arr> = {}
  for (const [k, [type, off, len]] of Object.entries(meta.arrays as Record<string, [string, number, number]>)) {
    const C = type === '<f4' ? Float32Array : type === '<u4' ? Uint32Array : Int32Array
    arrays[k] = new C(buf, 4 + n + off, len)
  }
  return { meta, arrays }
}
