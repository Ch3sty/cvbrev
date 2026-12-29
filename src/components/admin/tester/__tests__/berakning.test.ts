import { describe, expect, it } from 'vitest'
import { dagRubrik, figurLayout, frageKo, grupperaDagar, kommandeProv, lasHanteradBody, perTyp, svarsfordelning, testNamn, type Session } from '../berakning'

const s = (user_id: string, started_at: string, klar = true, test_type = 'matrislogik-pass'): Session => ({
  user_id, started_at, completed_at: klar ? started_at : null, test_type,
})

describe('dagar per person', () => {
  it('räknar olika dagar i svensk tid', () => {
    // 22.30 och 23.30 UTC är samma dygn i UTC men två dagar i Sverige.
    const g = grupperaDagar([s('a', '2026-12-01T22:30:00Z'), s('a', '2026-12-01T23:30:00Z'), s('b', '2026-12-01T08:00:00Z'), s('b', '2026-12-01T09:00:00Z'),
      ...[1, 2, 3, 4].map((d) => s('c', `2026-12-0${d}T08:00:00Z`))])
    expect(g).toEqual({ personer: 3, en: 1, nagra: 1, manga: 1 })
    expect(dagRubrik(g, 30)).toBe('1 av 3 testade bara en dag')
    expect(dagRubrik({ personer: 0, en: 0, nagra: 0, manga: 0 }, 7)).toBe('Ingen har testat på 7 dagar')
  })

  it('krymper figurerna när de blir många', () => {
    expect(figurLayout([35, 17, 6])).toEqual({ rader: 4, bredd: 40, per: 1 })
    expect(figurLayout([110, 40, 10]).per).toBe(1)
    expect(figurLayout([2000, 400, 100]).per).toBeGreaterThan(1)
  })
})

describe('avhopp per typ', () => {
  it('grupperar typerna och räknar inte pågående som avbrutna', () => {
    const nu = new Date('2026-12-29T12:00:00Z').getTime()
    const r = perTyp([s('a', '2026-12-10T08:00:00Z'), s('a', '2026-12-10T08:00:00Z', false, 'matrislogik'), s('b', '2026-12-29T11:00:00Z', false), s('b', '2026-12-10T08:00:00Z', true, 'talserier-grund')], nu)
    expect(r).toEqual({ rader: [{ namn: 'Matriser', paborjade: 2, slutforda: 1 }, { namn: 'Talserier', paborjade: 1, slutforda: 1 }], pagaende: 1 })
    expect(testNamn('figurserie-nivakoll')).toBe(testNamn('figurserier-grund'))
    expect(testNamn('nytt-test')).toBe('nytt-test')
  })
})

describe('provdatum', () => {
  it('tar med i dag, sorterar över årsskiftet och räknar 14 dagar', () => {
    const p = (provdatum: string) => ({ id: provdatum, namn: null, epost: null, provdatum })
    const r = kommandeProv([p('2027-01-13'), p('2026-12-28'), p('2027-01-12'), p('2026-12-29')], '2026-12-29')
    expect(r.alla.map((x) => x.provdatum)).toEqual(['2026-12-29', '2027-01-12', '2027-01-13'])
    expect(r.snart).toBe(2)
  })
})

describe('rapporterna', () => {
  it('ger en rad per fråga med fel facit först', () => {
    const r = (q_id: string, orsak: string, created_at: string) => ({ id: q_id + created_at, q_id, test_kind: 'matris', orsak, created_at })
    const ko = frageKo([r('x', 'annat', '2026-11-01'), r('y', 'ratt_svar_fel', '2026-12-01'), r('z', 'annat', '2026-10-01'), r('z', 'ratt_svar_fel', '2026-12-05')])
    expect(ko.map((k) => [k.id, k.antal])).toEqual([['z2026-12-05', 2], ['y2026-12-01', 1], ['x2026-11-01', 1]])
  })

  it('släpper bara igenom giltiga anrop', () => {
    const id = '11111111-1111-4111-8111-111111111111'
    expect(lasHanteradBody({ ids: [id, id], utfall: 'rattad', nyckel: 'abcdefgh' })).toEqual({ ids: [id], utfall: 'rattad', nyckel: 'abcdefgh' })
    expect(lasHanteradBody({ ids: [id], utfall: 'annat', nyckel: 'abcdefgh' })).toBeNull()
    expect(lasHanteradBody({ ids: ['x'], utfall: 'rattad', nyckel: 'abcdefgh' })).toBeNull()
    expect(lasHanteradBody({ ids: [], utfall: 'rattad', nyckel: 'abcdefgh' })).toBeNull()
    expect(lasHanteradBody({ ids: [id], utfall: 'rattad', nyckel: 'kort' })).toBeNull()
  })

  it('fördelar svaren på alternativen och märker facit och valet', () => {
    const f = svarsfordelning({ '4': 5, '5': 2, vet_inte: 1 }, ['A', 'B', 'C', 'D', 'E', 'F'], 4, 5)
    expect(f).toHaveLength(7)
    expect(f[4]).toEqual({ etikett: 'E', antal: 5, andel: 0.625, ratt: true, valt: false })
    expect(f[5]).toMatchObject({ antal: 2, valt: true })
    expect(f[6]).toMatchObject({ etikett: 'Vet inte', antal: 1, ratt: false })
    expect(svarsfordelning(null, ['A', 'B'], 0, null).every((x) => x.andel === 0)).toBe(true)
    expect(svarsfordelning({}, ['A'], 0, -1)[1].valt).toBe(true)
  })
})
