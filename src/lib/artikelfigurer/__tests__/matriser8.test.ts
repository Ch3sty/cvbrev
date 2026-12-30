/**
 * Artiklarnas lösta matriser: facit visas öppet, så ingen av dem får finnas i
 * en bank som testen drar ur. Stegen ska stryka alla fel svar och aldrig det rätta.
 */
import fs from 'node:fs'
import { describe, expect, it } from 'vitest'
import { AVANCERAD_V8, EXPERT_V8, GRUND_V8 } from '@/lib/logicTestV7/m8/bank.server'
import type { M8Rad } from '@/lib/logicTestV7/m8/regler.server'
import { rita8 } from '@/lib/logicTestV7/m8/ritare'
import { ARTIKELMATRISER, MATRISER8 } from '../matriser8.server'

const BANK = [...GRUND_V8, ...AVANCERAD_V8, ...EXPERT_V8].map((q) => q.m8)
const nio = (q: M8Rad) => [...q.c, q.alt[q.svar]]
const TAL: Record<string, string[]> = { antal: ['n'], halv: ['r'], rand: ['n'], staplar: ['a', 'b', 'c'], stralar: ['n'], bricka: ['a', 'b'] }
/** Uppgiften utan vilka former och färger som används, med antalen räknade från det minsta: samma mönster av lika och olika, på raderna eller på kolumnerna. */
const monster = (q: M8Rad, vand: boolean) =>
  q.v +
  Object.keys(q.c[0])
    .sort()
    .map((a) => {
      const f = nio(q)
      const x = f.map((_, i) => f[vand ? (i % 3) * 3 + Math.floor(i / 3) : i][a])
      if (Array.isArray(x[0])) return a + JSON.stringify(x)
      if (TAL[q.v]?.includes(a)) return a + x.map((z) => z - Math.min(...x)).join('')
      return a + x.map((z) => x.indexOf(z)).join('')
    })
    .join('|')

describe('artiklarnas lösta matriser', () => {
  const bank = new Set(BANK.map((q) => monster(q, false)))

  it.each(ARTIKELMATRISER.map((q) => [q.id, q] as const))('%s: ett svar, stegen stryker resten, och uppgiften finns inte i banken', (id, q) => {
    expect(q.c).toHaveLength(8)
    expect(new Set(q.alt.map((c) => rita8(q.v, c))).size).toBe(6)
    const { steg } = MATRISER8.get(id)!.regler
    for (let i = 0; i < 6; i++) expect(steg.some((s) => s.stryk[i]), `${id} ${i}`).toBe(i !== q.svar)
    // Rätt figur syns inte redan i rutnätet.
    expect(q.c.some((c) => rita8(q.v, c) === rita8(q.v, q.alt[q.svar]))).toBe(false)
    expect(bank.has(monster(q, false)) || bank.has(monster(q, true)), id).toBe(false)
    expect(MATRISER8.get(id)!.beskrivning).not.toMatch(/undefined|null|NaN/)
    q.fel.forEach((t, i) => {
      if (i === q.svar) expect(t).toBe('')
    })
  })

  it('id:n finns i artiklarna, en gång var', () => {
    const text = ['matrigma-test', 'alva-labs-logiktest', 'matrislogik-test-guide', 'logiktest-exempel-med-losningar', 'rotation-test-guide'].map((s) => fs.readFileSync(`content/artiklar/${s}.mdx`, 'utf8')).join('\n')
    for (const q of ARTIKELMATRISER) expect(text.split(`<Ovning id="${q.id}"`).length - 1, q.id).toBe(1)
  })
})
