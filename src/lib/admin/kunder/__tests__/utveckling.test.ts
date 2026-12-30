import { describe, expect, it } from 'vitest'
import { luckor, nyaKonton, varitInne } from '../utveckling'
import { STANDARDFILTER, antalFilter, filterFranSok, matchar, narMedTid, narVar, skapadeRubrik, sokFranFilter } from '../urval'
import { kundRad } from './rad'

// 30 december kl. 00.30 svensk tid: UTC ligger kvar på den 29.
const NU = Date.parse('2026-12-29T23:30:00Z')

describe('periodens staplar', () => {
  it('slutar i dag, i svensk tid, utan luckor', () => {
    const d = luckor('30', '2026-12-30')
    expect([d.length, d[0].fran, d[29].till]).toEqual([30, '2026-12-01', '2026-12-30'])
    const v = luckor('90', '2026-12-30')
    expect([v.length, v[12].fran, v[12].till, v[11].till]).toEqual([13, '2026-12-24', '2026-12-30', '2026-12-23'])
    const m = luckor('ar', '2026-03-31')
    expect([m[0].fran, m[10].fran, m[10].till, m[11].till]).toEqual(['2025-04-01', '2026-02-01', '2026-02-28', '2026-03-31'])
  })
})

describe('nya konton', () => {
  it('räknar på svensk dag, jämför med perioden innan och hoppar över testkonton', () => {
    const r = nyaKonton(
      [
        kundRad({ skapad: '2026-12-29T23:10:00Z' }),
        kundRad({ skapad: '2026-12-01T10:00:00Z' }),
        kundRad({ skapad: '2026-11-30T10:00:00Z' }),
        kundRad({ skapad: '2026-10-31T10:00:00Z' }),
        kundRad({ skapad: '2026-12-10T10:00:00Z', undantag: 'test' }),
      ],
      '30',
      NU
    )
    expect([r.totalt, r.innan, r.staplar[29].antal, r.staplar[0].antal]).toEqual([2, 1, 1, 1])
  })
})

describe('har varit inne', () => {
  it('räknar varje användare en gång per stapel och tar med senaste besöket', () => {
    const rader = [
      kundRad({ id: 'a', senast: '2026-12-29T23:10:00Z' }),
      kundRad({ id: 'b' }),
      kundRad({ id: 't', undantag: 'admin', senast: '2026-12-29T10:00:00Z' }),
    ]
    const r = varitInne(
      [['2026-12-28', 'a'], ['2026-12-28', 'b'], ['2026-12-28', 't'], ['2026-12-28', 'raderad']],
      [['2026-12-28', 'a'], ['2026-12-28', 'a'], ['2026-12-28', 't']],
      rader,
      '30',
      NU
    )
    expect([r.anvandare, r.inloggningar, r.staplar[27].antal, r.staplar[29].antal]).toEqual([2, 2, 2, 1])
  })
})

describe('filtret på när kontot skapades', () => {
  it('överlever adressen och räknas som ett filter', () => {
    const f = { ...STANDARDFILTER, skapatFran: '2026-12-24', skapatTill: '2026-12-30', period: '90' as const }
    expect(filterFranSok(Object.fromEntries(new URLSearchParams(sokFranFilter(f))))).toEqual(f)
    expect(antalFilter(f)).toBe(1)
    expect(filterFranSok({ skapat: '2026-99-99', till: 'x', period: '7' })).toEqual(STANDARDFILTER)
  })
  it('går på svensk dag, med båda ändarna', () => {
    const f = { ...STANDARDFILTER, skapatFran: '2026-12-30', skapatTill: '2026-12-30' }
    expect(matchar(kundRad({ skapad: '2026-12-29T23:10:00Z' }), f, NU)).toBe(true)
    expect(matchar(kundRad({ skapad: '2026-12-29T22:10:00Z' }), f, NU)).toBe(false)
    expect(skapadeRubrik(f)).toBe('Skapade 30 dec')
  })
  it('skriver dagarna så att de går att läsa', () => {
    expect(narMedTid('2026-12-29T23:10:00Z', NU)).toBe('I dag 00.10')
    expect(narVar('2026-12-29T10:00:00Z', NU)).toBe('I går')
    expect(narVar('2025-11-12T10:00:00Z', NU)).toBe('12 nov 2025')
  })
})
