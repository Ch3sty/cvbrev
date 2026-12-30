/**
 * GET /api/admin/kunder/export: kundlistan som CSV, med samma filter i
 * adressen som listan. ?ids=a,b tar bara de markerade.
 */
import { NextResponse, type NextRequest } from 'next/server'
import { requireSuperAdmin } from '@/lib/admin/requireSuperAdmin'
import { kunderSomCsv } from '@/lib/admin/kunder/csv'
import { filtreradeKunder, hamtaKunder } from '@/lib/admin/kunder/lista.server'
import { dagISverige, filterFranSok } from '@/lib/admin/kunder/urval'

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  const auth = await requireSuperAdmin()
  if (!auth.ok) return auth.response
  const sp = new URL(request.url).searchParams
  const nu = Date.now()
  try {
    const ids = sp.get('ids')
    const valda = ids ? new Set(ids.split(',').slice(0, 500)) : null
    const rader = valda
      ? (await hamtaKunder()).filter((r) => valda.has(r.id))
      : await filtreradeKunder(filterFranSok(Object.fromEntries(sp)), nu)
    return new NextResponse(kunderSomCsv(rader, nu), {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="anvandare-${dagISverige(nu)}.csv"`,
        'Cache-Control': 'no-store',
      },
    })
  } catch (e) {
    console.error('[admin/kunder] export:', (e as { message?: string } | null)?.message ?? e)
    return NextResponse.json({ error: 'Listan kunde inte hämtas.' }, { status: 500 })
  }
}
