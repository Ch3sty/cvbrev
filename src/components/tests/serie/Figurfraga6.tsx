'use client'

/** En figurserie ur bankversion 6 med facit och lösning, för admin. Samma vy som i testerna. */

import Figurserie6Uppgift from '@/components/session/typer/Figurserie6'
import type { GenomgangSerie } from '@/lib/figurserierV1/types'

export default function Figurfraga6({ q }: { q: GenomgangSerie }) {
  return (
    <div data-rum="tester" className="serie-kolumn">
      <Figurserie6Uppgift
        u={{ nyckel: q.id, form: q.form ?? 'harnast', rad: q.rad, options: q.options, v6: q.v6 }}
        nr={1}
        antal={1}
        vald={null}
        facit={q.rattVisat}
        facitData={q.data}
        last
        kompakt
      />
    </div>
  )
}
