/**
 * Vad jämförelsen bygger på, ur normversionen (samordnarens avgörande
 * 2026-12-15): texten ska vara sann för varje test och varje resultat.
 *
 *   prior-2026-12a   bara svenska svar på ett liknande test (Kajonius 2017),
 *                    justerade för att jobbsökare beskriver sig mer positivt.
 *                    Snabbtestet och Fördjupat tills första månadsnormen finns.
 *   prior-2026-12b   samma, men medlet för Utåtriktning och Vänlighet är våra
 *                    egna användares (kalibreringen i P1). Personlighetstestet.
 *   <test>-ÅÅÅÅ-MM   månadsnormen. Skrivs bara när det finns egna svar
 *                    (uppdateraNormer), så den innehåller alltid våra
 *                    användares svar.
 *
 * Ett resultat är fryst med sin normversion, så texten följer resultatet och
 * inte dagens norm. Klientsäker, inga tal om personen.
 */

export type JamforelseKalla = 'svenska' | 'egnaDelvis' | 'egna'

export function jamforelseKalla(normVersion: string | null | undefined): JamforelseKalla {
  if (!normVersion || normVersion === 'prior-2026-12a') return 'svenska'
  if (normVersion.startsWith('prior-')) return normVersion === 'prior-2026-12b' ? 'egnaDelvis' : 'svenska'
  return 'egna'
}

/** Om testet (C5), andra punkten. Version a är skissens beslutade text ordagrant. */
export function omTestetJamforelse(k: JamforelseKalla): string {
  switch (k) {
    case 'svenska':
      return 'Du jämförs med hur jobbsökare brukar svara. Än så länge har för få gjort testet hos oss för att vi ska kunna jämföra bara med dem. I dag utgår jämförelsen därför från närmare 2 000 svenskars svar på ett liknande test av samma fem personlighetsdrag. Vi har justerat dem, eftersom den som söker jobb brukar beskriva sig lite mer positivt. Ju fler som gör testet, desto mer bygger jämförelsen på deras svar. Ditt resultat ändras inte i efterhand.'
    case 'egnaDelvis':
      return 'Du jämförs med hur jobbsökare brukar svara. Än så länge har för få gjort testet hos oss för att vi ska kunna jämföra bara med dem. Jämförelsen utgår därför från närmare 2 000 svenskars svar på ett liknande test av samma fem personlighetsdrag. Vi har justerat dem, eftersom den som söker jobb brukar beskriva sig lite mer positivt. För Utåtriktning och Vänlighet bygger jämförelsen också på svaren från dem som gjort testet hos oss. Ju fler som gör testet, desto mer bygger jämförelsen på deras svar. Ditt resultat ändras inte i efterhand.'
    case 'egna':
      return 'Du jämförs med hur jobbsökare brukar svara: svaren från dem som gjort testet hos oss, vägda mot närmare 2 000 svenskars svar på ett liknande test av samma fem personlighetsdrag. De svenska svaren är justerade, eftersom den som söker jobb brukar beskriva sig lite mer positivt. Ju fler som gör testet, desto mer bygger jämförelsen på deras svar. Ditt resultat ändras inte i efterhand.'
  }
}

/** Snabbtestets ruta om bandet (B1), meningen om jämförelsen. */
export function provJamforelse(k: JamforelseKalla): string {
  switch (k) {
    case 'svenska':
      return 'Vi jämför med hur jobbsökare brukar svara: svenska svar på ett liknande test, justerade för att jobbsökare beskriver sig mer positivt.'
    case 'egnaDelvis':
      return 'Vi jämför med hur jobbsökare brukar svara: svenska svar på ett liknande test, justerade för att jobbsökare beskriver sig mer positivt, och för två av personlighetsdragen våra egna användares svar.'
    case 'egna':
      return 'Vi jämför med hur jobbsökare brukar svara: svenska svar på ett liknande test, justerade för att jobbsökare beskriver sig mer positivt, och våra egna användares svar.'
  }
}
