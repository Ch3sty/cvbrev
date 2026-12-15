/**
 * Rapportens och exempelrapportens adresser (P5). Klientsäker.
 */

/** PDF:en för en avslutad Personlighetstest Fördjupat (bara Premium, kontrolleras i rutten). */
export function rapportHref(sessionId: string): string {
  return `/api/personlighet/rapport/${encodeURIComponent(sessionId)}`
}

/** Exempelrapporten (Sara), publik och noindex. */
export const EXEMPELRAPPORT_VAG = '/personlighet/exempelrapport'

/** Ytorna som öppnar exempelrapporten, för report_example_opened (spec 6.7). */
export type ExempelYta = 'publik_sida' | 'snabbtest_resultat' | 'premiumkort' | 'personlighet_start'

export const EXEMPEL_YTOR: readonly ExempelYta[] = ['publik_sida', 'snabbtest_resultat', 'premiumkort', 'personlighet_start']

/** Länken till exempelrapporten från en yta. Ytan följer med för mätningen. */
export function exempelrapportHref(yta: ExempelYta): string {
  return `${EXEMPELRAPPORT_VAG}?fran=${yta}`
}
