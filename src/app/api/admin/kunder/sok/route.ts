/**
 * GET /api/admin/kunder/sok?q=: kunder på namn eller e-post, och deras köp
 * de senaste 90 dagarna. Ett tal söker också på belopp.
 */
import { NextResponse, type NextRequest } from 'next/server'
import { hamtaKopLiggare } from '@/lib/admin/kop'
import { requireSuperAdmin } from '@/lib/admin/requireSuperAdmin'
import { hamtaKunder } from '@/lib/admin/kunder/lista.server'

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  const auth = await requireSuperAdmin()
  if (!auth.ok) return auth.response
  const q = (new URL(request.url).searchParams.get('q') ?? '').trim().toLowerCase().slice(0, 80)
  if (q.length < 2) return NextResponse.json({ kunder: [], kvitton: [], kvittonFel: false })
  try {
    const [alla, liggare] = await Promise.all([hamtaKunder(), hamtaKopLiggare(90).catch(() => null)])
    const traffar = alla.filter((r) => (r.epost ?? '').toLowerCase().includes(q) || (r.namn ?? '').toLowerCase().includes(q))
    const ids = new Set(traffar.map((r) => r.id))
    const namn = new Map(alla.map((r) => [r.id, r.namn || r.epost]))
    const kvitton = (liggare?.rader ?? [])
      .filter((r) => r.userId && !r.aterbetalning && (ids.has(r.userId) || String(Math.round(r.beloppOre / 100)) === q))
      .slice(0, 5)
      .map((r) => ({ id: r.id, kund: r.userId, namn: namn.get(r.userId as string) ?? null, tid: r.tid, belopp: r.beloppOre }))
    return NextResponse.json({
      kunder: traffar.slice(0, 6).map((r) => ({ id: r.id, namn: r.namn, epost: r.epost })),
      kvitton,
      kvittonFel: !liggare || Boolean(liggare.fel),
    })
  } catch (e) {
    console.error('[admin/kunder] sok:', (e as { message?: string } | null)?.message ?? e)
    return NextResponse.json({ error: 'Sökningen svarade inte.' }, { status: 500 })
  }
}
