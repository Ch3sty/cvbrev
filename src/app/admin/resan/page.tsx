/**
 * Köp och avhopp (skissen 2026-12-29).
 *
 * Vad kunderna gjorde mellan köpet och uppsägningen, vad de som är kvar
 * gjorde annorlunda första veckan, och vägen till varje köp.
 *
 * Serverkomponent. Listorna fälls ut med adressen (?visa=kunderna och
 * ?kop=alla), så att de fungerar utan skript och går att spara.
 */

import AdminVagg from '@/components/admin/ny/AdminVagg'
import Golv from '@/components/rum/Golv'
import Kort from '@/components/rum/Kort'
import Remsa from '@/components/admin/resan/Remsa'
import ForstaVeckan from '@/components/admin/resan/ForstaVeckan'
import { ForeKort, KoptidKort } from '@/components/admin/resan/ForeKopet'
import Vagar from '@/components/admin/resan/Vagar'
import { hamtaKopUppgifter, hamtaPersoner, hamtaResan } from '@/lib/admin/resan/hamta.server'

export const dynamic = 'force-dynamic'

/** Så många köp visas innan alla fälls ut. */
const SENASTE = 5

function adress(kunderna: boolean, alla: boolean): string {
  const q = [kunderna ? 'visa=kunderna' : '', alla ? 'kop=alla' : ''].filter(Boolean).join('&')
  return `/admin/resan${q ? `?${q}` : ''}`
}

function Tomt({ rubrik, text }: { rubrik: string; text: string }) {
  return (
    <>
      <AdminVagg namn="Köp och avhopp" tat>
        <h1 className="pb-4 pt-3 text-h1 text-vagg-ink">{rubrik}</h1>
      </AdminVagg>
      <Golv>
        <Kort>
          <p className="text-[15px] text-ink-1">{text}</p>
        </Kort>
      </Golv>
    </>
  )
}

export default async function AdminResanPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const sok = await searchParams
  const kunderna = sok.visa === 'kunderna'
  const alla = sok.kop === 'alla'

  const d = await hamtaResan()
  if (!d) return <Tomt rubrik="Köpen gick inte att läsa" text="Databasen svarade inte. Ladda om sidan om en stund." />
  if (!d.vagar.length) return <Tomt rubrik="Ingen har köpt än" text="Här står vägen till varje köp, så fort det första är gjort." />

  const vagar = alla ? d.vagar : d.vagar.slice(0, SENASTE)
  // Startas här och väntas in längst ned, så att Stripe aldrig håller sidan.
  const uppgifter = hamtaKopUppgifter(vagar.map((v) => ({ id: v.id, kopt: v.kopt })), d.stripeKund)
  const personer = await hamtaPersoner([
    ...d.remsa.rader.map((r) => r.id),
    ...(kunderna ? (d.jamforelse.pekar?.kunder ?? []).map((k) => k.id) : []),
    ...vagar.map((v) => v.id),
  ])

  return (
    <>
      <AdminVagg namn="Köp och avhopp">
        <Remsa remsa={d.remsa} personer={personer} />
      </AdminVagg>
      <Golv lyft>
        <ForstaVeckan
          j={d.jamforelse}
          oppen={kunderna}
          oppna={`${adress(true, alla)}#kunderna`}
          stang={adress(false, alla)}
          personer={personer}
        />
        <div className="grid gap-4 lg:grid-cols-2">
          <KoptidKort tid={d.koptid} />
          <ForeKort fore={d.fore} />
        </div>
        <Vagar
          vagar={vagar}
          totalt={d.vagar.length}
          alla={alla}
          vaxla={adress(kunderna, !alla)}
          personer={personer}
          uppgifter={uppgifter}
        />
      </Golv>
    </>
  )
}
