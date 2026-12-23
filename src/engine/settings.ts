import { NIGHT, seasonOn, type SeasonId } from './season/season'
import type { PersonId } from './people/library'
export type QualityName = 'low' | 'medium' | 'high'
export interface Quality { radius: number; shadow: number; dpr: number; tex: number; aniso: number; grass: number; antialias: boolean; leafNear: number; people: number }
export const QUALITY: Record<QualityName, Quality> = {
  low: { radius: 170, shadow: 0, dpr: 1, tex: 256, aniso: 2, grass: 0, antialias: false, leafNear: 0, people: 7 },
  medium: { radius: 340, shadow: 2048, dpr: 1.5, tex: 512, aniso: 8, grass: 10, antialias: true, leafNear: 40, people: 18 },
  high: { radius: 640, shadow: 4096, dpr: 2, tex: 512, aniso: 16, grass: 22, antialias: true, leafNear: 130, people: 32 },
}
export type Weather = 'clear' | 'cloudy' | 'rain' | 'haze'
export interface Settings { quality: QualityName; hour: number; cycle: boolean; weather: Weather; sound: boolean; volume: number; sensitivity: number; invertY: boolean; fov: number; person: PersonId; people: boolean; season: SeasonId | 'auto' }
export const DEFAULTS: Settings = {
  quality: typeof matchMedia !== 'undefined' && matchMedia('(pointer: coarse)').matches ? 'low' : 'medium', season: 'auto', hour: seasonOn(new Date()) === 'everyday' ? 16.2 : NIGHT, cycle: false, weather: 'clear', sound: true, volume: .6, sensitivity: 1, invertY: false, fov: 62, person: 'denim', people: true,
}
