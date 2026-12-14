/**
 * Brevets gratis nedladdning, databasdelen (se brevExport.ts för regeln).
 *
 * Räknaren profiles.free_letter_exports_used är skyddad mot klientskrivning
 * (migreringen 20261214120000_brev_gratis_nedladdning.sql) och skrivs här med
 * admin-klienten. Varje fel, även en saknad kolumn före migreringen, ger
 * "ingen gratisfil": nedladdningen spärras då som före beslutet.
 */
import 'server-only'
import { getSupabaseAdmin } from '@/lib/supabase/admin'
import { gratisBrevfilUr, type GratisBrevfil } from './brevExport'

type Lasare = {
  from: (t: string) => any
}

/** Gratisfilens läge för kontot. Läses med användarens egen klient. */
export async function gratisBrevfil(supabase: Lasare, userId: string): Promise<GratisBrevfil> {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('free_letter_exports_used')
      .eq('id', userId)
      .maybeSingle()
    if (error || !data) return 'okand'
    return gratisBrevfilUr((data as { free_letter_exports_used?: unknown }).free_letter_exports_used)
  } catch {
    return 'okand'
  }
}

/**
 * Tar gratisfilen innan filen ritas. Villkoret `.eq(..., 0)` gör det atomiskt:
 * två parallella anrop kan aldrig båda få filen. Sant bara när raden faktiskt
 * ändrades.
 */
export async function taGratisBrevfil(userId: string): Promise<boolean> {
  try {
    const { data, error } = await (getSupabaseAdmin() as any)
      .from('profiles')
      .update({ free_letter_exports_used: 1 })
      .eq('id', userId)
      .eq('free_letter_exports_used', 0)
      .select('id')
    if (error) {
      console.error('Kunde inte ta brevets gratisfil:', error.message)
      return false
    }
    return Array.isArray(data) && data.length === 1
  } catch (e) {
    console.error('Kunde inte ta brevets gratisfil:', e)
    return false
  }
}

/** Lämnar tillbaka gratisfilen när filen inte gick att rita. Ett fel här loggas bara. */
export async function lamnaTillbakaGratisBrevfil(userId: string): Promise<void> {
  try {
    const { error } = await (getSupabaseAdmin() as any)
      .from('profiles')
      .update({ free_letter_exports_used: 0 })
      .eq('id', userId)
      .eq('free_letter_exports_used', 1)
    if (error) console.error('Kunde inte lämna tillbaka brevets gratisfil:', error.message)
  } catch (e) {
    console.error('Kunde inte lämna tillbaka brevets gratisfil:', e)
  }
}
