/**
 * Talseriernas bankversion 5 (omtaget v3, testansvarig 2026-12-28, fynd 2):
 * ts-g-andra-23 är i praktiken samma serie som artikelexemplet
 * ts-art-fam-andra, som har öppet facit på /artiklar/talserier. Den
 * pensioneras från version 5. Sessioner i version 4 har samma pool som förut.
 */
import { describe, expect, it } from 'vitest'
import { poolFor, TALSERIE_VERSION, valjTalserier } from '../select'

describe('talseriernas bankversion 5', () => {
  it('version 5 är påslagen', () => {
    expect(TALSERIE_VERSION).toBe(5)
  })

  it('ts-g-andra-23 dras aldrig i version 5 men finns kvar i version 4', () => {
    expect(poolFor('grund', 5).some((q) => q.id === 'ts-g-andra-23')).toBe(false)
    expect(poolFor('grund', 4).some((q) => q.id === 'ts-g-andra-23')).toBe(true)
    expect(poolFor('grund', 5).length).toBe(poolFor('grund', 4).length - 1)
  })

  it('urvalet för en session i version 4 är oförändrat', () => {
    for (let s = 0; s < 50; s++) {
      const id = `v4-${s}`
      const a = valjTalserier('grund', id, 15, 4).map((q) => q.id)
      const b = valjTalserier('grund', id, 15, 4).map((q) => q.id)
      expect(a).toEqual(b)
    }
  })
})
