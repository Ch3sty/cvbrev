/**
 * Nivån efter provet på /verktyg/rekryteringstester (väg a, svepet
 * 2026-12-14): andel rätt och ett nivåord. Gränserna är desamma som
 * bandorden i personlighetstestet (bandFor): under 40 procent låg, från 70
 * procent hög, däremellan mitt emellan. På fem uppgifter betyder det 0 till 1
 * rätt låg, 2 till 3 mitt emellan och 4 till 5 hög. Nivån gäller bara provet,
 * aldrig Nivåkollens skala 1 till 10.
 */
export type ProvNiva = 'Låg' | 'Mitt emellan' | 'Hög'

export const PROV_NIVAER: readonly ProvNiva[] = ['Låg', 'Mitt emellan', 'Hög']

export function provAndel(ratt: number, antal: number): number {
  if (antal <= 0) return 0
  return Math.round((Math.max(0, Math.min(ratt, antal)) / antal) * 100)
}

export function provNiva(ratt: number, antal: number): ProvNiva {
  const andel = provAndel(ratt, antal)
  if (andel >= 70) return 'Hög'
  if (andel >= 40) return 'Mitt emellan'
  return 'Låg'
}

/** Minsta antal rätt för nivån Hög, för förklaringen under talet. */
export function rattForHog(antal: number): number {
  return Math.ceil((antal * 70) / 100)
}
