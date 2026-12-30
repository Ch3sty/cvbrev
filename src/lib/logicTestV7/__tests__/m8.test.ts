/**
 * Matrisernas bankversion 8 (m8/): varje uppgift har ett enda rätt svar som
 * går att räkna fram, stegen stryker alla fel svar och aldrig det rätta, och
 * inget av det når klienten före svaret. Bankversion 4 (vanliga test och det
 * fria provet) prövas här innan den slås på.
 */
import { describe, expect, it } from 'vitest'
import { AVANCERAD_V8, EXPERT_V8, GRUND_V8, PENSIONERADE_8, type M8Fraga } from '../m8/bank.server'
import { steg8, varldNamn } from '../m8/regler.server'
import { rita8 } from '../m8/ritare'
import { ALLA_MATRISFRAGOR, BANK_VERSION, bankVersion, poolFor, valbarI } from '../selectQuestions.v7'
import { hittaFraga, BANK_FOR_RUTT, matrisInnehall, valjUrval4 } from '../fragor.server'
import { genomgaFraga, visaFraga } from '../visning'
import { FAMILJER } from '../familjer'
import { permutationForSession } from '../blanda'
import { underlagsVersion } from '../percentilUnderlag'
import { questionsForToken } from '@/lib/tests/anon-session'

const ALLA: M8Fraga[] = [...GRUND_V8, ...AVANCERAD_V8, ...EXPERT_V8]
const SID = (i: number) => `00000000-0000-4000-8000-${String(i).padStart(12, '0')}`
const tal = (r: M8Fraga['m8']) => r

describe('bankversion 8', () => {
  it('280 per nivå, unika id, 439 äldre ur bruk och 60 kvar', () => {
    expect([GRUND_V8.length, AVANCERAD_V8.length, EXPERT_V8.length]).toEqual([280, 280, 280])
    expect(new Set(ALLA_MATRISFRAGOR.map((q) => q.id)).size).toBe(ALLA_MATRISFRAGOR.length)
    expect(PENSIONERADE_8.size).toBe(439)
    expect(ALLA_MATRISFRAGOR.filter((q) => valbarI(q, 8) && !ALLA.includes(q as M8Fraga))).toHaveLength(60)
  })

  it('sex olika svar, nio ifyllda rutor och en text per fel svar', () => {
    const fel: string[] = []
    for (const q of ALLA) {
      const svar = q.options.map((o) => rita8(tal(q.m8).v, (o as { c: Record<string, unknown> }).c))
      if (svar.length !== 6 || new Set(svar).size !== 6) fel.push(`${q.id}: svaren är inte sex olika bilder`)
      if (q.grid.flat().filter(Boolean).length !== 8 || q.grid[2][2] !== null) fel.push(`${q.id}: rutnätet`)
      if ([...svar, ...q.m8.c.map((c) => rita8(q.m8.v, c))].some((s) => s.length < 20 || /NaN|undefined/.test(s))) fel.push(`${q.id}: ritas inte`)
      q.m8.fel.forEach((t, i) => {
        if ((i === q.correctAnswer) !== (t === '')) fel.push(`${q.id}: feltexten på svar ${i}`)
      })
      if (!varldNamn(q.m8.v) || !q.title || !q.rule) fel.push(`${q.id}: namnet`)
    }
    expect(fel).toEqual([])
  })

  it('stegen stryker varje fel svar och aldrig det rätta, och texten är hel', () => {
    const fel: string[] = []
    for (const q of ALLA) {
      const steg = steg8(q.m8)
      if (steg.length !== q.m8.r.length) fel.push(`${q.id}: antal steg`)
      q.options.forEach((_, i) => {
        const struken = steg.some((s) => s.stryk[i])
        if (struken === (i === q.correctAnswer)) fel.push(`${q.id}: svar ${i}`)
      })
      for (const s of steg) if (!s.rubrik || !s.text || /undefined|NaN|null|—|–/.test(`${s.rubrik} ${s.text} ${s.chip}`)) fel.push(`${q.id}: ${s.rubrik} ${s.text}`)
    }
    expect(fel).toEqual([])
  })

  it('varje familj finns i familjelistan, bara de med samma figur i raden saknar familj', () => {
    const kanda = new Set<string>(FAMILJER.map((f) => f.id))
    const utan = ALLA.filter((q) => !q.family)
    expect(utan.every((q) => q.m8.r.every((r) => r.t === 'lika'))).toBe(true)
    expect(utan.length).toBeLessThan(10)
    for (const q of ALLA) if (q.family) expect(kanda.has(q.family), q.family).toBe(true)
  })

  it('under testet skickas varken regel, namn, steg eller facit', () => {
    for (const q of ALLA.slice(0, 60)) {
      const f = visaFraga(q, SID(1), true) as unknown as Record<string, unknown>
      expect(f.title).toBe('')
      expect(f.rule).toBe('')
      for (const k of ['correctAnswer', 'rattVisat', 'misstag', 'misstagVisat', 'regler', 'm8', 'family', 'recept', 'p_prior']) expect(Object.keys(f)).not.toContain(k)
    }
  })

  it('genomgången har stegen och misstagen i den ordning svaren visas', () => {
    for (const q of ALLA.slice(0, 120)) {
      const g = genomgaFraga(q, SID(2), true)
      const perm = permutationForSession(SID(2), q, true)
      expect(perm[g.rattVisat]).toBe(q.correctAnswer)
      expect(g.misstagVisat![g.rattVisat]).toBe('')
      expect(g.regler!.steg.every((s) => !s.stryk[g.rattVisat])).toBe(true)
      expect(g.misstagVisat).toEqual(perm.map((o) => q.m8.fel[o]))
    }
  })

  it('rättas i sin nivås rutt', () => {
    for (const q of [...GRUND_V8, ...EXPERT_V8]) expect(hittaFraga(BANK_FOR_RUTT.v4, q.id)?.correctAnswer).toBe(q.correctAnswer)
    for (const q of AVANCERAD_V8) expect(hittaFraga(BANK_FOR_RUTT.v6, q.id)?.correctAnswer).toBe(q.correctAnswer)
  })
})

