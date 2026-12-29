/**
 * Kundens initialer i en färg som alltid är densamma för samma konto, med
 * valfri ring som visar hur mycket som är kvar av perioden.
 * Server component.
 */

const FARGER = ['#3B4790', '#1E5F5F', '#6E2B59', '#245C37', '#8A3F1C', '#3C3C46'] as const

/** Stabil färg ur kontots id. */
export function avatarFarg(id: string): string {
  let h = 0
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0
  return FARGER[h % FARGER.length]
}

/** Två initialer ur namnet, annars en ur e-posten. */
export function kundInitialer(namn: string | null | undefined, epost: string | null | undefined): string {
  const ord = (namn ?? '').trim().split(/\s+/).filter(Boolean)
  if (ord.length > 1) return (ord[0][0] + ord[ord.length - 1][0]).toUpperCase()
  if (ord.length === 1) return ord[0].slice(0, 2).toUpperCase()
  return (epost ?? '?').trim().charAt(0).toUpperCase() || '?'
}

export interface KundAvatarProps {
  id: string
  namn?: string | null
  epost?: string | null
  storlek?: number
  /** Andel kvar, 0 till 1. Ritar ringen. */
  kvar?: number
}

export default function KundAvatar({ id, namn, epost, storlek = 44, kvar }: KundAvatarProps) {
  const farg = avatarFarg(id)
  const text = kundInitialer(namn, epost)
  if (kvar === undefined) {
    return (
      <span
        aria-hidden="true"
        style={{ width: storlek, height: storlek, background: farg, fontSize: Math.round(storlek * 0.36) }}
        className="inline-flex shrink-0 items-center justify-center rounded-full font-display font-bold text-white"
      >
        {text}
      </span>
    )
  }
  const omkrets = 2 * Math.PI * 38
  const del = Math.min(1, Math.max(0, kvar))
  return (
    <svg viewBox="0 0 84 84" width={storlek} height={storlek} aria-hidden="true" className="shrink-0">
      <circle cx="42" cy="42" r="38" fill="none" strokeWidth="5" className="stroke-kant" />
      {del > 0 ? (
        <circle
          cx="42"
          cy="42"
          r="38"
          fill="none"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={`${(omkrets * del).toFixed(1)} ${omkrets.toFixed(1)}`}
          transform="rotate(-90 42 42)"
          style={{ stroke: 'var(--koppar)' }}
        />
      ) : null}
      <circle cx="42" cy="42" r="30" fill={farg} />
      <text x="42" y="49" textAnchor="middle" fontSize="20" fontWeight="700" fill="#fff" className="font-display">
        {text}
      </text>
    </svg>
  )
}
