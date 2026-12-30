import { describe, expect, it } from 'vitest'
import { createRequire } from 'node:module'
import path from 'node:path'
import bank from '../bank6.json'
import artikel from '@/lib/artikelfigurer/deduktiv6.json'
import { avkoda, brutna, gar, koda, misstag6, rattKod, storlek } from '../d6/svar'
import { facit6, FRAGOR6, visad6 } from '../d6/till'
import { arBrade, type Fraga6 } from '../d6/typer'
import { bedomDeduktivSvar, genomgaDeduktiv, hittaDeduktivFraga, visaDeduktiv } from '../fragor.server'
import { DEDUKTIV_VERSION, pool6 } from '../select'
import { friaProvet6, nivakoll6, nivatest6, ovningsprov6, pass6 } from '../urval6'

const B = bank as unknown as Fraga6[]
const ART = artikel as unknown as Fraga6[]
const NIVAER = ['grund', 'avancerad', 'expert'] as const
const FRON = Array.from({ length: 60 }, (_, i) => `fro-${i}`)

describe('deduktivt version 6, banken', () => {
  it('är aktiv och har 758 frågor med unika id', () => {
    expect(DEDUKTIV_VERSION).toBe(6)
    expect(NIVAER.map((n) => pool6(n).length)).toEqual([287, 239, 232])
    expect(new Set(B.map((q) => q.id)).size).toBe(758)
  })

  it('sparar varje placering som ett tal och får tillbaka samma placering', () => {
    for (const q of [...B, ...ART]) {
      if (!arBrade(q.sort)) continue
      const kod = rattKod(q.data, q.ratt)
      expect(Number.isSafeInteger(kod), q.id).toBe(true)
      const v = avkoda(q.data, kod)!
      expect(v, q.id).toEqual([q.ratt].flat())
      expect(gar(q.data, v), q.id).toBe(true)
      expect(koda(q.data, v), q.id).toBe(kod)
      const s = storlek(q.data)!
      expect(kod, q.id).toBeLessThan(s.bas ** s.antal)
    }
  })

  it('facit följer alla villkor och inget villkor pekas ut som fel', () => {
    for (const q of [...B, ...ART]) if (arBrade(q.sort) && q.formell) expect(brutna(q.data, q.formell, [q.ratt].flat()), q.id).toEqual([])
  })

  it('har ett förklarat fel för varje fel svar', () => {
    for (const q of B) q.alternativ?.forEach((_, i) => {
      if (i === q.ratt) return
      expect(misstag6(q.sort, q.data, q.villkor, { ratt: q.ratt, fel: q.fel }, i), `${q.id} ${i}`).toMatch(/\S.*\.$/)
    })
  })

  it('visar aldrig facit före svaret', () => {
    for (const q of FRAGOR6) {
      const v = visaDeduktiv(q, 'sess', true)
      expect(JSON.stringify(v), q.id).not.toMatch(/"(ratt|steg|formell|fel|losning|misstag|ersatter|p|p_prior|correctAnswer|rattVisat)":/)
    }
    for (const q of ART) expect(JSON.stringify(visad6(q))).not.toMatch(/"(ratt|steg|formell|fel)":/)
  })

  it('rättar i den ordning svaren visades', () => {
    for (const q of FRAGOR6) for (const sess of ['a', 'b']) {
      const g = genomgaDeduktiv(q, sess, true)
      expect(bedomDeduktivSvar(q, sess, true, g.rattVisat)?.correct, q.id).toBe(true)
      expect(g.losning.v6!.steg.length, q.id).toBeGreaterThan(0)
      if (q.options.length) {
        expect(g.options[g.rattVisat], q.id).toBe(q.options[q.correctAnswer])
        expect(g.losning.v6!.fel![g.rattVisat], q.id).toBeNull()
      }
    }
  })

  it('godtar inte en placering som inte går att lägga', () => {
    const q = FRAGOR6.find((x) => x.fraga6!.sort === 'ordna')!
    for (const svar of [-1, 0, 1e15, 1.5, '3', null]) expect(bedomDeduktivSvar(q, 's', true, svar), String(svar)).toBeNull()
  })
})

describe('deduktivt version 6, urvalet', () => {
  const scenerEgna = (ids: string[], vad: string) => {
    const s = ids.map((id) => hittaDeduktivFraga(id)!.fraga6!.scen).filter(Boolean)
    expect(new Set(s).size, vad).toBe(s.length)
    expect(new Set(ids).size, vad).toBe(ids.length)
  }

  it('varje läge får sitt antal, utan två uppgifter med samma scen', () => {
    for (const f of FRON) {
      for (const n of NIVAER) {
        const t = nivatest6(pool6(n), 12, f).map((q) => q.id)
        expect(t, `${n} ${f}`).toHaveLength(12)
        scenerEgna(t, `nivåtest ${n} ${f}`)
        const p = pass6(pool6(n), f).ids
        expect(p, `${n} ${f}`).toHaveLength(4)
        scenerEgna(p, `träning ${n} ${f}`)
      }
      const k = nivakoll6(pool6, f).ids
      expect(k).toHaveLength(6)
      scenerEgna(k, `Nivåkoll ${f}`)
      const o = ovningsprov6(pool6, { grund: 3, avancerad: 6, expert: 3 }, f)
      expect(o).toHaveLength(12)
      scenerEgna(o, `övningsprov ${f}`)
      const g = friaProvet6(pool6, f).map((x) => x.id)
      expect(g).toHaveLength(5)
      scenerEgna(g, `fria provet ${f}`)
    }
  })

  it('det som är sett väljs sist', () => {
    const forst = nivatest6(pool6('grund'), 12, 'x').map((q) => q.id)
    const sedda = new Map(forst.map((id) => [id, '2026-12-29']))
    const nya = nivatest6(pool6('grund'), 12, 'x', { sedda, idag: '2026-12-30' }).map((q) => q.id)
    expect(nya.filter((id) => forst.includes(id))).toEqual([])
  })
})

describe('artiklarnas egna uppgifter', () => {
  it('finns inte i banken', () => {
    const nyckel = (q: Fraga6) => JSON.stringify([q.sort, q.formell, q.data])
    const iBanken = new Set(B.map(nyckel))
    const villkor = new Set(B.map((q) => [...q.villkor].sort().join('|')))
    for (const q of ART) {
      expect(iBanken.has(nyckel(q)), q.id).toBe(false)
      expect(villkor.has([...q.villkor].sort().join('|')), q.id).toBe(false)
      expect(hittaDeduktivFraga(q.id)).toBeUndefined()
      expect(facit6(q, []).ratt).toEqual(q.ratt)
    }
  })
})

describe('scripts/deduktiv6/bedom.cjs, som banken är kontrollerad med', () => {
  it('säger samma sak som sajtens rättning', () => {
    const brutnaKalla = createRequire(import.meta.url)(path.resolve('scripts/deduktiv6/bedom.cjs')) as (q: Fraga6, v: unknown) => number[]
    for (const q of B) {
      if (!q.formell || q.data.form === 'kal') continue
      const v = [...(q.ratt as number[])]
      for (let i = 1; i < v.length; i++) {
        const w = [...v]
        ;[w[0], w[i]] = [w[i], w[0]]
        if (gar(q.data, w)) expect(brutna(q.data, q.formell, w), `${q.id} ${w}`).toEqual(brutnaKalla(q, w))
      }
    }
  })
})
