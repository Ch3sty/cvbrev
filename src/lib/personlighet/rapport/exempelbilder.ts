/**
 * Exempelrapportens fyra uppslag på publika sidan (skissen I3). Bilderna
 * genereras ur rapportmallen av scripts/personlighet/exempelbilder.ts och
 * ligger i public/personlighet/. Klientsäker.
 */

export const EXEMPEL_BILDER = [
  { typ: 'omslag', fil: 'exempelrapport-omslag.webp', text: 'Omslaget', alt: 'Exempelrapportens omslag för Sara, påhittad: Personlighetsrapport, omtänksam, eftertänksam och strukturerad.' },
  { typ: 'sammanfattning', fil: 'exempelrapport-sammanfattning.webp', text: 'Sammanfattningen', alt: 'Exempelrapportens sammanfattning: Saras fem personlighetsdrag, hennes färg och exemplen hon bör ha redo.' },
  { typ: 'fragor', fil: 'exempelrapport-fragor.webp', text: 'Frågor att förbereda', alt: 'En sida med frågor Saras profil sannolikt väcker, varför de kommer och vad rekryteraren lyssnar efter.' },
  { typ: 'yrken', fil: 'exempelrapport-yrken.webp', text: 'Yrkesområden', alt: 'En sida med yrkesområden där Saras profil är en styrka, med skäl och underlag.' },
] as const

/** Bildernas mått i pixlar (560 px bred sida i dubbel täthet, A4). */
export const EXEMPEL_BILD_MATT = { bredd: 1120, hojd: 1584 } as const
