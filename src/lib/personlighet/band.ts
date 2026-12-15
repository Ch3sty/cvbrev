/**
 * Osäkerhetsbanden (docs/plan-personlighet-resultat-2026-12.md avsnitt 3.3).
 *
 * 90-procentsintervall = 1,645 × SEM, SEM = √(1 − α) i SD-enheter. Mätaren
 * ritar punkten på z (klämd till ±2,5) och bandet ±b. Det grå området där de
 * flesta jobbsökare hamnar är z ∈ [−1, 1].
 */

export const BAND = {
  /** Snabbtest, fyra påståenden per drag, α 0,60. */
  prov: 1.05,
  /** Personlighetstest, tio per drag, α 0,80. */
  grund: 0.74,
  /** Fördjupat, 24 per drag, α 0,90 (0,52 ritas som 0,5). */
  fordjupat: 0.5,
  /** En del i 120, fyra påståenden, α 0,75. */
  del: 0.82,
} as const

export const MATARE_KLAMP = 2.5
export const JOBBSOKARSPANN: readonly [number, number] = [-1, 1]

/** Bandets halva bredd för ett antal påståenden i testet. */
export function bandFor(antal: 20 | 50 | 120): number {
  if (antal === 20) return BAND.prov
  if (antal === 50) return BAND.grund
  return BAND.fordjupat
}

/** Bandet ur reliabiliteten, för kontroll av konstanterna. */
export function bandUrAlfa(alfa: number): number {
  return 1.645 * Math.sqrt(1 - alfa)
}

export function matarPunkt(z: number): number {
  return Math.max(-MATARE_KLAMP, Math.min(MATARE_KLAMP, z))
}
