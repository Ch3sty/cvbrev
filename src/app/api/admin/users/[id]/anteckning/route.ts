/** POST /api/admin/users/[id]/anteckning { nyckel, text } */
import { NextResponse, type NextRequest } from 'next/server'
import { medLogg } from '@/lib/admin/atgardslogg.server'
import { fel, kundVakt, loggFel } from '@/lib/admin/kunder/rutt.server'

export const dynamic = 'force-dynamic'

export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const v = await kundVakt(request, params, { egetOk: true })
  if (!v.ok) return v.svar
  const text = typeof v.body.text === 'string' ? v.body.text.trim() : ''
  if (!text || text.length > 2000) return fel(400, 'Skriv en anteckning på högst 2 000 tecken.')
  const u = await medLogg(
    v.admin,
    { adminId: v.adminId, typ: 'anteckning', userId: v.kund.id, beskrivning: 'Skrev en anteckning', nyckel: v.nyckel },
    async () => {
      const { error } = await v.admin.from('admin_anteckningar').insert({ user_id: v.kund.id, admin_id: v.adminId, text })
      if (error) throw new Error(error.message)
      return true
    }
  )
  if (!u.ok) return loggFel(u, 'Anteckningen sparades inte.')
  return NextResponse.json({ ok: true })
}
