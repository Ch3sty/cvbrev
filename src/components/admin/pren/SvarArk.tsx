'use client'

/** Kundernas egna ord, avbrutna uppsägningar och de som inte gav något skäl. */

import Link from 'next/link'
import { useState, type ReactNode } from 'react'
import Sheet from '@/components/shell/Sheet'
import { KNAPP_PRIMAR } from '@/components/shell/knappar'
import { datumKort } from '@/lib/admin/tomt'
import { visaNamn } from './kalender'
import type { Person, SkalData } from './skal'

function KundLank({ p }: { p: Person }) {
  return (
    <Link href={`/admin/anvandare/${p.id}`} className="inline-flex min-h-11 items-center font-semibold text-ink-1 underline decoration-kant-stark underline-offset-4">
      {visaNamn(p)}
    </Link>
  )
}

function Del({ rubrik, children }: { rubrik: string; children: ReactNode }) {
  return (
    <section>
      <h3 className="font-display text-lg font-bold text-ink-1">{rubrik}</h3>
      <div className="mt-1 text-sm leading-[21px] text-ink-2">{children}</div>
    </section>
  )
}

export default function SvarArk({ data }: { data: Pick<SkalData, 'svar' | 'avbrutna' | 'utanSkal' | 'utanSkalKonton'> }) {
  const [oppen, setOppen] = useState(false)
  return (
    <>
      <button type="button" onClick={() => setOppen(true)} className={`${KNAPP_PRIMAR} lg:w-auto`}>
        Läs användarnas svar
      </button>
      <Sheet open={oppen} onClose={() => setOppen(false)} title="Användarnas svar" description="Allt som har skrivits sedan september." size="lg">
        <div className="flex flex-col gap-6 pb-2">
          <Del rubrik="Med egna ord">
            {data.svar.length ? (
              <ul className="flex flex-col gap-3">
                {data.svar.map((s) => (
                  <li key={s.id + s.tid} className="rounded-xl bg-papper-2 px-4 py-3">
                    <p className="whitespace-pre-line break-words text-[15px] leading-[22px] text-ink-1">{s.text}</p>
                    <div className="flex flex-wrap items-center gap-x-3">
                      <KundLank p={s} />
                      <span>
                        {s.skal}, {datumKort(s.tid)}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p>Ingen har skrivit något än. De som har sagt upp har bara valt ett skäl.</p>
            )}
          </Del>
          <Del rubrik="Började säga upp men gjorde inte klart">
            {data.avbrutna.length ? (
              <ul className="divide-y divide-kant">
                {data.avbrutna.map((a) => (
                  <li key={a.id} className="flex flex-wrap items-center justify-between gap-x-3">
                    <KundLank p={a} />
                    <span>
                      {a.skal}, {datumKort(a.tid)}. {a.kundIdag ? 'Betalar fortfarande.' : 'Betalar inte i dag.'}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p>Alla som har börjat säga upp i appen har också gjort klart.</p>
            )}
          </Del>
          <Del rubrik="Sade upp utan skäl">
            <p>
              {data.utanSkal === 0
                ? 'Alla som har sagt upp gav ett skäl.'
                : `${data.utanSkal} uppsägningar saknar skäl. De kan ha gjorts i Stripe i stället för i appen.`}
            </p>
            {data.utanSkalKonton.length ? (
              <>
                <p className="mt-2">Konton utan sparat skäl, även sådana som började säga upp i appen:</p>
                <ul className="flex flex-wrap gap-x-4">
                  {data.utanSkalKonton.map((p) => (
                    <li key={p.id}>
                      <KundLank p={p} />
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
          </Del>
        </div>
      </Sheet>
    </>
  )
}
