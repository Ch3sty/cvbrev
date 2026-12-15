/**
 * Exempelrapportens sidor som bilder på publika sidan (skissen I3, och
 * verktygssidans omritning 2026-12-15: elva sidor att bläddra i). Bilderna
 * genereras ur rapportmallen av scripts/personlighet/exempelbilder.ts och
 * ligger i public/personlighet/. Klientsäker.
 *
 * `nr` är vilken sida av samma typ det gäller (frågorna och yrkesområdena
 * kan ta flera sidor), räknat från 0. `utvald` är de fyra sidorna som stod
 * på verktygssidan före omritningen; deras namn står kvar.
 */

export interface ExempelBild {
  typ: 'omslag' | 'innehall' | 'sammanfattning' | 'drag' | 'skiljer' | 'farg' | 'rekryt' | 'fragor' | 'yrken' | 'omtestet'
  nr?: number
  fil: string
  text: string
  alt: string
  utvald?: boolean
}

export const EXEMPEL_BILDER: readonly ExempelBild[] = [
  { typ: 'omslag', fil: 'exempelrapport-omslag.webp', text: 'Omslaget', alt: 'Exempelrapportens omslag för Sara, påhittad: Personlighetsrapport, omtänksam, eftertänksam och strukturerad.', utvald: true },
  { typ: 'innehall', fil: 'exempelrapport-innehall.webp', text: 'Innehållet', alt: 'Exempelrapportens innehåll: nio avsnitt från sammanfattningen till om testet och källor.' },
  { typ: 'sammanfattning', fil: 'exempelrapport-sammanfattning.webp', text: 'Sammanfattningen', alt: 'Exempelrapportens sammanfattning: Saras fem personlighetsdrag, hennes färg och exemplen hon bör ha redo.', utvald: true },
  { typ: 'drag', fil: 'exempelrapport-drag.webp', text: 'Dina fem personlighetsdrag', alt: 'En sida med Saras fem personlighetsdrag: var hon ligger, styrkan och baksidan i varje drag.' },
  { typ: 'skiljer', fil: 'exempelrapport-skiljer.webp', text: 'Det som gör profilen din', alt: 'En sida om det som skiljer Saras profil från andra med samma resultat.' },
  { typ: 'farg', fil: 'exempelrapport-farg.webp', text: 'Färg och djur', alt: 'En sida om Saras färg och djur, en förenklad bild av två personlighetsdrag.' },
  { typ: 'rekryt', fil: 'exempelrapport-rekryt.webp', text: 'I ett rekryteringstest', alt: 'En sida om vad Saras personlighet säger i ett rekryteringstest och vad rekryteraren följer upp.' },
  { typ: 'fragor', nr: 0, fil: 'exempelrapport-fragor.webp', text: 'Frågor att förbereda', alt: 'En sida med frågor Saras profil sannolikt väcker, varför de kommer och vad rekryteraren lyssnar efter.', utvald: true },
  { typ: 'fragor', nr: 1, fil: 'exempelrapport-fragor-2.webp', text: 'Fler frågor', alt: 'Ytterligare en sida med frågor Saras profil sannolikt väcker, med exempel att ha redo.' },
  { typ: 'yrken', nr: 0, fil: 'exempelrapport-yrken.webp', text: 'Yrkesområden', alt: 'En sida med yrkesområden där Saras profil är en styrka, med skäl och underlag.', utvald: true },
  { typ: 'omtestet', fil: 'exempelrapport-omtestet.webp', text: 'Om testet', alt: 'En sida om testet: modellen, jämförelsen, hur länge resultatet gäller och källorna.' },
]

/** Bildernas mått i pixlar (560 px bred sida i dubbel täthet, A4). */
export const EXEMPEL_BILD_MATT = { bredd: 1120, hojd: 1584 } as const

/** Miniatyren till en sida, 200 px bred (tumraden i bläddringen). */
export function tummeFil(fil: string): string {
  return fil.replace(/\.webp$/, '-tumme.webp')
}

/** Miniatyrernas mått i pixlar. */
export const TUMME_MATT = { bredd: 200, hojd: 283 } as const
