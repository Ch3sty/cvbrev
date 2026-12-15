/**
 * GET /api/og/personlighet/<token>?format=link|4x5|9x16
 *
 * Bilden för en delad länk (P6, skissen G2 och G3): link 1200 × 630 är
 * sidans og:image, 4x5 1080 × 1350 och 9x16 1080 × 1920. Bara det som
 * delats, ur personality_shares; borttagen eller okänd länk ger 404.
 *
 * Kort CDN-cache (fem minuter): en borttagen länk slutar ge bild inom den
 * tiden, och LinkedIns förhandsvisning hämtar inte om för varje visning.
 * Proxyn hoppar över /api/og, så ingen cookie sätts.
 */

import { getSupabaseAdmin } from '@/lib/supabase/admin'
import type { SupabaseClient } from '@supabase/supabase-js'
import { arBildFormat, arToken } from '@/lib/personlighet/delning'
import { lasDelad } from '@/lib/personlighet/delning.server'
import { delningsBild } from '@/lib/personlighet/delningsbild.server'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const NOINDEX = { 'X-Robots-Tag': 'noindex' }

export async function GET(request: Request, { params }: { params: Promise<{ token: string }> }) {
  const { token } = await params
  const formatParam = new URL(request.url).searchParams.get('format') ?? 'link'
  if (!arBildFormat(formatParam)) return new Response('Okänt format', { status: 400, headers: NOINDEX })
  if (!arToken(token)) return new Response('Finns inte', { status: 404, headers: { ...NOINDEX, 'Cache-Control': 'no-store' } })

  let delad
  try {
    delad = await lasDelad(getSupabaseAdmin() as unknown as SupabaseClient<never>, token)
  } catch (e) {
    console.error('[og/personlighet]', e instanceof Error ? e.message : String(e))
    return new Response('Fel', { status: 500, headers: { ...NOINDEX, 'Cache-Control': 'no-store' } })
  }
  if (delad.status !== 'aktiv') return new Response('Finns inte', { status: 404, headers: { ...NOINDEX, 'Cache-Control': 'no-store' } })

  return delningsBild(delad.innehall, formatParam, {
    ...NOINDEX,
    'Cache-Control': 'public, max-age=300, s-maxage=300',
  })
}
