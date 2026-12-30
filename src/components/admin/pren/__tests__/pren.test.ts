import { describe, expect, it } from 'vitest'
import { byggKalender, kortDag, perVecka, summeraKalender, visaNamn, type KalenderKund } from '../kalender'
import { perManad, sammanstallSkal, skalMening, type SkalProfil, type SkalRad } from '../skal'
import { forraManaden, inbetaltManad } from '../inbetalt'
import type { KopRad } from '@/lib/admin/kop'

const NU = '2026-12-29T20:00:00Z'
const kund = (tid: string, x: Partial<KalenderKund> = {}): KalenderKund => ({
  id: tid, namn: null, epost: null, tid, slutar: false, kr: 149, skal: null, ...x,
})

describe('kalendern', () => {
  it('går över årsskiftet med rätt datum och månadsnamn', () => {
    const d = byggKalender([], NU)
    expect(d).toHaveLength(31)
    expect(d[0]).toMatchObject({ dag: '2026-12-29', manad: 'december' })
    expect(d[3]).toMatchObject({ dag: '2027-01-01', datum: 1, manad: 'januari' })
    expect(d[30].dag).toBe('2027-01-28')
    expect(d.filter((x) => x.manad)).toHaveLength(2)
  })

  it('räknar dagen i svensk tid, inte UTC', () => {
    const d = byggKalender([kund('2026-12-31T23:30:00Z')], NU)
    expect(d.find((x) => x.fornyas.length)?.dag).toBe('2027-01-01')
    // Sent på kvällen i Sverige är det redan nästa dag.
    expect(byggKalender([], '2026-12-29T23:10:00Z')[0].dag).toBe('2026-12-30')
  })

  it('håller dagarna över sommartidens byte', () => {
    const d = byggKalender([kund('2027-03-28T22:30:00Z')], '2027-03-20T12:00:00Z')
    expect(new Set(d.map((x) => x.dag)).size).toBe(31)
    expect(d.find((x) => x.fornyas.length)?.dag).toBe('2027-03-29')
  })

  it('tar bort passerade och för sena, och summerar', () => {
    const d = byggKalender(
      [
        kund('2026-12-29T10:00:00Z'),
        kund('2027-01-28T18:00:00Z'),
        kund('2027-01-29T18:00:00Z'),
        kund('2027-01-04T08:00:00Z', { slutar: true }),
        kund('2027-01-05T08:00:00Z', { kr: null }),
      ],
      NU,
    )
    expect(summeraKalender(d)).toEqual({ fornyasKr: 149, forsvinnerKr: 149, fornyas: 2, slutar: 1, utanPris: 1, styckpris: null })
  })

  it('delar mobilens lista på måndagar och hoppar över tomma veckor', () => {
    const v = perVecka(byggKalender([kund('2026-12-30T09:00:00Z'), kund('2027-01-04T09:00:00Z'), kund('2027-01-17T09:00:00Z')], NU))
    expect(v.map((x) => x.rubrik)).toEqual(['29 dec till 3 jan', '4 till 10 jan', '11 till 17 jan'])
    expect(kortDag('2027-01-04')).toBe('4 jan')
  })

  it('visar förnamn, annars e-post', () => {
    expect(visaNamn({ namn: 'Bo Exempel', epost: 'x' })).toBe('Bo')
    expect(visaNamn({ namn: ' ', epost: 'bo@exempel.se' })).toBe('bo@exempel.se')
  })
})

const rad = (user_id: string, reason: string, klar: boolean, free_text: string | null = null): SkalRad => ({
  user_id, reason, completed_cancel: klar, free_text, created_at: '2026-11-01T10:00:00Z',
})
const profil = (id: string, status: string, uppsagd = false, slut: string | null = null): SkalProfil => ({
  id, namn: null, epost: null, subscription_status: status, cancel_at_period_end: uppsagd, current_period_end: slut,
})

describe('skälen', () => {
  const data = sammanstallSkal(
    [rad('a', 'fick_jobb', true, ' Tack '), rad('b', 'for_dyrt', false), rad('b', 'for_dyrt', true), rad('c', 'anvander_inte', false), rad('d', 'for_dyrt', false)],
    [profil('c', 'active'), profil('d', 'canceled', false, '2026-09-20T00:00:00Z'), profil('e', 'active', true)],
    4,
    '2026-09-01T00:00:00Z',
  )

  it('räknar bara fullföljda, och den som gjorde klart senare är inte avbruten', () => {
    expect(data.perSkal.find((s) => s.nyckel === 'for_dyrt')?.antal).toBe(1)
    expect(data.perSkal.reduce((s, x) => s + x.antal, 0)).toBe(2)
    expect(data.avbrutna.map((a) => [a.id, a.kundIdag])).toEqual([['c', true], ['d', false]])
  })

  it('räknar uppsägningar utan skäl och pekar ut dem som går', () => {
    expect(data.utanSkal).toBe(2)
    expect(data.utanSkalKonton.map((p) => p.id)).toEqual(['e'])
    expect(data.svar).toMatchObject([{ id: 'a', text: 'Tack', skal: 'Fick jobb' }])
  })

  it('säger inte att någon stannade när hen har slutat', () => {
    expect(skalMening(data)).toContain('en av dem betalar fortfarande')
    expect(skalMening({ ...data, avbrutna: data.avbrutna.filter((a) => !a.kundIdag) })).toContain('betalar inte i dag')
    expect(skalMening({ ...data, uppsagda: 0 })).toBe('Ingen har sagt upp sedan september.')
  })

  it('summerar per månad och säger när månaden inte är hel', () => {
    const m = perManad([
      { dag: '2026-06-17', new_paying: 1, churned: 0 },
      { dag: '2026-12-01', new_paying: 2, churned: 1 },
      { dag: '2026-12-02', new_paying: null, churned: 3 },
      { dag: '2027-01-01', new_paying: null, churned: null },
    ])
    expect(m).toEqual([
      { manad: '2026-06', nya: 1, uppsagda: 0, fran: '2026-06-17' },
      { manad: '2026-12', nya: 2, uppsagda: 4, fran: null },
    ])
  })
})

describe('inbetalt', () => {
  const k = (x: Partial<KopRad>): KopRad => ({
    id: 'x', tid: '2026-12-10T10:00:00Z', paket: null, paketNamn: '', beloppOre: 14900, typ: 'lopande', ny: false,
    aterbetalning: false, userId: null, email: null, betalsatt: null, internt: false, ...x,
  })
  it('räknar månaden i svensk tid, drar av återbetalt och hoppar över interna', () => {
    const rader = [
      k({}),
      k({ tid: '2026-12-31T23:30:00Z' }),
      k({ typ: 'engangs', beloppOre: 4900 }),
      k({ aterbetalning: true, beloppOre: -14900 }),
      k({ internt: true }),
    ]
    expect(inbetaltManad(rader, '2026-12')).toEqual({ totaltOre: 4900, manadOre: 14900, engangsOre: 4900, aterbetaltOre: 14900 })
    expect(inbetaltManad(rader, '2027-01').totaltOre).toBe(14900)
    expect(forraManaden('2027-01')).toBe('2026-12')
  })
})
