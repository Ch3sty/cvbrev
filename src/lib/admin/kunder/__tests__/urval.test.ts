import { describe, expect, it } from 'vitest'
import { csvCell } from '../csv'
import {
  GRUPPER,
  STANDARDFILTER,
  filterFranSok,
  franText,
  kallaText,
  matchar,
  perVecka,
  radEtikett,
  raknaGrupper,
  sokFranFilter,
  sortera,
  type KundFilter,
} from '../urval'
import { kundRad } from './rad'

const NU = Date.parse('2026-12-29T12:00:00Z')
const f = (over: Partial<KundFilter>): KundFilter => ({ ...STANDARDFILTER, ...over })
const id = (n: number) => `id-${n}`

const RADER = [
  kundRad({ id: id(1), status: 'active', periodSlut: '2027-01-28T12:00:00Z', senast: '2026-12-28T12:00:00Z' }),
  kundRad({ id: id(2), status: 'active', uppsagd: true, periodSlut: '2027-01-14T12:00:00Z', senast: '2026-12-01T12:00:00Z' }),
  kundRad({ id: id(3), status: 'trialing', periodSlut: '2027-02-01T12:00:00Z', senast: '2026-12-28T12:00:00Z' }),
  kundRad({ id: id(4), status: 'canceled', uppsagd: true, periodSlut: '2026-12-09T12:00:00Z' }),
  kundRad({ id: id(5), premiumKalla: 'onetime_1d', premiumTill: '2026-12-30T08:00:00Z', senast: '2026-12-29T08:00:00Z' }),
  kundRad({ id: id(6), premiumKalla: 'onetime_1d', premiumTill: '2026-12-02T08:00:00Z' }),
  kundRad({ id: id(7), skapad: '2026-12-27T12:00:00Z', kalla: 'smakprov:matrigma-test', referrer: 'www.google.com' }),
  kundRad({ id: id(8), status: 'active', undantag: 'admin' }),
]

describe('rutorna', () => {
  it('visar samma tal som listan ger', () => {
    const antal = raknaGrupper(RADER, NU)
    for (const g of GRUPPER) {
      expect(antal[g.nyckel], g.nyckel).toBe(RADER.filter((r) => matchar(r, f({ grupp: g.nyckel }), NU)).length)
    }
    expect(antal).toEqual({ alla: 7, betalar: 4, slutar: 1, tysta: 1, tidigare: 2, nya: 1 })
  })

  it('en uppsagd som löper ut räknas som uppsagd, en avslutad gör det inte', () => {
    expect(radEtikett(RADER[1], NU)).toMatchObject({ text: 'Slutar 14 jan', ton: 'rod' })
    expect(matchar(RADER[3], f({ grupp: 'slutar' }), NU)).toBe(false)
  })
})

describe('filtren', () => {
  it('källan läses ur kalla', () => {
    expect(RADER.filter((r) => matchar(r, f({ kalla: 'smakprov:matrigma-test' }), NU)).map((r) => r.id)).toEqual([id(7)])
    expect(kallaText('smakprov:matrigma-test')).toBe('Smakprovet Matrigma test')
    expect(franText(RADER[6])).toBe('Google')
  })

  it('prov inom fjorton dagar', () => {
    const med = (provdatum: string) => matchar(kundRad({ provdatum }), f({ prov: true }), NU)
    expect([med('2026-12-29'), med('2027-01-12'), med('2027-01-13'), med('2026-12-28')]).toEqual([true, true, false, false])
  })

  it('går till adressen och tillbaka utan att tappa något', () => {
    const start = f({ grupp: 'slutar', paket: 'premium', inne: 'tyst', fran: 'bing', kalla: 'direkt', prov: true, sok: 'å & ö', sortering: 'nasta', sida: 3 })
    expect(filterFranSok(Object.fromEntries(new URLSearchParams(sokFranFilter(start).slice(1))))).toEqual(start)
    expect(sokFranFilter(STANDARDFILTER)).toBe('')
  })

  it('okända värden faller till standard, och äldre länkar till betalande fungerar', () => {
    expect(filterFranSok({ grupp: 'guld', sortering: 'drop table', sida: '-2', paket: ['x', 'premium'] })).toEqual(STANDARDFILTER)
    expect(filterFranSok({ grupp: 'betalande' }).grupp).toBe('betalar')
    expect(filterFranSok({ sok: 'a'.repeat(500) }).sok).toHaveLength(80)
  })

  it('sorterar på det som händer först', () => {
    expect(sortera(RADER, 'nasta', NU).slice(0, 3).map((r) => r.id)).toEqual([id(5), id(2), id(1)])
  })
})

describe('perVecka', () => {
  it('den sista är de senaste sju dagarna', () => {
    expect(perVecka(['2026-12-29T11:00:00Z', '2026-12-23T12:00:01Z', '2026-12-21T12:00:00Z', '2026-01-01T12:00:00Z'], NU)).toEqual([0, 0, 0, 0, 0, 0, 1, 2])
  })
})

describe('csvCell', () => {
  it.each(['=1+1', '+46', '-2', '@SUM(A1)', '\t=1', ' =1', '＝1'])('%j körs aldrig som formel', (v) => {
    expect(csvCell(v)).toMatch(/^"'/)
  })
  it('vanlig text och tal lämnas som de är', () => {
    expect([csvCell('Anna'), csvCell(3), csvCell(null), csvCell('a"b')]).toEqual(['"Anna"', '"3"', '""', '"a""b"'])
  })
})
