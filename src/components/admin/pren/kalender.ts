/**
 * De närmaste 30 dagarna: vilka prenumerationer som förnyas och vilka som
 * slutar, dag för dag i svensk tid. Rena funktioner.
 */

import { dagSthlm, dagarMellan, laggTill, veckodag, type Dag } from '@/lib/traning/datum'

/** I dag och 30 dagar framåt. */
export const KALENDER_DAGAR = 31

export interface KalenderKund {
  id: string
  namn: string | null
  epost: string | null
  /** Ögonblicket då perioden tar slut, ISO. */
  tid: string
  slutar: boolean
  /** Paketets pris i kronor, null när priset inte hör till något paket. */
  kr: number | null
  /** Skälet ur uppsägningen, null när inget finns. */
  skal: string | null
}

export interface KalenderDag {
  dag: Dag
  datum: number
  /** Månadens namn på första dagen och den första i varje månad. */
  manad: string | null
  fornyas: KalenderKund[]
  slutar: KalenderKund[]
}

const MANAD = ['januari', 'februari', 'mars', 'april', 'maj', 'juni', 'juli', 'augusti', 'september', 'oktober', 'november', 'december']

export function manadNamn(dag: Dag): string {
  return MANAD[Number(dag.slice(5, 7)) - 1]
}

/** "4 jan" */
export function kortDag(dag: Dag): string {
  return `${Number(dag.slice(8, 10))} ${manadNamn(dag).slice(0, 3)}`
}

/** Dagarna från i dag. Kunder utanför fönstret faller bort. */
export function byggKalender(kunder: readonly KalenderKund[], nu: Date | string | number): KalenderDag[] {
  const idag = dagSthlm(nu)
  const nuMs = new Date(nu).getTime()
  const ut: KalenderDag[] = Array.from({ length: KALENDER_DAGAR }, (_, i) => {
    const dag = laggTill(idag, i)
    const datum = Number(dag.slice(8, 10))
    return { dag, datum, manad: i === 0 || datum === 1 ? manadNamn(dag) : null, fornyas: [], slutar: [] }
  })
  for (const k of [...kunder].sort((a, b) => a.tid.localeCompare(b.tid))) {
    if (new Date(k.tid).getTime() < nuMs) continue
    const i = dagarMellan(idag, dagSthlm(k.tid))
    if (i < 0 || i >= KALENDER_DAGAR) continue
    ut[i][k.slutar ? 'slutar' : 'fornyas'].push(k)
  }
  return ut
}

export interface KalenderSumma {
  fornyasKr: number
  forsvinnerKr: number
  fornyas: number
  slutar: number
  /** Kunder vars pris inte går att läsa ut. */
  utanPris: number
  /** Priset när alla som förnyas betalar lika mycket, annars null. */
  styckpris: number | null
}

export function summeraKalender(dagar: readonly KalenderDag[]): KalenderSumma {
  const fornyas = dagar.flatMap((d) => d.fornyas)
  const slutar = dagar.flatMap((d) => d.slutar)
  const kr = (x: readonly KalenderKund[]) => x.reduce((s, k) => s + (k.kr ?? 0), 0)
  const priser = new Set(fornyas.map((k) => k.kr))
  return {
    fornyasKr: kr(fornyas),
    forsvinnerKr: kr(slutar),
    fornyas: fornyas.length,
    slutar: slutar.length,
    utanPris: [...fornyas, ...slutar].filter((k) => k.kr === null).length,
    styckpris: priser.size === 1 ? [...priser][0] : null,
  }
}

export interface KalenderVecka {
  rubrik: string
  rader: { kund: KalenderKund; dag: Dag }[]
}

/** Samma dagar per vecka, måndag till söndag, för mobilen. Tomma veckor faller bort. */
export function perVecka(dagar: readonly KalenderDag[]): KalenderVecka[] {
  const veckor: KalenderDag[][] = []
  for (const d of dagar) {
    if (!veckor.length || veckodag(d.dag) === 1) veckor.push([])
    veckor[veckor.length - 1].push(d)
  }
  return veckor
    .map((v) => {
      const a = v[0].dag
      const b = v[v.length - 1].dag
      const samma = a.slice(0, 7) === b.slice(0, 7)
      return {
        rubrik: a === b ? kortDag(a) : `${samma ? Number(a.slice(8, 10)) : kortDag(a)} till ${kortDag(b)}`,
        rader: v.flatMap((d) => [...d.fornyas, ...d.slutar].map((kund) => ({ kund, dag: d.dag }))),
      }
    })
    .filter((v) => v.rader.length > 0)
}

/** Namnet vi visar: förnamnet, annars e-posten. */
export function visaNamn(k: { namn: string | null; epost: string | null }): string {
  return k.namn?.trim().split(/\s+/)[0] || k.epost || 'Användare utan namn'
}
