// src/lib/admin/atgardslogg.server.ts
//
// Loggen över allt adminen ändrar (admin_actions). En rad skrivs före
// åtgärden och uppdateras efter, så att ett avbrutet anrop till Stripe syns
// som påbörjat i stället för att försvinna.
//
// Går raden inte att skriva görs inte åtgärden. En återbetalning utan spår
// är värre än en återbetalning som får göras om.
//
// nyckel gör trycket unikt: dialogen skapar den när den öppnas och skickar
// samma nyckel vid varje försök. Samma nyckel ska också användas som
// idempotencyKey mot Stripe.

import 'server-only'
import type { SupabaseClient } from '@supabase/supabase-js'

export type AtgardTyp =
  | 'aterbetalning'
  | 'avsluta'
  | 'angra_uppsagning'
  | 'fler_dagar'
  | 'mejl'
  | 'erbjudande'
  | 'losenordslank'
  | 'hamta_uppgifter'
  | 'anteckning'
  | 'radera'
  | 'rapport_hanterad'

export interface Atgard {
  adminId: string
  typ: AtgardTyp
  /** Kontot åtgärden gäller. */
  userId?: string | null
  /** Kort svensk mening för loggen, utan namn och e-post. */
  beskrivning: string
  /** Bara tal, id:n och val. Aldrig namn, e-post eller fritext. */
  metadata?: Record<string, string | number | boolean | null>
  /** Unik per tryck, 8 till 100 tecken. */
  nyckel: string
}

export type AtgardUtfall<T> =
  | { ok: true; varde: T }
  | { ok: false; fel: 'dubbel' | 'logg' | 'atgard'; detalj: string }

const NYCKEL = /^[A-Za-z0-9_-]{8,100}$/

/** Skriver raden, gör åtgärden och skriver hur det gick. Kastar aldrig. */
export async function medLogg<T>(
  admin: SupabaseClient,
  a: Atgard,
  gor: () => Promise<T>
): Promise<AtgardUtfall<T>> {
  if (!NYCKEL.test(a.nyckel)) return { ok: false, fel: 'logg', detalj: 'ogiltig nyckel' }

  const { data, error } = await admin
    .from('admin_actions')
    .insert({
      admin_id: a.adminId,
      action_type: a.typ,
      target_user_id: a.userId ?? null,
      description: a.beskrivning,
      metadata: a.metadata ?? {},
      status: 'paborjad',
      nyckel: a.nyckel,
    })
    .select('id')
    .single()

  if (error || !data) {
    // 23505: nyckeln finns redan, alltså samma tryck en gång till.
    if (error?.code === '23505') return { ok: false, fel: 'dubbel', detalj: 'Åtgärden är redan gjord eller pågår' }
    console.error('[atgardslogg] raden kunde inte skrivas', error?.message)
    return { ok: false, fel: 'logg', detalj: error?.message ?? 'okänt fel' }
  }

  const id = (data as { id: string }).id
  const stang = async (status: 'klar' | 'misslyckad') => {
    const { error: e } = await admin
      .from('admin_actions')
      .update({ status, klar_at: new Date().toISOString() })
      .eq('id', id)
    if (e) console.error('[atgardslogg] utfallet kunde inte skrivas', e.message)
  }

  try {
    const varde = await gor()
    await stang('klar')
    return { ok: true, varde }
  } catch (e) {
    const detalj = e instanceof Error ? e.message : String(e)
    console.error(`[atgardslogg] ${a.typ}`, detalj)
    await stang('misslyckad')
    return { ok: false, fel: 'atgard', detalj }
  }
}
