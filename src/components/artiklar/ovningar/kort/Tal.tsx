'use client'

/** En talserie på testernas bräde: två tal saknas. */
import { useState } from 'react'
import Talserie6Uppgift, { Talserie6Dom } from '@/components/session/typer/Talserie6'
import type { Facit6, Visad6 } from '@/lib/talserierV1/m6/rita'
import { Fot, useOv } from '../delar'

export default function Tal({ id, v, g, ratt, dom }: { id: string; v: Visad6; g: Facit6; ratt: number; dom: string }) {
  const { lage } = useOv()
  const [vald, setVald] = useState<number | null>(null)
  return (
    <div className="yt-en">
      <Talserie6Uppgift nyckel={id} v={v} vald={lage === 'visa' ? null : vald} g={lage ? g : null} last={!!lage} onValj={lage ? undefined : setVald} />
      <Fot kan={vald !== null} ratt={vald === ratt}>
        {lage === 'svar' && vald !== ratt ? <Talserie6Dom facit={{ ratt, correct: false, regel: null, misstag: null, data: g }} valt={vald} /> : <p className="yt-varfor">{dom}</p>}
      </Fot>
    </div>
  )
}
