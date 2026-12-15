import { describe, expect, it } from 'vitest'
import { computeScores } from '@/lib/personalityTest/scoring'
import { ITEMS_GRUND } from '@/lib/personalityTest/itemsGrund'
import { frysOmSaknas, type SessionForResultat } from '../resultat.server'
import { fejkDb } from '@/lib/personalityTest/__tests__/fejkDb'

const U1 = '11111111-1111-4111-8111-111111111111'

function v1Rad(): SessionForResultat {
  const answers = ITEMS_GRUND.map((i, n) => ({ questionId: i.id, value: ((n % 5) + 1) as 1 }))
  const p = computeScores(ITEMS_GRUND, answers)
  return {
    id: 'sess-1',
    user_id: U1,
    test_type: 'personlighet-grund',
    test_version: null,
    answers,
    scores: p.scores,
    facet_scores: null,
    time_spent: 400,
    completed_at: '2026-11-01T10:00:00Z',
    snabbtest_token: null,
    resultat: null,
    norm_version: null,
  }
}

describe('v1 fryses vid första visningen (spec 2.3)', () => {
  it('skriver en gång, villkorat på resultat is null, och ändras inte när normen byts', async () => {
    const rad = v1Rad()
    const scoresFore = JSON.stringify(rad.scores)
    const db = fejkDb({ personality_test_sessions: [rad as never], personality_norms: [] })
    const forsta = await frysOmSaknas(db.klient, { ...rad })
    expect(forsta?.testVersion).toBe('grund-v1')
    expect(db.logg).toEqual(['update personality_test_sessions 1'])
    const lagrad = db.tabeller.personality_test_sessions[0] as unknown as SessionForResultat
    expect(lagrad.norm_version).toBe(forsta?.normVersion)
    expect(JSON.stringify(lagrad.scores)).toBe(scoresFore)

    // En ny normversion dyker upp: det frysta resultatet står kvar.
    db.tabeller.personality_norms.push({ norm_version: 'grund-v1-2027-01', test_version: 'grund-v1', params: { drag: {} }, n_egen: 9 })
    const andra = await frysOmSaknas(db.klient, lagrad)
    expect(andra).toEqual(forsta)
    expect(db.logg).toHaveLength(1)
  })

  it('har någon annan hunnit före läses deras resultat', async () => {
    const rad = v1Rad()
    const deras = { schema: 1, normVersion: 'annan' }
    const db = fejkDb({ personality_test_sessions: [{ ...rad, resultat: deras } as never] })
    const r = await frysOmSaknas(db.klient, rad)
    expect(r).toEqual(deras)
  })

  it('en oavslutad session fryses inte', async () => {
    const db = fejkDb({ personality_test_sessions: [] })
    expect(await frysOmSaknas(db.klient, { ...v1Rad(), completed_at: null })).toBeNull()
    expect(db.logg).toEqual([])
  })
})
