/**
 * GET /api/personalityTest/delresultat?sessionId=<id>
 *
 * Snabbtestets delresultat för inloggade (P6): när de första 20
 * påståendena i Personlighetstest version 2 är besvarade. Det som sticker
 * ut, troligen, och färgen och djuret som troligen. Räknas mot provnormen
 * som snabbtestet; inga tal i svaret.
 *
 * 401 utan inloggning, 404 när sessionen inte är kontots, inte är version 2
 * eller saknar något av de 20 svaren. Privat, ingen cache.
 */

import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { createServerClient } from '@/lib/supabase/server'
import { hamtaVerifieradAnvandare } from '@/lib/supabase/verifierad-anvandare'
import { testSkrivKlient } from '@/lib/tests/skrivKlient'
import { hamtaNorm } from '@/lib/personlighet/norm.server'
import { delresultat, provSvarUrSession } from '@/lib/personlighet/delresultat'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const PRIVAT = { 'Cache-Control': 'private, no-store' }

export async function GET(request: Request) {
  const user = await hamtaVerifieradAnvandare()
  if (!user) return NextResponse.json({ error: 'Inte inloggad' }, { status: 401, headers: PRIVAT })
  const sessionId = new URL(request.url).searchParams.get('sessionId') ?? ''
  if (!/^[0-9a-f-]{36}$/i.test(sessionId)) return NextResponse.json({ error: 'Finns inte' }, { status: 404, headers: PRIVAT })

  const supabase = createServerClient({ cookies: await cookies() })
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data } = await (supabase as any)
    .from('personality_test_sessions')
    .select('answers, test_type, test_version')
    .eq('id', sessionId)
    .eq('user_id', user.id)
    .maybeSingle()
  const rad = data as { answers: unknown; test_type: string; test_version: string | null } | null
  if (!rad || rad.test_type !== 'personlighet-grund' || rad.test_version !== 'grund-v2') {
    return NextResponse.json({ error: 'Finns inte' }, { status: 404, headers: PRIVAT })
  }
  const svar = provSvarUrSession(rad.answers)
  if (!svar) return NextResponse.json({ error: 'Inte klart' }, { status: 404, headers: PRIVAT })

  try {
    const norm = await hamtaNorm(testSkrivKlient() as never, 'prov')
    return NextResponse.json({ delresultat: delresultat(svar, norm) }, { headers: PRIVAT })
  } catch (e) {
    console.error('[delresultat]', e instanceof Error ? e.message : String(e))
    return NextResponse.json({ error: 'Gick inte att räkna' }, { status: 500, headers: PRIVAT })
  }
}
