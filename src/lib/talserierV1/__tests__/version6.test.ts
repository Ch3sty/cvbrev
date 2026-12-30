// @vitest-environment node
/**
 * Talseriernas bankversion 6 (2026-12-30): 900 frågor i tre former, facit på
 * servern, urvalet med osedda först, svaret som ett heltal och de gamla
 * resultaten.
 */
import { createRequire } from 'node:module'
import { describe, expect, it } from 'vitest'
import { allaTalserier, arV6, gamlaTalserier, MAX_PER_SORT, poolFor, TALSERIE_VERSION, valjTal6, valjTalserier } from '../select'
import { bedomTalserieSvar, genomgaTalserie, hittaTalserie, rattaTalserieSvar, talserieInnehall, talserieLedtrad, talserieMisstag, visaTalserie } from '../fragor.server'
import { genomga6, type Bank6 } from '../m6/motor'
import { arSkrivet, hela, kodaSkrivet, kodaSvar, misstag6, rita, ritaSmal, talUrSvar } from '../m6/rita'
import { SORT } from '../m6/sorter'
import bank from '../bank6.json'

const NIVAER = ['grund', 'avancerad', 'expert'] as const
const B = bank as unknown as Bank6[]
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const T: any = createRequire(import.meta.url)('../../../../scripts/talserier6/motor.cjs')

describe('banken', () => {
  it('900 frågor, 300 per nivå, med version 6 påslagen', () => {
    expect(TALSERIE_VERSION).toBe(6)
    expect(B).toHaveLength(900)
    expect(new Set(B.map((q) => q.id)).size).toBe(900)
    for (const n of NIVAER) expect(poolFor(n)).toHaveLength(300)
    for (const q of gamlaTalserier()) expect(q.pensionerad_fran, q.id).toBeLessThanOrEqual(6)
  })

  it('rad, facit och fem olika tal stämmer med regeln, och sorten har ett namn', () => {
    for (const q of B) {
      expect(hela(q), q.id).toEqual(T.rad(q.regel, q.start.length ? q.start : hela(q).slice(0, 2), q.rad.length))
      expect(new Set(q.val).size, q.id).toBe(5)
      expect(q.facit.every((v) => q.val.includes(v)), q.id).toBe(true)
      expect(q.sort in SORT, q.id).toBe(true)
      expect(q.p_prior, q.id).toBeGreaterThan(0)
      expect(q.p_prior, q.id).toBeLessThan(1)
    }
  })

  it('texterna och bilderna är desamma som i motorn frågorna prövades med', () => {
    for (const q of B) {
      const g = genomga6(q)
      const f = T.facitbild(q)
      expect(g.steg, q.id).toEqual(T.forklara(q).steg)
      expect(g.bagar, q.id).toEqual(f.bagar)
      expect(rita(g, { facit: true, t: 1 }), q.id).toBe(T.rita(f, { facit: true, t: 1 }))
      expect(ritaSmal(g, { nu: 3 }), q.id).toBe(T.ritaSmal(f, { nu: 3 }))
      T.luckor(q).forEach((plats: number, k: number) => {
        for (const e of T.felFor(q.regel, hela(q), plats, q.form)) expect(g.fel[k].some((x) => x.v === e.v), `${q.id} ${e.v}`).toBe(true)
      })
    }
  })
})

describe('svaret som ett heltal', () => {
  it('varje möjligt val går fram och tillbaka och bara facit är rätt', () => {
    for (const q of B) {
      const alla = q.form === 'par' ? q.val.flatMap((a) => q.val.filter((b) => b !== a).map((b) => [a, b])) : q.val.map((a) => [a])
      let ratt = 0
      for (const tal of alla) {
        const kod = kodaSvar(q, tal)!
        expect(talUrSvar(q, kod)).toEqual(tal)
        const d = bedomTalserieSvar(q, kod)!
        if (d.correct) ratt++
        else expect(misstag6(genomga6(q), kod).length, `${q.id} ${tal}`).toBeGreaterThan(0)
      }
      expect(ratt, q.id).toBe(1)
    }
  })

  it('skrivna tal godtas bara i träningen', () => {
    const par = B.find((q) => q.form === 'par')!
    const ett = B.find((q) => q.form === 'sist')!
    for (const [q, tal] of [[par, par.facit], [par, [-9999, 9999]], [ett, ett.facit], [ett, [-7]]] as [Bank6, number[]][]) {
      const kod = kodaSkrivet(tal)!
      expect(arSkrivet(kod)).toBe(true)
      expect(kod).toBeLessThan(2 ** 31)
      expect(talUrSvar(q, kod)).toEqual(tal)
      expect(bedomTalserieSvar(q, kod)).toBeNull()
      expect(bedomTalserieSvar(q, kod, true)?.correct).toBe(tal === q.facit)
    }
    expect(bedomTalserieSvar(ett, kodaSkrivet(par.facit)!, true)).toBeNull()
  })

  it('ogiltiga svar avvisas', () => {
    const par = B.find((q) => q.form === 'par')!
    const ett = B.find((q) => q.form === 'mitt')!
    for (const v of [-1, 5, 1.5, '1', null, undefined, NaN]) expect(bedomTalserieSvar(ett, v)).toBeNull()
    for (const v of [0, 6, 12, 18, 24, 25]) expect(bedomTalserieSvar(par, v), String(v)).toBeNull()
  })

  it('omkastade tal får sin egen förklaring', () => {
    const q = B.find((x) => x.form === 'par')!
    expect(talserieMisstag(q, kodaSvar(q, [q.facit[1], q.facit[0]])!)).toContain('fel ordning')
    expect(talserieMisstag(q, kodaSvar(q, q.facit)!)).toBeNull()
  })
})

