/**
 * Snabbtestets delresultat för inloggade (P6): räknas ur de 20 första
 * påståendena i version 2 mot provnormen, som snabbtestet. Inga tal ut.
 */
import { describe, expect, it } from 'vitest'
import { delresultat, provSvarUrSession } from '../delresultat'
import { priorNorm } from '../norm'
import { SMAKPROV_PASTAENDEN } from '../smakprov-pastaenden'

const alla = (v: number) => SMAKPROV_PASTAENDEN.map((p) => ({ questionId: p.id, value: v }))

describe('provSvarUrSession', () => {
  it('kräver alla 20 provpåståenden och hoppar över de 30 andra', () => {
    expect(provSvarUrSession([...alla(4), { questionId: 'g-01', value: 5 }])).toHaveLength(20)
    expect(provSvarUrSession(alla(4).slice(1))).toBeNull()
    expect(provSvarUrSession(null)).toBeNull()
  })
})

describe('delresultat', () => {
  it('rubrik med troligen, de som sticker ut och färgen, inga tal', () => {
    const svar = provSvarUrSession(SMAKPROV_PASTAENDEN.map((p, i) => ({ questionId: p.id, value: (i % 5) + 1 })))!
    const d = delresultat(svar, priorNorm('prov'))
    expect(d.rubrik).toMatch(/^Troligen /)
    expect(['rod', 'gul', 'gron', 'bla', 'mittemellan']).toContain(d.farg)
    expect(JSON.stringify(d)).not.toMatch(/\d/)
    for (const s of d.stickerUt) expect(s.nivaOrd).toMatch(/^Troligen /)
  })
})
