/**
 * Underlagsversionen för verbalt och numeriskt.
 *
 * Urvalet av texter och underlag räknas om ur sessionens id och poolens
 * storlek, så en större pool skulle byta texter i gamla sessioners
 * genomgång. Därför samma lösning som matrisernas bankversion:
 * - sessioner utan meta.underlag_version (version 1) drar ur de frysta
 *   bankerna (questionBank.json) som förut;
 * - version 2: bankerna plus parti 02 (underlagParti02.json, granskat
 *   2026-10-12), bara grund och avancerad;
 * - version 3: bankerna plus parti 02 plus parti 03 (underlagParti03.json:
 *   verbalt avancerad parti 01, numeriskt avancerad parti 01, och efter
 *   granskningen parti 03 i numeriskt grund och avancerad och verbalt
 *   expert). Gäller också expert, provet och övningsprovet.
 * - version 4: version 3 plus verbalt parti 04 (underlagParti04.json i
 *   verbalTestV1 och verbalTestV2, beställning omgång 3 B2): texter med två
 *   påståenden av samma typ, så att det riktade textpasset blir riktat.
 *   Numeriskt och verbalt expert är oförändrade mot version 3.
 * - version 5: verbalt byter bank (src/lib/verbalV5, 2026-12-30): kortare,
 *   styckeindelade texter, 24 uppgifter per nivåtest, expert med två texter
 *   eller fyra svar. Nivåtestets texter sparas i meta.delar. Numeriskt är
 *   oförändrat mot version 3.
 * - version 6: numeriskt byter bank (src/lib/numeriskV6, 2026-12-30): 60
 *   underlag per nivå med fem frågor var, sex svarssätt och lösningen steg för
 *   steg. Nivåtestets underlag sparas i meta.delar. Verbalt är oförändrat mot
 *   version 5.
 * Rättningen hittar alla underlag oavsett version.
 *
 * Filen är ren och får importeras av både server och klient.
 */
export type UnderlagVersion = 1 | 2 | 3 | 4 | 5 | 6

/** Versionen nya verbala och numeriska sessioner får. */
export const UNDERLAG_VERSION: UnderlagVersion = 6

export function underlagsVersion(meta: unknown): UnderlagVersion {
  const v = !!meta && typeof meta === 'object' ? (meta as Record<string, unknown>).underlag_version : null
  return v === 2 || v === 3 || v === 4 || v === 5 || v === 6 ? v : 1
}

/** Meta för nya sessioner. */
export const UNDERLAG_META = { underlag_version: UNDERLAG_VERSION } as const

/** Texterna sessionen sparade vid starten (verbalt från version 5, numeriskt från version 6). Null: urvalet räknas ur sessionens id. */
export function sparadeDelar(meta: unknown): string[] | null {
  const d = !!meta && typeof meta === 'object' ? (meta as Record<string, unknown>).delar : null
  return Array.isArray(d) && d.length > 0 ? d.filter((x): x is string => typeof x === 'string') : null
}
