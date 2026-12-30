/**
 * Urvalet till nivåtesten i underlagsversion 5: texter hon inte har läst
 * först, därefter de som det gått längst tid sedan. Urvalet sparas i
 * sessionens meta (delar), så att det står fast även om banken växer.
 * Rena funktioner.
 */
import { GRUND5, AVANCERAD5, EXPERT5, EXPERT_FYRA_SVAR, TEXTER_PER_TEST5 } from './bank'
import type { Expert5 } from './typer'

export type Niva5 = 'grund' | 'avancerad' | 'expert'

function hash(str: string): number {
  let h = 0x811c9dc5
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 0x01000193)
  }
  return h >>> 0
}

/** Blandar seedat: samma frö ger samma ordning. */
function blanda<T>(lista: readonly T[], seed: string): T[] {
  let s = hash(seed)
  const slump = () => {
    s = (s + 0x6d2b79f5) | 0
    let t = Math.imul(s ^ (s >>> 15), 1 | s)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  const ut = [...lista]
  for (let i = ut.length - 1; i > 0; i--) {
    const j = Math.floor(slump() * (i + 1))
    ;[ut[i], ut[j]] = [ut[j], ut[i]]
  }
  return ut
}

function dra(pool: readonly { id: string }[], antal: number, seed: string, sedda: ReadonlyMap<string, string>): string[] {
  return blanda(pool, seed)
    .map((p, i) => ({ id: p.id, i, dag: sedda.get(p.id) ?? '' }))
    .sort((a, b) => (a.dag < b.dag ? -1 : a.dag > b.dag ? 1 : a.i - b.i))
    .slice(0, antal)
    .map((p) => p.id)
}

export const harFyraSvar = (p: Expert5): boolean => p.questions[0]?.form === 'rader'

/** Texternas id i testets ordning. */
export function valjTexter5(niva: Niva5, seed: string, sedda: ReadonlyMap<string, string> = new Map()): string[] {
  if (niva !== 'expert') return dra(niva === 'grund' ? GRUND5 : AVANCERAD5, TEXTER_PER_TEST5, seed, sedda)
  const fyra = dra(EXPERT5.filter(harFyraSvar), EXPERT_FYRA_SVAR, `${seed}:fyra`, sedda)
  const tre = dra(EXPERT5.filter((p) => !harFyraSvar(p)), TEXTER_PER_TEST5 - EXPERT_FYRA_SVAR, `${seed}:tre`, sedda)
  // Två texter med tre svar, en med fyra, och en gång till: formen byts bara när texten gör det.
  return [...tre.slice(0, 2), fyra[0], ...tre.slice(2), fyra[1]].filter(Boolean)
}

/** Sessionens texter: de sparade i meta, annars urvalet ur sessionens id. */
export function texterFor5<T extends { id: string }>(pool: readonly T[], niva: Niva5, sessionId: string, delar?: readonly string[] | null): T[] {
  const per = new Map(pool.map((p) => [p.id, p]))
  return (delar?.length ? delar : valjTexter5(niva, sessionId)).flatMap((id) => per.get(id) ?? [])
}
