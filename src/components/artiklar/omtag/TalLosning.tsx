'use client'

/**
 * Lösningen på en talserie i övningskortet: samma spelare som i testernas
 * genomgång. De tre stegen står i serverns HTML. Spelaren laddas när kortet
 * närmar sig skärmen och tar stegens plats när lösningen öppnas, så att
 * artikeln inte bär någon av den koden vid start.
 */

import { useEffect, useRef, useState, type ComponentType } from 'react'
import type { Facit6 } from '@/lib/talserierV1/m6/rita'

/** Uträkningen bryts inte mellan talen. */
const stegText = (s: string) => s.replace(/ ([+−×÷=]) /g, '\u00a0$1\u00a0')

type Spelare = ComponentType<{ g: Facit6; auto?: boolean }>
const ladda = () => import('@/components/session/typer/Talserie6').then((x) => x.Facit6Vy as Spelare)

export default function TalLosning({ g }: { g: Facit6 }) {
  const ref = useRef<HTMLDivElement>(null)
  const [Vy, setVy] = useState<Spelare | null>(null)

  useEffect(() => {
    const el = ref.current
    const details = el?.closest('details')
    const kort = el?.closest('.ov')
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
    <div ref={ref} className="ov-tallosning" data-tal-losning="">
      {Vy ? (
        <Vy g={g} auto />
      ) : (
        <ol>
          {g.steg.map(([rubrik, text]) => (
            <li key={rubrik}>
              <strong>{rubrik}.</strong> {stegText(text)}
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}
