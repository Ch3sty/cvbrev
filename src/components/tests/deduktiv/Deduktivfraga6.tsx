'use client'

/** En deduktiv uppgift ur bankversion 6 med facit och lösning, för admin. Samma vy som i testerna. */

import { DeduktivUppgift } from '@/components/session/typer/Deduktiv'
import type { GenomgangDeduktiv } from '@/lib/deduktivV1/types'

export default function Deduktivfraga6({ q }: { q: GenomgangDeduktiv }) {
  return (
    <div data-rum="tester" className="serie-kolumn">
      <DeduktivUppgift
        u={{ nyckel: q.id, intro: q.intro, villkor: q.villkor, fraga: q.fraga, options: q.options, v6: q.v6 }}
        nr={1}
        antal={1}
        vald={null}
        facit={q.rattVisat}
        facitData={q.losning}
        last
        kompakt
      />
    </div>
  )
}
