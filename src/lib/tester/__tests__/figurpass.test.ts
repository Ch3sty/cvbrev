// @vitest-environment node
/**
 * Figurpasset och figurseriernas övningsprov (beställning omgång 3, A3 och
 * A4): urvalet i passet (tre härnäst och en bryter, karensen), provets
 * sammansättning, formaten per leverantör, gaten, hemvyns rad och att de
 * klassiska nivåtestens urval per sessions-id är oförändrat.
 */
import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { valjFigurer, bastaFigurGrundProcent } from '../pass-figur'
import { valjFragor, poolFor, pool6, allaFragor, serieVersion, SERIE_VERSION } from '@/lib/figurserierV1/select'
import { nivakoll6, nivatest6, ovningsprov6, pass6, friaProvet6 } from '@/lib/figurserierV1/urval6'
import { rattaSerieSvar } from '@/lib/figurserierV1/fragor.server'
import { valjFigurDelar } from '@/lib/ovningsprov/motor.server'
import { ovningsformat, provradTexter } from '@/lib/ovningsprov/format'
import { featureForTestType } from '@/lib/tests/sessionGate'
import { visaFigurpass } from '@/lib/traning/hemvy'

const IDAG = '2026-10-12'
const per = new Map(allaFragor().map((q) => [q.id, q]))
const format = (id: string) => per.get(id)!.fraga6!.format
const pool = (prefix: string, n: number) => Array.from({ length: n }, (_, i) => ({ id: `${prefix}-${i}` }))

describe('figurpassets urval', () => {
  it('två härnäst, en med lucka, ihop eller bygg, och en där en figur inte hör dit', () => {
    for (const n of ['grund', 'avancerad', 'expert'] as const)
      for (let s = 0; s < 40; s++) {
        const a = pass6(pool6(n), `s${s}`)
        expect(a.upprepad).toBe(false)
        const f = a.ids.map(format)
        expect(f.slice(0, 2)).toEqual(['nast', 'nast'])
        expect(['saknas', 'ihop', 'bygg']).toContain(f[2])
        expect(['bryter', 'klass']).toContain(f[3])
        expect(a.ids).toHaveLength(4)
      }
  })

  it('frågor som liknar varandra hamnar aldrig i samma test', () => {
    const p = (n: 'grund' | 'avancerad' | 'expert') => pool6(n)
    for (let s = 0; s < 40; s++) {
      for (const ids of [nivatest6(pool6('avancerad'), 15, `s${s}`).map((q) => q.id), nivakoll6(p, `s${s}`).ids, ovningsprov6(p, `s${s}`), friaProvet6(p, `s${s}`).map((x) => x.id)]) {
        const g = ids.map((id) => per.get(id)!.fraga6!.g).filter((x) => x !== undefined)
        expect(new Set(g).size).toBe(g.length)
        expect(new Set(ids).size).toBe(ids.length)
      }
    }
  })

  it('nivåtestet: femton frågor med alla vanliga former, lättast först', () => {
    for (const n of ['grund', 'avancerad', 'expert'] as const)
      for (let s = 0; s < 40; s++) {
        const v = nivatest6(pool6(n), 15, `s${s}`)
        expect(v).toHaveLength(15)
        const f = v.map((q) => q.fraga6!.format)
        for (const m of ['nast', 'saknas', 'ihop', 'bryter', 'bygg'] as const) expect(f).toContain(m)
        for (let i = 1; i < v.length; i++) expect(v[i].p_prior).toBeLessThanOrEqual(v[i - 1].p_prior)
      }
  })

  it('tre nivåtest i rad ger bara nya frågor', () => {
    for (const n of ['grund', 'avancerad', 'expert'] as const) {
      const sedda = new Map<string, string>()
      for (let k = 0; k < 3; k++) {
        const v = nivatest6(pool6(n), 15, `r${k}`, { sedda, idag: IDAG })
        expect(v).toHaveLength(15)
        expect(v.some((q) => sedda.has(q.id))).toBe(false)
        for (const q of v) sedda.set(q.id, IDAG)
      }
    }
  })

  it('karensen: sedda inom en vecka väljs sist; sedda inom 30 dagar markerar passet upprepat (räknas inte i nivån)', () => {
    const p = pool('h', 4)
    const sedda = new Map(p.map((x) => [x.id, '2026-10-08']))
    const r = valjFigurer([...p, { id: 'ny' }], 2, sedda, IDAG, 's')
    expect(r.ids[0]).toBe('ny')
    expect(r.upprepad).toBe(true)
    // Sedd för elva dagar sedan: fri efter den kortare karensen men fortfarande upprepad.
    const fri = valjFigurer(p, 1, new Map(p.map((x) => [x.id, '2026-10-01'])), IDAG, 's')
    expect(fri.upprepad).toBe(true)
    const gammal = valjFigurer(p, 2, new Map(p.map((x) => [x.id, '2026-08-01'])), IDAG, 's')
    expect(gammal.upprepad).toBe(false)
  })

  it('nivån läser bästa klassiska figurserier-grund', () => {
    const rad = (score: number) => ({ test_type: 'figurserier-grund', meta: { antal: 15 }, score, completed_at: IDAG })
    expect(bastaFigurGrundProcent([rad(9), rad(13)])).toBe(87)
    expect(bastaFigurGrundProcent([{ ...rad(15), completed_at: null }])).toBeNull()
  })
})

