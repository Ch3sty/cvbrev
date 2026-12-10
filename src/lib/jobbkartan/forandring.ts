/**
 * Förändringen i antal anställda över SCB:s seriebrott i yrkesregistret.
 *
 * År 2023 höjde SCB åldersgränsen från 64 till 69 år och började beräkna yrke för anställda som
 * tidigare saknade uppgift. Antalet anställda med känt yrke steg därför med nio procent på ett år
 * utan att jobben blev fler. En rak jämförelse mellan 2020 och 2024 blir alltså fel.
 *
 * Vi räknar som artikeln /artiklar/sakra-yrken-ai (scripts/ai-jobben/bygg-exponering.mjs och
 * data/ai-jobben/METOD.md): förändringen före brottet (första året till 2022) och efter brottet
 * (2023 till senaste året) länkas ihop. Steget 2022 till 2023 går inte att mäta och ingår inte.
 */

/** Första året med SCB:s nya regler. */
export const SERIEBROTT_AR = '2023'

export interface Forandring {
  /** Procent, oavrundad. */
  procent: number
  fran: string
  till: string
  /** Sant när två perioder länkats ihop över seriebrottet. */
  lankad: boolean
}

/**
 * Förändringen från första till sista året i `perAr` (samma ordning som `ar`), länkad över
 * seriebrottet. Varje år som räkningen bygger på måste ha minst `minsta` anställda, annars null.
 * Ligger brottet på andra året går första perioden inte att mäta, och då räknas bara från brottet.
 */
export function forandringOverBrott(perAr: number[], ar: string[], minsta = 1): Forandring | null {
  const n = ar.length
  if (n < 2 || perAr.length < n) return null
  const sist = n - 1
  const ok = (...i: number[]) => i.every((j) => (perAr[j] || 0) >= Math.max(1, minsta))
  const b = ar.indexOf(SERIEBROTT_AR)
  // Hela fönstret på samma sida om brottet: rak jämförelse.
  if (b <= 0) {
    if (!ok(0, sist)) return null
    return { procent: (perAr[sist] / perAr[0] - 1) * 100, fran: ar[0], till: ar[sist], lankad: false }
  }
  if (b === sist) {
    // Bara ett år efter brottet: jämför före brottet.
    if (b - 1 === 0 || !ok(0, b - 1)) return null
    return { procent: (perAr[b - 1] / perAr[0] - 1) * 100, fran: ar[0], till: ar[b - 1], lankad: false }
  }
  if (b === 1) {
    if (!ok(b, sist)) return null
    return { procent: (perAr[sist] / perAr[b] - 1) * 100, fran: ar[b], till: ar[sist], lankad: false }
  }
  if (!ok(0, b - 1, b, sist)) return null
  const p1 = perAr[b - 1] / perAr[0]
  const p2 = perAr[sist] / perAr[b]
  return { procent: (p1 * p2 - 1) * 100, fran: ar[0], till: ar[sist], lankad: true }
}

/** Kort förklaring som står där talet visas. */
export const SERIEBROTT_FORKLARING =
  'SCB ändrade statistiken 2023 (fler åldrar räknas och fler har fått ett yrke), förändringen är justerad för det.'
