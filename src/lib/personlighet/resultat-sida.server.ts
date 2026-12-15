/**
 * Resultatsidan efter 50 och 120 påståenden, läst på servern
 * (docs/plan-personlighet-resultat-2026-12.md P3). Sidan målas ur första
 * HTML med den här datan: inga klientanrop före första innehåll.
 *
 * Två frågor i parallell (sessionen med ägarkontroll och kontots
 * behörighet), plus frysningen en gång för gamla v1-resultat utan
 * `resultat` (P1, resultat.server.ts). Vyn byggs av byggResultatVy, som
 * lämnar ute allt låst för den som saknar Premium: inget låst innehåll når
 * webbläsaren, varken i HTML eller i RSC-datan.
 */

import 'server-only'
import { cookies } from 'next/headers'
import { unstable_rethrow } from 'next/navigation'
import { createServerClient } from '@/lib/supabase/server'
import { hamtaVerifieradAnvandare } from '@/lib/supabase/verifierad-anvandare'
import { getUserScope } from '@/lib/supabase/premiumAccess'
import { scopeHasFeature } from '@/lib/access/features'
import { testSkrivKlient } from '@/lib/tests/skrivKlient'
import type { PersonalityTestType } from '@/lib/personalityTest/types'
import { byggResultatVy, type ResultatVyData } from '@/components/personlighet/resultat/vy'
import { kortDag } from '@/components/personlighet/resultat/resultat-copy'
import { arbetsstilFor } from './arbetsstil'
import { rapportHref } from './rapport/lankar'
import { lasOchFrys } from './resultat.server'
import { delningsFarg, fargInnehall, ordVal } from './delning'

/** D3: Din arbetsstil. Ren funktion i arbetsstil.ts, så att rapporten använder samma. */
export { arbetsstilFor }

export async function lasResultatSida(sessionId: string, testType: PersonalityTestType): Promise<ResultatVyData | null> {
  try {
    const user = await hamtaVerifieradAnvandare()
    if (!user) return null
    const supabase = createServerClient({ cookies: await cookies() })
    const [las, scope] = await Promise.all([
      lasOchFrys(supabase as never, testSkrivKlient(), sessionId, user.id, testType),
      getUserScope(supabase as never, user.id).catch(() => null),
    ])
    if (!las) return null
    const premium = scopeHasFeature(scope, 'tests_above_base')
    const fullt = las.resultat.antal === 120 && premium
    const vy = byggResultatVy({
      resultat: las.resultat,
      testType,
      completedAt: las.rad.completed_at,
      premium,
      arbetsstil: fullt ? arbetsstilFor(las.rad, las.resultat) : null,
      dag: kortDag(las.rad.completed_at),
    })
    // Delningen (P6): bara polorden att välja bland och färgen, aldrig nivåer eller tal.
    const farg = fargInnehall(delningsFarg(las.resultat))
    const medDelning = farg ? { ...vy, delning: { sessionId, ord: ordVal(las.resultat), farg } } : vy
    // PDF-knappen bara efter 120 för Premium (spec P3/P5); rutten kontrollerar behörigheten igen.
    return fullt && testType === 'personlighet-avancerad' ? { ...medDelning, rapportHref: rapportHref(sessionId) } : medDelning
  } catch (e) {
    unstable_rethrow(e)
    console.error('[personlighet] resultatsidan:', e)
    return null
  }
}
