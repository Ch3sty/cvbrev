/**
 * Påståendebanken för en session, efter testversion
 * (docs/plan-personlighet-resultat-2026-12.md avsnitt 4.3 punkt 5).
 *
 * SERVER: drar in itemsGrundV2 och därmed snabbtestets facit. Importeras
 * aldrig av klientkod.
 */

import { ITEMS_AVANCERAD } from './itemsAvancerad'
import { ITEMS_GRUND } from './itemsGrund'
import { ITEMS_GRUND_V2 } from './itemsGrundV2'
import type { PersonalityItem } from './types'
import { SMAKPROV_ITEMS } from '@/lib/personlighet/smakprov-facit'
import { testVersionFor } from '@/lib/personlighet/norm'
import type { TestVersion } from '@/lib/personlighet/typer'

export function bankForVersion(tv: TestVersion): PersonalityItem[] {
  if (tv === 'grund-v2') return ITEMS_GRUND_V2
  if (tv === 'avancerad-v1') return ITEMS_AVANCERAD
  if (tv === 'prov') return SMAKPROV_ITEMS
  return ITEMS_GRUND
}

/** Banken för en sessionsrad: test_version null betyder v1 för test_type. */
export function bankForSession(rad: { test_type: string; test_version?: string | null }): PersonalityItem[] {
  return bankForVersion(testVersionFor(rad.test_type, rad.test_version ?? null))
}
