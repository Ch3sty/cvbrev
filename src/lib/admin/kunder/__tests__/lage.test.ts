import { describe, expect, it } from 'vitest'
import { byggHandelser, byggResan, kundLage, lagesRubrik, provText, rutnat } from '../lage'
import type { StripeKund } from '../stripe.server'
import { kundRad } from './rad'

const NU = Date.parse('2026-12-29T12:00:00Z')
const stripe = (pren: Partial<NonNullable<StripeKund['pren']>> | null, over: Partial<StripeKund> = {}): StripeKund => ({
  betalningar: [],
  pren: pren ? { status: 'active', uppsagd: false, start: '2026-12-14T10:00:00Z', saUpp: null, slut: '2027-01-14T10:00:00Z', periodStart: '2026-12-14T10:00:00Z', ...pren } : null,
  obetald: null,
  fel: false,
  ...over,
})

describe('kundLage', () => {
  it('Stripe går före profilen', () => {
    const r = kundRad({ status: 'active', periodSlut: '2027-01-14T10:00:00Z' })
    expect(kundLage(r, stripe({ uppsagd: true }), NU).lage).toBe('uppsagd')
    expect(kundLage(r, stripe({ status: 'canceled' }), NU).lage).toBe('tidigare')
    expect(kundLage(r, stripe({ status: 'past_due' }), NU).lage).toBe('misslyckad')
  })
  it('svarar inte Stripe gäller profilen', () => {
    const r = kundRad({ status: 'active', uppsagd: true, periodSlut: '2027-01-14T10:00:00Z' })
    expect(kundLage(r, { ...stripe(null), fel: true }, NU).lage).toBe('uppsagd')
  })
  it('dagspass, bonus och gratis', () => {
    expect(kundLage(kundRad({ premiumKalla: 'onetime_1d', premiumTill: '2026-12-30T08:00:00Z' }), null, NU).lage).toBe('dagspass')
    expect(kundLage(kundRad({ premiumKalla: 'reward_extension', premiumTill: '2027-01-05T08:00:00Z' }), null, NU).lage).toBe('bonus')
    expect(kundLage(kundRad(), null, NU).lage).toBe('gratis')
  })
})

describe('texterna', () => {
  const upp = { lage: 'uppsagd' as const, slut: '2027-01-14T10:00:00Z' }
  it('rubrik och prov', () => {
    expect(lagesRubrik(upp, null, NU)).toBe('Slutar om 16 dagar')
    expect(provText('2027-01-22', 'matrigma', upp, NU)).toBe('Matrigma-provet är den 22 januari, åtta dagar efter sista dagen.')
    expect(provText('2026-12-20', 'matrigma', upp, NU)).toBeNull()
    expect(lagesRubrik({ lage: 'tidigare', slut: null }, 'Fick jobb', NU)).toBe('Slutade: fick jobb')
  })
  it('resan går i ordning och slutet är kommande', () => {
    const steg = byggResan({ rad: kundRad({ skapad: '2026-12-06T10:00:00Z' }), smakprov: '2026-12-06T09:00:00Z', saUpp: null, prov: null }, stripe({ uppsagd: true, saUpp: '2026-12-24T10:00:00Z' }), upp, NU)
    expect(steg.map((s) => [s.namn, s.kommande])).toEqual([
      ['Gjorde smakprov', false],
      ['Skapade konto', false],
      ['Köpte Premium', false],
      ['Sa upp', false],
      ['Slutar', true],
    ])
  })
})

describe('tester och händelser', () => {
  it('en dag med många tester får fler rader, högst sex', () => {
    const r = rutnat(Array.from({ length: 9 }, () => '2026-12-29T09:00:00Z'), NU)
    expect([r.rader, r.dagar.length, r.dagar.at(-1)?.antal]).toEqual([6, 24, 9])
  })
  it('slår ihop samma dags tester och visar det bästa', () => {
    const t = (ratt: number) => ({ typ: 'matris', tid: `2026-12-23T1${ratt % 10}:00:00Z`, ratt, antal: 20 })
    const h = byggHandelser({ mejl: [], atgarder: [], tester: [t(10), t(14), t(12)], uppsagningar: [{ id: 'u', skal: 'anvander_inte', tid: '2026-12-24T10:00:00Z' }, { id: 'u2', skal: 'anvander_inte', tid: '2026-12-24T10:02:00Z' }], brev: [], cv: [], skapad: null, betalningar: [] })
    expect(h.map((x) => [x.rubrik, x.detalj])).toEqual([
      ['Sa upp', 'Skäl: använder inte'],
      ['Gjorde tre matristest', 'Bäst: 14 av 20 rätt'],
    ])
  })
})
