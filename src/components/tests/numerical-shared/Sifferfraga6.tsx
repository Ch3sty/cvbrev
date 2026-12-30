'use client'

/** En numerisk fråga ur underlagsversion 6 med facit och uträkning, för admin. */

import { NUMERISK, type VnU } from '@/components/session/typer/Vn'
import { vnFacit } from '@/components/session/vn/delar'
import { vnIndex } from '@/lib/tester/vn-nivatest'
import type { Question6 } from '@/lib/numeriskV6/bank'
import type { Underlag6 } from '@/lib/numeriskV6/typer'

export default function Sifferfraga6({ underlag, fraga: q }: { underlag: Underlag6; fraga: Question6 }) {
  const u: VnU = {
    kind: 'numerisk',
    nyckel: q.id,
    del: underlag.id,
    punkt: q.id,
    underlag: { id: underlag.id, typ: 'siffror', titel: underlag.titel, amne: null, num6: underlag },
    text: q.questionText,
    alternativ: q.options.map((o) => ({ id: o.id, text: o.text })),
    form: 'rader',
    fraga6: q.fraga6,
    iDel: q.questionNumber,
    delAntal: 5,
  }
  const facit = vnFacit(u, vnIndex(u, q.correctAnswerId) ?? -1, null, q.explanation, { num6: q.facit6 })
  const Underlag = NUMERISK.underlag!.Ritare
  const Forklaring = NUMERISK.Forklaring!
  return (
    <div className="flex flex-col gap-4">
      <Underlag u={u} genomgang facitData={facit.data} />
      <NUMERISK.Uppgift u={u} nr={1} antal={1} vald={null} facit={facit.ratt} last facitData={facit.data} />
      <p className="text-sm font-semibold text-ink-1">Facit: {q.facit6.facittext}</p>
      <Forklaring u={u} facit={facit} valt={null} plats="lista" />
    </div>
  )
}
