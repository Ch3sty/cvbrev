/** Ett kort med rubrik för Drifts detaljer, med listan eller tabellen kant i kant. Server component. */

import type { ReactNode } from 'react'
import Kort from '@/components/rum/Kort'

export default function Sektion({ rubrik, rad, children }: { rubrik: string; rad?: string; children: ReactNode }) {
  return (
    <Kort label={rubrik} tatt className="overflow-hidden">
      <div className="px-4 pb-3 pt-4 lg:px-6 lg:pt-5">
        <h3 className="font-display text-[17px] font-bold leading-6 text-ink-1">{rubrik}</h3>
        {rad ? <p className="text-sm text-ink-2">{rad}</p> : null}
      </div>
      <div className="border-t border-kant">{children}</div>
    </Kort>
  )
}
