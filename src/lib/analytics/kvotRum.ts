/**
 * Rummet för platsen kvot (2026-12-04). Platsen kvot används av brevens
 * veckokvot, testernas dagskvot och CV-byggarens förslag. Egenskapen rum
 * skiljer dem åt utan att värdet kvot byts, så att historiken går att läsa
 * vidare. Ren modul utan capture, så att tester som mockar events.ts inte
 * behöver känna till den.
 */

import type { BetalvaggPlats, KvotRum } from './events'

/** { rum } när platsen är kvot, annars inget. Sprids in i händelsens egenskaper. */
export function kvotRum(plats: BetalvaggPlats | undefined, rum: KvotRum | null | undefined): { rum?: KvotRum } {
  return plats === 'kvot' && rum ? { rum } : {}
}

/**
 * Rummet för en kvotvägg ur funktionen som spärrade (PaywallCard): brevets
 * kvot, CV-byggarens förslag, annars testerna (testniva, test-tak och
 * testernas kvotlås).
 */
export function kvotRumFor(quotaFeature: string | null | undefined, feature: string | null | undefined): KvotRum {
  if (quotaFeature === 'letter_generation' || feature === 'letter_generation') return 'brev'
  if (quotaFeature === 'cv_bygg' || feature === 'cv_bygg') return 'cv'
  return 'tester'
}
