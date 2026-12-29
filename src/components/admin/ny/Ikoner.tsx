/**
 * Adminens ikoner (skissen 2026-12-29). Samma rutnät och kontur som dörrarna
 * i RumSymboler: 24 px, stroke 1,75, currentColor.
 */

import type { ReactNode } from 'react'
import type { AdminIkon } from '@/lib/admin/meny'

const FORM: Record<AdminIkon | 'sok' | 'mynt' | 'plus' | 'las' | 'ner' | 'kryss' | 'ater' | 'klocka' | 'penna' | 'flagga' | 'cv' | 'ut', ReactNode> = {
  oversikt: (
    <>
      <path d="M4 18c3-1 4-5 7-6s5 2 8-1" />
      <circle cx="4.5" cy="18" r="2" fill="currentColor" stroke="none" />
      <circle cx="11.5" cy="12" r="2" />
      <circle cx="19" cy="10.5" r="2.4" />
      <path d="M19 13v4.5" />
    </>
  ),
  kunder: (
    <>
      <circle cx="12" cy="8.5" r="3.6" />
      <path d="M5 20c.8-3.6 3.5-5.5 7-5.5s6.2 1.9 7 5.5" />
    </>
  ),
  pren: (
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </>
  ),
  vag: (
    <>
      <circle cx="5" cy="18.5" r="2" />
      <path d="M7 18.5h7a3.5 3.5 0 0 0 0-7h-4a3.5 3.5 0 0 1 0-7h5" />
      <path d="M15 2.5l3.5 2-3.5 2z" fill="currentColor" />
    </>
  ),
  trafik: <path d="M4 20h16M6.5 16v-4M11 16V8.5M15.5 16v-6M20 16V4.5" />,
  tester: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
      <path d="M9.2 3.5v17M14.8 3.5v17M3.5 9.2h17M3.5 14.8h17" opacity=".55" />
      <path d="M15.4 15.4h4.1v4.1h-4.1z" fill="currentColor" stroke="none" />
    </>
  ),
  mejl: (
    <>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
      <path d="M4 7.5l8 6 8-6" />
    </>
  ),
  drift: <path d="M3 12.5h4l2.5-6 4 11 2.5-5h5" />,
  mer: <path d="M5 7h14M5 12h14M5 17h14" />,
  ut: <path d="M10 4.5H6.5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2H10M20 12H10M13.5 8.5 10 12l3.5 3.5" />,
  sok: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="M16 16l4 4" />
    </>
  ),
  mynt: (
    <>
      <ellipse cx="12" cy="6.5" rx="6.5" ry="2.5" />
      <path d="M5.5 6.5v5c0 1.38 2.91 2.5 6.5 2.5s6.5-1.12 6.5-2.5v-5M5.5 11.5v5c0 1.38 2.91 2.5 6.5 2.5s6.5-1.12 6.5-2.5v-5" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  las: (
    <>
      <rect x="5" y="10.5" width="14" height="10" rx="2" />
      <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
    </>
  ),
  ner: <path d="M12 4v11M7.5 11l4.5 4.5L16.5 11M5 20h14" />,
  kryss: <path d="M7 7l10 10M17 7L7 17" />,
  ater: (
    <>
      <path d="M5 9h9.5a4.5 4.5 0 0 1 0 9H9" />
      <path d="M8.5 5.5L5 9l3.5 3.5" />
    </>
  ),
  klocka: (
    <>
      <circle cx="12" cy="13" r="7.5" />
      <path d="M12 9.5V13l2.5 1.75M9.5 3.5h5" />
    </>
  ),
  penna: <path d="M4 20l4-1 11-11-3-3L5 16zM13 8l3 3" />,
  cv: <path d="M6 3.5h8.5L18 7v13.5H6zM14 3.5V7.5h4M9 12h6M9 15.5h6" />,
  flagga: <path d="M6 21V4M6 4.5h10.5l-2 3.75 2 3.75H6" />,
}

export type IkonNamn = keyof typeof FORM

export default function AdminIkonen({ namn, size = 20, className }: { namn: IkonNamn; size?: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className ?? ''}`}
    >
      {FORM[namn]}
    </svg>
  )
}
