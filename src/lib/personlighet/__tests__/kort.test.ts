/**
 * Personlighetskortet (P4, skissen H1 till H5): de tre svaren ur det frysta
 * resultatet och läsningen på servern mot en fejkad klient. En fråga mot
 * personality_test_sessions, inget låst innehåll, inga tal.
 */

import { describe, expect, it } from 'vitest'
import { fejkDb } from '@/lib/personalityTest/__tests__/fejkDb'
import { sara, amir, elin } from '@/components/personlighet/resultat/__tests__/personer'
import { DRAG_FRASER } from '../innehall'
import { kortStyrka, kortSvar } from '../kort'
import { lasPersonlighetKort } from '../kort.server'
import { ALLA_FAKTORER, type Faktor, type Niva5, type PersonlighetResultat } from '../typer'

const U = '11111111-1111-4111-8111-111111111111'
const NU = new Date('2026-12-15T12:00:00Z').getTime()

function drag(niva: Niva5): Record<Faktor, { niva: Niva5 }> {
  return Object.fromEntries(ALLA_FAKTORER.map((f) => [f, { niva }])) as Record<Faktor, { niva: Niva5 }>
}

describe('kortets tre svar', () => {
  it('Sara: orden, grön med djuret, rekryterarläsningen för det tydligaste personlighetsdraget', () => {
    const s = kortSvar(sara())
    expect(s.orden).toBe('Omtänksam, eftertänksam och strukturerad')
    expect(s.farg).toBe('gron')
    expect(s.fargNamn).toBe('Grön, Lyssnaren')
    expect(s.djur).toBe('golden retrievern')
    expect(s.rekryterare).toBe('Kan läsas som någon som håller ihop gruppen.')
    expect(s.styrka.typ).toBe('omraden')
    if (s.styrka.typ === 'omraden') expect(s.styrka.namn.length).toBeGreaterThan(0)
  })

  it('Amir och Elin: färgens namn, mittemellan utan typnamn', () => {
    expect(kortSvar(amir()).fargNamn).toBe('Gul, Kontaktskaparen')
    const e = kortSvar(elin())
    expect(e.farg).toBe('mittemellan')
    expect(e.fargNamn).toBe('Mittemellan')
  })

  it('svar 3: två områden högst, krock med frasen, aldrig tal eller tankstreck', () => {
    const mer = kortStyrka({ drag: drag('tydligtMer') } as unknown as PersonlighetResultat)
    expect(mer.typ).toBe('omraden')
    if (mer.typ === 'omraden') expect(mer.namn.length).toBeLessThanOrEqual(2)
    const mindre = kortStyrka({ drag: drag('tydligtMindre') } as unknown as PersonlighetResultat)
    expect(mindre.typ).toBe('krock')
    if (mindre.typ === 'krock') expect(Object.values(DRAG_FRASER).map((d) => d.svarRedoFras)).toContain(mindre.fras)
    const text = JSON.stringify([kortSvar(sara()), kortSvar(amir()), kortSvar(elin()), mer, mindre])
    expect(text).not.toMatch(/av 100|%|—/)
  })
})

function sessionRad(p: Partial<Record<string, unknown>>) {
  return {
    id: 'sess-1',
    user_id: U,
    test_type: 'personlighet-grund',
    created_at: '2026-12-10T10:00:00Z',
    completed_at: null,
    answers: [],
    resultat: null,
    ...p,
  }
}

function medRakning(tabeller: Parameters<typeof fejkDb>[0]) {
  const db = fejkDb(tabeller)
  const fragor: string[] = []
  const from = db.klient.from
  db.klient.from = (t: string) => (fragor.push(t), from(t))
  return { ...db, fragor }
}

