import { NIGHT, seasonOn, type SeasonId } from './season/season'
import type { PersonId } from './people/library'
import type { Effects } from './render/Post'
export type QualityName = 'low' | 'medium' | 'high'
export interface Quality { radius: number; shadow: number; dpr: number; tex: number; aniso: number; grass: number; antialias: boolean; leafNear: number; people: number; /** walkers on the streets, how far they reach, and how many different ones */ walkers: [number, number, number]; fx: Effects | null }
export const QUALITY: Record<QualityName, Quality> = {
  low: { radius: 170, shadow: 1024, dpr: 1, tex: 256, aniso: 2, grass: 0, antialias: false, leafNear: 0, people: 7, walkers: [30, 75, 6], fx: { samples: 0, ao: false, mirror: false, rays: false, mips: 4 } },
  medium: { radius: 340, shadow: 2048, dpr: 1.5, tex: 512, aniso: 8, grass: 10, antialias: true, leafNear: 40, people: 18, walkers: [80, 105, 9], fx: { samples: 4, ao: true, mirror: true, rays: true, mips: 5 } },
  high: { radius: 640, shadow: 4096, dpr: 2, tex: 512, aniso: 16, grass: 22, antialias: true, leafNear: 130, people: 28, walkers: [150, 130, 11], fx: { samples: 4, ao: true, mirror: true, rays: true, mips: 6 } },
}
export type Weather = 'clear' | 'cloudy' | 'rain' | 'haze'
export interface Settings { quality: QualityName; hour: number; cycle: boolean; weather: Weather; sound: boolean; volume: number; sensitivity: number; invertY: boolean; fov: number; person: PersonId; people: boolean; season: SeasonId | 'auto' }
export const DEFAULTS: Settings = {
  quality: typeof matchMedia !== 'undefined' && matchMedia('(pointer: coarse)').matches ? 'low' : 'medium', season: 'auto', hour: seasonOn(new Date()) === 'everyday' ? 16.2 : NIGHT, cycle: false, weather: 'clear', sound: true, volume: .6, sensitivity: 1, invertY: false, fov: 62, person: 'denim', people: true,
}
