'use client'

// Delar för Ord och text och Siffror och tabeller på resultatskärmen och i
// genomgången (plan-testflode-2026-11-20 etapp 2).

import { vnIndex, type VnNivatestGenomgang } from '@/lib/tester/vn-nivatest'
import type { VnFacitData } from '@/lib/tester/pass-typer'
import type { GenomgangPost } from '../lagen/Genomgang'
import type { RamFacit } from '../typ'
import { tillVnU, type VnU } from '../typer/Vn'

/**
 * Förklaringen för en uppgift: "Rätt svar: Falskt" som fet rad när hon inte
 * svarade rätt, bankens förklaring som löptext under.
 */
export function vnFacit(u: VnU, ratt: number, valt: number | null, forklaring: string | null, data: VnFacitData | null = null): RamFacit {
  const correct = valt != null && valt === ratt
  const num6 = data?.num6 ?? null
  const rattText = num6 ? num6.facittext : ratt >= 0 ? u.alternativ[ratt]?.text ?? null : null
  // data (omgång 3 steg 2b): räknevägen och stödmeningarna, bara med facit.
  // Steg 3b: finns räknevägen ersätter den löptexten; texten följer med i data
  // och står bakom "Visa hela förklaringen" (VnForklaring).
  const raknevag = Boolean(data?.losning?.steg?.some((s) => s && typeof s.uttryck === 'string' && s.uttryck.trim()))
  // Verbalt från underlagsversion 5: förklaringen är sista steget i genomgången (Forklaring5).
  // Numeriskt från version 6: uträkningen steg för steg (ForklaringNum6).
  const iSteg = raknevag || Boolean(data?.jamfor) || Boolean(num6)
  return {
    ratt,
    correct,
    regel: !correct && rattText ? `${num6?.form === 'r' ? 'Rätt ordning' : 'Rätt svar'}: ${rattText}` : null,
    text: iSteg ? null : forklaring,
    misstag: null,
    ...(data ? { data: { ...data, rattText, ...(iSteg && forklaring ? { helForklaring: forklaring } : {}) } } : {}),
  }
}

/** Genomgångens poster: uppgiften, hennes svar, rätt svar och förklaringen. */
export function vnGenomgangPoster(kind: 'verbal' | 'numerisk', g: VnNivatestGenomgang): GenomgangPost<VnU>[] {
  const per = new Map(g.punkter.map((p) => [p.nyckel, p]))
  return g.uppgifter.flatMap((uv) => {
    const ul = g.underlag[uv.del]
    if (!ul) return []
    const u = tillVnU(kind, uv, ul)
    const p = per.get(u.nyckel)
    const ratt = vnIndex(u, p?.ratt) ?? -1
    const valt = vnIndex(u, p?.valt)
    return [
      {
        u,
        valt,
        facit: vnFacit(u, ratt, valt, p?.forklaring ?? null, p?.vnFacit ?? null),
        tid_s: p?.tid_s ?? null,
      },
    ]
  })
}

/** Upp till tre missade uppgifter som en rad text var, på resultatets genomgångskort. */
export function VnMissar({ poster }: { poster: { nr: number; u: VnU }[] }) {
  if (!poster.length) return null
  return (
    <ul className="m-0 flex list-none flex-col gap-1.5 p-0" aria-hidden="true" data-vn-missar>
      {poster.slice(0, 3).map((p) => (
        <li key={p.u.nyckel} className="flex min-w-0 items-baseline gap-2.5 rounded-lg bg-papper-2 px-3 py-2 text-sm leading-5">
          <span className="flex-shrink-0 text-[12px] font-semibold tabular-nums text-ink-3">{p.nr}</span>
          <span className="min-w-0 truncate text-ink-1">{p.u.text}</span>
        </li>
      ))}
    </ul>
  )
}
