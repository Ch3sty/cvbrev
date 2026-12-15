/**
 * Din arbetsstil i resultatet (D3): bara arketypen, spektrana i band och
 * energin. Inga råpoäng och ingen intervjuträning lämnar servern.
 */

import { describe, expect, it, vi } from 'vitest'

vi.mock('next/headers', () => ({ cookies: async () => ({}) }))
vi.mock('@/lib/supabase/server', () => ({ createServerClient: vi.fn() }))
vi.mock('@/lib/supabase/verifierad-anvandare', () => ({ hamtaVerifieradAnvandare: vi.fn() }))

import { ALLA_DELAR } from '../norm'
import { arbetsstilFor } from '../resultat-sida.server'

const SCORES = { openness: 55, conscientiousness: 80, extraversion: 35, agreeableness: 85, neuroticism: 40 }

function facetter(): Record<string, number> {
  // Tydliga utslag så att rapporten kvalificerar.
  const ut: Record<string, number> = {}
  ALLA_DELAR.forEach((d, i) => (ut[d] = i % 3 === 0 ? 88 : i % 3 === 1 ? 15 : 55))
  return ut
}

describe('arbetsstilFor', () => {
  it('ger arketyp, spektra i band och energi, aldrig råpoäng eller övningar', () => {
    const a = arbetsstilFor({ scores: SCORES as never, facet_scores: facetter() as never })
    expect(a).not.toBeNull()
    expect(Object.keys(a!).sort()).toEqual(['energi', 'spektra', 'text', 'titel'])
    const json = JSON.stringify(a)
    expect(json).not.toMatch(/interview|STAR|lyssnar/i)
    for (const s of a!.spektra) expect([1, 2, 3, 4, 5]).toContain(s.band)
    for (const v of Object.values(SCORES)) expect(json).not.toContain(`:${v}`)
  })

  it('utan facetter (personlighetstestet) finns ingen arbetsstil', () => {
    expect(arbetsstilFor({ scores: SCORES as never, facet_scores: null })).toBeNull()
  })
})
