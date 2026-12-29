/**
 * POST /api/admin/users/[id]/aterbetala
 *
 * { nyckel, kop, belopp, redanAterbetalt, avsluta }, belopp i öre.
 *
 * Två steg med var sin rad i loggen: pengarna, och sedan Premium. Går det
 * andra steget fel är pengarna redan på väg. Svaret säger det, och Premium
 * avslutas då genom /avsluta, som aldrig rör pengarna.
 *
 * redanAterbetalt är det dialogen visade. Har köpet ändrats sedan dess, till
 * exempel i en annan flik, görs ingenting.
 */
import { NextResponse, type NextRequest } from 'next/server'
import { medLogg } from '@/lib/admin/atgardslogg.server'
import { rensaAdminCache } from '@/lib/admin/kunder/cache.server'
import { fel, kundVakt, loggFel } from '@/lib/admin/kunder/rutt.server'
import { avslutaDirekt } from '@/lib/admin/kunder/avsluta.server'
import { betalaTillbaka, hittaAterbetalning, kollaDebitering, levandePrenumeration } from '@/lib/admin/kunder/stripe.server'

export const dynamic = 'force-dynamic'
export const maxDuration = 60

/**
 * Samma tryck en gång till, till exempel när det första svaret tappades. Säger
 * hur det gick och om prenumerationen fortfarande lever, utan att röra något.
 */
async function redanGjord(kop: string, nyckel: string, kund: string, avsluta: boolean): Promise<NextResponse | null> {
  const gjord = await hittaAterbetalning(kop, nyckel).catch(() => null)
  if (!gjord) return null
  const lever = avsluta ? await levandePrenumeration(kund).then(Boolean, () => true) : false
  return NextResponse.json({ ok: true, aterbetalt: gjord.amount, redanGjord: true, avslutat: avsluta ? !lever : null })
}

export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const v = await kundVakt(request, params)
  if (!v.ok) return v.svar
  const { kop, belopp, redanAterbetalt, avsluta } = v.body
  if (typeof kop !== 'string' || !/^(ch|py)_[A-Za-z0-9]+$/.test(kop)) return fel(400, 'Välj ett köp att betala tillbaka.')
  if (typeof belopp !== 'number' || !Number.isInteger(belopp) || belopp < 1) return fel(400, 'Skriv ett belopp över noll.')
  if (typeof redanAterbetalt !== 'number' || typeof avsluta !== 'boolean') return fel(400, 'Ogiltig begäran.')
  if (!v.kund.stripeKund) return fel(400, 'Kontot har inget köp i Stripe.')

  const koll = await kollaDebitering(kop, v.kund.stripeKund)
  if (!koll.ok) {
    return (koll.status === 409 ? await redanGjord(kop, v.nyckel, v.kund.stripeKund, avsluta) : null) ?? fel(koll.status, koll.fel)
  }
  if (koll.charge.amount_refunded !== redanAterbetalt) {
    return (
      (await redanGjord(kop, v.nyckel, v.kund.stripeKund, avsluta)) ??
      fel(409, 'Köpet har ändrats sedan du öppnade rutan. Ladda om sidan och kontrollera beloppet.')
    )
  }
  if (belopp > koll.kvar) {
    return fel(400, `Högst ${(koll.kvar / 100).toLocaleString('sv-SE')} kr finns kvar att betala tillbaka.`)
  }

  const pengar = await medLogg(
    v.admin,
    {
      adminId: v.adminId,
      typ: 'aterbetalning',
      userId: v.kund.id,
      beskrivning: belopp === koll.charge.amount ? 'Betalade tillbaka hela köpet' : 'Betalade tillbaka en del av köpet',
      metadata: { kop, belopp_ore: belopp, avsluta },
      nyckel: v.nyckel,
    },
    () => betalaTillbaka(kop, belopp, v.nyckel)
  )
  if (!pengar.ok) return loggFel(pengar, 'Återbetalningen gick inte igenom.')
  rensaAdminCache()

  const svar = { ok: true, aterbetalt: belopp, vantar: pengar.varde.vantar }
  if (!avsluta) return NextResponse.json({ ...svar, avslutat: null })

  const slut = await medLogg(
    v.admin,
    {
      adminId: v.adminId,
      typ: 'avsluta',
      userId: v.kund.id,
      beskrivning: 'Avslutade Premium efter en återbetalning',
      metadata: { kop, direkt: true },
      nyckel: `${v.nyckel}_avsluta`,
    },
    () => avslutaDirekt(v.admin, v.kund, `${v.nyckel}_avsluta`)
  )
  if (!slut.ok) return NextResponse.json({ ...svar, avslutat: false, detalj: slut.detalj })
  return NextResponse.json({ ...svar, avslutat: true })
}
