import type { KundRad } from '../urval'

/** Ett gratiskonto utan aktivitet. */
export function kundRad(over: Partial<KundRad> = {}): KundRad {
  return {
    id: '00000000-0000-4000-8000-000000000002',
    epost: 'anna@exempel.se',
    namn: 'Anna Exempel',
    skapad: '2026-10-01T10:00:00Z',
    senast: null,
    status: null,
    uppsagd: false,
    periodSlut: null,
    premiumTill: null,
    premiumKalla: null,
    scope: null,
    planKey: null,
    kundSedan: null,
    undantag: null,
    kalla: null,
    referrer: null,
    avbojt: false,
    provdatum: null,
    brev: 0,
    cv: 0,
    ...over,
  }
}
