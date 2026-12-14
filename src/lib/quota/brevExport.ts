/**
 * Brevets gratis nedladdning (ägarens beslut 2026-12-14): samma regel som
 * CV:t, en fil per konto i gratismallarna Linne och Björk, som PDF eller Word.
 * Premium (featuren letter_download) laddar ner utan tak i alla mallar.
 *
 * Räknaren är profiles.free_letter_exports_used (migreringen
 * 20261214120000_brev_gratis_nedladdning.sql). Den skrivs bara av servern med
 * admin-klienten. Saknas kolumnen, för att migreringen inte är körd, är läget
 * okänt och nedladdningen spärras: hellre spärrat som förut än öppet utan
 * räknare. Spärren säger då inte att gratisfilen är använd.
 *
 * Den här filen är klientsäker. Databasdelen ligger i brevExport.server.ts.
 */
import { arGratisMall } from '@/lib/cv/mallar/katalog'
import { losMallId } from '@/lib/cv/mallar/alias'

/** Gratis brevfiler per konto. */
export const FREE_LETTER_EXPORTS = 1

/** Gratisfilens läge: kvar, använd, eller okänt (kolumnen saknas eller läsfel). */
export type GratisBrevfil = 'kvar' | 'anvand' | 'okand'

/**
 * Varför en nedladdning spärras, för betalväggen och mätningen.
 *  anvand  gratisfilen är använd
 *  mall    mallen är ingen gratismall
 *  ovrigt  äldre brev utan mall bland de 40, eller okänt läge
 */
export type BrevFilSparr = 'anvand' | 'mall' | 'ovrigt'

/** Räknarens värde till gratisfilens läge. Allt annat än ett tal är okänt. */
export function gratisBrevfilUr(varde: unknown): GratisBrevfil {
  if (typeof varde !== 'number') return 'okand'
  return varde < FREE_LETTER_EXPORTS ? 'kvar' : 'anvand'
}

/** Är mallen en av gratismallarna (Linne, Björk)? Gamla id löses först. */
export function arGratisBrevmall(mallId: string | null | undefined): boolean {
  if (!mallId) return false
  return arGratisMall(losMallId(mallId) ?? mallId)
}

/**
 * Får kontot ladda ner brevet i den här mallen nu?
 *  - kanLaddaNer: featuren letter_download (Premium), alltid ja.
 *  - annars: mallen är en gratismall och gratisfilen finns kvar.
 * mallId null betyder ett äldre brev utan mall bland de 40.
 */
export function brevFilTillats(opts: {
  kanLaddaNer: boolean
  gratisfil: GratisBrevfil
  mallId: string | null | undefined
}): { ok: true } | { ok: false; orsak: BrevFilSparr } {
  if (opts.kanLaddaNer) return { ok: true }
  if (!opts.mallId) return { ok: false, orsak: 'ovrigt' }
  if (!arGratisBrevmall(opts.mallId)) return { ok: false, orsak: 'mall' }
  if (opts.gratisfil === 'anvand') return { ok: false, orsak: 'anvand' }
  if (opts.gratisfil !== 'kvar') return { ok: false, orsak: 'ovrigt' }
  return { ok: true }
}

/** Händelsens reason för export_blockerad. */
export function exportBlockeradReason(orsak: BrevFilSparr): 'brev_kvot' | 'brev_mall' | 'brev' {
  return orsak === 'anvand' ? 'brev_kvot' : orsak === 'mall' ? 'brev_mall' : 'brev'
}
