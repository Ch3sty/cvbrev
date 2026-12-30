// src/lib/ordforradV1/v5/valj.ts
// Urvalet från version 5: osedda ord först, fast blandning av formerna, i
// block så att frågan inte byts i onödan. Aldrig samma ord två gånger i ett
// test. Bara serverkod.

import { valjFigurer } from '@/lib/tester/pass-figur'
import type { Sedda } from '@/lib/tester/pass-urval'
import type { Dag } from '@/lib/traning/datum'
import type { OrdFraga, OrdNiva, OrdTyp } from '../types'
import { BANK5 } from './bank'

type Block = readonly (readonly [OrdTyp, number])[]
/** Nivåtestet: 8 synonymer, 6 motsatsord, 4 ord i mening, 2 ordpar. */
export const BLOCK_TEST: Block = [
  ['synonym', 4],
  ['antonym', 3],
  ['ordmening', 2],
  ['synonym', 4],
  ['antonym', 3],
  ['ordmening', 2],
  ['ordpar', 2],
]
/** Träna: sex ord. */
export const BLOCK_PASS: Block = [
  ['synonym', 2],
  ['antonym', 2],
  ['ordmening', 1],
  ['ordpar', 1],
]

/** Orden i uppgiften som inte ska komma igen i samma test. */
const orden = (q: OrdFraga): string[] => [...(q.v5?.par ?? [q.ord]), q.options[q.correctAnswer]]

export function valjOrd5(a: { niva: OrdNiva; antal?: number; grupp?: string | null; sedda?: Sedda; idag?: Dag; seed: string }): { ids: string[]; upprepad: boolean } {
  const antal = a.antal ?? 20
  const pool = BANK5[a.niva]
  const block: Block = a.grupp ? [[a.grupp as OrdTyp, antal]] : antal <= 6 ? BLOCK_PASS : BLOCK_TEST
  const ids: string[] = []
  const tagna = new Set<string>()
  let upprepad = false
  block.forEach(([typ, n], b) => {
    for (let i = 0; i < n && ids.length < antal; i++) {
      const fria = pool.filter((q) => q.typ === typ && !ids.includes(q.id) && !orden(q).some((o) => tagna.has(o)))
      const v = valjFigurer(fria, 1, a.sedda ?? new Map(), a.idag ?? ('1970-01-01' as Dag), `${a.seed}:${b}:${i}`)
      const q = fria.find((x) => x.id === v.ids[0])
      if (!q) continue
      ids.push(q.id)
      orden(q).forEach((o) => tagna.add(o))
      upprepad = upprepad || v.upprepad
    }
  })
  return { ids, upprepad }
}
