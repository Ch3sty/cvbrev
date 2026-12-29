/** Fylld koppar är en betalning som kommer, streckad ring med kryss är en som slutar. */

export function Fornyas({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 30 30" aria-hidden="true" className={className}>
      <circle cx="15" cy="15" r="15" style={{ fill: 'var(--koppar)' }} />
      <circle cx="15" cy="15" r="10.5" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="1.5" />
    </svg>
  )
}

export function Slutar({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 30 30" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={className}>
      <circle cx="15" cy="15" r="13.5" strokeDasharray="4 4" />
      <path d="M11 11l8 8M19 11l-8 8" />
    </svg>
  )
}

/** Förklaringen till prickarna i ett diagram. */
export function Prick({ hel, farg, children }: { hel: boolean; farg: string; children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm">
      <svg viewBox="0 0 18 18" width="16" height="16" aria-hidden="true">
        {hel ? <circle cx="9" cy="9" r="8" style={{ fill: farg }} /> : <circle cx="9" cy="9" r="7" fill="none" strokeWidth="2.5" style={{ stroke: farg }} />}
      </svg>
      {children}
    </span>
  )
}
