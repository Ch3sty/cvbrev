// src/lib/ordforradV1/v5/bank.ts
// Ordförrådets bank från version 5: fyra former, 300 uppgifter per nivå.
// Filerna byggs av scripts/ordforrad5/gen.cjs, rätta aldrig i dem för hand.
// Bara serverkod: bankerna har facit.

import grund from './bank-grund.json'
import avancerad from './bank-avancerad.json'
import expert from './bank-expert.json'
import type { OrdDistraktor, OrdFraga, OrdNiva, OrdTyp } from '../types'

type Sort = 'ratt' | 'motsats' | 'synonym' | 'liknar' | ''
interface Rad {
  id: string
  niva: OrdNiva
  typ: OrdTyp
  ordklass: OrdFraga['ordklass']
  ord: string
  betyder: string
  exempel: string
  minne: string
  val: [string, string, Sort][]
  facit: number
  mening?: string
  par?: [string, string, string]
}

const stor = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
const TYP: Record<Sort, OrdDistraktor> = { ratt: '', motsats: 'antonym', synonym: 'synonym', liknar: 'falsk_van', '': 'annan' }

/** Varför ett fel svar är fel, i en eller två korta meningar. */
export function varforFel5(q: Pick<Rad, 'typ' | 'ord'>, [ord, betyder, sort]: [string, string, Sort]): string {
  if (sort === 'ratt') return ''
  if (q.typ === 'ordpar') return `${stor(betyder)}.`
  if (q.typ === 'antonym' && sort === 'synonym') return `Betyder ungefär samma sak som ${q.ord}. Frågan gällde motsatsen.`
  const bas = betyder ? `Betyder: ${betyder}.` : ''
  if (q.typ === 'synonym' && sort === 'motsats') return `${bas} Det är motsatsen till ${q.ord}.`.trim()
  if (q.typ !== 'ordmening' && sort === 'liknar') return `${bas} Orden liknar varandra men betyder olika saker.`.trim()
  return bas
}

function tillFraga(r: Rad): OrdFraga {
  return {
    id: r.id,
    niva: r.niva,
    typ: r.typ,
    ord: r.ord,
    ordklass: r.ordklass,
    options: r.val.map((v) => v[0]),
    correctAnswer: r.facit,
    typer: r.val.map((v) => TYP[v[2]]),
    misstag: r.val.map((v) => varforFel5(r, v)),
    facit_betyder: r.val[r.facit][1] || r.betyder,
    facit_betyder_kalla: 'egen',
    exempel: r.exempel,
    fran_version: 5,
    v5: { ordBetyder: r.betyder, betyder: r.val.map((v) => v[1]), minne: r.minne, mening: r.mening ?? null, par: r.par ?? null },
  }
}

export const BANK5: Readonly<Record<OrdNiva, OrdFraga[]>> = {
  grund: (grund as unknown as Rad[]).map(tillFraga),
  avancerad: (avancerad as unknown as Rad[]).map(tillFraga),
  expert: (expert as unknown as Rad[]).map(tillFraga),
}

export const ALLA5: readonly OrdFraga[] = [...BANK5.grund, ...BANK5.avancerad, ...BANK5.expert]
