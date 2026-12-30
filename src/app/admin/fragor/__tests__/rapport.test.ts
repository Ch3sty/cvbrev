// @vitest-environment node
import { describe, expect, it, vi } from 'vitest'

vi.mock('@/lib/supabase/admin', () => ({ getSupabaseAdmin: () => ({}) }))

import { fragaFakta, hittaSvar } from '../rapport-data'
import { visaKind } from '../visaKind'
import { allaSpatial } from '@/lib/spatialV1/select'
import { allaTalserier, gamlaTalserier } from '@/lib/talserierV1/select'
import { m } from '@/lib/talserierV1/m6/rita'
import { allaFigurFragor } from '@/lib/figurserierV1/select'

describe('testtypen ur en rapport', () => {
  it.each([
    ['sp-a-b-15', 'matris', 'spatial'],
    ['ts-g-x-01', 'matris', 'talserie'],
    ['of-g-x-01', 'matris', 'ordforrad'],
    ['fs-g-vrid-01', 'matris', 'figurserie'],
    ['fsb-g-vrid-01', 'matris', 'figurserie'],
    ['dd-a-d2-103', 'matris', 'deduktiv'],
    ['v2-p08-preventive-healthcare:0', 'verbal', 'verbal'],
    ['v7e-v3-over-16', 'matris', 'matris'],
  ])('%s blir rätt', (id, sparad, vantat) => expect(visaKind(sparad, id)).toBe(vantat))
})

describe('frågans alternativ och facit', () => {
  it('finns för alla frågor som är rapporterade i dag', () => {
    for (const id of ['v7e-v3-over-16', 'v7-a-ring-latin3', 'sp-a-b-15', 'sp-g-c-10', 'dd-a-d2-103', 'v2-p08-preventive-healthcare:0']) {
      const f = fragaFakta(visaKind('matris', id), id)
      expect(f, id).not.toBeNull()
      expect(f!.etiketter[f!.ratt], id).toBeTruthy()
    }
  })

  it('stämmer för talserier, spatiala och bryter mönstret', () => {
    const ts = gamlaTalserier()[0]
    expect(fragaFakta('talserie', ts.id)).toMatchObject({ ratt: ts.correctAnswer })
    // Version 6, två tal: etiketten på rätt plats är facit.
    const par = allaTalserier().find((q) => 'rad' in q && q.form === 'par')!
    const f = fragaFakta('talserie', par.id)!
    expect(f.etiketter[f.ratt]).toBe('facit' in par ? par.facit.map(m).join(' och ') : '')
    const sp = allaSpatial()[0]
    expect(fragaFakta('spatial', sp.id)!.etiketter).toHaveLength(sp.options.length)
    const br = allaFigurFragor().find((q) => q.form === 'bryter')!
    expect(fragaFakta('figurserie', br.id)!.etiketter).toHaveLength(br.rad.length)
    expect(fragaFakta('matris', 'finns-inte')).toBeNull()
  })
})

describe('svaret i testet', () => {
  it('läser de nya svaren, Vet inte och de äldre verbala', () => {
    const a = [{ q_id: 'x', visat: 1, selected: 3, correct: false, time_spent: 9 }, { q_id: 'y', selected: -1, correct: false }]
    expect(hittaSvar(a, 'x', 'matrislogik')).toEqual({ valt: 3, visat: 1, ratt: false, sekunder: 9 })
    expect(hittaSvar(a, 'y', 'matrislogik')).toEqual({ valt: -1, visat: null, ratt: false, sekunder: null })
    expect(hittaSvar([{ passageId: 'p', statementIndex: 2, answer: 'false', isCorrect: true, timeSpent: 12 }], 'p:2', 'verbal-resonemang')).toMatchObject({ valt: 1, ratt: true })
    expect(hittaSvar(a, 'z', 'matrislogik')).toBeNull()
    expect(hittaSvar(null, 'x', null)).toBeNull()
  })
})