describe('lasPersonlighetKort mot en fejkad klient', () => {
  it('inget gjort: läget ny, en fråga mot sessionerna', async () => {
    const db = medRakning({ personality_test_sessions: [], anon_personality_samples: [] })
    const { kort, gjord } = await lasPersonlighetKort(db.klient, U, NU)
    expect(kort).toEqual({ lage: 'ny', gammalt: false })
    expect(gjord).toBe(false)
    expect(db.fragor.filter((t) => t === 'personality_test_sessions')).toHaveLength(1)
  })

  it('hämtat prov inom 90 dagar: färgen troligen och rubriken, inga poäng', async () => {
    const db = medRakning({
      personality_test_sessions: [],
      anon_personality_samples: [{ claimed_by: U, created_at: '2026-12-12T10:00:00Z', scores: { openness: 55, conscientiousness: 70, extraversion: 30, agreeableness: 85, neuroticism: 45 } }],
      personality_norms: [],
    })
    const { kort } = await lasPersonlighetKort(db.klient, U, NU)
    expect(kort.lage).toBe('fran_snabbtest')
    if (kort.lage !== 'fran_snabbtest') return
    expect(kort.farg).not.toBeNull()
    expect(kort.rubrik).toMatch(/^Troligen /)
    expect(kort.provDag).toBe('12 dec')
    expect(JSON.stringify(kort)).not.toMatch(/scores|openness|"z"/)
    expect(db.fragor.filter((t) => t === 'personality_test_sessions')).toHaveLength(1)
  })

  it('prov äldre än 90 dagar och inget gjort: läget ny med raden om det gamla provet', async () => {
    const db = medRakning({
      personality_test_sessions: [],
      anon_personality_samples: [{ claimed_by: U, created_at: '2026-09-01T10:00:00Z', scores: null }],
    })
    expect((await lasPersonlighetKort(db.klient, U, NU)).kort).toEqual({ lage: 'ny', gammalt: true })
  })

  it('50 klart: de tre svaren ur det frysta resultatet, länken till resultatet, Fördjupat inte gjort', async () => {
    const db = medRakning({
      personality_test_sessions: [sessionRad({ completed_at: '2026-12-14T10:00:00Z', resultat: sara() })],
      anon_personality_samples: [],
    })
    const { kort, gjord } = await lasPersonlighetKort(db.klient, U, NU)
    expect(gjord).toBe(true)
    expect(kort.lage).toBe('klar')
    if (kort.lage !== 'klar') return
    expect(kort.antal).toBe(50)
    expect(kort.dag).toBe('14 dec')
    expect(kort.resultatHref).toBe('/dashboard/tester/personlighet-grund/test/sess-1/results')
    expect(kort.svar.orden).toBe('Omtänksam, eftertänksam och strukturerad')
    expect(kort.fordjupat).toEqual({ klar: false, pagar: null })
    expect(db.fragor.filter((t) => t === 'personality_test_sessions')).toHaveLength(1)
  })

  it('Premium med 120 klart: det fördjupade resultatet, steg 3 klart', async () => {
    const db = medRakning({
      personality_test_sessions: [
        sessionRad({ id: 'sess-50', completed_at: '2026-12-01T10:00:00Z', created_at: '2026-12-01T09:50:00Z', resultat: sara() }),
        sessionRad({ id: 'sess-120', test_type: 'personlighet-avancerad', completed_at: '2026-12-14T10:00:00Z', created_at: '2026-12-14T09:45:00Z', resultat: sara(120) }),
      ],
      anon_personality_samples: [],
    })
    const { kort } = await lasPersonlighetKort(db.klient, U, NU)
    expect(kort.lage).toBe('klar')
    if (kort.lage !== 'klar') return
    expect(kort.antal).toBe(120)
    expect(kort.test).toBe('personlighet-avancerad')
    expect(kort.fordjupat.klar).toBe(true)
  })

  it('påbörjat utan resultat: läget pagaende med antalet besvarade', async () => {
    const answers = Array.from({ length: 12 }, (_, i) => ({ questionId: `g-${i}`, value: 3 }))
    const db = medRakning({
      personality_test_sessions: [sessionRad({ created_at: '2026-12-14T10:00:00Z', answers })],
      anon_personality_samples: [],
    })
    expect((await lasPersonlighetKort(db.klient, U, NU)).kort).toEqual({ lage: 'pagaende', test: 'personlighet-grund', pagar: { besvarade: 12, antal: 50 } })
  })
})
