/**
 * Personlighetskortet på testsidan, läst på servern
 * (docs/plan-personlighet-resultat-2026-12.md P4, skissen H1 till H5).
 *
 * En fråga mot personality_test_sessions (båda testen, det frysta
 * `resultat`, ingen räkning) och, parallellt, kontots senaste hämtade
 * snabbtest. Två undantag som räknar, båda sällsynta:
 *  - läget fran_snabbtest: provets färg och rubrik "troligen" ur provnormen
 *    (som startskärmen B3/H4 gör), bara när kontot har ett hämtat prov;
 *  - ett gammalt v1-resultat utan `resultat` fryses här vid första läsningen,
 *    precis som resultatsidan gör (spec 2.3), så att kortet och resultatet
 *    alltid visar samma sak.
 */

import 'server-only'
import type { SupabaseClient } from '@supabase/supabase-js'
import { testPaths } from '@/app/dashboard/tester/testConfig'
import { kortDag } from '@/components/personlighet/resultat/resultat-copy'
import type { BigFiveScores } from '@/lib/personalityTest/types'
import { fargNyckel } from './farg'
import { besvaradeI, fargNamnFor, kortSvar, KORT_NY, KORT_YRKEN, type KortPagar, type PersonlighetKort, type PersonlighetTest } from './kort'
import { hamtaNorm } from './norm.server'
import { provRubrik } from './prov-svar'
import { raknaProv } from './resultat'
import { frysOmSaknas, RESULTAT_KOLUMNER, type SessionForResultat } from './resultat.server'
import { avgorStartlage } from './startlage'
import type { Farg, PersonlighetResultat } from './typer'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Klient = SupabaseClient<any>

const TESTEN: readonly PersonlighetTest[] = ['personlighet-grund', 'personlighet-avancerad']
const ANTAL: Record<PersonlighetTest, number> = { 'personlighet-grund': 50, 'personlighet-avancerad': 120 }
const VECKA_MS = 7 * 24 * 60 * 60 * 1000

interface Rad {
  id: string
  test_type: PersonlighetTest
  created_at: string
  completed_at: string | null
  answers: unknown
  resultat: PersonlighetResultat | null
}

type ProvRad = { created_at: string; scores: BigFiveScores | null }

/** Den senaste sessionen av ett test, om den är påbörjad, inte klar och från senaste veckan (som startskärmen). */
function oppen(rader: readonly Rad[], test: PersonlighetTest, nu: number): KortPagar | null {
  const s = rader.find((r) => r.test_type === test)
  if (!s || s.completed_at || nu - new Date(s.created_at).getTime() >= VECKA_MS) return null
  const besvarade = besvaradeI(s.answers)
  return besvarade < ANTAL[test] ? { besvarade, antal: ANTAL[test] } : null
}

async function provKort(admin: Klient, prov: ProvRad): Promise<{ farg: Farg | 'mittemellan' | null; rubrik: string | null }> {
  if (!prov.scores) return { farg: null, rubrik: null }
  try {
    const r = raknaProv(prov.scores, await hamtaNorm(admin, 'prov'))
    return { farg: fargNyckel(r.farg), rubrik: provRubrik(r) }
  } catch {
    return { farg: null, rubrik: null }
  }
}

/** Resultatet för en avslutad session, fryst vid behov. Null när det inte går att räkna. */
export async function resultatFor(admin: Klient, rad: { id: string; resultat: PersonlighetResultat | null }): Promise<PersonlighetResultat | null> {
  if (rad.resultat && Array.isArray(rad.resultat.stickerUt)) return rad.resultat
  const { data } = await admin.from('personality_test_sessions').select(RESULTAT_KOLUMNER).eq('id', rad.id).maybeSingle()
  if (!data) return null
  return frysOmSaknas(admin, data as unknown as SessionForResultat)
}

export async function lasPersonlighetKort(admin: Klient, userId: string, nu = Date.now()): Promise<{ kort: PersonlighetKort; gjord: boolean }> {
  const [sess, provSvar] = await Promise.all([
    admin
      .from('personality_test_sessions')
      .select('id, test_type, created_at, completed_at, answers, resultat')
      .eq('user_id', userId)
      .in('test_type', TESTEN as unknown as string[])
      .order('created_at', { ascending: false })
      .limit(12),
    admin
      .from('anon_personality_samples')
      .select('created_at, scores')
      .eq('claimed_by', userId)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle(),
  ])
  if (sess.error) throw sess.error
  const rader = (sess.data ?? []) as Rad[]
  const prov = provSvar.error ? null : ((provSvar.data as ProvRad | null) ?? null)
  const klara = rader.filter((r) => r.completed_at).sort((a, b) => (b.completed_at as string).localeCompare(a.completed_at as string))
  const gjord = klara.length > 0

  const grundPagar = oppen(rader, 'personlighet-grund', nu)
  const lage = avgorStartlage({
    prov,
    sessioner: rader.filter((r) => r.test_type === 'personlighet-grund'),
    pagaende: grundPagar !== null,
    nu,
  })

  if (lage === 'fran_snabbtest' && prov) {
    const p = await provKort(admin, prov)
    return { kort: { lage: 'fran_snabbtest', farg: p.farg, fargNamn: p.farg ? fargNamnFor(p.farg) : null, rubrik: p.rubrik, provDag: kortDag(prov.created_at) }, gjord }
  }

  // Det senaste avslutade resultatet. Går det inte att räkna (inga poäng) prövas nästa.
  for (const rad of klara.slice(0, 2)) {
    const resultat = await resultatFor(admin, rad).catch(() => null)
    if (!resultat) continue
    const avPagar = oppen(rader, 'personlighet-avancerad', nu)
    return {
      kort: {
        lage: 'klar',
        test: rad.test_type,
        antal: resultat.antal,
        dag: kortDag(rad.completed_at),
        svar: kortSvar(resultat),
        resultatHref: testPaths.results(rad.test_type, rad.id),
        fordjupat: { klar: klara.some((r) => r.test_type === 'personlighet-avancerad'), pagar: avPagar },
        yrken: { ...KORT_YRKEN },
      },
      gjord,
    }
  }

  if (grundPagar) return { kort: { lage: 'pagaende', test: 'personlighet-grund', pagar: grundPagar }, gjord }
  const avPagar = oppen(rader, 'personlighet-avancerad', nu)
  if (avPagar) return { kort: { lage: 'pagaende', test: 'personlighet-avancerad', pagar: avPagar }, gjord }
  return { kort: lage === 'snabbtest_gammal' ? { lage: 'ny', gammalt: true } : KORT_NY, gjord }
}
