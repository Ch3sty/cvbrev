/**
 * Yrkesområdena (docs/plan-personlighet-resultat-2026-12.md avsnitt 3.10 och
 * innehall-yrkesomraden.md avsnitt 3 och 4).
 *
 * Två utfall, aldrig procent och aldrig "passar": En styrka här, eller Ha ett
 * svar redo om hur du … för det första krav som inte möts. Sorteringen följer
 * innehållsfilen 3.2 och räknar på lägen, inte på tal.
 */

import type { Facet } from '@/lib/personalityTest/types'
import { DEL_SVARREDO_FRASER, DRAG_FRASER, GRATIS_MAPPNING, YRKESOMRADEN } from './innehall'
import type { Kravniva, Yrkesomrade } from './innehall/typer'
import { nivaIndex } from './niva'
import type { Faktor, Niva3, Niva5 } from './typer'

export interface YrkeIndata {
  drag: Record<Faktor, { niva: Niva5 }>
  /** Bara efter 120. Utan delar hoppas delkraven över. */
  delar?: Partial<Record<Facet, { niva: Niva3 }>>
}

export type Ouppfyllt = { faktor: Faktor; del?: undefined } | { del: Facet; faktor?: undefined }

export interface YrkeUtfall {
  omrade: Yrkesomrade
  typ: 'styrka' | 'svarRedo'
  /** Frasen i chipet "Ha ett svar redo om hur du …", bara för svarRedo. */
  svarRedoFras: string | null
  /** De krav som inte möts, i kravens ordning. */
  ouppfyllda: Ouppfyllt[]
  /** Krav som möts, för skälraden. */
  uppfyllda: Array<{ faktor: Faktor; niva: Kravniva; personensNiva: Niva5 }>
}

export function uppfyllerKrav(niva: Niva5, krav: Kravniva): boolean {
  return krav === 'hog' ? nivaIndex(niva) >= nivaIndex('nagotMer') : nivaIndex(niva) >= nivaIndex('somDeFlesta')
}

export function bedomOmrade(omrade: Yrkesomrade, r: YrkeIndata): YrkeUtfall {
  const ouppfyllda: Ouppfyllt[] = []
  const uppfyllda: YrkeUtfall['uppfyllda'] = []
  for (const k of omrade.krav) {
    const n = r.drag[k.faktor].niva
    if (uppfyllerKrav(n, k.niva)) uppfyllda.push({ faktor: k.faktor, niva: k.niva, personensNiva: n })
    else ouppfyllda.push({ faktor: k.faktor })
  }
  if (r.delar) {
    for (const d of omrade.delkrav) {
      const n = r.delar[d.del]?.niva
      if (n === undefined) continue
      const ok = d.niva === 'hog' ? n === 'mer' : n !== 'mindre'
      if (!ok) ouppfyllda.push({ del: d.del })
    }
  }
  const forsta = ouppfyllda[0]
  const svarRedoFras = !forsta
    ? null
    : forsta.del
      ? (DEL_SVARREDO_FRASER[forsta.del] ?? null)
      : DRAG_FRASER[forsta.faktor].svarRedoFras
  return { omrade, typ: ouppfyllda.length === 0 ? 'styrka' : 'svarRedo', svarRedoFras, ouppfyllda, uppfyllda }
}

function nycklar(u: YrkeUtfall): number[] {
  const tydligt = u.uppfyllda.filter((k) => k.personensNiva === 'tydligtMer').length
  const hog = u.uppfyllda.filter((k) => k.niva === 'hog').length
  return [u.typ === 'styrka' ? 0 : 1, u.ouppfyllda.length, -tydligt, -hog, -u.uppfyllda.length]
}

const SV = new Intl.Collator('sv')

/** Styrkor först, sedan färst missade krav; lika: bokstavsordning. */
export function sorteraUtfall(utfall: YrkeUtfall[]): YrkeUtfall[] {
  return [...utfall].sort((a, b) => {
    const na = nycklar(a)
    const nb = nycklar(b)
    for (let i = 0; i < na.length; i++) if (na[i] !== nb[i]) return na[i] - nb[i]
    return SV.compare(a.omrade.namn, b.omrade.namn)
  })
}

/** Premium: alla yrkesområden med källa, sorterade. */
export function allaYrken(r: YrkeIndata, omraden: readonly Yrkesomrade[] = YRKESOMRADEN): YrkeUtfall[] {
  return sorteraUtfall(omraden.map((o) => bedomOmrade(o, r)))
}

const GRATIS_ID = new Set(GRATIS_MAPPNING.map((g) => g.omradeId))

/** Gratiskontot: de sex som motsvarar dagens kravprofiler, med samma bedömning som Premium. */
export function gratisYrken(r: YrkeIndata): YrkeUtfall[] {
  return sorteraUtfall(YRKESOMRADEN.filter((o) => GRATIS_ID.has(o.id)).map((o) => bedomOmrade(o, r)))
}

/**
 * C4b och snabbtestet: tre namn utan bedömning, de tre översta i
 * Premiumsorteringen som inte redan finns bland de sex. Utfallet skickas aldrig.
 */
export function suddadeYrkesnamn(r: YrkeIndata, antal = 3): string[] {
  return allaYrken({ drag: r.drag })
    .filter((u) => !GRATIS_ID.has(u.omrade.id))
    .slice(0, antal)
    .map((u) => u.omrade.namn)
}

/** Snabbtestets tre: namnen bland de sex med störst styrka, utan utfall. */
export function provYrkesnamn(r: YrkeIndata, antal = 3): string[] {
  return gratisYrken({ drag: r.drag })
    .slice(0, antal)
    .map((u) => u.omrade.namn)
}
