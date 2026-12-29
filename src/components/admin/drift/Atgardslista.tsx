/** Allt som ändrats i adminen, senaste först. Server component. */

import Link from 'next/link'
import Kort from '@/components/rum/Kort'
import AdminIkonen from '@/components/admin/ny/Ikoner'
import { KNAPP_SEKUNDAR_LAG } from '@/components/shell/knappar'
import { tidKort } from '@/lib/admin/tomt'
import { loggIkon, loggUtfall, type LoggRad } from '@/app/admin/drift/period'

const TON = { klar: 'text-positiv', fel: 'text-fel', vantar: 'text-ink-2' } as const

export default function Atgardslista({
  rader,
  namn,
  ok,
}: {
  rader: LoggRad[]
  namn: Record<string, string>
  ok: boolean
}) {
  return (
    <Kort label="Vad du har gjort" className="lg:!p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3">
        <div>
          <h2 className="text-kort-t text-ink-1">Vad du har gjort</h2>
          <p className="mt-0.5 text-sm text-ink-2">Allt som ändras i adminen sparas här.</p>
        </div>
        {rader.length ? (
          <a href="/admin/drift/hamta-logg" download className={KNAPP_SEKUNDAR_LAG}>
            Ladda ner
          </a>
        ) : null}
      </div>
      {rader.length ? (
        <ul>
          {rader.map((r) => {
            const utfall = loggUtfall(r.status)
            const kund = r.userId ? namn[r.userId] : undefined
            return (
              <li key={r.id} className="flex items-center gap-3.5 border-t border-kant py-3">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] bg-ton text-ton-ink">
                  <AdminIkonen namn={loggIkon(r.typ)} size={24} />
                </span>
                <div className="flex min-w-0 flex-1 flex-col gap-x-6 sm:flex-row sm:items-center">
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-base font-bold leading-[22px] text-ink-1">{r.beskrivning}</p>
                    {kund ? (
                      <Link
                        href={`/admin/anvandare/${r.userId}`}
                        className="block truncate text-sm leading-5 text-ink-2 hover:underline hover:underline-offset-4"
                      >
                        {kund}
                      </Link>
                    ) : r.userId ? (
                      <p className="text-sm leading-5 text-ink-2">Kontot finns inte längre</p>
                    ) : null}
                  </div>
                  <p className="shrink-0 text-sm text-ink-2">{tidKort(r.tid)}</p>
                </div>
                <p className={`w-[92px] shrink-0 text-right text-sm font-semibold ${TON[utfall.ton]}`}>{utfall.text}</p>
              </li>
            )
          })}
        </ul>
      ) : (
        <p className="border-t border-kant pt-4 text-[15px] text-ink-1">
          {ok ? 'Du har inte ändrat något än.' : 'Loggen gick inte att läsa. Ladda om sidan om en stund.'}
        </p>
      )}
    </Kort>
  )
}
