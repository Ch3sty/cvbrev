/** Testernas siffror: dagar per person, avhopp per typ och figurerna. Rena funktioner. */

import { dagSthlm, dagarMellan, type Dag } from '@/lib/traning/datum'

export interface Session {
  user_id: string
  test_type: string
  started_at: string
  completed_at: string | null
}

export interface DagGrupper {
  personer: number
  en: number
  nagra: number
  manga: number
}

/** Hur många olika dagar i svensk tid varje person har startat ett test. */
export function grupperaDagar(sessioner: readonly Session[]): DagGrupper {
  const per = new Map<string, Set<Dag>>()
  for (const s of sessioner) {
    const d = per.get(s.user_id) ?? new Set<Dag>()
    d.add(dagSthlm(s.started_at))
    per.set(s.user_id, d)
  }
  const n = [...per.values()].map((d) => d.size)
  return {
    personer: n.length,
    en: n.filter((x) => x === 1).length,
    nagra: n.filter((x) => x === 2 || x === 3).length,
    manga: n.filter((x) => x >= 4).length,
  }
}

const TYPER: readonly [RegExp, string][] = [
  [/^matris/, 'Matriser'],
  [/^figurserie/, 'Figurserier'],
  [/^ordforrad/, 'Ordförråd'],
  [/^deduktiv/, 'Deduktiva'],
  [/^spatial/, 'Spatiala'],
  [/^talserie/, 'Talserier'],
  [/^verbal/, 'Verbala'],
  [/^numerisk/, 'Numeriska'],
  [/^iprov/, 'I-prov'],
]

export function testNamn(testType: string): string {
  return TYPER.find(([r]) => r.test(testType))?.[1] ?? testType
}

/** Ett test som startat det senaste dygnet kan fortfarande göras klart. */
export const PAGAENDE_MS = 24 * 3600 * 1000

export interface TypRad {
  namn: string
  paborjade: number
  slutforda: number
}

export function perTyp(sessioner: readonly Session[], nuMs: number): { rader: TypRad[]; pagaende: number } {
  const per = new Map<string, TypRad>()
  let pagaende = 0
  for (const s of sessioner) {
    if (!s.completed_at && nuMs - new Date(s.started_at).getTime() < PAGAENDE_MS) {
      pagaende += 1
      continue
    }
    const namn = testNamn(s.test_type)
    const r = per.get(namn) ?? { namn, paborjade: 0, slutforda: 0 }
    r.paborjade += 1
    if (s.completed_at) r.slutforda += 1
    per.set(namn, r)
  }
  return { rader: [...per.values()].sort((a, b) => b.paborjade - a.paborjade || a.namn.localeCompare(b.namn, 'sv')), pagaende }
}

/** Rubriken på sidan. */
export function dagRubrik(g: DagGrupper, dagar: number): string {
  if (!g.personer) return `Ingen har testat på ${dagar} dagar`
  if (!g.en) return `Alla ${g.personer} kom tillbaka`
  return `${g.en} av ${g.personer} testade bara en dag`
}

/** Rader och bredd per figur så att grupperna ryms bredvid varandra. */
export function figurLayout(antal: readonly number[]): { rader: number; bredd: number; per: number } {
  for (const per of [1, 2, 5, 10, 50]) {
    for (const [rader, bredd] of [[4, 40], [5, 32], [6, 26], [8, 20]] as const) {
      const kolumner = antal.reduce((s, n) => s + Math.ceil(Math.ceil(n / per) / rader), 0)
      if (kolumner * bredd <= 640) return { rader, bredd, per }
    }
  }
  return { rader: 8, bredd: 20, per: 100 }
}

export interface Prov {
  id: string
  namn: string | null
  epost: string | null
  provdatum: Dag
}

/** Kommande prov, närmast först, och hur många som är inom 14 dagar. */
export function kommandeProv(prov: readonly Prov[], idag: Dag): { alla: Prov[]; snart: number } {
  const alla = prov.filter((p) => p.provdatum >= idag).sort((a, b) => a.provdatum.localeCompare(b.provdatum))
  return { alla, snart: alla.filter((p) => dagarMellan(idag, p.provdatum) <= 14).length }
}

