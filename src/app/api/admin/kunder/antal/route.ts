/** GET /api/admin/kunder/antal: hur många konton filtret ger, för "Visa N kunder". */
import { NextResponse, type NextRequest } from 'next/server'
import { requireSuperAdmin } from '@/lib/admin/requireSuperAdmin'
import { filtreradeKunder } from '@/lib/admin/kunder/lista.server'
import { filterFranSok } from '@/lib/admin/kunder/urval'

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  const auth = await requireSuperAdmin()
  if (!auth.ok) return auth.response
  try {
    const f = filterFranSok(Object.fromEntries(new URL(request.url).searchParams))
    return NextResponse.json({ antal: (await filtreradeKunder(f, Date.now())).length })
  } catch {
    return NextResponse.json({ error: 'Antalet kunde inte räknas.' }, { status: 500 })
  }
}
