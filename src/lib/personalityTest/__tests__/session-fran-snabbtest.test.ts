import { describe, expect, it } from 'vitest'
import { skapaPersonlighetSession } from '../skapaSession.server'
import { fejkDb } from './fejkDb'

const U1 = '11111111-1111-4111-8111-111111111111'
const U2 = '22222222-2222-4222-8222-222222222222'
const TOKEN = 'f5ae063c-b3f4-4e16-b441-eed30f9affea'
const NU = new Date('2026-12-15T12:00:00Z').getTime()
const dagarSedan = (d: number) => new Date(NU - d * 86400000).toISOString()

function prov(over: Record<string, unknown> = {}) {
  return {
    token: TOKEN,
    answers: Array.from({ length: 20 }, (_, i) => ({ id: `s-${String(i + 1).padStart(2, '0')}`, value: 4 })),
    scores: {},
    source_slug: null,
    user_id: null,
    claimed_by: U1,
    created_at: dagarSedan(10),
    expires_at: null,
    ...over,
  }
}

describe('ny session från snabbtestet (spec 4.3)', () => {
  it('kopierar provets 20 svar och bär token och version', async () => {
    const db = fejkDb({ anon_personality_samples: [prov()], personality_test_sessions: [] })
    const s = await skapaPersonlighetSession(db.klient, U1, 'personlighet-grund', TOKEN, NU)
    expect(s.ok).toBe(true)
    if (!s.ok) return
    expect(s.franSnabbtest).toBe(true)
    expect(s.session).toMatchObject({ test_version: 'grund-v2', snabbtest_token: TOKEN })
    expect((s.session.answers as unknown[]).length).toBe(20)
    expect((s.session.answers as Array<{ questionId: string }>)[0]).toEqual({ questionId: 's-01', value: 4 })
  })

  it('annans prov ger 404 och ingen session', async () => {
    const db = fejkDb({ anon_personality_samples: [prov({ claimed_by: U2 })], personality_test_sessions: [] })
    const s = await skapaPersonlighetSession(db.klient, U1, 'personlighet-grund', TOKEN, NU)
    expect(s).toEqual({ ok: false, status: 404, fel: 'Provet finns inte' })
    expect(db.tabeller.personality_test_sessions).toHaveLength(0)
  })

  it('91 dagar gammalt prov ger en session utan svar och utan token', async () => {
    const db = fejkDb({ anon_personality_samples: [prov({ created_at: dagarSedan(91) })], personality_test_sessions: [] })
    const s = await skapaPersonlighetSession(db.klient, U1, 'personlighet-grund', TOKEN, NU)
    expect(s.ok).toBe(true)
    if (!s.ok) return
    expect(s.franSnabbtest).toBe(false)
    expect(s.session).toMatchObject({ test_version: 'grund-v2', snabbtest_token: null, answers: [] })
  })

  it('idempotent: samma token ger samma påbörjade session', async () => {
    const db = fejkDb({ anon_personality_samples: [prov()], personality_test_sessions: [] })
    const a = await skapaPersonlighetSession(db.klient, U1, 'personlighet-grund', TOKEN, NU)
    const b = await skapaPersonlighetSession(db.klient, U1, 'personlighet-grund', TOKEN, NU)
    expect(a.ok && b.ok).toBe(true)
    if (!a.ok || !b.ok) return
    expect(b.aterbrukad).toBe(true)
    expect(b.session.id).toBe(a.session.id)
    expect(db.tabeller.personality_test_sessions).toHaveLength(1)
  })

  it('utan prov: grund-v2 utan svar; fördjupat: avancerad-v1', async () => {
    const db = fejkDb({ personality_test_sessions: [] })
    const g = await skapaPersonlighetSession(db.klient, U1, 'personlighet-grund', null, NU)
    const a = await skapaPersonlighetSession(db.klient, U1, 'personlighet-avancerad', TOKEN, NU)
    expect(g.ok && g.session).toMatchObject({ test_version: 'grund-v2', answers: [] })
    expect(a.ok && a.session).toMatchObject({ test_version: 'avancerad-v1', snabbtest_token: null })
  })
})
