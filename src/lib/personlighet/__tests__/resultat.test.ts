import { describe, expect, it } from 'vitest'
import { computeScores } from '@/lib/personalityTest/scoring'
import { ITEMS_AVANCERAD } from '@/lib/personalityTest/itemsAvancerad'
import { ITEMS_GRUND_V2 } from '@/lib/personalityTest/itemsGrundV2'
import type { PersonalityAnswer, PersonalityItem } from '@/lib/personalityTest/types'
import { priorNorm } from '../norm'
import { raknaProv, raknaResultat } from '../resultat'
import { SMAKPROV_ITEMS } from '../smakprov-facit'

/** Svar som lutar `lut` steg åt det höga hållet per dimension (efter vändningen). */
function svar(items: PersonalityItem[], lut: Partial<Record<string, number>>): PersonalityAnswer[] {
  return items.map((i, n) => {
    const bas = 3 + (lut[i.dimension] ?? 0) + (n % 3 === 0 ? 0.4 : n % 3 === 1 ? -0.4 : 0)
    const v = Math.max(1, Math.min(5, Math.round(i.reverse ? 6 - bas : bas)))
    return { questionId: i.id, value: v as 1 }
  })
}

describe('raknaResultat (spec 2.3)', () => {
  it('grund-v2 ger fem lägen, färg och svarsstil, inga delar', () => {
    const answers = svar(ITEMS_GRUND_V2, { agreeableness: 2, extraversion: -1, conscientiousness: 1 })
    const r = raknaResultat({ items: ITEMS_GRUND_V2, answers, testVersion: 'grund-v2', norm: priorNorm('grund-v2'), timeSpentSek: 400 })
    expect(r.schema).toBe(1)
    expect(r.antal).toBe(50)
    expect(r.normVersion).toBe('prior-2026-12b')
    expect(r.drag.agreeableness.niva).toBe('tydligtMer')
    expect(r.drag.extraversion.niva).toMatch(/Mindre$/)
    expect(r.stickerUt).toEqual(expect.arrayContaining(['agreeableness', 'extraversion']))
    expect(r.narGrans.length).toBeLessThanOrEqual(2)
    expect(r.farg.farg).toBe('gron')
    expect(r.delar).toBeUndefined()
    expect(r.svarsstil.konsekventa).toBeGreaterThanOrEqual(0)
  })

  it('råpoängen räknas som förut', () => {
    const answers = svar(ITEMS_GRUND_V2, { openness: 1 })
    const p = computeScores(ITEMS_GRUND_V2, answers)
    expect(Object.keys(p.scores).sort()).toEqual(['agreeableness', 'conscientiousness', 'extraversion', 'neuroticism', 'openness'])
  })

  it('färgbyte sedan provet sparas, samma färg sparas inte', () => {
    const answers = svar(ITEMS_GRUND_V2, { agreeableness: 2, extraversion: -1 })
    const ny = raknaResultat({ items: ITEMS_GRUND_V2, answers, testVersion: 'grund-v2', norm: priorNorm('grund-v2'), provFarg: 'gul' })
    expect(ny.fargFranSnabbtest).toBe('gul')
    const samma = raknaResultat({ items: ITEMS_GRUND_V2, answers, testVersion: 'grund-v2', norm: priorNorm('grund-v2'), provFarg: 'gron' })
    expect(samma.fargFranSnabbtest).toBeUndefined()
  })

  it('120 ger delar, det som skiljer dig och avgjort för tidigare nära gräns', () => {
    const answers = svar(ITEMS_AVANCERAD, { agreeableness: 1.5, openness: -1 })
    const r = raknaResultat({
      items: ITEMS_AVANCERAD,
      answers,
      testVersion: 'avancerad-v1',
      norm: priorNorm('avancerad-v1'),
      tidigare: { narGrans: ['openness', 'stability'] },
    })
    expect(r.antal).toBe(120)
    expect(r.narGrans).toEqual([])
    expect(Object.keys(r.delar ?? {})).toHaveLength(30)
    expect(r.skiljer!.length).toBeLessThanOrEqual(3)
    expect(Object.keys(r.avgjort ?? {}).sort()).toEqual(['openness', 'stability'])
    expect(r.avgjort!.openness).toBe(r.drag.openness.niva)
  })
})

describe('raknaProv', () => {
  it('tre lägen och färgen med provets gränser', () => {
    const answers = svar(SMAKPROV_ITEMS, { extraversion: 2, agreeableness: 2 })
    const p = raknaProv(computeScores(SMAKPROV_ITEMS, answers).scores, priorNorm('prov'))
    expect(p.drag.extraversion.niva).toBe('troligenMer')
    expect(p.farg.farg).toBe('gul')
    expect(p.stickerUt.length).toBeLessThanOrEqual(3)
  })
})
