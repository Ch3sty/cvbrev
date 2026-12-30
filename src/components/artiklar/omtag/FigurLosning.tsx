'use client'

/**
 * Lösningen på en figurserie i övningskortet: samma spelare som i testernas
 * genomgång. Stegen står i serverns HTML. Spelaren laddas när kortet närmar
 * sig skärmen och tar stegens plats när lösningen öppnas (som TalLosning).
 */

import { useEffect, useRef, useState, type ComponentType } from 'react'
import type { Facit6 } from '@/lib/figurserierV1/f6/rita'

type Spelare = ComponentType<{ g: Facit6 }>
const ladda = () => import('@/components/session/typer/Figurserie6').then((x) => x.Facit6Vy as Spelare)

export default function FigurLosning({ g }: { g: Facit6 }) {
  const ref = useRef<HTMLDivElement>(null)
  const [Vy, setVy] = useState<Spelare | null>(null)

  useEffect(() => {
    const details = ref.current?.closest('details')
    const kort = ref.current?.closest('.ov')
    if (!details || !kort) return
    let kvar = true
    const oppna = () => {
      if (details.open) ladda().then((V) => kvar && setVy(() => V), () => {})
    }
    details.addEventListener('toggle', oppna)
    oppna()
    const io =
      typeof IntersectionObserver === 'undefined'
        ? null
        : new IntersectionObserver((p) => {
            if (!p.some((x) => x.isIntersecting)) return
            io?.disconnect()
            void ladda().catch(() => {})
          })
    io?.observe(kort)
    return () => {
      kvar = false
      details.removeEventListener('toggle', oppna)
      io?.disconnect()
    }
  }, [])

  return (
    <div ref={ref} className="ov-figlosning" data-figur-losning="">
      {Vy ? (
        <Vy g={g} />
      ) : (
        <ol>
          {g.steg.map((s, i) => (
            <li key={i}>
              <strong>{s.rubrik}.</strong> {s.text}
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}
