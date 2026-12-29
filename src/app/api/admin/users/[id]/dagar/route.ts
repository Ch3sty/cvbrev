/** POST /api/admin/users/[id]/dagar { nyckel, dagar }: 7, 14 eller 30 dagar till. */
import { NextResponse, type NextRequest } from 'next/server'
import { medLogg } from '@/lib/admin/atgardslogg.server'
import { rensaAdminCache } from '@/lib/admin/kunder/cache.server'
import { DAGAR_VAL, geDagar } from '@/lib/admin/kunder/dagar.server'
import { fel, kundVakt, loggFel } from '@/lib/admin/kunder/rutt.server'

export const dynamic = 'force-dynamic'
export const maxDuration = 60

export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const v = await kundVakt(request, params)
  if (!v.ok) return v.svar
  const dagar = v.body.dagar as (typeof DAGAR_VAL)[number]
  if (!DAGAR_VAL.includes(dagar)) return fel(400, 'Välj 7, 14 eller 30 dagar.')

  const u = await medLogg(
    v.admin,
    { adminId: v.adminId, typ: 'fler_dagar', userId: v.kund.id, beskrivning: `Gav ${dagar} dagar`, metadata: { dagar }, nyckel: v.nyckel },
    () => geDagar(v.admin, v.kund, dagar, v.nyckel)
  )
  if (!u.ok) return loggFel(u, 'Dagarna gavs inte.')
  rensaAdminCache()
  return NextResponse.json({ ok: true, till: u.varde.till })
}
