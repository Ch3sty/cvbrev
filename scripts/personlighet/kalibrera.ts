/**
 * Kalibreringsgrinden före live (docs/plan-personlighet-resultat-2026-12.md
 * avsnitt 3.1). Körs en gång, bara läsning mot produktionen.
 *
 *   npx tsx scripts/personlighet/kalibrera.ts [sökväg till .env.local]
 *
 * Poängsätter första grund-v1-genomförandet per konto (undantagna konton
 * bort) med bara de 30 g-påståenden som ingår i v2, skalat till 0–100, och
 * de hämtade och ohämtade prov som finns, mot priorn. Skriver andelen per
 * läge och färg till docs/qa/personlighet-kalibrering-2026-12.md.
 *
 * Grinden: inget läge över 55 procent på något personlighetsdrag och ingen
 * färg över 50 procent. Faller ett drag föreslås priorns medel för just det
 * draget bytt mot vårt eget v1-medel (de 30), version prior-2026-12b. Faller
 * en färg byts medlet för Utåtriktning och Vänlighet, som ensamma avgör färgen.
 * Utskriften visar då också utfallet med bytet.
 */

import fs from 'node:fs'
import path from 'node:path'
import { createClient } from '@supabase/supabase-js'
import { laddaEnv } from '../_env'
import { computeScores } from '../../src/lib/personalityTest/scoring'
import { ITEMS_GRUND } from '../../src/lib/personalityTest/itemsGrund'
import { V2_URVAL_UR_V1 } from '../../src/lib/personalityTest/itemsGrundV2'
import type { BigFiveScores, PersonalityAnswer } from '../../src/lib/personalityTest/types'
import { PRIOR_DRAG, medelSd, priorNorm, type Norm } from '../../src/lib/personlighet/norm'
import { dragZ } from '../../src/lib/personlighet/resultat'
import { niva5, nivaProv } from '../../src/lib/personlighet/niva'
import { fargNyckel, raknaFarg } from '../../src/lib/personlighet/farg'
import { visadPoang } from '../../src/lib/personlighet/smakprov-tolkning'
import { ALLA_FAKTORER, NIVAER5, type Faktor } from '../../src/lib/personlighet/typer'

const ROT = path.resolve(__dirname, '..', '..')
laddaEnv(process.argv[2] ?? path.join(ROT, '.env.local'))

const URL = process.env.NEXT_PUBLIC_SUPABASE_URL
const NYCKEL = process.env.SUPABASE_SERVICE_ROLE_KEY
if (!URL || !NYCKEL) throw new Error('NEXT_PUBLIC_SUPABASE_URL och SUPABASE_SERVICE_ROLE_KEY behövs')
const db = createClient(URL, NYCKEL, { auth: { persistSession: false } })

const V2_30 = ITEMS_GRUND.filter((i) => V2_URVAL_UR_V1.includes(i.id))
const NAMN: Record<Faktor, string> = {
  agreeableness: 'Vänlighet',
  extraversion: 'Utåtriktning',
  conscientiousness: 'Samvetsgrannhet',
  openness: 'Öppenhet',
  stability: 'Stabilitet',
}

/** Priorn utan eventuellt b-byte, så att a-versionen alltid går att pröva. */
function priorA(tv: 'grund-v2' | 'prov'): Norm {
  const n = priorNorm(tv)
  for (const f of ALLA_FAKTORER) n.drag[f] = { ...n.drag[f], m: PRIOR_DRAG[f].m }
  return { ...n, version: 'prior-2026-12a' }
}

function andelar<T extends string>(varden: T[], nycklar: readonly T[]): Record<T, number> {
  const ut = Object.fromEntries(nycklar.map((k) => [k, 0])) as Record<T, number>
  for (const v of varden) ut[v]++
  for (const k of nycklar) ut[k] = varden.length ? ut[k] / varden.length : 0
  return ut
}

const pct = (x: number) => `${Math.round(x * 100)} %`

