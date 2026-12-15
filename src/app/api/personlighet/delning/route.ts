/**
 * Delningslänken för personlighetsresultatet (docs/plan-personlighet-
 * resultat-2026-12.md P6, skissen G1, G1b, G6).
 *
 *   GET     kontots aktiva länk, eller { delning: null }
 *   POST    { sessionId, kind: 'words' | 'color', words?: string[] } skapar
 *           länken. Orden kontrolleras mot personens eget resultat (egna
 *           polord, åt rätt håll, två eller tre); färgen tas ur resultatet.
 *           Finns redan en länk ges den tillbaka med befintlig: true.
 *   DELETE  tar bort kontots länk: orden och färgen nollas, adressen visar G7.
 *
 * 401 utan inloggning, 404 när sessionen inte är kontots eller saknar
 * resultat. Inget cachas.
 */

import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { createServerClient } from '@/lib/supabase/server'
import { hamtaVerifieradAnvandare } from '@/lib/supabase/verifierad-anvandare'
import { testSkrivKlient } from '@/lib/tests/skrivKlient'
import { delatHref, kontrolleraVal } from '@/lib/personlighet/delning'
import { aktivDelning, resultatForDelning, skapaDelning, taBortDelning, type AktivDelning } from '@/lib/personlighet/delning.server'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const PRIVAT = { 'Cache-Control': 'private, no-store' }

function svar(d: AktivDelning) {
  return { token: d.token, kind: d.kind, href: delatHref(d.token) }
}

export async function GET() {
  const user = await hamtaVerifieradAnvandare()
  if (!user) return NextResponse.json({ error: 'Inte inloggad' }, { status: 401, headers: PRIVAT })
  try {
    const d = await aktivDelning(testSkrivKlient(), user.id)
    return NextResponse.json({ delning: d ? svar(d) : null }, { headers: PRIVAT })
  } catch (e) {
    console.error('[delning] GET', e instanceof Error ? e.message : String(e))
    return NextResponse.json({ error: 'Länken gick inte att läsa' }, { status: 500, headers: PRIVAT })
  }
}

export async function POST(request: Request) {
  const user = await hamtaVerifieradAnvandare()
  if (!user) return NextResponse.json({ error: 'Inte inloggad' }, { status: 401, headers: PRIVAT })
  const body = (await request.json().catch(() => null)) as { sessionId?: unknown; kind?: unknown; words?: unknown } | null
  const sessionId = typeof body?.sessionId === 'string' ? body.sessionId : ''

  const supabase = createServerClient({ cookies: await cookies() })
  const resultat = await resultatForDelning(supabase as never, user.id, sessionId)
  if (!resultat) return NextResponse.json({ error: 'Resultatet finns inte' }, { status: 404, headers: PRIVAT })

  const val = kontrolleraVal(resultat, body?.kind, body?.words)
  if (!val.ok) return NextResponse.json({ error: val.fel }, { status: 400, headers: PRIVAT })

  try {
    const { delning, befintlig } = await skapaDelning(testSkrivKlient(), user.id, sessionId, val.valt)
    return NextResponse.json({ delning: svar(delning), befintlig }, { status: befintlig ? 200 : 201, headers: PRIVAT })
  } catch (e) {
    console.error('[delning] POST', e instanceof Error ? e.message : String(e))
    return NextResponse.json({ error: 'Länken gick inte att skapa' }, { status: 500, headers: PRIVAT })
  }
}

export async function DELETE() {
  const user = await hamtaVerifieradAnvandare()
  if (!user) return NextResponse.json({ error: 'Inte inloggad' }, { status: 401, headers: PRIVAT })
  try {
    const kind = await taBortDelning(testSkrivKlient(), user.id)
    return NextResponse.json({ borttagen: kind !== null, kind }, { headers: PRIVAT })
  } catch (e) {
    console.error('[delning] DELETE', e instanceof Error ? e.message : String(e))
    return NextResponse.json({ error: 'Länken gick inte att ta bort' }, { status: 500, headers: PRIVAT })
  }
}