describe('facit stannar på servern', () => {
  it('före svaret skickas bara id, form, raden och de fem talen', () => {
    for (const q of B) expect(Object.keys(visaTalserie(q)).sort()).toEqual(['form', 'id', 'rad', 'val'])
    const inn = talserieInnehall({ id: 's', test_type: 'talserier-expert', meta: { talserie_version: 6 }, completed_at: null })
    expect(inn.genomgang).toBeNull()
    expect(inn.fragor).toHaveLength(15)
  })

  it('ledtråden säger aldrig svaret', () => {
    for (const q of B) for (const v of q.facit) expect(talserieLedtrad(q)!.match(/\d+/g) ?? [], q.id).not.toContain(String(v))
  })
})

describe('urvalet', () => {
  it('fast blandning av former, högst fyra av samma sort, inga dubbletter', () => {
    const F = { grund: { sist: 7, mitt: 4, par: 4 }, avancerad: { sist: 4, mitt: 4, par: 7 }, expert: { sist: 4, mitt: 4, par: 7 } }
    for (const n of NIVAER) {
      for (let s = 0; s < 40; s++) {
        const u = valjTalserier(n, `u-${s}`) as Bank6[]
        expect(new Set(u.map((q) => q.id)).size).toBe(15)
        for (const f of ['sist', 'mitt', 'par'] as const) expect(u.filter((q) => q.form === f)).toHaveLength(F[n][f])
        const per = new Map<string, number>()
        for (const q of u) per.set(q.sort, (per.get(q.sort) ?? 0) + 1)
        expect(Math.max(...per.values())).toBeLessThanOrEqual(MAX_PER_SORT)
      }
    }
  })

  it('osedda först: minst femton hela test per nivå utan en upprepad fråga', () => {
    for (const n of NIVAER) {
      const sedda = new Map<string, string>()
      for (let t = 0; t < 15; t++) {
        const r = valjTal6({ niva: n, antal: 15, seed: `k-${t}`, sedda: sedda as never, idag: '2026-12-30' as never })
        expect(r.upprepad, `${n} test ${t + 1}`).toBe(false)
        r.ids.forEach((id) => sedda.set(id, '2026-12-30'))
      }
    }
  })

  it('riktat: bara sorten, också efter en gammal familj', () => {
    for (const s of Object.keys(SORT)) {
      const ids = valjTal6({ niva: 'avancerad', antal: 6, seed: 'r', sort: s }).ids
      expect(ids.length, s).toBe(6)
      for (const id of ids) expect((hittaTalserie(id) as Bank6).sort).toBe(s)
    }
    expect(valjTal6({ niva: 'grund', antal: 6, seed: 'r', sort: 'varvad' }).ids.every((id) => (hittaTalserie(id) as Bank6).sort === 'serier')).toBe(true)
  })

  it('det publika provet: formerna i ordning', () => {
    const u = valjTal6({ niva: 'grund', antal: 3, former: ['sist', 'mitt', 'sist'], seed: 'p' }).ids.map((id) => (hittaTalserie(id) as Bank6).form)
    expect(u).toEqual(['sist', 'mitt', 'sist'])
  })
})

describe('gamla resultat', () => {
  it('ett svar från version 5 döms och ritas som då', () => {
    const [q] = valjTalserier('avancerad', 'gammal', 15, 5)
    const s = { id: 'gammal', test_type: 'talserier-avancerad', meta: { talserie_version: 5 }, completed_at: 'nu' }
    const inn = talserieInnehall(s)
    expect(inn.fragor[0]).toMatchObject({ id: q.id, visade: q.visade, luckor: 2 })
    expect(inn.genomgang![0]).toMatchObject({ regel: q.regel, rattVisat: q.correctAnswer })
    expect(rattaTalserieSvar([{ q_id: q.id, selected: q.correctAnswer }])).toBe(1)
  })

  it('de arton frågor som är kvar har samma svar på samma plats', () => {
    const gamla = new Map(gamlaTalserier().map((q) => [q.id, q]))
    const kvar = allaTalserier().filter((q): q is Bank6 => arV6(q) && gamla.has(q.id))
    expect(kvar).toHaveLength(18)
    for (const q of kvar) {
      const g = gamla.get(q.id)!
      expect(q.val, q.id).toEqual(g.options.map((o) => o[0]))
      expect(kodaSvar(q, q.facit), q.id).toBe(g.correctAnswer)
    }
  })

  it('genomgången av sparade frågor följer ordningen i sessionen', () => {
    const ids = valjTal6({ niva: 'grund', antal: 15, seed: 'x' }).ids
    const inn = talserieInnehall({ id: 'annat', test_type: 'talserier-grund', meta: { talserie_version: 6, fragor: ids }, completed_at: 'nu' })
    expect(inn.fragor.map((f) => f.id)).toEqual(ids)
    expect((genomgaTalserie(hittaTalserie(ids[0])!) as { rattVisat: number }).rattVisat).toBeGreaterThanOrEqual(0)
  })
})
