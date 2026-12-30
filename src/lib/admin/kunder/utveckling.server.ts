// src/lib/admin/kunder/utveckling.server.ts
//
// Vilka som varit inne, dag för dag, ur user_activities. Loggen är på flera
// tusen rader i månaden, så den läses sida för sida, högst fyra åt gången,
// och svaret sparas i fem minuter.

import 'server-only'
import { unstable_cache } from 'next/cache'
import { getSupabaseAdmin } from '@/lib/supabase/admin'
import { hamtaKunder } from './lista.server'
import { luckor, varitInne, type Besok, type Inne, type Period } from './utveckling'
import { dagISverige } from './urval'

const SIDA = 1000
const SAMTIDIGT = 4

const lasBesok = unstable_cache(
  async (franDag: string): Promise<{ besok: Besok[]; inloggningar: Besok[] }> => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const admin = getSupabaseAdmin() as any
    // Två timmar extra täcker svensk tid. Dagen räknas om nedan.
    const fran = new Date(Date.parse(`${franDag}T00:00:00Z`) - 2 * 3_600_000).toISOString()
    const till = new Date().toISOString()
    const { count, error } = await admin
      .from('user_activities')
      .select('id', { count: 'exact', head: true })
      .gte('created_at', fran)
      .lte('created_at', till)
    if (error) throw new Error(`user_activities: ${error.message}`)

    const besok = new Set<string>()
    const inloggningar: Besok[] = []
    const sidor = Array.from({ length: Math.ceil((count ?? 0) / SIDA) }, (_, i) => i)
    for (let i = 0; i < sidor.length; i += SAMTIDIGT) {
      const svar = await Promise.all(
        sidor.slice(i, i + SAMTIDIGT).map((s) =>
          admin
            .from('user_activities')
            .select('user_id, activity_type, created_at')
            .gte('created_at', fran)
            .lte('created_at', till)
            .order('created_at')
            .order('id')
            .range(s * SIDA, (s + 1) * SIDA - 1)
        )
      )
      for (const { data, error: fel } of svar) {
        if (fel) throw new Error(`user_activities: ${fel.message}`)
        for (const r of data as { user_id: string | null; activity_type: string; created_at: string }[]) {
          if (!r.user_id) continue
          const dag = dagISverige(r.created_at)
          besok.add(`${dag}|${r.user_id}`)
          if (r.activity_type === 'login') inloggningar.push([dag, r.user_id])
        }
      }
    }
    return { besok: [...besok].map((b) => b.split('|') as unknown as Besok), inloggningar }
  },
  ['admin-besok'],
  { revalidate: 300 }
)

/** Null när loggen inte gick att läsa. */
export async function hamtaInne(period: Period, nu: number): Promise<Inne | null> {
  try {
    const [logg, rader] = await Promise.all([lasBesok(luckor(period, dagISverige(nu))[0].fran), hamtaKunder()])
    return varitInne(logg.besok, logg.inloggningar, rader, period, nu)
  } catch (e) {
    console.error('[admin/anvandare] besöken:', e instanceof Error ? e.message : String(e))
    return null
  }
}
