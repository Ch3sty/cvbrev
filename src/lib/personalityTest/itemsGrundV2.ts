/**
 * Personlighetstestet version 2 (docs/plan-personlighet-resultat-2026-12.md
 * avsnitt 4): snabbtestets 20 (s-01 till s-20, samma id, text, faktor och
 * omvändning) plus 30 av grund-v1:s 50 med sina g-id. 5 raka och 5 omvända
 * per personlighetsdrag.
 *
 * SERVER: importerar snabbtestets facit (smakprov-facit.ts). Importeras
 * aldrig av klientkod; testsidan skickar påståendena som props först när
 * kontot finns (testet i __tests__/itemsGrundV2.test.ts kontrollerar det).
 */

import { ITEMS_GRUND } from './itemsGrund'
import type { Dimension, PersonalityItem } from './types'
import { SMAKPROV_ITEMS } from '@/lib/personlighet/smakprov-facit'
import { blandaOrdning } from '@/lib/personlighet/smakprov-pastaenden'

/** Urvalet ur v1, gjort 2026-12-15 (spec 4.1). */
export const V2_URVAL_UR_V1: readonly string[] = [
  // Utåtriktning: raka, omvända
  'g-01', 'g-09', 'g-03', 'g-02', 'g-04', 'g-10',
  // Vänlighet
  'g-11', 'g-15', 'g-19', 'g-12', 'g-18', 'g-20',
  // Samvetsgrannhet
  'g-23', 'g-25', 'g-21', 'g-24', 'g-30', 'g-22',
  // Stabilitet (neuroticism i motorn)
  'g-33', 'g-39', 'g-31', 'g-32', 'g-40', 'g-34',
  // Öppenhet
  'g-43', 'g-47', 'g-41', 'g-42', 'g-46', 'g-48',
]

/** Reserver vid 100-kontrollen (spec 4.1). */
export const V2_RESERVER: readonly string[] = ['g-17', 'g-45']

const PER_ID = new Map(ITEMS_GRUND.map((i) => [i.id, i]))

export const ITEMS_GRUND_V2: PersonalityItem[] = [
  ...SMAKPROV_ITEMS.map((i) => ({ ...i })),
  ...V2_URVAL_UR_V1.map((id) => {
    const i = PER_ID.get(id)
    if (!i) throw new Error(`itemsGrundV2: ${id} saknas i ITEMS_GRUND`)
    return { ...i }
  }),
]

export const V2_ID: ReadonlySet<string> = new Set(ITEMS_GRUND_V2.map((i) => i.id))

/* ------------------------------------------------------------ ordningen */

// FNV-1a och mulberry32, samma som smakprov-pastaenden.ts.
function hashString(str: string): number {
  let h = 0x811c9dc5
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 0x01000193)
  }
  return h >>> 0
}

function mulberry32(seed: number) {
  return function () {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/**
 * Ordningen för en session: seedad Fisher–Yates (seed = sessionens id), sedan
 * den första ordningen där två påståenden ur samma drag aldrig står intill
 * varandra. Med `forbesvarade` (provets id i provets ordning) står de först
 * och resten följer blandat, utan samma drag över skarven. Ingen lagrad
 * ordning behövs: samma session ger samma ordning vid omladdning.
 */
export function blandaOrdningV2(seed: string, forbesvarade?: readonly string[] | null): PersonalityItem[] {
  const forst = (forbesvarade ?? []).filter((id) => V2_ID.has(id))
  const forstSet = new Set(forst)
  const blandad = ITEMS_GRUND_V2.filter((i) => !forstSet.has(i.id))
  const rng = mulberry32(hashString(seed))
  for (let i = blandad.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[blandad[i], blandad[j]] = [blandad[j], blandad[i]]
  }

  const kvar = new Map<Dimension, number>()
  for (const i of blandad) kvar.set(i.dimension, (kvar.get(i.dimension) ?? 0) + 1)

  const ut: PersonalityItem[] = []
  const anvand = new Set<string>()

  function sok(forra: Dimension | null): boolean {
    if (ut.length === blandad.length) return true
    const rest = blandad.length - ut.length
    for (const [d, n] of kvar) {
      // Inget drag får ha fler kvar än hälften (avrundat uppåt), och det som
      // stod sist får inte ha fler än hälften avrundat nedåt.
      if (n > Math.ceil(rest / 2)) return false
      if (d === forra && n > Math.floor(rest / 2)) return false
    }
    for (const i of blandad) {
      if (anvand.has(i.id) || i.dimension === forra) continue
      anvand.add(i.id)
      ut.push(i)
      kvar.set(i.dimension, kvar.get(i.dimension)! - 1)
      if (sok(i.dimension)) return true
      kvar.set(i.dimension, kvar.get(i.dimension)! + 1)
      ut.pop()
      anvand.delete(i.id)
    }
    return false
  }

  const sista = forst.length ? PER_V2.get(forst[forst.length - 1])!.dimension : null
  const resten = sok(sista) ? ut : blandad
  return [...forst.map((id) => PER_V2.get(id)!), ...resten]
}

const PER_V2 = new Map(ITEMS_GRUND_V2.map((i) => [i.id, i]))

/**
 * Sessionens påståenden i visningsordning. Snabbtestets 20 står alltid
 * först, så att de 20 första påståendena i version 2 är snabbtestet (P6,
 * samordnarens beslut efter P4: inloggade gör snabbtestet i appens
 * sessionsram och ser ett delresultat efter 20). Med ett hämtat prov i
 * provets ordning, annars i en ordning seedad på sessionen. Resten följer
 * blandat, utan samma drag över skarven.
 */
export function ordningForSession(sessionId: string, snabbtestToken: string | null): PersonalityItem[] {
  return blandaOrdningV2(sessionId, blandaOrdning(snabbtestToken ?? sessionId))
}

/** Antalet påståenden i snabbtestet, de första i version 2. */
export const SNABBTEST_ANTAL = 20
