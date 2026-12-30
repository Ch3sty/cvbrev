// src/lib/admin/kunder/utveckling.ts
//
// Nya konton och vilka som varit inne, per dag, vecka eller månad. Ren modul:
// uppdelningen och räkningen går att testa utan databas.
//
// Inne betyder minst en händelse i loggen den dagen, eller att kontots senaste
// besök (last_active) var då. En inloggning är när någon faktiskt loggar in.
// Den som redan är inloggad räknas alltså som inne utan en ny inloggning.

import { datumKort } from '@/lib/admin/tomt'
import { dagISverige, type KundRad } from './urval'

export const PERIODER = [
  { nyckel: '30', etikett: '30 dagar', lang: 'på 30 dagar', per: 'per dag' },
  { nyckel: '90', etikett: '13 veckor', lang: 'på 13 veckor', per: 'per vecka' },
  { nyckel: 'ar', etikett: '12 månader', lang: 'på 12 månader', per: 'per månad' },
] as const
export type Period = (typeof PERIODER)[number]['nyckel']

export function periodUr(v: string | string[] | undefined): Period {
  const s = Array.isArray(v) ? v[0] : v
  return PERIODER.find((p) => p.nyckel === s)?.nyckel ?? '30'
}

export interface Lucka {
  /** Första och sista dagen, YYYY-MM-DD i svensk tid. */
  fran: string
  till: string
  namn: string
}

const MANADER = ['jan', 'feb', 'mar', 'apr', 'maj', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec']

export function flytta(dag: string, n: number): string {
  return new Date(Date.parse(`${dag}T12:00:00Z`) + n * 86_400_000).toISOString().slice(0, 10)
}

const kort = (dag: string) => datumKort(`${dag}T12:00:00Z`)

/** Periodens staplar, äldst först. Den sista slutar i dag. */
export function luckor(period: Period, idag: string): Lucka[] {
  if (period === '30') {
    return Array.from({ length: 30 }, (_, i) => {
      const d = flytta(idag, i - 29)
      return { fran: d, till: d, namn: d === idag ? 'I dag' : kort(d) }
    })
  }
  if (period === '90') {
    return Array.from({ length: 13 }, (_, i) => {
      const till = flytta(idag, (i - 12) * 7)
      const fran = flytta(till, -6)
      return { fran, till, namn: `${kort(fran)} till ${kort(till)}` }
    })
  }
  const [ar, man] = idag.split('-').map(Number)
  return Array.from({ length: 12 }, (_, i) => {
    const d = new Date(Date.UTC(ar, man - 1 + i - 11, 1, 12))
    const slut = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0, 12)).toISOString().slice(0, 10)
    return {
      fran: d.toISOString().slice(0, 10),
      till: slut > idag ? idag : slut,
      namn: `${MANADER[d.getUTCMonth()]} ${d.getUTCFullYear()}`,
    }
  })
}

export interface Stapel extends Lucka {
  antal: number
}

export interface NyaKonton {
  staplar: Stapel[]
  totalt: number
  /** Lika lång tid dessförinnan. */
  innan: number
}

const vilken = (l: readonly Lucka[], dag: string) => l.findIndex((x) => dag >= x.fran && dag <= x.till)

export function nyaKonton(rader: readonly Pick<KundRad, 'skapad' | 'undantag'>[], period: Period, nu: number): NyaKonton {
  const l = luckor(period, dagISverige(nu))
  const antal = l.map(() => 0)
  const langd = Math.round((Date.parse(l[l.length - 1].till) - Date.parse(l[0].fran)) / 86_400_000) + 1
  const forra = flytta(l[0].fran, -langd)
  let innan = 0
  for (const r of rader) {
    if (r.undantag || !r.skapad) continue
    const dag = dagISverige(r.skapad)
    const i = vilken(l, dag)
    if (i >= 0) antal[i] += 1
    else if (dag >= forra && dag < l[0].fran) innan += 1
  }
  return { staplar: l.map((x, i) => ({ ...x, antal: antal[i] })), totalt: antal.reduce((a, b) => a + b, 0), innan }
}

/** Dag och konto-id. */
export type Besok = readonly [dag: string, id: string]

export interface Inne {
  staplar: Stapel[]
  /** Olika användare under hela perioden. */
  anvandare: number
  inloggningar: number
}

export function varitInne(
  besok: readonly Besok[],
  inloggningar: readonly Besok[],
  rader: readonly Pick<KundRad, 'id' | 'senast' | 'undantag'>[],
  period: Period,
  nu: number
): Inne {
  const l = luckor(period, dagISverige(nu))
  const finns = new Set(rader.filter((r) => !r.undantag).map((r) => r.id))
  const per = l.map(() => new Set<string>())
  const lagg = (dag: string, id: string) => {
    if (!finns.has(id)) return
    const i = vilken(l, dag)
    if (i >= 0) per[i].add(id)
  }
  for (const [dag, id] of besok) lagg(dag, id)
  for (const r of rader) if (r.senast) lagg(dagISverige(r.senast), r.id)
  return {
    staplar: l.map((x, i) => ({ ...x, antal: per[i].size })),
    anvandare: new Set(per.flatMap((s) => [...s])).size,
    inloggningar: inloggningar.filter(([dag, id]) => finns.has(id) && vilken(l, dag) >= 0).length,
  }
}
