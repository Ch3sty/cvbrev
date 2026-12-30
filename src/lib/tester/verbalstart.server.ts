/**
 * Meta för ett nytt verbalt nivåtest (underlagsversion 5): texterna väljs och
 * sparas när testet börjar, de hon inte har läst först. Går historiken inte
 * att läsa väljs texterna ändå, seedat.
 */
import 'server-only'
import type { SupabaseClient } from '@supabase/supabase-js'
import { UPPGIFTER_PER_TEST5 } from '@/lib/verbalV5/bank'
import { valjTexter5, type Niva5 } from '@/lib/verbalV5/urval'
import { lasSeddaUnderlag } from './sedda.server'
import { UNDERLAG_VERSION } from './underlagVersion'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function nyVerbalMeta(admin: SupabaseClient<any, any, any>, userId: string, niva: Niva5) {
  let sedda: ReadonlyMap<string, string> = new Map()
  let antalRader = 0
  try {
    const h = await lasSeddaUnderlag(admin, userId, 'verbal')
    sedda = h.sedda
    antalRader = h.rader.length
  } catch (e) {
    console.error('Verbalt nivåtest: kunde inte läsa historiken', e)
  }
  return {
    antal: UPPGIFTER_PER_TEST5,
    underlag_version: UNDERLAG_VERSION,
    delar: valjTexter5(niva, `${userId}:${niva}:${antalRader}`, sedda),
  }
}
