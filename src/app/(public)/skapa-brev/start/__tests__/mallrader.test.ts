/**
 * Startflödets mallrader. F2 i klicktestet 2026-11-22 krävde att raderna
 * säger en sak. Sedan ägarens beslut 2026-12-14 är regeln: ett brev per
 * konto laddas ner gratis i gratismallarna, fler ingår i Premium.
 */
import { describe, it, expect } from 'vitest'
import { startMallRad, startValjareRad } from '../mallrader'
import { mallarKatalog } from '@/components/brev3/mallar/filter'
import { BREV_GRATIS_NAMN, BREV_PREMIUM_ANTAL } from '@/components/publikt/brevmallar'
import { paketKort } from '@/lib/plans/plans'

const PREMIUM = paketKort()

describe('startflödets mallrader', () => {
  it('gratismallarna: gratis att skriva i, ett brev laddas ner gratis', () => {
    expect(startMallRad(true, true, PREMIUM)).toBe(
      `Gratis att skriva och spara brevet i, och ett brev laddar du ner gratis som PDF eller Word. Fler nedladdningar ingår i ${PREMIUM}.`
    )
    expect(startMallRad(true, false, PREMIUM)).toBe(
      `Gratis att skriva och spara brevet i, och ett brev laddar du ner gratis. Fler nedladdningar ingår i ${PREMIUM}.`
    )
  })

  it('premiummallarna ingår i Premium', () => {
    for (const k of mallarKatalog()) {
      const rad = startMallRad(k.niva === 'gratis', k.word, PREMIUM)
      if (k.niva === 'gratis') expect(rad).toContain('ett brev laddar du ner gratis')
      else expect(rad.startsWith('Ingår i')).toBe(true)
    }
  })

  it('väljarens rad säger regeln en gång', () => {
    const rad = startValjareRad(BREV_GRATIS_NAMN, BREV_PREMIUM_ANTAL, PREMIUM)
    expect(rad).toBe(
      `${BREV_GRATIS_NAMN} är gratis att skriva och spara brev i, och ett brev per konto laddar du ner gratis i dem. De övriga ${BREV_PREMIUM_ANTAL} ingår i ${PREMIUM}, och du provar dem med ditt eget brev.`
    )
  })
})
