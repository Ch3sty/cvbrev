'use client'

/** Ett ord med fem svar, och lösningen som i ordtestet. */
import { useState } from 'react'
import { ORD_FRAGA, ORD_NAMN, OrdBetydelse, OrdLosning, type OrdData5 } from '@/components/session/typer/Ord5'
import { Fot, Svar, useOv } from '../delar'

export default function Ord({ d }: { d: OrdData5 }) {
  const { lage } = useOv()
  const [vald, setVald] = useState<number | null>(null)
  return (
    <div className="yt-tva">
      <div>
        <div className="sess-brade yt-ordkort">
          <small>{ORD_NAMN[d.typ]}</small>
          <b>{d.ord}</b>
        </div>
        {lage ? (
          <div className="yt-ordlos">
            <OrdLosning data={d} valt={null} />
          </div>
        ) : null}
      </div>
      <div>
        <p className="yt-fraga">{ORD_FRAGA[d.typ]}</p>
        <Svar alt={d.options} ratt={d.rattVisat} vald={lage === 'visa' ? null : vald} klar={!!lage} valj={setVald} under={(i) => <OrdBetydelse data={d} i={i} />} />
        <Fot kan={vald !== null} ratt={vald === d.rattVisat}>
          {lage === 'svar' && vald !== null && vald !== d.rattVisat ? <p className="yt-varfor">{d.misstag[vald]}</p> : null}
        </Fot>
      </div>
    </div>
  )
}
