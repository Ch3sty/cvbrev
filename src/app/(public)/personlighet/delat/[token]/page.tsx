/**
 * Sidan mottagaren landar på (docs/plan-personlighet-resultat-2026-12.md
 * P6, skissen G4 och G7).
 *
 * Bara det den som delade har valt: polorden med vad de betyder, eller
 * färgen och djuret. Inget namn, inga nivåer, mätare, tal, svarsstil eller
 * delar. Borttagen eller okänd länk visar G7; statusen (410 respektive 404)
 * sätts av proxyn, sidan ser likadan ut.
 *
 * noindex i metadata och som X-Robots-Tag (next.config.ts), inte i
 * sajtkartan, ingen spärr i robots.txt. Dynamisk och utan cache, så att en
 * borttagen länk slår igenom direkt trots den publika delens dygnscache.
 * Proxyn sätter ingen attributionscookie här. Ingen spårning av vem som
 * öppnar länken.
 */

import type { Metadata } from 'next'
import { cache, type CSSProperties } from 'react'
import type { SupabaseClient } from '@supabase/supabase-js'
import { getSupabaseAdmin } from '@/lib/supabase/admin'
import { arToken, delatHref, type DelatInnehall } from '@/lib/personlighet/delning'
import { lasDelad, type DeladStatus } from '@/lib/personlighet/delning.server'
import Fargkort from '@/components/personlighet/Fargkort'
import { DragIkon, IkonPil } from '@/components/personlighet/resultat/Bilder'
import { DelatKnapp, DelatVisad } from '@/components/personlighet/delning/DelatMatning'
import { DELNING, PUBLIK_TEST_HREF, PUBLIK_TEST_TEXT } from '@/components/personlighet/delning/delning-copy'

export const dynamic = 'force-dynamic'
export const revalidate = 0

const las = cache(async (token: string): Promise<DeladStatus> => {
  if (!arToken(token)) return { status: 'saknas' }
  try {
    return await lasDelad(getSupabaseAdmin() as unknown as SupabaseClient<never>, token)
  } catch (e) {
    console.error('[personlighet/delat]', e instanceof Error ? e.message : String(e))
    return { status: 'saknas' }
  }
})

const ROBOTS = { index: false, follow: true, googleBot: { index: false, follow: true } } as const

export async function generateMetadata({ params }: { params: Promise<{ token: string }> }): Promise<Metadata> {
  const { token } = await params
  const d = await las(token)
  if (d.status !== 'aktiv') return { title: DELNING.borttagen.titel, robots: ROBOTS }
  const titel = d.innehall.kind === 'words' ? DELNING.sida.titelOrd : DELNING.sida.titelFarg
  const bild = `/api/og/personlighet/${token}?format=link`
  return {
    title: titel,
    description: DELNING.sida.beskrivning,
    robots: ROBOTS,
    alternates: { canonical: delatHref(token) },
    openGraph: { title: titel, description: DELNING.sida.beskrivning, url: delatHref(token), type: 'website', images: [{ url: bild, width: 1200, height: 630, alt: titel }] },
    twitter: { card: 'summary_large_image', title: titel, description: DELNING.sida.beskrivning, images: [bild] },
  }
}

/** Testets indigo, som resultatets vägg. Satt här så att sidan inte byter rum för menyn. */
const TOKENS = {
  '--vagg': '#1B2246',
  '--vagg-ink': '#F5F6FC',
  '--vagg-mjuk': '#AEB4DA',
  '--ton-ink': '#3B4790',
} as CSSProperties

