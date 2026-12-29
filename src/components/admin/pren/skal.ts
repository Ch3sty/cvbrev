/**
 * Varför kunder slutar. Rena funktioner över cancel_intents, profiles och
 * antalet uppsagda i admin_daily_metrics.
 *
 * En rad i cancel_intents skapas när kunden väljer ett skäl och blir
 * fullföljd först när uppsägningen är gjord. En uppsägning som görs i Stripes
 * kundportal har ingen rad alls.
 */

import { storBokstav, talOrd } from './ord'

export const SKAL = [
  { nyckel: 'anvander_inte', text: 'Använder inte' },
  { nyckel: 'fick_jobb', text: 'Fick jobb' },
  { nyckel: 'for_dyrt', text: 'För dyrt' },
  { nyckel: 'saknar_funktion', text: 'Saknar något' },
] as const
export type SkalNyckel = (typeof SKAL)[number]['nyckel']

export function skalText(nyckel: string | null | undefined): string {
  if (!nyckel) return 'Inget skäl'
  return SKAL.find((s) => s.nyckel === nyckel)?.text ?? nyckel
}

export interface SkalRad {
  user_id: string
  reason: string | null
  free_text: string | null
  completed_cancel: boolean | null
  created_at: string
}

export interface SkalProfil {
  id: string
  namn: string | null
  epost: string | null
  subscription_status: string | null
  cancel_at_period_end: boolean | null
  current_period_end: string | null
}

export interface Person {
  id: string
  namn: string | null
  epost: string | null
}

export interface SkalData {
  uppsagda: number
  perSkal: { nyckel: string; text: string; antal: number }[]
  utanSkal: number
  /** Konton utan skäl som går att peka ut. */
  utanSkalKonton: Person[]
  svar: (Person & { text: string; skal: string; tid: string })[]
  /** Började säga upp i appen men gjorde inte klart det där. */
  avbrutna: (Person & { skal: string; tid: string; kundIdag: boolean })[]
}

const arKund = (p: SkalProfil | undefined) =>
  Boolean(p && (p.subscription_status === 'active' || p.subscription_status === 'trialing') && !p.cancel_at_period_end)

export function sammanstallSkal(
  rader: readonly SkalRad[],
  profiler: readonly SkalProfil[],
  uppsagdaTotalt: number,
  fran: string,
): SkalData {
  const per = new Map(profiler.map((p) => [p.id, p]))
  const person = (id: string): Person => ({ id, namn: per.get(id)?.namn ?? null, epost: per.get(id)?.epost ?? null })
  const nyast = [...rader].sort((a, b) => b.created_at.localeCompare(a.created_at))
  const klara = nyast.filter((r) => r.completed_cancel === true)
  const klaraKonton = new Set(klara.map((r) => r.user_id))

  const antal = new Map<string, number>(SKAL.map((s) => [s.nyckel, 0]))
  for (const r of klara) if (r.reason) antal.set(r.reason, (antal.get(r.reason) ?? 0) + 1)
  const medSkal = klara.filter((r) => r.reason).length

  const sedda = new Set<string>()
  const avbrutna: SkalData['avbrutna'] = []
  for (const r of nyast) {
    if (r.completed_cancel === true || klaraKonton.has(r.user_id) || sedda.has(r.user_id)) continue
    sedda.add(r.user_id)
    avbrutna.push({ ...person(r.user_id), skal: skalText(r.reason), tid: r.created_at, kundIdag: arKund(per.get(r.user_id)) })
  }

  // Dagen för en uppsägning finns inte i profiles. Ett konto räknas hit när
  // det är uppsagt nu, eller när perioden tog slut mer än en månad efter start.
  const grans = new Date(new Date(fran).getTime() + 31 * 86_400_000).toISOString()
  const utanSkalKonton = profiler
    .filter(
      (p) =>
        !klaraKonton.has(p.id) &&
        (p.cancel_at_period_end === true ||
          (p.subscription_status === 'canceled' && p.current_period_end !== null && p.current_period_end >= grans)),
    )
    .map((p) => person(p.id))

  return {
    uppsagda: Math.max(uppsagdaTotalt, medSkal),
    perSkal: [...antal].map(([nyckel, n]) => ({ nyckel, text: skalText(nyckel), antal: n })).sort((a, b) => b.antal - a.antal),
    utanSkal: Math.max(0, uppsagdaTotalt - medSkal),
    utanSkalKonton,
    svar: nyast
      .filter((r) => r.free_text?.trim())
      .map((r) => ({ ...person(r.user_id), text: r.free_text!.trim(), skal: skalText(r.reason), tid: r.created_at })),
    avbrutna,
  }
}

/** Meningen under rubriken "Därför slutar de". */
export function skalMening(d: SkalData): string {
  if (!d.uppsagda) return 'Ingen har sagt upp sedan september.'
  const delar = [`${storBokstav(talOrd(d.uppsagda))} har sagt upp sedan september.`]
  delar.push(d.utanSkal ? `${storBokstav(talOrd(d.utanSkal))} gav inget skäl.` : 'Alla gav ett skäl.')
  if (d.avbrutna.length) {
    const kvar = d.avbrutna.filter((a) => a.kundIdag).length
    const n = d.avbrutna.length
    delar.push(
      `${storBokstav(talOrd(n))} till började säga upp i appen utan att göra klart, och ${
        kvar === n ? (n === 1 ? 'är fortfarande kund' : 'alla är fortfarande kunder') : kvar === 0 ? (n === 1 ? 'är inte kund i dag' : 'ingen av dem är kund i dag') : `${talOrd(kvar)} av dem är fortfarande kund`
      }.`,
    )
  }
  return delar.join(' ')
}

export interface ManadRad {
  manad: string
  nya: number
  uppsagda: number
  /** Första dagen med siffror, när månaden inte är hel från början. */
  fran: string | null
}

/** Nya och uppsagda per kalendermånad, äldst först. dag är YYYY-MM-DD. */
export function perManad(
  dagar: readonly { dag: string; new_paying: number | null; churned: number | null }[],
  antalManader = 7,
): ManadRad[] {
  const karta = new Map<string, ManadRad & { forsta: string }>()
  for (const d of dagar) {
    if (d.new_paying === null && d.churned === null) continue
    const m = d.dag.slice(0, 7)
    const r = karta.get(m) ?? { manad: m, nya: 0, uppsagda: 0, fran: null, forsta: d.dag }
    r.nya += d.new_paying ?? 0
    r.uppsagda += d.churned ?? 0
    if (d.dag < r.forsta) r.forsta = d.dag
    karta.set(m, r)
  }
  return [...karta.values()]
    .sort((a, b) => a.manad.localeCompare(b.manad))
    .slice(-antalManader)
    .map(({ forsta, ...r }) => ({ ...r, fran: forsta.endsWith('-01') ? null : forsta }))
}
