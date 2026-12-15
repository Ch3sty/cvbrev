/**
 * Valideringen av det genererade innehållet
 * (docs/plan-personlighet-resultat-2026-12.md avsnitt 5).
 */
import { describe, expect, it } from 'vitest'
import {
  ANDRA_SIDAN_SOM_DE_FLESTA,
  DELAR,
  DEL_SVARREDO_FRASER,
  DRAG_FRASER,
  FARGER,
  FRAGOR,
  MITTEMELLAN,
  NIVAER,
  SKILJER_KORT,
  TVA_FARGER,
  YRKESOMRADEN,
} from '../innehall'
import { ALLA_DELAR } from '../norm'
import { ALLA_FAKTORER, NIVAER5 } from '../typer'

function strangar(v: unknown, ut: string[] = [], utan: ReadonlySet<string> = new Set()): string[] {
  if (typeof v === 'string') ut.push(v)
  else if (Array.isArray(v)) v.forEach((x) => strangar(x, ut, utan))
  else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) if (!utan.has(k)) strangar(x, ut, utan)
  return ut
}

const ANVANDARTEXT = [
  NIVAER,
  ANDRA_SIDAN_SOM_DE_FLESTA,
  FRAGOR,
  FARGER,
  MITTEMELLAN,
  TVA_FARGER,
  DELAR,
  SKILJER_KORT,
  DRAG_FRASER,
  DEL_SVARREDO_FRASER,
  YRKESOMRADEN,
]
// Id och källa är inte användartext i löptext.
const alla = strangar(ANVANDARTEXT, [], new Set(['id', 'kalla', 'styrka', 'faktor', 'niva', 'del']))

describe('innehållet', () => {
  it('alla nycklar finns', () => {
    for (const f of ALLA_FAKTORER) {
      for (const n of NIVAER5) expect(NIVAER[f].nivaer[n].rubrik).toBeTruthy()
      for (const s of ['mindre', 'somDeFlesta', 'mer'] as const) {
        expect(NIVAER[f].troligen[s].rad).toBeTruthy()
        expect(FRAGOR.drag[f][s]).toHaveLength(2)
      }
      expect(DRAG_FRASER[f].svarRedoFras).toBeTruthy()
    }
    for (const d of ALLA_DELAR) expect(DELAR[d]?.namn).toBeTruthy()
    for (const f of ['rod', 'gul', 'gron', 'bla'] as const) {
      expect(FARGER[f].typnamn).toBeTruthy()
      expect(Object.keys(TVA_FARGER[f] ?? {})).toHaveLength(2)
    }
    for (const o of YRKESOMRADEN) {
      expect(o.krav.length).toBeGreaterThan(0)
      expect(o.krav.length).toBeLessThanOrEqual(3)
      for (const d of o.delkrav) expect(ALLA_DELAR).toContain(d.del)
    }
  })

  it('inga tomma strängar och inget tankstreck', () => {
    expect(alla.length).toBeGreaterThan(300)
    for (const s of alla) {
      expect(s.trim()).not.toBe('')
      expect(s).not.toContain('—')
    }
  })

  it('inget "passar", inget "Lås upp", inga tal om personen', () => {
    for (const s of alla) {
      expect(s).not.toMatch(/passar/i)
      expect(s).not.toMatch(/lås upp/i)
      expect(s).not.toMatch(/\d|%|av 100/)
    }
  })

  it('inget "kommer att" i frågor och läsningar', () => {
    for (const s of strangar([FRAGOR, NIVAER])) expect(s).not.toMatch(/kommer att/i)
  })

  it('färg och djur säger aldrig noggrann, strukturerad, pålitlig, stabil, lojal, flitig, detaljorienterad eller klok', () => {
    for (const s of strangar([FARGER, MITTEMELLAN, TVA_FARGER])) {
      expect(s).not.toMatch(/noggrann|strukturerad|pålitlig|stabil|lojal|flitig|detaljorienterad|klok/i)
    }
  })

  it('delnamnen krockar inte med polorden (c6 och a2)', () => {
    expect(DELAR.c6_cautiousness.namn).not.toMatch(/eftertänksam/i)
    expect(DELAR.a2_morality.namn).not.toMatch(/^rak/i)
  })
})
