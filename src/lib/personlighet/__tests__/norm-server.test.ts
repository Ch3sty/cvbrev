import { describe, expect, it } from 'vitest'
import { computeScores } from '@/lib/personalityTest/scoring'
import { ITEMS_GRUND_V2 } from '@/lib/personalityTest/itemsGrundV2'
import { egenStatistik, uppdateraNormer, type SessionRad } from '../norm.server'
import { fejkDb } from '@/lib/personalityTest/__tests__/fejkDb'

function rad(id: string, user: string, lut: number, over: Partial<SessionRad> = {}): SessionRad {
  const answers = ITEMS_GRUND_V2.map((i, n) => {
    const bas = 3 + lut + (n % 2 ? 0.4 : -0.4)
    return { questionId: i.id, value: Math.max(1, Math.min(5, Math.round(i.reverse ? 6 - bas : bas))) as 1 }
  })
  return {
    id,
    user_id: user,
    test_type: 'personlighet-grund',
    test_version: 'grund-v2',
    answers,
    scores: computeScores(ITEMS_GRUND_V2, answers).scores,
    facet_scores: null,
    time_spent: 400,
    completed_at: `2026-12-0${id.length}T10:00:00Z`,
    ...over,
  }
}

describe('egen norm (spec 3.1)', () => {
  it('första sessionen per konto, utan undantagna konton och utan normfiltrets fall', () => {
    const rader = [
      rad('a', 'u1', 1),
      rad('b', 'u1', -1), // andra försöket, räknas inte
      rad('c', 'u2', 0.5),
      rad('d', 'qa', 1), // undantaget konto
      rad('e', 'u3', 1, { time_spent: 20 }), // för snabbt
      rad('f', 'u4', 1, { test_version: null }), // v1, annan version
    ]
    const s = egenStatistik(rader, 'grund-v2', new Set(['qa']))
    expect(s.n).toBe(2)
    expect(egenStatistik(rader, 'grund-v1', new Set()).n).toBe(1)
    // Provets norm ur grund-v2-sessionernas 20 provpåståenden.
    expect(egenStatistik(rader, 'prov', new Set(['qa'])).n).toBeGreaterThanOrEqual(2)
  })

  it('månadsnormen skrivs en gång och aldrig utan egna observationer', async () => {
    const db = fejkDb({
      personality_norms: [],
      personality_test_sessions: [rad('a', 'u1', 1) as never, rad('c', 'u2', 0.5) as never],
    })
    const nu = new Date('2027-01-01T00:05:00Z')
    const ut = await uppdateraNormer(db.klient, nu)
    expect(ut['grund-v2-2027-01']).toBe(2)
    expect(ut['avancerad-v1-2027-01']).toBe(0)
    expect(db.tabeller.personality_norms.map((r) => r.norm_version).sort()).toEqual(['grund-v2-2027-01', 'prov-2027-01'])
    const igen = await uppdateraNormer(db.klient, nu)
    expect(igen['grund-v2-2027-01']).toBe('fanns')
    expect(db.tabeller.personality_norms).toHaveLength(2)
  })
})
