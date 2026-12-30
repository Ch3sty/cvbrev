/**
 * Kunder. Rutorna på väggen och listan räknas ur samma rader med samma
 * regler (lib/admin/kunder/urval.ts), så att talen alltid stämmer överens.
 */

import Link from 'next/link'
import { Suspense } from 'react'
import AdminVagg from '@/components/admin/ny/AdminVagg'
import Listan from '@/components/admin/kunder/Listan'
import Utveckling from '@/components/admin/kunder/Utveckling'
import Golv from '@/components/rum/Golv'
import type { NyaKonton } from '@/lib/admin/kunder/utveckling'
import { hamtaKundSida, hamtaNyaKonton, type KundSida } from '@/lib/admin/kunder/lista.server'
import { GRUPPER, STANDARDFILTER, antalFilter, filterFranSok, skapadeRubrik, sokFranFilter } from '@/lib/admin/kunder/urval'
import { tal } from '@/lib/admin/tomt'
import { getSupabaseAdmin } from '@/lib/supabase/admin'
import { hamtaAvslut } from './avslut'
import KundFel from './KundFel'
import RaderadeKonton from './RaderadeKonton'

export const dynamic = 'force-dynamic'

export default async function KunderSida({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const filter = filterFranSok(await searchParams)
  const nu = Date.now()
  let d: KundSida
  let nya: NyaKonton
  try {
    ;[d, nya] = await Promise.all([hamtaKundSida(filter, nu), hamtaNyaKonton(filter.period, nu)])
  } catch (e) {
    console.error('[admin/kunder]', e instanceof Error ? e.message : String(e))
    return <KundFel rubrik="Användarna gick inte att läsa" />
  }

  const smalnat = Boolean(filter.sok) || antalFilter(filter) > 0
  const baraSkapat = !filter.sok && antalFilter(filter) === 1 && Boolean(filter.skapatFran || filter.skapatTill)
  // Diagrammen gäller alla användare och står kvar när en stapel har valts.
  const diagram = filter.grupp === 'alla' && d.sida === 1 && (!smalnat || baraSkapat)
  const rubrik = baraSkapat
    ? skapadeRubrik(filter)
    : smalnat
    ? `${tal(d.total)} ${d.total === 1 ? 'träff' : 'träffar'}`
    : (GRUPPER.find((g) => g.nyckel === filter.grupp)?.etikett ?? 'Användare')

  return (
    <>
      <AdminVagg namn="Användare">
        <h1 className="pt-3 text-h1 text-vagg-ink">
          {tal(d.antal.betalar)} av {tal(d.antal.alla)} användare betalar
        </h1>
        <nav aria-label="Urval" className="mt-5 grid grid-cols-3 gap-2 pb-3 lg:grid-cols-6 lg:gap-3">
          {GRUPPER.map((g) => {
            const vald = filter.grupp === g.nyckel && filter.paket !== 'interna'
            return (
              <Link
                key={g.nyckel}
                href={`/admin/anvandare${sokFranFilter({ ...STANDARDFILTER, grupp: g.nyckel, sortering: filter.sortering, period: filter.period })}`}
                prefetch={false}
                scroll={false}
                aria-current={vald ? 'true' : undefined}
                className={`rounded-2xl border px-3 py-3 lg:px-[18px] lg:py-4 ${
                  vald ? 'border-white bg-white text-[#1B1B1F]' : 'border-vagg-kant bg-white/[.06] text-vagg-ink hover:bg-white/[.12]'
                }`}
              >
                <span className="block font-display text-[26px] font-bold leading-8 lg:text-[36px] lg:leading-10">{tal(d.antal[g.nyckel])}</span>
                <span className={`mt-0.5 block text-[13px] leading-[18px] lg:text-[15px] lg:leading-[22px] ${vald ? 'text-[#4A4A52]' : 'text-vagg-mjuk'}`}>
                  {g.etikett}
                </span>
              </Link>
            )
          })}
        </nav>
      </AdminVagg>

      <Golv lyft className="pb-10 lg:!gap-6">
        {diagram ? <Utveckling nya={nya} filter={filter} nu={nu} /> : null}
        <Listan
          utanOverlapp={diagram}
          rader={d.rader}
          markerbara={d.markerbara}
          total={d.total}
          sida={d.sida}
          antalSidor={d.antalSidor}
          filter={{ ...filter, sida: d.sida }}
          kallor={d.kallor}
          rubrik={rubrik}
          nu={nu}
        />
        {filter.grupp === 'alla' && !smalnat && d.sida === 1 ? (
          <Suspense fallback={null}>
            <Raderade />
          </Suspense>
        ) : null}
      </Golv>
    </>
  )
}

async function Raderade() {
  return <RaderadeKonton avslut={await hamtaAvslut(getSupabaseAdmin())} />
}
