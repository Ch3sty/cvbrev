'use client'

/**
 * Text, tabell eller figur överst, frågan och svaren under. Bilden, svaren
 * och lösningen ritas på servern. Lösningen står i HTML:en och syns efter
 * svaret eller när läsaren väljer Visa lösningen.
 */
import { useState, type ReactNode } from 'react'
import { Fot, Svar, useOv } from '../delar'

export interface EnkelProps {
  bild: ReactNode
  fraga: string
  under?: string
  alt: ReactNode[]
  fig?: boolean
  tecken?: string[]
  namn?: string[]
  ratt: number
  fel: string[]
  /** Står i omdömet när svaret är rätt eller lösningen visas. */
  dom?: string
  losning: ReactNode
}

export default function Enkel({ bild, fraga, under, alt, fig, tecken, namn, ratt, fel, dom, losning }: EnkelProps) {
  const { lage } = useOv()
  const [vald, setVald] = useState<number | null>(null)
  const miss = lage === 'svar' && vald !== null && vald !== ratt
  const text = miss ? fel[vald] : dom
  return (
    <div className="yt-tva">
      <div>
        {bild}
        <div className="yt-splos">{losning}</div>
      </div>
      <div>
        <p className="yt-fraga">{fraga}</p>
        {under ? <p className="yt-under">{under}</p> : null}
        <Svar fig={fig} alt={alt} tecken={tecken} namn={namn} ratt={ratt} vald={lage === 'visa' ? null : vald} klar={!!lage} valj={setVald} />
        <Fot kan={vald !== null} ratt={vald === ratt}>
          {text ? <p className="yt-varfor">{text}</p> : null}
        </Fot>
      </div>
    </div>
  )
}
