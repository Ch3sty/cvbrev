/**
 * Startskärmens läge för personlighetstestet
 * (docs/plan-personlighet-resultat-2026-12.md avsnitt 4.3 punkt 2).
 *
 * Klientsäker och ren. Läsningen sker i sparade.server.ts.
 */

import { SNABBTEST_GILTIG_DAGAR_KLIENT } from './startlage-konstanter'

export type Startlage = 'ny' | 'fran_snabbtest' | 'snabbtest_gammal' | 'pagaende' | 'klar'

export interface StartlageIndata {
  /** Senaste hämtade provet för kontot. */
  prov: { created_at: string } | null
  /** Kontots grundsessioner (alla versioner), med skapad- och avslutstid. */
  sessioner: ReadonlyArray<{ created_at: string; completed_at: string | null }>
  /** Finns en påbörjad session att fortsätta (senaste veckan)? */
  pagaende: boolean
  nu?: number
}

const DAG_MS = 24 * 60 * 60 * 1000

export function avgorStartlage(inn: StartlageIndata): Startlage {
  const nu = inn.nu ?? Date.now()
  if (inn.pagaende) return 'pagaende'
  if (inn.prov) {
    const provTid = new Date(inn.prov.created_at).getTime()
    const paborjadEfter = inn.sessioner.some((s) => new Date(s.created_at).getTime() > provTid)
    if (!paborjadEfter) return nu - provTid <= SNABBTEST_GILTIG_DAGAR_KLIENT * DAG_MS ? 'fran_snabbtest' : 'snabbtest_gammal'
  }
  if (inn.sessioner.some((s) => s.completed_at)) return 'klar'
  return 'ny'
}
