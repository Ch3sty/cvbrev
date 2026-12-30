/**
 * POST /api/admin/users/bulk { nyckel, ids, dagar }
 *
 * Ger dagar till flera konton. Svaret säger vilka som lyckades och vilka som
 * inte gjorde det. Varje konto får en egen rad i loggen med en egen nyckel,
 * så ett avbrutet anrop kan aldrig ge samma konto dagarna två gånger.
 *
 * Radering av flera konton finns inte: varje radering bekräftas med adressen.
 */
import { NextResponse, type NextRequest } from 'next/server'
import { medLogg } from '@/lib/admin/atgardslogg.server'
import { rensaAdminCache } from '@/lib/admin/kunder/cache.server'
import { DAGAR_VAL, geDagar } from '@/lib/admin/kunder/dagar.server'
import { UUID, fel, loggFel, vakt } from '@/lib/admin/kunder/rutt.server'

export const dynamic = 'force-dynamic'
export const maxDuration = 60

/** Varje konto kan kräva två anrop till Stripe. */
const MAX_KONTON = 20

export async function POST(request: NextRequest) {
  const v = await vakt(request)
  if (!v.ok) return v.svar
  const { ids, dagar } = v.body
  if (!Array.isArray(ids) || ids.length === 0 || !ids.every((x) => typeof x === 'string' && UUID.test(x))) {
    return fel(400, 'Markera minst en användare.')
  }
  const unika = [...new Set(ids as string[])]
  if (unika.length > MAX_KONTON) return fel(400, `Högst ${MAX_KONTON} användare åt gången.`)
  if (unika.includes(v.adminId)) return fel(400, 'Ditt eget konto kan inte vara med.')
  if (!DAGAR_VAL.includes(dagar as (typeof DAGAR_VAL)[number])) return fel(400, 'Välj 7, 14 eller 30 dagar.')

  const { data, error } = await v.admin
    .from('profiles')
    .select('id, stripe_customer_id, subscription_status, subscription_tier, premium_until')
    .in('id', unika)
  if (error) return fel(500, 'Kontona kunde inte läsas. Inget har ändrats.')

  const klara: string[] = []
  const misslyckade: { id: string; fel: string }[] = []
  const profiler = new Map(((data ?? []) as Record<string, unknown>[]).map((p) => [String(p.id), p]))
  for (const id of unika) {
    const profil = profiler.get(id)
    if (!profil) {
      misslyckade.push({ id, fel: 'Kontot finns inte' })
      continue
    }
    const nyckel = `${v.nyckel}_${id}`
    const u = await medLogg(
      v.admin,
      { adminId: v.adminId, typ: 'fler_dagar', userId: id, beskrivning: `Gav ${dagar} dagar`, metadata: { dagar: Number(dagar), flera: true }, nyckel },
      () => geDagar(v.admin, { id, stripeKund: (profil.stripe_customer_id as string | null) ?? null, profil }, Number(dagar), nyckel)
    )
    if (u.ok) klara.push(id)
    else if (u.fel === 'logg') {
      // Går loggen inte att skriva gäller det alla. Sluta direkt.
      if (klara.length === 0) return loggFel(u, '')
      misslyckade.push({ id, fel: 'Loggen gick inte att skriva' })
    } else misslyckade.push({ id, fel: u.fel === 'dubbel' ? 'Redan gjort' : u.detalj })
  }
  if (klara.length) rensaAdminCache()
  return NextResponse.json({ ok: misslyckade.length === 0, klara, misslyckade })
}
