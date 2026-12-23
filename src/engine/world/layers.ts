/** Texture-array layer indices shared by the painters (main thread) and the mesh builder (worker). */
export const GROUND = ['road', 'walk', 'rail', 'sand', 'grass', 'paved', 'urban', 'path', 'pitch', 'bare', 'pool'] as const
export const F = {
  houseWin: 0, houseDoor: 1, plain: 2, shopUp: 3, shutter: 4, balcony: 5, ribbon: 6, curtain: 7, colonialUp: 8, arcade: 9,
  corrugated: 10, publicWin: 11, shopGlass: 12, shopUpB: 13, balconyB: 14, lobby: 15, tiles: 16, sheet: 17, slab: 18, trim: 19,
} as const
export const F_COUNT = 20
