/**
 * GET /api/personlighet/rapport/[sessionId]
 *
 * Personlighetsrapporten som PDF efter Personlighetstest Fördjupat
 * (docs/plan-personlighet-resultat-2026-12.md P5, skissen F1 till F3).
 *
 * Behörigheten kontrolleras här, inte bara i knappen:
 *   401  ingen inloggning
 *   404  sessionen finns inte, är någon annans, är inte ett avslutat
 *        fördjupat test (ägaren kontrolleras med användarens klient och RLS)
 *   403  kontot saknar Premium (scope med tests_above_base)
 *
 * Gamla resultat fryses vid första läsningen, som resultatsidan (P1).
 * Filnamnet bär datumet, aldrig namnet. Ingen cache: dokumentet är personligt.
 */

import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { createServerClient } from '@/lib/supabase/server'
import { hamtaVerifieradAnvandare } from '@/lib/supabase/verifierad-anvandare'
import { getUserScope } from '@/lib/supabase/premiumAccess'
import { scopeHasFeature } from '@/lib/access/features'
import { testSkrivKlient } from '@/lib/tests/skrivKlient'
import { lasOchFrys } from '@/lib/personlighet/resultat.server'
import { arbetsstilFor } from '@/lib/personlighet/arbetsstil'
import { rapportHtml } from '@/lib/personlighet/rapport/mall'
import { rapportFilnamn } from '@/lib/personlighet/rapport/filnamn'
import { rapportFontFaceInbaddad } from '@/lib/personlighet/rapport/typsnitt.server'
import { rapportPdf } from '@/lib/personlighet/rapport/pdf.server'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
export const maxDuration = 60

const PRIVAT = { 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex' }

export async function GET(_req: Request, { params }: { params: Promise<{ sessionId: string }> }) {
  const { sessionId } = await params
  const user = await hamtaVerifieradAnvandare()
  if (!user) return NextResponse.json({ error: 'Inte inloggad' }, { status: 401, headers: PRIVAT })

  const supabase = createServerClient({ cookies: await cookies() })
  const [las, scope, profil] = await Promise.all([
    lasOchFrys(supabase as never, testSkrivKlient(), sessionId, user.id, 'personlighet-avancerad').catch(() => null),
    getUserScope(supabase as never, user.id).catch(() => null),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (supabase as any)
      .from('profiles')
      .select('full_name')
      .eq('id', user.id)
      .maybeSingle()
      .then((r: { data: { full_name?: string | null } | null }) => r.data)
      .catch(() => null),
  ])

  if (!las || las.resultat.antal !== 120 || !las.rad.completed_at) {
    return NextResponse.json({ error: 'Rapporten finns inte' }, { status: 404, headers: PRIVAT })
  }
  if (!scopeHasFeature(scope, 'tests_above_base')) {
    return NextResponse.json({ error: 'Rapporten ingår i Premium' }, { status: 403, headers: PRIVAT })
  }

  try {
    const html = rapportHtml(
      {
        resultat: las.resultat,
        profil: { namn: (profil as { full_name?: string | null } | null)?.full_name ?? null, datum: las.rad.completed_at },
        arbetsstil: arbetsstilFor(las.rad, las.resultat),
      },
      { fontFace: rapportFontFaceInbaddad() }
    )
    const pdf = await rapportPdf(html)
    return new NextResponse(new Uint8Array(pdf), {
      status: 200,
      headers: {
        ...PRIVAT,
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${rapportFilnamn(las.rad.completed_at)}"`,
        'Content-Length': String(pdf.length),
      },
    })
  } catch (e) {
    console.error('[personlighet] rapporten kunde inte skapas:', e)
    return NextResponse.json({ error: 'Rapporten kunde inte skapas just nu. Försök igen om en stund.' }, { status: 500, headers: PRIVAT })
  }
}
