/**
 * Bank 3.1 (beställning omgång 2, C1): testmotorn väljer ur
 * TRANINGSVERSION, klassiska test står kvar på bank_version 3.
 * Matrisparti 04 (docs/fragebank/matris-2026-11-19.md): frågorna med
 * fran_version 5, valbara sedan TRANINGSVERSION 5.
 * Matrisparti 05 (docs/fragebank/matris-2026-11-19-omg2.md): frågorna med
 * fran_version 6 blir valbara när scripts/befordra-matris-parti-05.mjs
 * --sla-pa höjer TRANINGSVERSION till 6.
 * Matrisparti 06 (docs/fragebank/matris-2026-11-19-omg3.md): frågorna med
 * fran_version 7 blir valbara när scripts/befordra-matris-parti-06.mjs
 * --sla-pa höjer TRANINGSVERSION till 7.
 * Version 8 (docs/design/testtyper-lyft-2026-12-30/matriser): 840 nya, 439 ur bruk.
 */
import { describe, expect, it } from 'vitest'
import { BANK_VERSION, TRANINGSVERSION, poolFor, valbarI, ALLA_MATRISFRAGOR } from '@/lib/logicTestV7/selectQuestions.v7'
import { TRANINGSBANK, arValbarTraningsfraga, hittaTraningsfraga } from '../bank.server'

// TRANINGSVERSION är en literal (5 före --sla-pa), så den läses som number här.
const TV: number = TRANINGSVERSION
const franVersion = (q: unknown) => (q as { fran_version?: number }).fran_version

describe('träningsversionen', () => {
  it('klassiska test står på version 4, och version 3 har kvar sina 110 / 95 / 95', () => {
    expect(BANK_VERSION).toBe(4)
    expect([poolFor('grund', 3).length, poolFor('avancerad', 3).length, poolFor('expert', 3).length]).toEqual([110, 95, 95])
  })

  it('motorn läser version 8: 300 per nivå, de 840 nya och 60 av de äldre', () => {
    expect(TV).toBe(8)
    const nya = TRANINGSBANK.filter((q) => franVersion(q) === 8)
    expect(nya).toHaveLength(840)
    expect(TRANINGSBANK).toHaveLength(900)
    for (const niva of ['grund', 'avancerad', 'expert'] as const) expect(TRANINGSBANK.filter((q) => q.kalla === niva)).toHaveLength(300)
    // Alla 439 som togs ur bruk var valbara i version 7 och finns kvar för gamla sessioner.
    const borta = ALLA_MATRISFRAGOR.filter((q) => valbarI(q, 7) && !valbarI(q, 8))
    expect(borta).toHaveLength(439)
    for (const q of borta) {
      expect(arValbarTraningsfraga(q.id)).toBe(false)
      expect(hittaTraningsfraga(q.id)?.id).toBe(q.id)
    }
  })
})
