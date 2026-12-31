/**
 * Ett kort per uppgiftstyp under övningsrutan: bild, rubriken och texten ur
 * MDX (barnen), tre steg, den vanligaste fällan och länken till övningen.
 *
 *   <TypKort id="dt-kedja" ovning="2">
 *
 *   ### Villkorskedja
 *
 *   Varje villkor har formen ...
 *
 *   </TypKort>
 *
 * `ovning` är övningens nummer i rutan, eller två: "1,2". `exempel` visar "Så
 * funkar pappersvikningen" (vik-ihop, vik-upp) eller tärningarna (tarning).
 */
import type { ReactNode } from 'react'
import Link from 'next/link'
import { TYPBILD, TYPKORT } from '@/lib/artikelfigurer/ovningar.server'
import { TarningExempel, VikningExempel } from '../Steg2Uppgift'
import KortHur from './KortHur'
import Motiv from './motiv'
import './ovningar.css'

const EXEMPEL: Record<string, ReactNode> = {
  'vik-ihop': <VikningExempel forst="D" />,
  'vik-upp': <VikningExempel forst="B" />,
  tarning: <TarningExempel />,
}

export default function TypKort({ id, ovning, exempel, mer, children }: { id: string; ovning?: string; exempel?: string; mer?: string; children: ReactNode }) {
  const d = TYPKORT[id]
  const bild = d?.bild ?? TYPBILD[id]
  if (!bild) throw new Error(`TypKort: ${id} finns inte`)
  if (exempel && !EXEMPEL[exempel]) throw new Error(`TypKort: exemplet ${exempel} finns inte`)
  const nr = ovning ? ovning.split(',').map((x) => x.trim()) : []
  return (
    <section className="tk-kort not-prose" data-typkort={id}>
      <div className="tk-bild">
        <Motiv bild={bild} />
      </div>
      <div className="tk-in">
        {children}
        {d ? (
          <KortHur>
            {exempel ? <div className="tk-ex">{EXEMPEL[exempel]}</div> : null}
            <p className="tk-sa">Så löser du den</p>
            <ol className="tk-steg">
              {d.steg.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
            <p className="tk-falla">
              <b>Vanligaste fällan</b> {d.falla}
            </p>
            {mer === 'talserier' ? (
              <p className="tk-lank">
                Fler talserier, med alla åtta regeltyper, finns i guiden om <Link href="/artiklar/talserier">talserier med lösning</Link>.
              </p>
            ) : null}
          </KortHur>
        ) : null}
        {nr.map((n) => (
          <a key={n} href={`#ovning-${n}`} className="ova">
            {nr.length > 1 ? `Gör övning ${n}` : 'Gör övningen'}
          </a>
        ))}
      </div>
    </section>
  )
}
