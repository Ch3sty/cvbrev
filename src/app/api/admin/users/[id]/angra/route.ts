/**
 * POST /api/admin/users/[id]/angra { nyckel, hur }
 *
 * Kunden ångrar sin uppsägning. hur säger hur kunden bad om det och sparas
 * som en anteckning på kontot, aldrig i loggens metadata.
 */
import { NextResponse, type NextRequest } from 'next/server'
import { medLogg } from '@/lib/admin/atgardslogg.server'
import { rensaAdminCache } from '@/lib/admin/kunder/cache.server'
import { fel, kundVakt, loggFel } from '@/lib/admin/kunder/rutt.server'
import { angraUppsagning, levandePrenumeration, uppsagd } from '@/lib/admin/kunder/stripe.server'

export const dynamic = 'force-dynamic'
export const maxDuration = 60

export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const v = await kundVakt(request, params)
  if (!v.ok) return v.svar
  const hur = typeof v.body.hur === 'string' ? v.body.hur.trim() : ''
  if (hur.length < 5 || hur.length > 500) return fel(400, 'Skriv hur användaren bad om det, till exempel "Mejl den 29 december".')
  if (!v.kund.stripeKund) return fel(400, 'Kontot har ingen prenumeration.')

  let sub: Awaited<ReturnType<typeof levandePrenumeration>>
  try {
    sub = await levandePrenumeration(v.kund.stripeKund)
  } catch {
    return fel(502, 'Stripe svarar inte. Inget har ändrats.')
  }
  if (!sub) return fel(409, 'Prenumerationen har redan tagit slut. Användaren behöver köpa på nytt.')
  if (!uppsagd(sub)) return fel(409, 'Prenumerationen är inte uppsagd.')

  const aktiv = sub
  const u = await medLogg(
    v.admin,
    {
      adminId: v.adminId,
      typ: 'angra_uppsagning',
      userId: v.kund.id,
      beskrivning: 'Tog bort uppsägningen på användarens begäran',
      nyckel: v.nyckel,
    },
    () => angraUppsagning(aktiv, v.nyckel)
  )
  if (!u.ok) return loggFel(u, 'Uppsägningen är kvar.')
  rensaAdminCache()

  const { error } = await v.admin
    .from('admin_anteckningar')
    .insert({ user_id: v.kund.id, admin_id: v.adminId, text: `Ångrade uppsägningen. ${hur}` })
  if (error) console.error('[admin/kunder] anteckning', error.message)
  return NextResponse.json({
    ok: true,
    ...u.varde,
    ...(error ? { varning: 'Prenumerationen fortsätter, men anteckningen om hur användaren bad om det sparades inte.' } : {}),
  })
}
