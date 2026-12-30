/**
 * POST /api/admin/users/[id]/avsluta { nyckel, direkt }
 *
 * direkt: Premium avslutas nu. Annars löper det till periodens slut.
 * Pengar rörs aldrig här. Webhooken uppdaterar profilen.
 */
import { NextResponse, type NextRequest } from 'next/server'
import { medLogg } from '@/lib/admin/atgardslogg.server'
import { rensaAdminCache } from '@/lib/admin/kunder/cache.server'
import { avslutaDirekt } from '@/lib/admin/kunder/avsluta.server'
import { fel, kundVakt, loggFel } from '@/lib/admin/kunder/rutt.server'
import { avslutaPrenumeration } from '@/lib/admin/kunder/stripe.server'

export const dynamic = 'force-dynamic'
export const maxDuration = 60

export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const v = await kundVakt(request, params)
  if (!v.ok) return v.svar
  const { direkt } = v.body
  if (typeof direkt !== 'boolean') return fel(400, 'Välj när Premium ska avslutas.')
  const kund = v.kund
  if (!kund.stripeKund && !direkt) return fel(400, 'Kontot har ingen prenumeration.')

  const u = await medLogg(
    v.admin,
    {
      adminId: v.adminId,
      typ: 'avsluta',
      userId: kund.id,
      beskrivning: direkt ? 'Avslutade Premium direkt' : 'Sade upp prenumerationen till periodens slut',
      metadata: { direkt },
      nyckel: v.nyckel,
    },
    async () => {
      if (direkt) return avslutaDirekt(v.admin, kund, v.nyckel)
      const s = await avslutaPrenumeration(kund.stripeKund as string, false, v.nyckel)
      if (!s) throw new Error('Användaren har ingen prenumeration att avsluta')
      return { slut: s.slut, fanns: true }
    }
  )
  if (!u.ok) return loggFel(u, 'Premium kunde inte avslutas.')
  rensaAdminCache()
  return NextResponse.json({ ok: true, ...u.varde })
}
