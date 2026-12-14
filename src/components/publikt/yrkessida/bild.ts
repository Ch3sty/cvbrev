/**
 * Exemplets bild på yrkessidan: en webp per yrke och dokument, 800 × 1131 (A4),
 * ritad av mallmotorn med scripts/yrkessida/exempelbilder.ts. Ren data, så att
 * sajtkartan kan läsa adressen utan sidans komponenter.
 */
export const BILD_BREDD = 800
export const BILD_HOJD = 1131

export function exempelBild(typ: 'cv' | 'brev', slug: string): string {
  return `/images/exempel/a4/${typ}/${slug}.webp`
}

export function bildAlt(typ: 'cv' | 'brev', yrkeILopptext: string): string {
  return `${typ === 'cv' ? 'CV-exempel' : 'Personligt brev exempel'} ${yrkeILopptext}`
}
