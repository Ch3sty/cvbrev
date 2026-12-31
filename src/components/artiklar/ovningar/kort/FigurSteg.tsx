'use client'

/** Lösningen på en figurserie: testernas egen spelare när läsaren har svarat, annars stegen i text. */
import { type ReactNode } from 'react'
import { Facit6Vy } from '@/components/session/typer/Figurserie6'
import type { Facit6 } from '@/lib/figurserierV1/f6/rita'
import { useOv } from '../delar'

export default function FigurSteg({ g, children }: { g: Facit6; children: ReactNode }) {
  const { lage } = useOv()
  return lage ? <Facit6Vy g={g} /> : <>{children}</>
}
