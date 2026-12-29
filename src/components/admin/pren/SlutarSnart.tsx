/** Kunderna som slutar inom 30 dagar, med länk till kundkortet. Server component. */

import Link from 'next/link'
import KundAvatar from '@/components/admin/ny/KundAvatar'
import Kort from '@/components/rum/Kort'
import { KNAPP_SEKUNDAR_SMAL } from '@/components/shell/knappar'
import { kortDag, visaNamn, type KalenderDag } from './kalender'
import { skalText } from './skal'
import { SkalBild } from './SkalKort'

export default function SlutarSnart({ dagar }: { dagar: KalenderDag[] }) {
  const rader = dagar.flatMap((d, i) => d.slutar.map((kund) => ({ kund, dag: d.dag, om: i })))
  return (
    <section aria-label="Slutar snart">
      <h2 className="mb-3 mt-2 text-kort-t text-ink-1">Slutar snart</h2>
      {rader.length === 0 ? (
        <Kort>
          <p className="text-[15px] text-ink-2">Ingen har sagt upp så att perioden tar slut inom 30 dagar.</p>
        </Kort>
      ) : (
        <ul className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 xl:grid-cols-5">
          {rader.map(({ kund, dag, om }) => (
            <li key={kund.id} className="flex flex-col items-center rounded-2xl border border-kant bg-papper p-4 text-center lg:p-5">
              <KundAvatar id={kund.id} namn={kund.namn} epost={kund.epost} storlek={88} kvar={om / 30} />
              <p className="mt-3 w-full truncate font-display text-xl font-bold leading-6 text-ink-1">{visaNamn(kund)}</p>
              <p className="mt-0.5 text-sm text-ink-2">Slutar {kortDag(dag)}</p>
              <p className="mt-3 flex min-h-5 items-center gap-2 text-[13px] font-semibold text-ink-1">
                <SkalBild nyckel={kund.skal} className="h-5 w-5 shrink-0" />
                {skalText(kund.skal)}
              </p>
              <Link href={`/admin/anvandare/${kund.id}`} aria-label={`Öppna ${visaNamn(kund)}`} className={`${KNAPP_SEKUNDAR_SMAL} mt-3`}>
                Öppna
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
