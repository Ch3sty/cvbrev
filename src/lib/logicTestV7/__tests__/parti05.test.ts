/**
 * Matrislogik parti 05 (docs/fragebank/matris-2026-11-19-omg2.md): kandidaterna
 * ligger i kandidater/ med fran_version 6 och är inte valbara förrän
 * scripts/befordra-matris-parti-05.mjs har körts efter granskningen.
 * Filen läses med fs, aldrig import (kandidater.test.ts).
 */
import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { ALLA_MATRISFRAGOR, BANK_VERSION, TRANINGSVERSION, valbarI } from '../selectQuestions.v7'

type K = { id: string; fran_version?: number; family?: string }
const KANDIDATER = JSON.parse(
  readFileSync('src/lib/logicTestV7/kandidater/matris-parti-05.v7.json', 'utf8')
) as K[]

describe('parti 05', () => {
  it('kandidaterna efter granskning: fran_version 6 och unika id', () => {
    expect(KANDIDATER).toHaveLength(57)
    expect(new Set(KANDIDATER.map((q) => q.id)).size).toBe(57)
    for (const q of KANDIDATER) {
      expect(q.id).toMatch(/^v7[gae]-b6-/)
      expect(q.fran_version).toBe(6)
    }
  })

  it('valbara först i version 6, aldrig i dagens versioner', () => {
    for (const q of KANDIDATER) {
      expect(valbarI(q, BANK_VERSION)).toBe(false)
      expect(valbarI(q, 6)).toBe(true)
    }
    if (TRANINGSVERSION < 6) for (const q of KANDIDATER) expect(valbarI(q, TRANINGSVERSION)).toBe(false)
  })

  it('inget id krockar med bankerna, utom de som befordrats oförändrade', () => {
    const bank = new Map(ALLA_MATRISFRAGOR.map((q) => [q.id, q]))
    for (const q of KANDIDATER) {
      const b = bank.get(q.id)
      // Version 8 tar de flesta ur bruk: bara det fältet får skilja.
      if (b) expect({ ...b, pensionerad_fran: undefined }).toEqual({ ...q, pensionerad_fran: undefined })
    }
  })
})