export default async function DelatSida({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params
  const d = await las(token)
  return (
    <main className="pers pers-res pers-delat" style={TOKENS} data-delat={d.status === 'aktiv' ? d.innehall.kind : 'borttagen'}>
      {d.status === 'aktiv' ? <Delad innehall={d.innehall} /> : <Borttagen />}
    </main>
  )
}

function Delad({ innehall }: { innehall: DelatInnehall }) {
  const S = DELNING.sida
  const ord = innehall.kind === 'words'
  return (
    <>
      <DelatVisad kind={innehall.kind} />
      <div className="pers-res-vagg">
        <div className="pers-res-inre pers-delat-vagg">
          <p className="pers-vagg-ey">{ord ? S.titelOrd : S.titelFarg}</p>
          {innehall.kind === 'words' ? (
            <h1 className="pers-delat-h1">
              {innehall.ord.map((o) => (
                <span key={o.ord}>{o.ord}.</span>
              ))}
            </h1>
          ) : (
            <>
              <h1 className="sr-only">
                {innehall.namn}, {innehall.typnamn}
              </h1>
              <div className="pers-delat-farg">
                <Fargkort farg={innehall.farg} ey={S.fargEy} stor djurEtikett={S.djurEtikett} />
              </div>
            </>
          )}
        </div>
      </div>
      <div className="pers-res-golv">
        <div className="pers-res-inre pers-res-stack pers-delat-golv">
          <GorTestet kind={innehall.kind} />
          {innehall.kind === 'words' ? (
            <section className="pers-kort" aria-labelledby="pers-delat-ord">
              <p className="pers-kort-ey" id="pers-delat-ord">
                {S.ordEy}
              </p>
              <ul className="pers-lista">
                {innehall.ord.map((o) => (
                  <li key={o.ord}>
                    <DragIkon faktor={o.faktor} storlek={20} />
                    <span>
                      <b>{o.ord}.</b> {o.betyder}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ) : (
            <section className="pers-kort" aria-labelledby="pers-delat-farg">
              <p className="pers-kort-ey" id="pers-delat-farg">
                {S.fargForklaringEy}
              </p>
              {innehall.kort ? <p className="pers-text">{innehall.kort}</p> : null}
              <p className="pers-text">
                <b>{S.iJobbet}:</b> {innehall.iJobbet}
              </p>
            </section>
          )}
          <p className="pers-liten pers-delat-fot">{ord ? S.fotOrd : S.fotFarg}</p>
        </div>
      </div>
    </>
  )
}

function GorTestet({ kind }: { kind: 'words' | 'color' }) {
  const S = DELNING.sida
  return (
    <section className="pers-kort pers-kort-lyft" aria-labelledby="pers-delat-gor">
      <p className="pers-kort-ey">{S.ey}</p>
      <h2 className="pers-kort-h" id="pers-delat-gor">
        {S.rubrik}
      </h2>
      <p className="pers-text">{S.text}</p>
      <DelatKnapp kind={kind} href={PUBLIK_TEST_HREF} className="pers-kop">
        {S.knapp}
        <IkonPil />
      </DelatKnapp>
      <p className="pers-liten pers-delat-url">{PUBLIK_TEST_TEXT}</p>
    </section>
  )
}

function Borttagen() {
  const B = DELNING.borttagen
  return (
    <>
      <DelatVisad kind="borttagen" />
      <div className="pers-res-vagg">
        <div className="pers-res-inre pers-delat-vagg">
          <svg width="132" height="96" viewBox="0 0 132 96" aria-hidden="true" className="pers-delat-tom">
            <rect x="8" y="14" width="74" height="70" rx="14" fill="#2B3470" transform="rotate(-6 45 49)" />
            <rect x="44" y="8" width="80" height="76" rx="16" fill="none" stroke="#6F78B0" strokeWidth="3" strokeDasharray="7 7" />
            <path d="M70 40 l24 24 M94 40 l-24 24" stroke="#F4B98A" strokeWidth="6" strokeLinecap="round" />
          </svg>
          <h1 className="pers-delat-h1 pers-delat-h1-liten">{B.rubrik}</h1>
        </div>
      </div>
      <div className="pers-res-golv">
        <div className="pers-res-inre pers-res-stack pers-delat-golv">
          <section className="pers-kort pers-kort-lyft" aria-labelledby="pers-delat-borta">
            <p className="pers-kort-ey">{B.ey}</p>
            <h2 className="pers-kort-h" id="pers-delat-borta">
              {B.kortRubrik}
            </h2>
            <p className="pers-text">{B.text}</p>
            <DelatKnapp kind="borttagen" href={PUBLIK_TEST_HREF} className="pers-kop">
              {B.knapp}
              <IkonPil />
            </DelatKnapp>
            <p className="pers-liten pers-delat-url">{PUBLIK_TEST_TEXT}</p>
          </section>
        </div>
      </div>
    </>
  )
}
