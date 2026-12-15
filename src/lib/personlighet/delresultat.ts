/**
 * Snabbtestets delresultat för inloggade (P6, samordnarens beslut efter P4).
 * För den som har konto är snabbtestet de första 20 påståendena i
 * Personlighetstest version 2, i appens sessionsram. Efter påstående 20
 * visas det som sticker ut, troligen, och färgen och djuret som troligen,
 * eftersom kontot finns (som B3). Räknas som snabbtestet: provets 20
 * påståenden mot provnormen. Inga tal lämnar servern.
 *
 * SERVER: importerar snabbtestets facit.
 */

import { fargNyckel } from './farg'
import { NIVAER } from './innehall'
import type { Norm } from './norm'
import { provRubrik } from './prov-svar'
import { raknaProv } from './resultat'
import { poangForSmakprov, type SmakprovSvar } from './smakprov-facit'
import type { SmakprovId } from './smakprov-pastaenden'
import { SMAKPROV_PASTAENDEN } from './smakprov-pastaenden'
import type { Farg, Faktor } from './typer'

export interface Delresultat {
  /** "Troligen omtänksam, eftertänksam och strukturerad". */
  rubrik: string
  /** De som sticker ut, troligen. Tomt när inget gör det. */
  stickerUt: Array<{ faktor: Faktor; namn: string; nivaOrd: string }>
  farg: Farg | 'mittemellan'
}

const PROV_ID = new Set<string>(SMAKPROV_PASTAENDEN.map((p) => p.id))

/** Provets svar ur sessionens svar, eller null om inte alla 20 är besvarade. */
export function provSvarUrSession(answers: unknown): SmakprovSvar[] | null {
  if (!Array.isArray(answers)) return null
  const per = new Map<string, number>()
  for (const a of answers as Array<{ questionId?: unknown; value?: unknown }>) {
    if (typeof a?.questionId === 'string' && PROV_ID.has(a.questionId) && typeof a.value === 'number' && a.value >= 1 && a.value <= 5) {
      per.set(a.questionId, a.value)
    }
  }
  if (per.size !== PROV_ID.size) return null
  return [...per].map(([id, value]) => ({ id: id as SmakprovId, value: value as SmakprovSvar['value'] }))
}

export function delresultat(svar: readonly SmakprovSvar[], norm: Norm): Delresultat {
  const r = raknaProv(poangForSmakprov(svar), norm)
  return {
    rubrik: provRubrik(r),
    stickerUt: r.stickerUt.map((f) => {
      const sida = r.drag[f].niva === 'troligenMer' ? 'mer' : r.drag[f].niva === 'troligenMindre' ? 'mindre' : 'somDeFlesta'
      return { faktor: f, namn: NIVAER[f].namn, nivaOrd: NIVAER[f].troligen[sida].rubrik }
    }),
    farg: fargNyckel(r.farg),
  }
}
