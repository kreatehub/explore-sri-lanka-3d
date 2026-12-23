export type SeasonId = 'everyday' | 'christmas' | 'vesak' | 'poya'
export const SEASONS: { id: SeasonId; name: string; greet: string; about: string }[] = [
  { id: 'christmas', name: 'Christmas', greet: 'Merry Christmas from Colombo', about: 'Lights over the streets, tall trees, Santa hats and carols.' },
  { id: 'vesak', name: 'Vesak', greet: 'Vesak greetings from Colombo', about: 'Paper lanterns, Buddhist flags, a glowing pandal and lights on Beira Lake.' },
  { id: 'poya', name: 'Poya', greet: 'Poya night in Colombo', about: 'A quiet full moon night with clay oil lamps.' },
  { id: 'everyday', name: 'Everyday', greet: 'Greetings from Colombo', about: 'The city with nothing added.' },
]
/** Christmas all December, Vesak around the full moon of 20 May 2027, otherwise the plain city */
export function seasonOn(d: Date): SeasonId { const m = d.getMonth(), y = d.getFullYear(), k = d.getDate(); return m === 11 ? 'christmas' : y === 2027 && m === 4 && k >= 14 && k <= 26 ? 'vesak' : 'everyday' }
export const resolve = (s: SeasonId | 'auto') => s === 'auto' ? seasonOn(new Date()) : s
export const seasonInfo = (s: SeasonId) => SEASONS.find(q => q.id === s)!
export const DAY = 10.5, NIGHT = 20.6
export const isNight = (h: number) => h >= 18.6 || h < 5.6
