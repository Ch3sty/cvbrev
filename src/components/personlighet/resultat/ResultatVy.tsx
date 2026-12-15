/**
 * Personlighetstestets resultat efter 50 och 120 påståenden
 * (docs/plan-personlighet-resultat-2026-12.md P3, skissen A4, A5, C, D, E).
 * Ersätter ResultsView för båda testtyperna och alla versioner; gamla
 * resultat visas genom frysningen i P1.
 *
 * Serverkomponent: allt målas ur första HTML med datan från
 * lasResultatSida. Utfällningar är <details>, mätningen och köpknappen är
 * små klientöar. Inga länkar till andra rum.
 *
 * Ordningen följer skissen: toppen med färgkortet och de tre, (120: det som
 * skiljer dig), de fem personlighetsdragen, (120: delarna och
 * arbetsstilen), Din färg, vad en rekryterare ser, frågorna, Så svarade du,
 * jobben, Om testet, Premiumkortet, Dela och Vidare.
 *
 * Två ramar, som Startskarm. Direkt efter testet (results-rutten) står vyn
 * i sessionsramen: hela skärmen, med krysset ut. Den sparade profilen
 * (profil-rutten, `inline`) står inne i appens vanliga ram med sidomenyn:
 * rummets topprad i stället för krysset, och sidan rullar som andra sidor.
 * Innehållet är detsamma.
 */

import type { ReactNode } from 'react'

import Link from 'next/link'
import Arbetsstil from './Arbetsstil'
import Dela from './Dela'
import Delar from './Delar'
import DragLista from './DragLista'
import FargAvsnitt from './FargAvsnitt'
import Fragor from './Fragor'
import { ResultatVisad } from './Matning'
import OmTestet from './OmTestet'
import Premiumkort from './Premiumkort'
import Rapport from './Rapport'
import Rekryterare from './Rekryterare'
import SaSvaradeDu from './SaSvaradeDu'
import Skiljer from './Skiljer'
import { ToppGolv, Tre, Vagg } from './Topp'
import Yrken from './Yrken'
import { COPY, TESTER_HREF } from './resultat-copy'
import type { ResultatVyData } from './vy'

export default function ResultatVy({ vy, inline = false, topprad }: { vy: ResultatVyData; inline?: boolean; topprad?: ReactNode }) {
  const V = COPY.vidare
  const medSkiljer = vy.skiljer !== null
  // I appens ram äger skalet <main> och rullningen.
  const Yta = inline ? 'div' : 'main'
  return (
    <div
      className={`pers-res flex flex-col bg-golv font-sess-text ${inline ? 'flex-1' : 'fixed inset-0 z-50 h-dvh'}`}
      data-sessionsram="resultat"
      data-resultat=""
      data-resultatskarm="personlighet"
      data-personlighet-resultat={vy.antal}
      data-personlighet-ram={inline ? 'sida' : 'session'}
      data-behorighet={vy.behorighet}
    >
      <Yta className={inline ? 'flex-1' : 'min-h-0 flex-1 overflow-y-auto overscroll-contain'}>
        <Vagg vy={vy} topprad={inline ? (topprad ?? null) : undefined} />
        <div className="pers-res-golv">
          <div className="pers-res-inre pers-res-stack">
            <div className="pers-golv-forst">
              <ToppGolv vy={vy} />
            </div>
            {medSkiljer ? (
              <>
                <Tre vy={vy} />
                <Skiljer skiljer={vy.skiljer ?? []} />
                <DragLista vy={vy} />
              </>
            ) : (
              <div className="pers-desk-grid">
                <Tre vy={vy} />
                <DragLista vy={vy} />
              </div>
            )}
            {vy.delar ? (
              <div className="pers-spalt">
                <Delar delar={vy.delar} />
              </div>
            ) : null}
            {vy.arbetsstil ? (
              <div className="pers-spalt">
                <Arbetsstil stil={vy.arbetsstil} />
              </div>
            ) : null}
            <FargAvsnitt vy={vy} />
            <div className="pers-spalt">
              <Rekryterare vy={vy} />
              <Fragor vy={vy} />
              <SaSvaradeDu vy={vy} />
              <Yrken vy={vy} />
              <OmTestet vy={vy} />
            </div>
            {vy.premiumkort ? <Premiumkort kort={vy.premiumkort} /> : null}
            <div className="pers-spalt">
              {vy.rapportHref ? <Rapport href={vy.rapportHref} /> : null}
              <Dela delning={vy.delning} />
              <section className="pers-kort pers-kort-vidare" aria-labelledby="pers-vidare-ey">
                <p className="pers-kort-ey pers-kort-ey-tyst" id="pers-vidare-ey">
                  {V.ey}
                </p>
                <Link href={vy.hubHref} className="pers-lank">
                  {V.lank}
                </Link>
              </section>
              <div className="pers-tillbaka">
                <Link href={TESTER_HREF} className="pers-lank pers-lank-liten" data-resultat-tillbaka="">
                  {V.tillbaka}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Yta>
      <ResultatVisad antal={vy.antal} version={vy.matning.version} fargTyp={vy.matning.fargTyp} naraGrans={vy.matning.naraGrans} />
    </div>
  )
}
