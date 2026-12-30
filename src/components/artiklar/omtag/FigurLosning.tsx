'use client'

/**
 * Lösningen på en figurserie i övningskortet: samma spelare som i testernas
 * genomgång. Stegen står i serverns HTML (children). Spelaren och det den ritar
 * (/api/artiklar/losning/<id>) hämtas när kortet närmar sig skärmen och tar
 * stegens plats när lösningen öppnas. Kommer den inte står stegen kvar.
 */

import { useEffect, useRef, useState, type ReactNode } from 'react'
import type { Facit6 } from '@/lib/figurserierV1/f6/rita'

const hamtade = new Map<string, Promise<ReactNode>>()
function ladda(id: string): Promise<ReactNode> {
  let p = hamtade.get(id)
  if (!p) {
    p = Promise.all([
      import('@/components/session/typer/Figurserie6'),
      fetch(`/api/artiklar/losning/${id}`).then((r) => (r.ok ? (r.json() as Promise<Facit6>) : Promise.reject(new Error(String(r.status))))),
    ]).then(([m, g]) => <m.Facit6Vy g={g} />)
    hamtade.set(id, p)
    p.catch(() => hamtade.delete(id))
  }
  return p
}

export default function FigurLosning({ id, children }: { id: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [vy, setVy] = useState<ReactNode>(null)

  useEffect(() => {
    const details = ref.current?.closest('details')
    const kort = ref.current?.closest('.ov')
    if (!details || !kort) return
    let kvar = true
    const oppna = () => {
      if (details.open) ladda(id).then((v) => kvar && setVy(v), () => {})
    }
    details.addEventListener('toggle', oppna)
    oppna()
    const io =
      typeof IntersectionObserver === 'undefined'
        ? null
        : new IntersectionObserver((p) => {
            if (!p.some((x) => x.isIntersecting)) return
            io?.disconnect()
            void ladda(id).catch(() => {})
          })
    io?.observe(kort)
    return () => {
      kvar = false
      details.removeEventListener('toggle', oppna)
      io?.disconnect()
    }
  }, [id])

  return (
    <div ref={ref} className="ov-figlosning" data-figur-losning="">
      {vy ?? <ol>{children}</ol>}
    </div>
  )
}
