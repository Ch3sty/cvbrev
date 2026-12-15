/**
 * Redaktionens märke (skissen docs/design/redaktionen-2026-12/skiss-redaktionen.html,
 * variant 1): ett granskat ark med en bock i koppar. Dekor, ingen alt-text,
 * så att märket aldrig blir sidans första bild eller läses upp.
 * Färgerna är fasta: märket ser likadant ut på väggen och på ljus yta.
 */

export default function RedaktionsMarke({ className, storlek = 44 }: { className?: string; storlek?: number }) {
  return (
    <svg className={className} width={storlek} height={storlek} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <rect x="1" y="1" width="46" height="46" rx="14" fill="#F5F6FC" />
      <rect x="11" y="8" width="22" height="28" rx="3.5" fill="#FFFFFF" stroke="#1B2246" strokeWidth="2.4" />
      <path d="M15.5 15h13M15.5 19.8h13M15.5 24.6h8" stroke="#1B2246" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="33" cy="33.5" r="8.6" fill="#E07A2F" stroke="#F5F6FC" strokeWidth="2" />
      <path
        d="M29.2 33.6l2.7 2.7 5-5.4"
        fill="none"
        stroke="#1A1206"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/** Bocken i granskningsbrickan och avsändarkortet. */
export function Bock() {
  return (
    <svg width="12" height="12" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path d="M3.5 8.3l3 3 6-6.4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** Pennan vid rättelseraden. */
export function Penna() {
  return (
    <svg width="17" height="17" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <path d="M3 17l1-4 9.5-9.5a2.1 2.1 0 013 3L7 16l-4 1z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  )
}

/** Pilen efter länken "Så arbetar redaktionen". */
export function Pil() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
