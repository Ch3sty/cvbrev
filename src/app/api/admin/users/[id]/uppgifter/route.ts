/** POST /api/admin/users/[id]/uppgifter { nyckel }: kontots uppgifter som JSON-fil. */
import { NextResponse, type NextRequest } from 'next/server'
import { medLogg } from '@/lib/admin/atgardslogg.server'
import { kundVakt, loggFel } from '@/lib/admin/kunder/rutt.server'
import { samlaUppgifter } from '@/lib/admin/kunder/uppgifter.server'

export const dynamic = 'force-dynamic'
export const maxDuration = 60

export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const v = await kundVakt(request, params, { egetOk: true })
  if (!v.ok) return v.svar
  const u = await medLogg(
    v.admin,
    { adminId: v.adminId, typ: 'hamta_uppgifter', userId: v.kund.id, beskrivning: 'Hämtade kontots uppgifter', nyckel: v.nyckel },
    () => samlaUppgifter(v.admin, v.kund.id, v.kund.stripeKund)
  )
  if (!u.ok) return loggFel(u, 'Uppgifterna kunde inte hämtas.')
  return new NextResponse(JSON.stringify(u.varde.fil, null, 2), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Content-Disposition': `attachment; filename="uppgifter-${v.kund.id.slice(0, 8)}.json"`,
      'Cache-Control': 'no-store',
      'X-Saknas': String(u.varde.saknas.length),
    },
  })
}