describe('bankversion 4, byggd men inte påslagen', () => {
  it('vanliga test står kvar på version 3 till den 6 januari 2027', () => {
    expect(BANK_VERSION).toBe(3)
    expect(bankVersion({ bank_version: 4 })).toBe(4)
    expect(underlagsVersion({ bank_version: 4 })).toBe(4)
    expect([poolFor('grund', 4).length, poolFor('avancerad', 4).length, poolFor('expert', 4).length]).toEqual([300, 300, 300])
  })

  it('osedda frågor först, högst två av samma sort, och urvalet läses ur meta', () => {
    const sedda = new Set<string>()
    for (let i = 0; i < 12; i++) {
      const ids = valjUrval4('matrislogik-expert', SID(i), sedda)
      expect(new Set(ids).size).toBe(ids.length)
      expect(ids.filter((id) => sedda.has(id))).toEqual([])
      const sorter = ids.map((id) => ALLA.find((q) => q.id === id)?.m8.v).filter(Boolean)
      for (const v of sorter) expect(sorter.filter((x) => x === v).length).toBeLessThanOrEqual(2)
      ids.forEach((id) => sedda.add(id))
      const meta = { alternativ_blandade: true, bank_version: 4, urval: ids }
      expect(matrisInnehall({ id: SID(i), test_type: 'matrislogik-expert', meta }).fragor.map((q) => q.id)).toEqual(ids)
    }
    const prov = valjUrval4('matrislogik-prov', SID(99), new Set())
    expect(new Set(prov).size).toBe(prov.length)
  })

  it('fria provet: två Grund, två Avancerad och en Expert med fem olika sorter, samma vid omladdning', () => {
    const niva = (id: string) => (['grund', 'avancerad', 'expert'] as const).find((n) => poolFor(n, 4).some((q) => q.id === id))
    for (let i = 0; i < 40; i++) {
      const f = questionsForToken(SID(i), 4)
      expect(f.map((q) => niva(q.id))).toEqual(['grund', 'grund', 'avancerad', 'avancerad', 'expert'])
      expect(questionsForToken(SID(i), 4).map((q) => q.id)).toEqual(f.map((q) => q.id))
    }
  })
})