async function main() {
  const { data: und, error: undFel } = await db.rpc('admin_undantagna_konton')
  if (undFel) throw new Error(undFel.message)
  const undantagna = new Set(((und ?? []) as Array<{ user_id: string }>).map((r) => r.user_id))

  const { data: sessioner, error } = await db
    .from('personality_test_sessions')
    .select('user_id, answers, completed_at')
    .eq('test_type', 'personlighet-grund')
    .not('completed_at', 'is', null)
    .order('completed_at', { ascending: true })
  if (error) throw new Error(error.message)

  const sedda = new Set<string>()
  const v1: BigFiveScores[] = []
  for (const s of (sessioner ?? []) as Array<{ user_id: string; answers: unknown }>) {
    if (undantagna.has(s.user_id) || sedda.has(s.user_id)) continue
    sedda.add(s.user_id)
    const svar = (Array.isArray(s.answers) ? s.answers : []) as PersonalityAnswer[]
    v1.push(computeScores(V2_30, svar).scores)
  }

  const { data: prov, error: provFel } = await db.from('anon_personality_samples').select('scores, user_id, claimed_by')
  if (provFel) throw new Error(provFel.message)
  const provScores = ((prov ?? []) as Array<{ scores: BigFiveScores | null; user_id: string | null; claimed_by: string | null }>)
    .filter((p) => p.scores && !undantagna.has(p.claimed_by ?? '') && !undantagna.has(p.user_id ?? ''))
    .map((p) => p.scores as BigFiveScores)

  const egnaMedel = Object.fromEntries(ALLA_FAKTORER.map((f) => [f, medelSd(v1.map((s) => visadPoang(s, f)))])) as Record<Faktor, { m: number; sd: number }>

  function prova(norm: Norm, provNorm: Norm) {
    const lagen = Object.fromEntries(
      ALLA_FAKTORER.map((f) => [f, andelar(v1.map((s) => niva5(dragZ(s, norm)[f])), NIVAER5)])
    ) as Record<Faktor, Record<string, number>>
    const farger = andelar(
      v1.map((s) => {
        const z = dragZ(s, norm)
        return fargNyckel(raknaFarg(z.extraversion, z.agreeableness))
      }),
      ['rod', 'gul', 'gron', 'bla', 'mittemellan'] as const
    )
    const provLagen = Object.fromEntries(
      ALLA_FAKTORER.map((f) => [f, andelar(provScores.map((s) => nivaProv(dragZ(s, provNorm)[f])), ['troligenMindre', 'troligenSomDeFlesta', 'troligenMer'] as const)])
    ) as Record<Faktor, Record<string, number>>
    const provFarger = andelar(
      provScores.map((s) => {
        const z = dragZ(s, provNorm)
        return fargNyckel(raknaFarg(z.extraversion, z.agreeableness, { prov: true }))
      }),
      ['rod', 'gul', 'gron', 'bla', 'mittemellan'] as const
    )
    const fallerDrag = ALLA_FAKTORER.filter((f) => Math.max(...Object.values(lagen[f])) > 0.55)
    const fallerFarg = Object.entries(farger).filter(([k, v]) => k !== 'mittemellan' && v > 0.5).map(([k]) => k)
    return { lagen, farger, provLagen, provFarger, fallerDrag, fallerFarg }
  }

  const a = prova(priorA('grund-v2'), priorA('prov'))
  let b: ReturnType<typeof prova> | null = null
  const bMedel: Partial<Record<Faktor, number>> = {}
  // Faller ett drag byts dess medel. Faller en färg byts medlet för de två
  // drag som ensamma avgör färgen (Utåtriktning och Vänlighet), samma
  // reservväg utsträckt till färggrinden. Upprepas tills grinden håller.
  let senaste = a
  for (let varv = 0; varv < 5 && (senaste.fallerDrag.length || senaste.fallerFarg.length); varv++) {
    const nya: Faktor[] = [...senaste.fallerDrag]
    if (senaste.fallerFarg.length) nya.push('extraversion', 'agreeableness')
    const fore = Object.keys(bMedel).length
    for (const f of nya) bMedel[f] = Math.round(egnaMedel[f].m * 10) / 10
    if (Object.keys(bMedel).length === fore) break
    const nb = priorA('grund-v2')
    // Provet behåller a: medlen kommer ur g-påståendena, inte ur provets.
    const pb = priorA('prov')
    for (const [f, m] of Object.entries(bMedel) as Array<[Faktor, number]>) {
      nb.drag[f] = { ...nb.drag[f], m }
    }
    b = prova(nb, pb)
    senaste = b
  }

  const tabellLagen = (r: ReturnType<typeof prova>) =>
    [
      '| Personlighetsdrag | Tydligt mindre | Något mindre | Som de flesta | Något mer | Tydligt mer |',
      '|---|---|---|---|---|---|',
      ...ALLA_FAKTORER.map((f) => `| ${NAMN[f]} | ${NIVAER5.map((n) => pct(r.lagen[f][n])).join(' | ')} |`),
    ].join('\n')
  const tabellFarg = (r: Record<string, number>) =>
    ['| Röd | Gul | Grön | Blå | Mittemellan |', '|---|---|---|---|---|', `| ${['rod', 'gul', 'gron', 'bla', 'mittemellan'].map((k) => pct(r[k])).join(' | ')} |`].join('\n')
  const tabellProv = (r: ReturnType<typeof prova>) =>
    [
      '| Personlighetsdrag | Troligen mindre | Troligen som de flesta | Troligen mer |',
      '|---|---|---|---|',
      ...ALLA_FAKTORER.map((f) => `| ${NAMN[f]} | ${['troligenMindre', 'troligenSomDeFlesta', 'troligenMer'].map((n) => pct(r.provLagen[f][n])).join(' | ')} |`),
    ].join('\n')

  const avsnitt = (rubrik: string, r: ReturnType<typeof prova>) => `## ${rubrik}

### Personlighetstest (v1-svaren på v2:s 30 g-påståenden), n = ${v1.length}

${tabellLagen(r)}

Färg:

${tabellFarg(r.farger)}

### Snabbtest (provets svar), n = ${provScores.length}

${tabellProv(r)}

Färg:

${tabellFarg(r.provFarger)}

Grinden (personlighetstestet; snabbtestet redovisas men har för få svar för att pröva): ${r.fallerDrag.length || r.fallerFarg.length ? `**faller** (${[...r.fallerDrag.map((f) => NAMN[f]), ...r.fallerFarg].join(', ')})` : '**uppfylld**'}.
`

  const md = `# Kalibrering av personlighetstestets norm, 2026-12

Körd ${new Date().toISOString().slice(0, 16).replace('T', ' ')} UTC av \`scripts/personlighet/kalibrera.ts\` (P1, docs/plan-personlighet-resultat-2026-12.md avsnitt 3.1). Bara läsning. Undantagna konton (\`admin_undantagna_konton()\`) borta, första genomförandet per konto.

Grinden: inget läge över 55 procent på något personlighetsdrag och ingen färg över 50 procent (mittemellan räknas inte som färg).

Egna medel på de 30 g-påståendena (0–100, visad riktning): ${ALLA_FAKTORER.map((f) => `${NAMN[f]} ${egnaMedel[f].m.toFixed(1)} / ${egnaMedel[f].sd.toFixed(1)}`).join(', ')}.

${avsnitt('prior-2026-12a (Kajonius 2017 med sökandejustering)', a)}
${b ? `${avsnitt(`prior-2026-12b (eget v1-medel för ${Object.keys(bMedel).map((f) => NAMN[f as Faktor]).join(', ')})`, b)}\nBytet: ${Object.entries(bMedel).map(([f, m]) => `${NAMN[f as Faktor]} ${PRIOR_DRAG[f as Faktor].m} → ${m}`).join(', ')}. SD står kvar.\n` : ''}`

  const ut = path.join(ROT, 'docs', 'qa', 'personlighet-kalibrering-2026-12.md')
  fs.writeFileSync(ut, md, 'utf8')
  console.log(md)
  console.log(`PRIOR_B_MEDEL = ${JSON.stringify(bMedel)}`)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
