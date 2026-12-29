// src/lib/admin/kunder/rutt.server.ts
//
// Det alla ändrande kundrutter har gemensamt: ursprungskontroll, super_admin,
// kropp med nyckel, och svaren när åtgärdsloggen säger nej.

import 'server-only'
import { NextResponse, type NextRequest } from 'next/server'
import type { SupabaseClient } from '@supabase/supabase-js'
import { requireSuperAdmin } from '@/lib/admin/requireSuperAdmin'
import { getSupabaseAdmin } from '@/lib/supabase/admin'
import type { AtgardUtfall } from '@/lib/admin/atgardslogg.server'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Admin = SupabaseClient<any, any, any>

export const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
/** Kortare tak än loggens, så att ett följdsteg kan få en egen ändelse. */
const NYCKEL = /^[A-Za-z0-9_-]{8,48}$/

export function fel(status: number, error: string, mer: Record<string, unknown> = {}): NextResponse {
  return NextResponse.json({ error, ...mer }, { status })
}

/** Anropet måste komma från adminen själv, inte från en annan webbplats. */
export function sammaUrsprung(request: NextRequest | Request): boolean {
  const origin = request.headers.get('origin')
  if (!origin) return request.headers.get('sec-fetch-site') === 'same-origin'
  const vard = request.headers.get('x-forwarded-host') ?? request.headers.get('host')
  try {
    return Boolean(vard) && new URL(origin).host === vard
  } catch {
    return false
  }
}

export type Vakt =
  | { ok: true; admin: Admin; adminId: string; body: Record<string, unknown>; nyckel: string }
  | { ok: false; svar: NextResponse }

/** Ursprung, behörighet, kropp och nyckel. Behörigheten prövas före kroppen. */
export async function vakt(request: NextRequest | Request): Promise<Vakt> {
  if (!sammaUrsprung(request)) return { ok: false, svar: fel(403, 'Anropet kom inte från adminen.') }
  const auth = await requireSuperAdmin()
  if (!auth.ok) return { ok: false, svar: auth.response }
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null
  if (!body || typeof body !== 'object' || Array.isArray(body)) return { ok: false, svar: fel(400, 'Ogiltig begäran.') }
  const nyckel = body.nyckel
  if (typeof nyckel !== 'string' || !NYCKEL.test(nyckel)) return { ok: false, svar: fel(400, 'Åtgärden saknar nyckel.') }
  return { ok: true, admin: getSupabaseAdmin() as unknown as Admin, adminId: auth.userId, body, nyckel }
}

export interface Kund {
  id: string
  epost: string | null
  namn: string | null
  stripeKund: string | null
  profil: Record<string, unknown>
}

export type KundVakt = (Extract<Vakt, { ok: true }> & { kund: Kund }) | { ok: false; svar: NextResponse }

/** Som vakt, plus att kontot finns. Eget konto nekas om inget annat sägs. */
export async function kundVakt(
  request: NextRequest | Request,
  params: Promise<{ id: string }>,
  opts: { egetOk?: boolean } = {}
): Promise<KundVakt> {
  const v = await vakt(request)
  if (!v.ok) return v
  const { id } = await params
  if (!UUID.test(id)) return { ok: false, svar: fel(400, 'Ogiltigt konto.') }
  if (!opts.egetOk && id === v.adminId) {
    return { ok: false, svar: fel(400, 'Du kan inte ändra ditt eget konto härifrån.') }
  }
  const { data, error } = await v.admin
    .from('profiles')
    .select(
      'id, email, full_name, stripe_customer_id, subscription_status, subscription_tier, premium_until, premium_source, quota_emails_opt_out, erbjudanden_mejl'
    )
    .eq('id', id)
    .maybeSingle()
  if (error) return { ok: false, svar: fel(500, 'Kontot kunde inte läsas. Inget har ändrats.') }
  if (!data) return { ok: false, svar: fel(404, 'Kontot finns inte.') }
  const p = data as Record<string, unknown>
  return {
    ...v,
    kund: {
      id,
      epost: (p.email as string | null) ?? null,
      namn: (p.full_name as string | null) ?? null,
      stripeKund: (p.stripe_customer_id as string | null) ?? null,
      profil: p,
    },
  }
}

/** Svaret när åtgärden inte blev av. */
export function loggFel(u: Extract<AtgardUtfall<unknown>, { ok: false }>, vad: string): NextResponse {
  if (u.fel === 'dubbel') {
    return fel(409, 'Det här är redan gjort eller pågår. Ladda om sidan för att se hur det gick.', { kod: 'dubbel' })
  }
  if (u.fel === 'logg') {
    return fel(503, 'Åtgärdsloggen går inte att skriva, så inget har gjorts. Databasen behöver uppdateras först.', {
      kod: 'logg',
    })
  }
  return fel(502, `${vad} (${u.detalj})`, { kod: 'atgard' })
}
