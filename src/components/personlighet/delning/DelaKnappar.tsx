'use client'

/**
 * Dela-knapparna i resultatet (skissen C6 och färgkortet i A4): kortet
 * "Dela ditt resultat" längst ned, och knappen i färgkortet som öppnar
 * dialogen med färg och djur förvalt. Båda öppnar samma dialog; har kontot
 * redan en länk visar dialogen G1b, där länken tas bort.
 */

import dynamic from 'next/dynamic'
import { useState } from 'react'
import type { VyDelning } from '../resultat/vy'
import { IkonDela } from '../resultat/Bilder'
import { DELNING } from './delning-copy'
import type { DelningsKind } from '@/lib/personlighet/delning'

// Dialogen laddas först när den öppnas: resultatets första HTML bär ingen kod för den.
const Delningsdialog = dynamic(() => import('./Delningsdialog'), { ssr: false })

function useDialog(start: DelningsKind) {
  const [open, setOpen] = useState(false)
  return { open, oppna: () => setOpen(true), stang: () => setOpen(false), start }
}

export function DelaKort({ delning }: { delning: VyDelning }) {
  const K = DELNING.knapp
  const d = useDialog(delning.ord.length >= 2 ? 'words' : 'color')
  return (
    <section className="pers-kort" aria-labelledby="pers-dela-ey" data-dela="">
      <p className="pers-kort-ey" id="pers-dela-ey">
        {K.ey}
      </p>
      <p className="pers-text">{K.text}</p>
      <button type="button" className="pers-knapp-vit" onClick={d.oppna} data-dela-knapp="">
        <IkonDela storlek={18} />
        {K.dela}
      </button>
      {d.open ? <Delningsdialog open onClose={d.stang} start={d.start} {...delning} /> : null}
    </section>
  )
}

export function DelaFargKnapp({ delning }: { delning: VyDelning }) {
  const d = useDialog('color')
  return (
    <>
      <button type="button" className="pers-ft-dela" aria-label={DELNING.knapp.fargAria} onClick={d.oppna} data-dela-farg="">
        <IkonDela storlek={20} />
      </button>
      {d.open ? <Delningsdialog open onClose={d.stang} start={d.start} {...delning} /> : null}
    </>
  )
}
