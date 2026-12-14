/**
 * En ikon ur familjen (bransch eller yrke) som inline-SVG, och skivan den
 * står på. Används av både server- och klientdelar.
 */
import { BRANSCH_IKONER, YRKES_IKONER, type BranschIkon } from './ikon-data'

export function GalleriIkon({ namn }: { namn: string }) {
  const p = YRKES_IKONER[namn] ?? BRANSCH_IKONER[namn as BranschIkon] ?? ''
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      dangerouslySetInnerHTML={{ __html: p }}
    />
  )
}

/** Ikonen på en rund skiva i sidans ton (skissens ik-disk). */
export function IkonDisk({ namn, className = '' }: { namn: string; className?: string }) {
  return (
    <span className={`gk-disk ${className}`.trim()} aria-hidden="true">
      <GalleriIkon namn={namn} />
    </span>
  )
}

/** Små ikoner i linjestil (24-rutnät). */
const SMA = {
  cv: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8.5 8h7M8.5 12h7M8.5 16h4"/>',
  brev: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/>',
  lupp: '<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5M10.5 8v5M8 10.5h5"/>',
  sok: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>',
  kamera: '<path d="M4 8h3l2-2.5h6L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.2"/>',
  pil: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  pilV: '<path d="M15 5l-7 7 7 7"/>',
  pilH: '<path d="M9 5l7 7-7 7"/>',
  kryss: '<path d="M6 6l12 12M18 6L6 18"/>',
  upp: '<path d="M12 16V5M7 10l5-5 5 5"/><path d="M5 19h14"/>',
  bock: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  prat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8.5 10.5h7"/>',
  penna: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
} as const
export type SmaIkonNamn = keyof typeof SMA

export function SmaIkon({ namn, bredd = 2.4 }: { namn: SmaIkonNamn; bredd?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={bredd}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      dangerouslySetInnerHTML={{ __html: SMA[namn] }}
    />
  )
}
