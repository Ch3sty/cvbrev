/**
 * GET /api/personlighet/delning/bild?session=<id>&kind=words|color&ord=a,b,c&format=4x5
 *
 * "Spara bild" i delningsdialogen (P6, G1): bilden för det som är valt i
 * dialogen, före och utan länk. Inget sparas. Valet kontrolleras mot
 * personens eget resultat på samma sätt som när länken skapas, så bilden
 * kan bara visa personens egna polord eller färg. Privat, ingen cache.
 */

import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { createServerClient } from '@/lib/supabase/server'
import { hamtaVerifieradAnvandare } from '@/lib/supabase/verifierad-anvandare'
import { arBildFormat, innehallForVal, kontrolleraVal } from '@/lib/personlighet/delning'
import { resultatForDelning } from '@/lib/personlighet/delning.server'
import { delningsBild } from '@/lib/personlighet/delningsbild.server'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const PRIVAT = { 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex' }

export async function GET(request: Request) {
  const user = await hamtaVerifieradAnvandare()
  if (!user) return NextResponse.json({ error: 'Inte inloggad' }, { status: 401, headers: PRIVAT })
  const sok = new URL(request.url).searchParams
  const format = sok.get('format') ?? '4x5'
  if (!arBildFormat(format)) return NextResponse.json({ error: 'Okänt format' }, { status: 400, headers: PRIVAT })

  const supabase = createServerClient({ cookies: await cookies() })
  const resultat = await resultatForDelning(supabase as never, user.id, sok.get('session') ?? '')
  if (!resultat) return NextResponse.json({ error: 'Resultatet finns inte' }, { status: 404, headers: PRIVAT })

  const ord = (sok.get('ord') ?? '').split(',').filter(Boolean)
  const val = kontrolleraVal(resultat, sok.get('kind'), ord)
  if (!val.ok) return NextResponse.json({ error: val.fel }, { status: 400, headers: PRIVAT })
  const innehall = innehallForVal(val.valt)
  if (!innehall) return NextResponse.json({ error: 'Inget att visa' }, { status: 400, headers: PRIVAT })

  const namn = val.valt.kind === 'words' ? 'mina-styrkor' : 'min-farg'
  return delningsBild(innehall, format, {
    ...PRIVAT,
    'Content-Disposition': `attachment; filename="jobbcoach-${namn}-${format}.png"`,
  })
}