export interface OppenRapport {
  id: string
  q_id: string
  test_kind: string
  orsak: string
  created_at: string
}

export interface GranskaFraga {
  /** Rapporten som öppnas: den som säger att facit är fel, annars den äldsta. */
  id: string
  q_id: string
  test_kind: string
  orsak: string
  /** Den äldsta rapporten. */
  created_at: string
  antal: number
}

/** En rad per fråga. De där facit sägs vara fel först, sedan den som väntat längst. */
export function frageKo(rapporter: readonly OppenRapport[]): GranskaFraga[] {
  const per = new Map<string, GranskaFraga>()
  for (const r of rapporter) {
    const f = per.get(r.q_id)
    if (!f) {
      per.set(r.q_id, { id: r.id, q_id: r.q_id, test_kind: r.test_kind, orsak: r.orsak, created_at: r.created_at, antal: 1 })
      continue
    }
    f.antal += 1
    if (r.orsak === 'ratt_svar_fel' && f.orsak !== r.orsak) {
      f.orsak = r.orsak
      f.id = r.id
    }
    if (r.created_at < f.created_at) f.created_at = r.created_at
  }
  const vikt = (f: GranskaFraga) => (f.orsak === 'ratt_svar_fel' ? 0 : 1)
  return [...per.values()].sort((a, b) => vikt(a) - vikt(b) || a.created_at.localeCompare(b.created_at))
}

/* ------------------------------------------------------ markera som hanterad */

export const UTFALL = [
  { nyckel: 'rattad', text: 'Frågan är rättad' },
  { nyckel: 'fragan_stammer', text: 'Frågan stämmer' },
  { nyckel: 'pensionerad', text: 'Frågan är borttagen ur testen' },
] as const
export type Utfall = (typeof UTFALL)[number]['nyckel']

export const utfallText = (v: string | null) => UTFALL.find((u) => u.nyckel === v)?.text ?? 'Hanterad'

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
const NYCKEL = /^[A-Za-z0-9_-]{8,100}$/

export function lasHanteradBody(b: unknown): { ids: string[]; utfall: Utfall; nyckel: string } | null {
  if (!b || typeof b !== 'object') return null
  const { ids, utfall, nyckel } = b as Record<string, unknown>
  if (!Array.isArray(ids) || !ids.length || ids.length > 50 || !ids.every((x) => typeof x === 'string' && UUID.test(x))) return null
  if (!UTFALL.some((u) => u.nyckel === utfall)) return null
  if (typeof nyckel !== 'string' || !NYCKEL.test(nyckel)) return null
  return { ids: [...new Set(ids as string[])], utfall: utfall as Utfall, nyckel }
}

/* ------------------------------------------------------- svaren på en fråga */

export interface ValRad {
  etikett: string
  antal: number
  /** Andel av alla svar, 0 till 1. */
  andel: number
  ratt: boolean
  /** Det användaren som rapporterade valde. */
  valt: boolean
}

/**
 * Hur svaren fördelas, ur fraga_statistik.valfordelning. Nycklarna är
 * alternativens plats i banken, och vet_inte för den som avstod.
 */
export function svarsfordelning(
  val: Readonly<Record<string, unknown>> | null | undefined,
  etiketter: readonly string[],
  ratt: number,
  valt: number | null,
): ValRad[] {
  const n = (k: string) => Math.max(0, Number(val?.[k] ?? 0) || 0)
  const totalt = etiketter.reduce((s, _, i) => s + n(String(i)), 0) + n('vet_inte')
  const rad = (etikett: string, antal: number, i: number): ValRad => ({
    etikett,
    antal,
    andel: totalt ? antal / totalt : 0,
    ratt: i === ratt,
    valt: valt === i,
  })
  const ut = etiketter.map((e, i) => rad(e, n(String(i)), i))
  if (n('vet_inte') || valt === -1) ut.push(rad('Vet inte', n('vet_inte'), -1))
  return ut
}

export const ORSAK_TEXT: Record<string, string> = {
  ratt_svar_fel: 'Rätt svar är fel',
  gar_inte_att_lasa: 'Går inte att läsa',
  annat: 'Annat',
}

export const arUuid = (v: string) => UUID.test(v)
