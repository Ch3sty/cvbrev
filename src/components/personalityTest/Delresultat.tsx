'use client'

/**
 * Snabbtestets delresultat i sessionsramen (P6): efter påstående 20 i
 * Personlighetstest version 2, för den som har konto. Det som sticker ut,
 * troligen, och färgen och djuret som troligen (skissen B3:s ord). Knappen
 * "Fortsätt på påstående 21" ligger i ramens fot.
 */

import Fargkort from '@/components/personlighet/Fargkort'
import { DragIkon } from '@/components/personlighet/resultat/Bilder'
import { PERSONLIGHET_START as C } from '@/components/tests/shared/personlighet-start-copy'
import type { Delresultat as Data } from '@/lib/personlighet/delresultat'

export type DelresultatLage = { steg: 'laddar' } | { steg: 'fel' } | { steg: 'klar'; data: Data }

export default function Delresultat({ lage }: { lage: DelresultatLage }) {
  const D = C.delresultat
  return (
    <div className="pers flex flex-1 flex-col gap-4 pt-1" data-delresultat={lage.steg} aria-live="polite">
      <p className="pers-kort-ey">{D.ey}</p>
      {lage.steg === 'laddar' ? (
        <p aria-busy="true" className="loading-thread rounded-xl border border-kant bg-papper p-4 text-sm text-ink-3">
          {D.laddar}
        </p>
      ) : null}
      {lage.steg === 'fel' ? (
        <p role="alert" className="rounded-xl border border-kant bg-papper px-3.5 py-2.5 text-sm leading-5 text-ink-1">
          {D.fel}
        </p>
      ) : null}
      {lage.steg === 'klar' ? (
        <>
          <h2 tabIndex={-1} data-uppgift-rubrik className="font-sess-display text-[26px] font-extrabold leading-[32px] tracking-[-.02em] text-ink-1 outline-none [text-wrap:balance] lg:text-[34px] lg:leading-[40px]">
            {lage.data.rubrik}
          </h2>
          <p className="text-sm leading-5 text-ink-2">{D.under}</p>
          <section className="rounded-xl border border-kant bg-papper p-4" aria-labelledby="pers-del-ut">
            <p className="pers-kort-ey" id="pers-del-ut">
              {D.stickerUtEy}
            </p>
            {lage.data.stickerUt.length ? (
              <ul className="pers-lista mt-3">
                {lage.data.stickerUt.map((d) => (
                  <li key={d.faktor}>
                    <DragIkon faktor={d.faktor} storlek={20} />
                    <span>
                      <b>{d.namn}.</b> {d.nivaOrd}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-sm leading-5 text-ink-2">{D.inget}</p>
            )}
          </section>
          <Fargkort farg={lage.data.farg} ey={C.fargEy} andas />
        </>
      ) : null}
      <p className="text-sm leading-5 text-ink-1">{D.foljer}</p>
    </div>
  )
}