describe('bankerna efter omgång 3', () => {
  it('version 6 har 900 frågor och ingen fråga ur de gamla versionerna', () => {
    expect((['grund', 'avancerad', 'expert'] as const).reduce((s, n) => s + pool6(n).length, 0)).toBe(900)
    for (const n of ['grund', 'avancerad', 'expert'] as const) {
      expect(pool6(n).every((q) => q.id.startsWith('fs6-') && q.fraga6)).toBe(true)
      expect(poolFor(n, SERIE_VERSION).map((q) => q.id)).toEqual(pool6(n).map((q) => q.id))
      for (const v of [1, 2, 3, 4, 5] as const) expect(poolFor(n, v).some((q) => q.fraga6)).toBe(false)
    }
  })

  it('klassiska urvalet per sessions-id är oförändrat i grund och avancerad; de pensionerade väljs aldrig i version 2', () => {
    const ids = ['3f1c2a9e-1111-4222-8333-944455556666', '00000000-0000-4000-8000-000000000001', 'a1b2c3d4-0000-4000-8000-00000000abcd']
    for (const id of ids) {
      for (const n of ['grund', 'avancerad'] as const) {
        expect(valjFragor(n, id, 15, 2).map((q) => q.id)).toEqual(valjFragor(n, id, 15, 1).map((q) => q.id))
      }
      expect(valjFragor('expert', id, 15, 2).some((q) => q.pensionerad_fran)).toBe(false)
    }
    // Version 1 drar ur hela den frysta banken, de pensionerade inräknade (gamla sessioner).
    const bank = JSON.parse(readFileSync('src/lib/figurserierV1/bankExpert.json', 'utf8'))
    expect(poolFor('expert', 1)).toHaveLength(bank.length)
    expect(poolFor('expert', 2)).toHaveLength(bank.length - 2)
    expect(SERIE_VERSION).toBe(6)
    // Version 3 (2026-11-19): parti 3 läggs till, version 1 och 2 är oförändrade.
    // Version 4 (2026-11-19, omgång 2): parti 4 läggs till, version 1 till 3 är oförändrade.
    for (const n of ['grund', 'avancerad', 'expert'] as const) {
      const N = n[0].toUpperCase() + n.slice(1)
      const p3 = JSON.parse(readFileSync(`src/lib/figurserierV1/bankParti3${N}.json`, 'utf8'))
      expect(poolFor(n, 3)).toHaveLength(poolFor(n, 2).length + p3.length)
      expect(poolFor(n, 3).filter((q) => q.fran_version === 3)).toHaveLength(p3.length)
      const p4 = JSON.parse(readFileSync(`src/lib/figurserierV1/bankParti4${N}.json`, 'utf8'))
      expect(poolFor(n, 4).map((q) => q.id)).toEqual([...poolFor(n, 3).map((q) => q.id), ...p4.map((q: { id: string }) => q.id)])
      expect(poolFor(n, 4).filter((q) => q.fran_version === 4)).toHaveLength(p4.length)
      expect(poolFor(n, 3).some((q) => q.fran_version === 4)).toBe(false)
      // Version 5 (omgång 3, klockan): parti 5 läggs till, version 1 till 4 är oförändrade.
      const p5 = JSON.parse(readFileSync(`src/lib/figurserierV1/bankParti5${N}.json`, 'utf8'))
      expect(poolFor(n, 5).map((q) => q.id)).toEqual([...poolFor(n, 4).map((q) => q.id), ...p5.map((q: { id: string }) => q.id)])
      expect(poolFor(n, 4).some((q) => q.fran_version === 5)).toBe(false)
    }
  })

  it('parti 5 rättas: varje fråga finns i allaFragor, och version 5 läses ur meta', () => {
    const p5 = ['Grund', 'Avancerad', 'Expert'].flatMap((N) => JSON.parse(readFileSync(`src/lib/figurserierV1/bankParti5${N}.json`, 'utf8')) as { id: string; correctAnswer: number }[])
    expect(p5).toHaveLength(92)
    const ids = new Set(allaFragor().map((q) => q.id))
    expect(p5.every((q) => ids.has(q.id))).toBe(true)
    expect(rattaSerieSvar(p5.map((q) => ({ q_id: q.id, selected: q.correctAnswer })))).toBe(p5.length)
    expect(serieVersion({ serie_version: 5 })).toBe(5)
  })

  it('parti 4 rättas: varje fråga finns i allaFragor, och version 4 läses ur meta', () => {
    const p4 = ['Grund', 'Avancerad', 'Expert'].flatMap((N) => JSON.parse(readFileSync(`src/lib/figurserierV1/bankParti4${N}.json`, 'utf8')) as { id: string; correctAnswer: number }[])
    const ids = new Set(allaFragor().map((q) => q.id))
    expect(p4.every((q) => ids.has(q.id))).toBe(true)
    expect(rattaSerieSvar(p4.map((q) => ({ q_id: q.id, selected: q.correctAnswer })))).toBe(p4.length)
    expect(serieVersion({ serie_version: 4 })).toBe(4)
    expect(serieVersion({})).toBe(1)
  })
})

