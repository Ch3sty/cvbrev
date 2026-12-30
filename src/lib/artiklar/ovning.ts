/**
 * Övningskortet i testartiklarna (docs/rapporter/uppgiftsvisning-gemensam-plan-2026-12-29.md).
 * Ren fil: ankaret, bron och väntetexten. Kortet självt bor i
 * src/components/artiklar/omtag/Ovning.tsx.
 */

import { antalOrd } from '@/components/session/copy'
import { arProvTyp, provAntal, type ProvTyp } from '@/lib/tests/prov-typer'

/** Provrutans ankare i artiklarna, ett per sida (V13). */
export const OVNING_PROV_ANKARE = 'prova'

/** Kortets form. Figurtyperna läses ur datan, textformerna ur MDX. */
export type OvningForm = 'matris' | 'analogi' | 'serie' | 'udda' | 'tal' | 'pastaende' | 'text'

/**
 * Bron står bara där provets typ är samma som uppgiftens (V7). På
 * rotation-test-guide är provet spatialt och kortets matris är en
 * rotationsuppgift, därför räknas spatial som samma typ som matrisen.
 */
const BRO_FOR: Record<OvningForm, readonly ProvTyp[]> = {
  matris: ['matris', 'spatial'],
  analogi: [],
  serie: ['figurserie'],
  udda: ['figurserie'],
  tal: ['talserie'],
  pastaende: ['verbal'],
  text: [],
}

export function broStar(form: OvningForm, provOvanfor: string | undefined): provOvanfor is ProvTyp {
  return arProvTyp(provOvanfor) && BRO_FOR[form].includes(provOvanfor)
}

/** "Gör fem nya på tid i provet ovanför": antalet följer provets längd. */
export function broText(prov: ProvTyp): string {
  // Talserieprovet har ingen klocka.
  return `Gör ${antalOrd(provAntal(prov))} nya${prov === 'talserie' ? '' : ' på tid'} i provet ovanför`
}

/**
 * Sidor där "Lös först, öppna sedan." redan är sidans egen mening (V4).
 * Där visas den i domplatsen med CSS-innehåll, aldrig som text i HTML.
 */
export const VANTETEXT_SIDOR: ReadonlySet<string> = new Set(['matrigma-test'])

/**
 * Märker varje <Ovning> och <UttagenUppgift> som står efter provrutan med
 * provets typ (provovanfor="matris"), så att kortet vet om bron ska stå.
 * Ett kort före provrutan får ingen bro. Inget annat i texten ändras.
 */
export function markeraProvOvanfor(content: string): string {
  const m = content.match(/<ArtikelProv\s+typ="([a-z-]+)"/)
  if (!m || m.index == null) return content
  const fore = content.slice(0, m.index)
  const efter = content.slice(m.index).replace(/<(Ovning|UttagenUppgift)(?=[\s/>])/g, `<$1 provovanfor="${m[1]}"`)
  return fore + efter
}
