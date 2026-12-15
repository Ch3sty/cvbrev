/**
 * Mätaren (docs/plan-personlighet-resultat-2026-12.md avsnitt 3.3, skissen
 * .matare): hur jobbsökare brukar svara som en ljus kurva, personen som en
 * punkt med ett orange band för osäkerheten. Ritad av ur skissens skript,
 * här som ren svg så att den serverrenderas och aldrig flyttar sig (CLS 0).
 *
 * Inga tal: varken punkten, bandet eller kurvan har etiketter med värden.
 * Lägesgränserna är vita streck: två i snabbtestet (±0,5), fyra efter 50
 * och 120 (stanine-gränserna).
 */

import { MATARE_KLAMP } from '@/lib/personlighet/band'
import { PROV_MITT, LAGESGRANSER } from '@/lib/personlighet/niva'

const X0 = -2.6
const X1 = 2.6
const W = 320

const phi = (z: number) => Math.exp((-z * z) / 2)

export interface MatareProps {
  /** Personens z. Klämms till ±2,5. */
  z: number
  /** Bandets halva bredd i z. */
  band: number
  /** Snabbtestets tre lägen: två gränser i stället för fyra. */
  prov?: boolean
  /** Liten mätare (rapporten, listor). */
  liten?: boolean
  etikett?: string
  className?: string
}

export default function Matare({ z, band, prov = false, liten = false, etikett, className }: MatareProps) {
  const H = liten ? 30 : 58
  const bas = H - (liten ? 8 : 14)
  const topp = liten ? 4 : 6
  const sx = (v: number) => 8 + ((v - X0) / (X1 - X0)) * (W - 16)
  const zz = Math.max(-MATARE_KLAMP, Math.min(MATARE_KLAMP, z))

  let d = `M${sx(X0)} ${bas}`
  for (let i = 0; i <= 52; i++) {
    const v = X0 + i * 0.1
    d += ` L${sx(v).toFixed(1)} ${(bas - phi(v) * (bas - topp)).toFixed(1)}`
  }
  d += ` L${sx(X1)} ${bas} Z`

  const granser = prov ? [-PROV_MITT, PROV_MITT] : LAGESGRANSER
  const a = Math.max(X0, zz - band)
  const b = Math.min(X1, zz + band)
  const h = liten ? 7 : 12

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={`pers-matare ${className ?? ''}`.trim()}
      role="img"
      aria-label={etikett ?? 'Ditt läge jämfört med hur jobbsökare brukar svara'}
      data-matare=""
    >
      <path d={d} fill="var(--pers-kurva)" />
      {granser.map((g) => (
        <line key={g} x1={sx(g)} x2={sx(g)} y1={topp + 4} y2={bas} stroke="var(--papper)" strokeWidth={2} />
      ))}
      <line x1={sx(X0)} x2={sx(X1)} y1={bas} y2={bas} stroke="var(--kant-stark)" strokeWidth={2} strokeLinecap="round" />
      <rect x={sx(a)} y={bas - h / 2} width={sx(b) - sx(a)} height={h} rx={h / 2} fill="var(--pers-spann)" />
      <circle cx={sx(zz)} cy={bas} r={liten ? 5 : 9} fill="#E07A2F" stroke="var(--papper)" strokeWidth={liten ? 2 : 3} />
    </svg>
  )
}
