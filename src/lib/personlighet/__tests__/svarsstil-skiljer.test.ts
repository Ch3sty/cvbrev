import { describe, expect, it } from 'vitest'
import { ITEMS_GRUND } from '@/lib/personalityTest/itemsGrund'
import { konsekvensOrd, raknaSvarsstil, stilNiva } from '../svarsstil'
import { KANSLIGA_DELAR, skiljer } from '../skiljer'
import type { Facet } from '@/lib/personalityTest/types'
import type { Faktor } from '../typer'

describe('svarsstilen (spec 3.8)', () => {
  it('lägen ur z', () => {
    expect(stilNiva(0.9)).toBe('somDeFlesta')
    expect(stilNiva(1.5)).toBe('nagotOftare')
    expect(stilNiva(-1.5)).toBe('nagotMerSallan')
    expect(stilNiva(2.1)).toBe('mycketOftare')
    expect(stilNiva(-2.1)).toBe('mycketMerSallan')
  })

  it('konsekventa svar ger Ja och räknas in i normen', () => {
    const svar = ITEMS_GRUND.map((i, n) => ({ questionId: i.id, value: (i.reverse ? (n % 2 ? 2 : 1) : n % 2 ? 4 : 5) as 1 }))
    const s = raknaSvarsstil(ITEMS_GRUND, svar, 300)
    expect(s.konsekventa).toBe(5)
    expect(konsekvensOrd(s.konsekventa)).toBe('ja')
    expect(s.normOk).toBe(true)
  })

  it('ja till allt hänger inte ihop och räknas inte', () => {
    const s = raknaSvarsstil(ITEMS_GRUND, ITEMS_GRUND.map((i) => ({ questionId: i.id, value: 5 as const })), 300)
    expect(s.holl).toBe('mycketOftare')
    expect(s.ytter).toBe('mycketOftare')
    expect(s.konsekventa).toBe(0)
    expect(konsekvensOrd(s.konsekventa)).toBe('nej')
    expect(s.normOk).toBe(false)
  })

  it('konsekvensorden', () => {
    expect(konsekvensOrd(4)).toBe('ja')
    expect(konsekvensOrd(3)).toBe('delvis')
    expect(konsekvensOrd(2)).toBe('nej')
  })
})

const F = (v: Partial<Record<Faktor, number>>): Record<Faktor, number> => ({
  conscientiousness: 0, extraversion: 0, stability: 0, agreeableness: 0, openness: 0, ...v,
})

describe('det som skiljer dig (spec 3.7)', () => {
  it('motsatt tecken och minst 1,0 i skillnad, störst först', () => {
    const s = skiljer(F({ conscientiousness: 0.7, extraversion: -0.9, agreeableness: 1.3 }), {
      c2_orderliness: -0.5, // diff 1,2
      e3_assertiveness: 0.4, // diff 1,3
      a4_cooperation: -0.1, // diff 1,4
      c6_cautiousness: -0.2, // diff 0,9: för liten
      a3_altruism: 2, // samma tecken
    })
    expect(s).toEqual([
      { del: 'a4_cooperation', faktor: 'agreeableness', riktning: 'mindre' },
      { del: 'e3_assertiveness', faktor: 'extraversion', riktning: 'mer' },
      { del: 'c2_orderliness', faktor: 'conscientiousness', riktning: 'mindre' },
    ])
  })

  it('draget som de flesta ger inget, och högst tre', () => {
    expect(skiljer(F({ openness: 0.2 }), { o1_imagination: -2 })).toEqual([])
    const delar: Partial<Record<Facet, number>> = { o1_imagination: -1, o2_artistic_interests: -1, o3_emotionality: -1, o4_adventurousness: -1 }
    expect(skiljer(F({ openness: 1 }), delar)).toHaveLength(3)
  })

  it('känsliga delar är aldrig med', () => {
    const delar: Partial<Record<Facet, number>> = {}
    for (const d of KANSLIGA_DELAR) delar[d] = -3
    expect(skiljer(F({ stability: 2, agreeableness: 2, openness: 2 }), delar)).toEqual([])
    expect([...KANSLIGA_DELAR].sort()).toEqual(['a2_morality', 'n3_depression', 'n5_immoderation', 'o6_liberalism'])
  })
})
