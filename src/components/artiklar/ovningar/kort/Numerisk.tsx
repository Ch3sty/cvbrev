'use client'

/** En numerisk uppgift med testernas tabell eller diagram och samma sätt att svara. */
import { useState } from 'react'
import { ForklaringNum6, svarText6, UnderlagNum6, UppgiftNum6 } from '@/components/session/typer/Siffror6'
import type { VnU } from '@/components/session/typer/Vn'
import { Fot, useOv } from '../delar'

export default function Numerisk({ u, ratt, facit6 }: { u: VnU; ratt: number; facit6: unknown }) {
  const { lage } = useOv()
  const [vald, setVald] = useState<number | null>(null)
  const v = lage === 'visa' ? null : vald
  const data = lage ? { num6: facit6 } : undefined
  return (
    <div className="yt-tva">
      <div>
        <UnderlagNum6 u={u} titel={u.underlag?.titel ?? ''} facitData={data} />
      </div>
      <div>
        <UppgiftNum6 u={u} nr={1} antal={1} vald={v} facit={lage ? ratt : null} efterFel={false} last={!!lage} onValj={lage ? undefined : setVald} eyebrow="" facitData={data} />
        <Fot kan={vald !== null} ratt={vald === ratt}>
          {lage === 'visa' && !u.alternativ.length && u.fraga6 ? <p className="yt-rattsvar">Rätt svar: {svarText6(u.fraga6, ratt)}</p> : null}
          {lage ? <ForklaringNum6 u={u} facit={{ ratt, correct: lage === 'visa' || vald === ratt, regel: null, misstag: null, data }} valt={v} plats="genomgang" /> : null}
        </Fot>
      </div>
    </div>
  )
}