describe('figurseriernas övningsprov', () => {
  it('20 uppgifter: 6 grund, 10 avancerad, 4 expert, hälften bryter, svåraste sist', () => {
    const ids = valjFigurDelar('seed-1')
    expect(ids).toHaveLength(20)
    expect(new Set(ids).size).toBe(20)
    expect(ids.map((id) => per.get(id)!.niva[0]).join('')).toBe('g'.repeat(6) + 'a'.repeat(10) + 'e'.repeat(4))
    expect(ids.filter((id) => ['bryter', 'klass'].includes(format(id)))).toHaveLength(10)
    // Bygg själv finns bara i träningen och nivåtestet, aldrig på tid.
    expect(ids.some((id) => format(id) === 'bygg')).toBe(false)
    expect(valjFigurDelar('seed-1')).toEqual(ids)
  })

  it('formatet: Aon 20 på 5 minuter med cirka, övriga vårt format, SHL med anmärkningen', () => {
    const aon = ovningsformat('figurer', 'aon')
    expect(aon).toMatchObject({ antal: 20, minuter: 5, cirka: true, namn: 'Aon scales ix' })
    expect(provradTexter(aon, false).rad).toBe('Samma format som Aon scales ix: cirka 20 uppgifter på 5 minuter.')
    const shl = ovningsformat('figurer', 'shl')
    expect(provradTexter(shl, true).rad).toBe('Vårt format: 20 uppgifter på 15 minuter. Ingår i Premium.')
    expect(shl.anmarkning).toMatch(/^SHL Verify G\+ blandar siffror, slutledning och figurer/)
    expect(ovningsformat('figurer', null).okandLeverantor).toBe(true)
  })
})

describe('gate och hemvy', () => {
  it('figurpasset kräver test_daily_pass, övningsprovet test_exam_mode', () => {
    expect(featureForTestType('figurserie-pass')).toBe('test_daily_pass')
    expect(featureForTestType('figurserie-prov')).toBe('test_exam_mode')
  })

  it('raden visas med figurserie i planen, efter ett klassiskt test eller med Aon och SHL', () => {
    expect(visaFigurpass({ plan: null, figurserieGjord: false }, [])).toBe(false)
    expect(visaFigurpass({ plan: null, figurserieGjord: true }, [])).toBe(true)
    expect(visaFigurpass({ plan: null, figurserieGjord: false }, ['figurserie'])).toBe(true)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    expect(visaFigurpass({ plan: { leverantor: 'aon' } as any, figurserieGjord: false }, ['matris'])).toBe(true)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    expect(visaFigurpass({ plan: { leverantor: 'matrigma' } as any, figurserieGjord: false }, ['matris'])).toBe(false)
  })
})
