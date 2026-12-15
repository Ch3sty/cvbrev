import { describe, expect, it } from 'vitest'
import { PRIOR_DELAR, blandaNorm, medelSd, normUrParams, normVersionsnamn, priorAndel, priorNorm, skalfaktor, testVersionFor } from '../norm'
import { normOkFor, raknaSvarsstilMatt } from '../svarsstil'
import { ITEMS_GRUND } from '@/lib/personalityTest/itemsGrund'
import type { Faktor } from '../typer'

const F: Faktor[] = ['conscientiousness', 'extraversion', 'stability', 'agreeableness', 'openness']

describe('blandningen (spec 3.1)', () => {
  it('andelen prior vid n = 0, 50, 200, 800', () => {
    expect(priorAndel(0)).toBe(1)
    expect(priorAndel(50)).toBeCloseTo(0.8)
    expect(priorAndel(200)).toBeCloseTo(0.5)
    expect(priorAndel(800)).toBeCloseTo(0.2)
  })

  it('medel och SD blandas med samma vikt', () => {
    const prior = priorNorm('grund-v2')
    const egen = { n: 200, drag: Object.fromEntries(F.map((f) => [f, { m: 80, sd: 10 }])) as never }
    const n = blandaNorm(prior, egen, 'grund-v2-2027-01')
    expect(n.drag.agreeableness.m).toBeCloseTo((75.9 + 80) / 2)
    expect(n.drag.agreeableness.sd).toBeCloseTo((prior.drag.agreeableness.sd + 10) / 2)
    expect(n.version).toBe('grund-v2-2027-01')
    expect(n.nEgen).toBe(200)
    expect(blandaNorm(prior, { ...egen, n: 0 }, 'x').drag.agreeableness.m).toBeCloseTo(75.9)
  })
})

describe('skalfaktorn (spec 3.1)', () => {
  it('ungefär 1,05 för 50, 1,21 för snabbtestet, 1 för 120', () => {
    expect(skalfaktor('stability', 'grund-v2')).toBeCloseTo(1.05, 2)
    expect(skalfaktor('conscientiousness', 'prov')).toBeCloseTo(1.22, 2)
    expect(skalfaktor('extraversion', 'avancerad-v1')).toBe(1)
    expect(priorNorm('prov').drag.extraversion.sd).toBeGreaterThan(priorNorm('grund-v2').drag.extraversion.sd)
    expect(priorNorm('avancerad-v1').drag.extraversion.sd).toBe(15.7)
  })

  it('priorns medel är sökandejusterat och delarna vända för Stabilitet', () => {
    expect(priorNorm('grund-v2').drag.stability.m).toBe(66.1)
    // n1 oro: 12,07 → 50,44; vänd 49,56; +0,44 × 23,56
    expect(PRIOR_DELAR.n1_anxiety.m).toBeCloseTo(100 - (12.07 - 4) * 6.25 + 0.44 * 3.77 * 6.25, 1)
    expect(PRIOR_DELAR.a2_morality.m).toBeCloseTo((16.63 - 4) * 6.25, 1)
    expect(Object.keys(priorNorm('avancerad-v1').delar)).toHaveLength(30)
    expect(Object.keys(priorNorm('grund-v2').delar)).toHaveLength(0)
  })
})

describe('normfiltret (spec 3.8)', () => {
  const svar = (v: (i: number) => number) => ITEMS_GRUND.map((it, i) => ({ questionId: it.id, value: v(i) as 1 }))
  it('utesluter samma svar 15 gånger i följd, för snabba svar och ja-sägare', () => {
    const allaTre = svar(() => 3)
    expect(normOkFor(raknaSvarsstilMatt(ITEMS_GRUND, allaTre), 50, 400)).toBe(false)
    const blandat = svar((i) => (ITEMS_GRUND[i].reverse ? 2 : 4))
    expect(normOkFor(raknaSvarsstilMatt(ITEMS_GRUND, blandat), 50, 400)).toBe(true)
    expect(normOkFor(raknaSvarsstilMatt(ITEMS_GRUND, blandat), 50, 60)).toBe(false)
    const jaSagare = svar(() => 5)
    expect(normOkFor(raknaSvarsstilMatt(ITEMS_GRUND, jaSagare), 50, 400)).toBe(false)
  })
})

describe('hjälparna', () => {
  it('versionen ur sessionen, null är v1', () => {
    expect(testVersionFor('personlighet-grund', null)).toBe('grund-v1')
    expect(testVersionFor('personlighet-grund', 'grund-v2')).toBe('grund-v2')
    expect(testVersionFor('personlighet-avancerad', null)).toBe('avancerad-v1')
  })
  it('månadsnamnet', () => {
    expect(normVersionsnamn('grund-v2', new Date('2027-02-01T00:10:00Z'))).toBe('grund-v2-2027-02')
  })
  it('medel och SD', () => {
    const s = medelSd([1, 2, 3, 4])
    expect(s.m).toBe(2.5)
    expect(s.sd).toBeCloseTo(1.291, 3)
  })
  it('params som inte håller ger null', () => {
    expect(normUrParams({ norm_version: 'x', test_version: 'grund-v2', params: { drag: {} }, n_egen: 1 })).toBeNull()
    const p = priorNorm('grund-v2')
    expect(normUrParams({ norm_version: 'x', test_version: 'grund-v2', params: { drag: p.drag }, n_egen: 5 })?.nEgen).toBe(5)
  })
})

describe('prior-2026-12b (kalibreringen 2026-12-15)', () => {
  it('eget medel för Utåtriktning och Vänlighet bara i personlighetstestet', () => {
    expect(priorNorm('grund-v2').version).toBe('prior-2026-12b')
    expect(priorNorm('grund-v1').drag.extraversion.m).toBe(67.4)
    expect(priorNorm('grund-v2').drag.agreeableness.m).toBe(75.9)
    expect(priorNorm('grund-v2').drag.conscientiousness.m).toBe(71.0)
    expect(priorNorm('prov').version).toBe('prior-2026-12a')
    expect(priorNorm('prov').drag.extraversion.m).toBe(59.4)
    expect(priorNorm('avancerad-v1').drag.agreeableness.m).toBe(68.7)
  })
})
