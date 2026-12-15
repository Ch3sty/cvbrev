/**
 * Personlighetskortet på testsidan och startskärmen
 * (docs/plan-personlighet-resultat-2026-12.md P4, skissen H1 till H6).
 *
 * Ren och klientsäker. Läsningen sker i src/lib/tester/v4/hamta.server.ts
 * (kortet) och src/lib/personalityTest/sparade.server.ts (startskärmen).
 * Allt här är sådant gratiskontot redan ser i sitt resultat: orden, färgen
 * och djuret, rekryterarläsningen för det tydligaste personlighetsdraget och
 * de yrkesområden bland de sex där alla krav möts. Inga tal, inga låsta
 * frågor och inga yrkesområden utanför de sex.
 */

import { COPY, polordFor } from '@/components/personlighet/resultat/resultat-copy'
import { ANTAL_YRKESOMRADEN, DRAG_FRASER, FARGER, MITTEMELLAN, NIVAER, VISA_YRKESLOFTE } from './innehall'
import { fargNyckel } from './farg'
import { nivaIndex } from './niva'
import { gratisYrken } from './yrken'
import type { Farg, Faktor, PersonlighetResultat } from './typer'

export type PersonlighetTest = 'personlighet-grund' | 'personlighet-avancerad'

/** Svar 3, Här är din profil en styrka (skissen H3, facit H3). */
export type KortStyrka =
  | { typ: 'omraden'; namn: string[] }
  | { typ: 'ingenKrock' }
  | { typ: 'krock'; namn: string; fras: string }

/** Resultatet i tre korta svar. */
export interface KortSvar {
  /** "Omtänksam, eftertänksam och strukturerad". */
  orden: string
  farg: Farg | 'mittemellan'
  /** "Grön, Lyssnaren", eller "Mittemellan". */
  fargNamn: string
  /** "golden retrievern". */
  djur: string
  /** "Kan läsas som någon som håller ihop gruppen." */
  rekryterare: string
  styrka: KortStyrka
}

export interface KortPagar {
  besvarade: number
  antal: number
}

export type PersonlighetKort =
  /** H1. `gammalt`: snabbtestet är äldre än 90 dagar. */
  | { lage: 'ny'; gammalt: boolean }
  /** H2: snabbtestet hämtat, högst 90 dagar gammalt, inget påbörjat efter. */
  | { lage: 'fran_snabbtest'; farg: Farg | 'mittemellan' | null; fargNamn: string | null; rubrik: string | null; provDag: string | null }
  /** En påbörjad session utan något avslutat resultat. */
  | { lage: 'pagaende'; test: PersonlighetTest; pagar: KortPagar }
  /** H3, H5. */
  | {
      lage: 'klar'
      test: PersonlighetTest
      antal: 50 | 120
      dag: string | null
      svar: KortSvar
      resultatHref: string
      /** Steg 3 i minitrappan. */
      fordjupat: { klar: boolean; pagar: KortPagar | null }
      /** Fördjupat-raden: antalet yrkesområden med källa, och om löftet om dem visas (spec 3.10). */
      yrken: { antal: number; visa: boolean }
    }

export const KORT_NY: PersonlighetKort = { lage: 'ny', gammalt: false }

/** Fördjupat-radens tal, ur innehållet (aldrig fasta). */
export const KORT_YRKEN = { antal: ANTAL_YRKESOMRADEN, visa: VISA_YRKESLOFTE } as const

/** Det tydligaste personlighetsdraget: det som sticker ut mest, annars störst avstånd från mitten. */
function tydligast(r: PersonlighetResultat): Faktor {
  if (r.stickerUt[0]) return r.stickerUt[0]
  return (Object.keys(r.drag) as Faktor[]).reduce((a, f) => (Math.abs(r.drag[f].z) > Math.abs(r.drag[a].z) ? f : a))
}

/**
 * Svar 3 ur de sex yrkesområdena (facit H3): två områden där alla krav möts,
 * ett, eller utan fullt: en krock (ett krav där personen ligger åt andra
 * hållet än de flesta) eller raden om att inget krockar.
 */
export function kortStyrka(r: Pick<PersonlighetResultat, 'drag'>): KortStyrka {
  const sex = gratisYrken({ drag: r.drag })
  const styrkor = sex.filter((u) => u.typ === 'styrka').map((u) => u.omrade.namn)
  if (styrkor.length) return { typ: 'omraden', namn: styrkor.slice(0, 2) }
  for (const u of sex) {
    for (const k of u.ouppfyllda) {
      if (k.faktor && nivaIndex(r.drag[k.faktor].niva) < nivaIndex('somDeFlesta')) {
        return { typ: 'krock', namn: u.omrade.namn, fras: DRAG_FRASER[k.faktor].svarRedoFras }
      }
    }
  }
  return { typ: 'ingenKrock' }
}

/** "Grön, Lyssnaren", eller "Mittemellan". */
export function fargNamnFor(farg: Farg | 'mittemellan'): string {
  return farg === 'mittemellan' ? MITTEMELLAN.namn : `${FARGER[farg].namn}, ${FARGER[farg].typnamn}`
}

export function kortSvar(r: PersonlighetResultat): KortSvar {
  const farg = fargNyckel(r.farg)
  const f = tydligast(r)
  const fargText = { fargNamn: fargNamnFor(farg), djur: farg === 'mittemellan' ? MITTEMELLAN.djur : FARGER[farg].djur }
  return {
    orden: COPY.rubrik(r.stickerUt.map((s) => polordFor(s, r.drag[s].niva))),
    farg,
    ...fargText,
    rekryterare: `Kan läsas som ${NIVAER[f].nivaer[r.drag[f].niva].kanLasasSom}.`,
    styrka: kortStyrka(r),
  }
}

/** Antalet besvarade påståenden i en session (unika id). */
export function besvaradeI(answers: unknown): number {
  if (!Array.isArray(answers)) return 0
  return new Set((answers as Array<{ questionId?: unknown } | null>).map((a) => a?.questionId).filter(Boolean)).size
}
