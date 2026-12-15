/**
 * Statusen för en delad länk, för proxyn (P6, G7): 404 för okänd token,
 * 410 för borttagen, samma vy. Liten och utan innehållet, så att proxyn
 * inte drar med polorden och texterna. Läser bara revoked_at.
 */

import type { SupabaseClient } from '@supabase/supabase-js'

const TOKEN_RE = /^[A-Za-z0-9_-]{22}$/

export async function delningStatus(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  admin: SupabaseClient<any>,
  token: string
): Promise<'aktiv' | 'borttagen' | 'saknas'> {
  if (!TOKEN_RE.test(token)) return 'saknas'
  const { data, error } = await admin.from('personality_shares').select('revoked_at').eq('token', token).maybeSingle()
  // Vid läsfel släpps sidan fram: den läser själv och visar G7 om det behövs.
  if (error) return 'aktiv'
  if (!data) return 'saknas'
  return (data as { revoked_at: string | null }).revoked_at ? 'borttagen' : 'aktiv'
}
