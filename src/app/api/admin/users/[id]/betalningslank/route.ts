/** POST /api/admin/users/[id]/betalningslank { nyckel }: mejlar länken till den obetalda fakturan. */
import { NextResponse, type NextRequest } from 'next/server'
import { medLogg } from '@/lib/admin/atgardslogg.server'
import { skickaBetalningslank } from '@/lib/admin/kunder/mejl.server'
import { fel, kundVakt, loggFel } from '@/lib/admin/kunder/rutt.server'
import { betalningslank } from '@/lib/admin/kunder/stripe.server'
import { giltigMejladress } from '@/lib/email/omgang'

export const dynamic = 'force-dynamic'

export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const v = await kundVakt(request, params)
  if (!v.ok) return v.svar
  const { id, epost, namn, stripeKund } = v.kund
  if (!giltigMejladress(epost)) return fel(400, 'Kontot har ingen giltig e-postadress.')
  if (!stripeKund) return fel(400, 'Kontot har ingen faktura i Stripe.')

  let lank: Awaited<ReturnType<typeof betalningslank>>
  try {
    lank = await betalningslank(stripeKund)
  } catch {
    return fel(502, 'Stripe svarar inte. Inget mejl har skickats.')
  }
  if (!lank) return fel(409, 'Det finns ingen obetald faktura. Ladda om sidan.')
  const obetald = lank

  const u = await medLogg(
    v.admin,
    {
      adminId: v.adminId,
      typ: 'mejl',
      userId: id,
      beskrivning: 'Mejlade betalningslänken',
      metadata: { belopp_ore: obetald.belopp },
      nyckel: v.nyckel,
    },
    () => skickaBetalningslank(v.admin, { id, email: epost, full_name: namn }, obetald)
  )
  if (!u.ok) return loggFel(u, 'Mejlet skickades inte.')
  return NextResponse.json({ ok: true })
}
