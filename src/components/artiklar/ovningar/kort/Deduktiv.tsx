'use client'

/** En deduktiv uppgift på testernas bräde. Efter svaret spelar brädet lösningen. */
import { Fragment, useState } from 'react'
import { DeduktivUppgift, type DeduktivU } from '@/components/session/typer/Deduktiv'
import { misstag6, rattKod } from '@/lib/deduktivV1/d6/svar'
import type { Facit6 } from '@/lib/deduktivV1/d6/typer'
import { Fot, useOv } from '../delar'

export default function Deduktiv({ u, g }: { u: DeduktivU; g: Facit6 }) {
  const { lage } = useOv()
  const [vald, setVald] = useState<number | null>(null)
  const v6 = u.v6!
  const ratt = rattKod(v6.data, g.ratt)
  const fel = lage === 'svar' && vald !== ratt ? misstag6(v6.sort, v6.data, u.villkor, g, vald) : null
  const fot = (
    <Fot key="fot" kan={vald !== null} ratt={vald === ratt}>
      <p className="yt-varfor">{fel ? `${fel} ` : ''}Lösningen visas på brädet, ett steg i taget.</p>
    </Fot>
  )
  const uppgift = (
    <Fragment key="uppgift">
      <DeduktivUppgift u={u} nr={1} antal={1} vald={lage === 'visa' ? null : vald} facit={lage ? ratt : null} facitData={lage ? g : undefined} efterFel={false} onValj={lage ? undefined : setVald} last={!!lage} kompakt={false} />
    </Fragment>
  )
  return <div>{lage ? [fot, uppgift] : [uppgift, fot]}</div>
}
