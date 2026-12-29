/**
 * De utförliga siffrorna längst ner på en sida, hopfällda tills någon vill
 * se dem. Sidan ska gå att läsa utan dem.
 *
 * Vanlig details, så den fungerar utan skript. oppen används när adressen
 * redan pekar på något inuti.
 */

import type { ReactNode } from 'react'

export interface FallutProps {
  rubrik: string
  rad: string
  oppen?: boolean
  id?: string
  children: ReactNode
}

export default function Fallut({ rubrik, rad, oppen, id, children }: FallutProps) {
  return (
    <details id={id} open={oppen} className="group/fallut scroll-mt-6">
      <summary className="flex min-h-[72px] cursor-pointer list-none items-center justify-between gap-4 rounded-2xl border border-kant bg-papper px-4 py-3.5 hover:bg-papper-2 lg:px-6 [&::-webkit-details-marker]:hidden">
        <span className="min-w-0">
          <span className="block font-display text-[17px] font-bold leading-[22px] text-ink-1">{rubrik}</span>
          <span className="mt-0.5 block text-sm leading-5 text-ink-2">{rad}</span>
        </span>
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width={22}
          height={22}
          fill="none"
          stroke="currentColor"
          strokeWidth={1.75}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="shrink-0 text-ink-3 transition-transform group-open/fallut:rotate-180 motion-reduce:transition-none"
        >
          <path d="M6 9.5l6 6 6-6" />
        </svg>
      </summary>
      <div className="flex min-w-0 flex-col gap-5 pt-5">{children}</div>
    </details>
  )
}
