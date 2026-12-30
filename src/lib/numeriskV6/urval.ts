/**
 * Urvalet i underlagsversion 6: fyra underlag, två tabeller och två diagram,
 * de hon inte har sett först.
 * Urvalet sparas i sessionens meta (delar). Rena funktioner.
 */
import { POOL6, UNDERLAG_PER_TEST6, underlag6, type Niva6, type Passage6 } from './bank'

function hash(str: string): number {
  let h = 0x811c9dc5
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 0x01000193)
  }
  return h >>> 0
}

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

const dra = (pool: readonly Passage6[], antal: number, seed: string, sedda: ReadonlyMap<string, string>): string[] =>
  blanda(pool, seed)
    .map((p, i) => ({ id: p.id, i, dag: sedda.get(p.id) ?? '' }))
    .sort((a, b) => (a.dag < b.dag ? -1 : a.dag > b.dag ? 1 : a.i - b.i))
    .slice(0, antal)
    .map((p) => p.id)

/** Underlagens id i testets ordning: tabell och diagram om vartannat. */
export function valjUnderlag6(niva: Niva6, seed: string, sedda: ReadonlyMap<string, string> = new Map()): string[] {
  const halva = UNDERLAG_PER_TEST6 / 2
  const tabeller = dra(POOL6[niva].filter((p) => p.type === 'table'), halva, `${seed}:tabell`, sedda)
  const bilder = dra(POOL6[niva].filter((p) => p.type === 'graph'), halva, `${seed}:bild`, sedda)
  return tabeller.flatMap((t, i) => [t, bilder[i]].filter(Boolean))
}

/** Sessionens underlag: de sparade i meta, annars urvalet ur sessionens id. */
export function underlagFor6(niva: Niva6, sessionId: string, delar?: readonly string[] | null): Passage6[] {
  return (delar?.length ? delar : valjUnderlag6(niva, sessionId)).flatMap((id) => underlag6(id) ?? [])
}
