/**
 * Svaret på Veckans uppgift. Mejlets fyra svar länkar hit med ?svar=0..3.
 * Utan svar visas uppgiften, så att den som vidarebefordrar mejlet också kan
 * prova. Ingen inloggning, noindex, inget sparas om personen.
 */

import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { uppgift } from '@/lib/veckouppgift/bank'
import { KNAPP_PRIMAR_SMAL, LANK } from '@/components/shell/knappar'

export const metadata: Metadata = {
  title: 'Veckans uppgift',
  robots: { index: false, follow: true },
}

const RUTA = 'flex h-20 items-center justify-center rounded-xl text-center font-bold'

export default async function UppgiftSida({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const [{ id }, sp] = await Promise.all([params, searchParams])
  const u = uppgift(id)
  if (!u) notFound()
  const valt = typeof sp.svar === 'string' && /^[0-3]$/.test(sp.svar) ? Number(sp.svar) : null
  const besvarad = valt !== null
  const rattSvar = valt === u.ratt

  return (
    <main data-rum="tran" className="min-h-[80vh] bg-golv pb-16">
      <section className="bg-vagg px-4 pb-24 pt-10 text-vagg-ink sm:pt-14">
        <div className="mx-auto max-w-[560px] text-center">
          <h1 className="text-balance font-display text-[32px] font-extrabold leading-[1.1] sm:text-[40px]">
            {besvarad ? (rattSvar ? 'Rätt!' : 'Inte riktigt') : u.sort === 'figur' ? 'Vad saknas i rutan?' : 'Vilket tal kommer sedan?'}
          </h1>
          {u.sort === 'figur' ? (
            <div className="mx-auto mt-7 grid w-[264px] grid-cols-3 gap-2.5" role="img" aria-label={`Nio rutor: ${u.rutor.join(', ')} och en som saknas`}>
              {u.rutor.map((r, i) => (
                <div key={i} className={`${RUTA} bg-white text-[24px] text-[#1E2654]`}>{r}</div>
              ))}
              <div className={`${RUTA} text-[24px] ${besvarad ? 'bg-koppar text-[#1A1206]' : 'border-2 border-vagg-kant'}`}>
                {besvarad ? u.svar[u.ratt] : '?'}
              </div>
            </div>
          ) : (
            <div className="mt-7 flex flex-wrap justify-center gap-2.5">
              {u.tal.map((t, i) => (
                <div key={i} className="flex h-14 min-w-14 items-center justify-center rounded-xl bg-white px-3 text-[22px] font-bold text-[#1E2654]">{t}</div>
              ))}
              <div className={`flex h-14 min-w-14 items-center justify-center rounded-xl px-3 text-[22px] font-bold ${besvarad ? 'bg-koppar text-[#1A1206]' : 'border-2 border-vagg-kant'}`}>
                {besvarad ? u.svar[u.ratt] : '?'}
              </div>
            </div>
          )}
        </div>
      </section>

      <div className="mx-auto -mt-14 max-w-[560px] px-4">
        <div className="rounded-3xl border border-[color:var(--lyft-kant)] bg-papper p-5 shadow-lyft sm:p-8">
          {besvarad ? (
            <>
              <h2 className="font-display text-[24px] font-bold leading-7 text-ink-1">{u.regel}</h2>
              {rattSvar ? null : (
                <p className="mt-3 text-base leading-6 text-ink-2">
                  Du svarade <b className="text-ink-1">{u.svar[valt]}</b>. Rätt svar är <b className="text-ink-1">{u.svar[u.ratt]}</b>.
                </p>
              )}
              <p className="mt-3 text-base leading-6 text-ink-1">{u.forklaring}</p>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                <Link href="/dashboard/tester" className={KNAPP_PRIMAR_SMAL}>
                  Öva på fler
                </Link>
                <Link href="/verktyg/rekryteringstester" className={LANK}>
                  Så fungerar testerna
                </Link>
              </div>
            </>
          ) : (
            <>
              <h2 className="font-display text-[22px] font-bold leading-7 text-ink-1">Välj ett svar</h2>
              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {u.svar.map((s, i) => (
                  <Link
                    key={i}
                    href={`/uppgift/${u.id}?svar=${i}`}
                    prefetch={false}
                    className="flex h-16 items-center justify-center rounded-xl border border-kant-stark bg-papper text-[20px] font-bold text-ink-1 hover:bg-papper-2"
                  >
                    {s}
                  </Link>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </main>
  )
}
