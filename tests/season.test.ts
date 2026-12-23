import { describe, expect, it } from 'vitest'
import { DAY, isNight, NIGHT, seasonOn } from '../src/engine/season/season'
describe('seasons', () => {
  it('follows the calendar', () => { expect(seasonOn(new Date(2026, 11, 23))).toBe('christmas'); expect(seasonOn(new Date(2027, 4, 20))).toBe('vesak'); expect(seasonOn(new Date(2027, 0, 5))).toBe('everyday') })
  it('knows day from night', () => { expect(isNight(NIGHT)).toBe(true); expect(isNight(DAY)).toBe(false) })
})
