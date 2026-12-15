'use client'

/**
 * Premiumkortet (skissen C6 och C7): "Gå förberedd till intervjun", fem
 * löften i saas-leads ordning med var sin förhandsvisning, köpknappen och
 * prisraden. Löfte 4 bara när ett personlighetsdrag eller färgen ligger nära
 * en gräns, löfte 2 bara när minst 15 yrkesområden har källa.
 *
 * PaywallCard-mönstret: paketnamn och pris ur PLANS (paketMedPris, aldrig
 * skrivet här), köpknappen till köpsteget med platsen
 * (kopstegHref(SALD_PLAN, 'personlighet_resultat_kort')), paywall_shown och
 * betalvagg_visad när kortet kommer i bild, paywall_cta_clicked vid tryck.
 * Kampanjpriset med märke och nedräkning när servern satt ett.
 *
 * Premium efter 50: samma kort som ingång till det fördjupade testet, utan
 * pris och utan mätning.
 *
 * Förhandsvisningarna bär bara det servern redan skickat: frågornas fyra
 * första ord och yrkesområdenas namn. Löfte 3 är Saras påhittade exempel.
 */

import Link from 'next/link'
import { capture } from '@/lib/analytics/events'
import { kopstegHref } from '@/lib/onboarding/steps'
import { paketMedPris, paketNamn, SALD_PLAN } from '@/lib/plans/plans'
import { kampanjPrisPeriod } from '@/lib/kampanj/kampanj'
import { useKampanjPris } from '@/components/kampanj/KampanjPrisKontext'
import { KampanjLiten } from '@/components/kampanj/KampanjMarke'
import { BAND } from '@/lib/personlighet/band'
import Matare from '../Matare'
import { IkonBock, IkonInfo, IkonPil, LofteIllustration, PremiumHjalte } from './Bilder'
import { Skillnad } from './Diagram'
import { PrisYta } from './Matning'
import { COPY, EXEMPEL_RAPPORT_PREMIUMKORT_HREF, FORDJUPAT_HREF, PREMIUMKORT_ID } from './resultat-copy'
import type { VyLastFraga, VyPremiumkort } from './vy'

const PLATS = 'personlighet_resultat_kort' as const

function Glimt({ f, mjuk }: { f: VyLastFraga; mjuk?: boolean }) {
  // Fyra ord läsbara, resten grå linjer i ungefär frågans längd.
  const rest = Math.max(30, Math.min(100, (f.antalOrd - 4) * 9))
  return (
    <div className="pers-sudd-fraga">
      <span className="pers-sf-chip" style={mjuk ? { background: 'var(--koppar-mjuk)' } : undefined} aria-hidden="true" />
      <div className="pers-glimt" aria-hidden="true">
        <span className="pers-glimt-forsta">
          <span>{`”${f.borjan}`}</span>
          <i />
        </span>
        <i style={{ width: `${rest}%` }} />
      </div>
    </div>
  )
}

function Lofte({ bild, rubrik, text, children, villkorat = false }: { bild: Parameters<typeof LofteIllustration>[0]['bild']; rubrik: string; text: string; children: React.ReactNode; villkorat?: boolean }) {
  return (
    <div className={`pers-lofte ${villkorat ? 'pers-lofte-villkor' : ''}`.trim()} data-lofte={bild}>
      <div className="pers-lf-topp">
        <LofteIllustration bild={bild} />
        <b>{rubrik}</b>
        <span>{text}</span>
      </div>
      <div className="pers-lf-vy">{children}</div>
    </div>
  )
}

export default function Premiumkort({ kort }: { kort: VyPremiumkort }) {
  const P = COPY.premium
  const kampanj = useKampanjPris()
  const medPris = kort.medPris
  const prisText = kampanj ? `${paketNamn(SALD_PLAN)}, ${kampanjPrisPeriod(kampanj)}` : paketMedPris(SALD_PLAN)

  const kop = () => {
    capture('paywall_cta_clicked', {
      variant: 'personlighet',
      surface: PLATS,
      cta: 'primary',
      plan: SALD_PLAN,
      plats: PLATS,
      kampanj: kampanj?.nyckel ?? null,
      lage: 'personlighet',
      test_kind: 'personlighet',
    })
    window.location.href = kopstegHref(SALD_PLAN, PLATS)
  }

  return (
    <PrisYta plats={PLATS} aktiv={medPris} id={PREMIUMKORT_ID} className="pers-pk2-ram">
      <section className="pers-pk2" aria-labelledby="pers-pk2-rubrik" data-premiumkort={medPris ? 'pris' : 'premium'}>
        <div className="pers-pk2-topp">
          <span className="pers-chip-glas">{P.chip}</span>
          <h2 id="pers-pk2-rubrik">{P.rubrik}</h2>
          <p>{medPris ? P.text : P.textPremium}</p>
          <PremiumHjalte />
        </div>
        <p className="pers-lf-rubrik">{P.villkor}</p>
        <div className="pers-loften">
          <Lofte bild="fraga" rubrik={P.lofte1.rubrik} text={P.lofte1.text}>
            <span className="pers-lf-etikett">{P.lofte1.etikett}</span>
            {kort.lastaFragor.slice(0, 2).map((f, i) => (
              <Glimt key={i} f={f} mjuk={i === 1} />
            ))}
          </Lofte>
          {kort.visaYrkeslofte ? (
            <Lofte bild="yrken" rubrik={P.lofte2.rubrik(kort.antalYrken)} text={P.lofte2.text}>
              <ul className="pers-fh-jobb">
                {kort.suddadeYrken.map((n) => (
                  <li key={n}>
                    {n}
                    <i aria-hidden="true" />
                  </li>
                ))}
              </ul>
            </Lofte>
          ) : null}
          <Lofte bild="skiljer" rubrik={P.lofte3.rubrik} text={P.lofte3.text}>
            <div className="pers-sk-kort pers-sk-kort-lofte">
              <span className="pers-mr-exempel">
                <IkonInfo storlek={13} />
                {P.lofte3.exempel}
              </span>
              <h3>{P.lofte3.kortRubrik}</h3>
              <p>{P.lofte3.kortText}</p>
              <Skillnad zDrag={1.0} zDel={-1.1} dragNamn={P.lofte3.dragNamn} delNamn={P.lofte3.delNamn} />
            </div>
          </Lofte>
          {kort.lofte4 ? (
            <Lofte bild="grans" rubrik={P.lofte4.rubrik} text={kort.lofte4.text} villkorat>
              <span className="pers-lf-etikett">{kort.lofte4.etikett}</span>
              <div className="pers-spannbild">
                <div className="pers-sb-rad">
                  <span className="pers-sb-tal">
                    <b>50</b>
                    <small>{P.lofte4.nu}</small>
                  </span>
                  <Matare z={kort.lofte4.z} band={BAND.grund} etikett={`${kort.lofte4.etikett}: bandet efter 50 påståenden`} />
                </div>
                <div className="pers-sb-rad pers-sb-nu">
                  <span className="pers-sb-tal">
                    <b>120</b>
                    <small>{P.lofte4.fordjupat}</small>
                  </span>
                  <Matare z={kort.lofte4.z} band={BAND.fordjupat} etikett={`${kort.lofte4.etikett}: bandet efter 120 påståenden`} />
                </div>
              </div>
            </Lofte>
          ) : null}
          <Lofte bild="rapport" rubrik={P.lofte5.rubrik} text={P.lofte5.text}>
            <ul className="pers-rp-visar">
              {P.lofte5.visar.map((t) => (
                <li key={t}>
                  <IkonBock />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <div className="pers-pr-pdf">
              <div className="pers-mini-pdf" aria-hidden="true">
                <div className="pers-mini-a4 pers-mini-bak">
                  <span className="pers-ma-ey" />
                  <span className="pers-ma-h">{P.lofte5.miniRapport}</span>
                  <span className="pers-ma-l" style={{ background: '#3B4790', width: '70%' }} />
                  <span className="pers-ma-l" style={{ background: '#3B4790', width: '50%' }} />
                </div>
                <div className="pers-mini-a4 pers-mini-fram">
                  <span className="pers-ma-ey" />
                  <span className="pers-ma-h">{P.lofte5.miniSammanfattning}</span>
                  <span className="pers-ma-l" />
                  <span className="pers-ma-l" style={{ width: '80%' }} />
                  <svg viewBox="0 0 72 18" style={{ width: '100%' }}>
                    <path d="M0 17 C14 17 22 3 36 3 C50 3 58 17 72 17 Z" fill="#E4E7F4" />
                    <rect x="26" y="13" width="22" height="4" rx="2" fill="rgba(224,122,47,.35)" />
                    <circle cx="37" cy="15" r="2.6" fill="#E07A2F" />
                  </svg>
                  <span className="pers-ma-box">
                    <span className="pers-ma-l" />
                    <span className="pers-ma-l" style={{ width: '60%' }} />
                  </span>
                  <span className="pers-ma-l" />
                  <span className="pers-ma-l" style={{ width: '70%' }} />
                </div>
              </div>
              <Link href={EXEMPEL_RAPPORT_PREMIUMKORT_HREF} className="pers-lank" data-exempelrapport="premiumkort">
                {P.lofte5.exempel}
              </Link>
            </div>
          </Lofte>
        </div>
        <div className="pers-pk2-kop">
          {medPris ? (
            <button type="button" onClick={kop} className="pers-kop" data-cta="personlighet-kop">
              {P.knapp}
              <IkonPil />
            </button>
          ) : (
            <Link href={FORDJUPAT_HREF} className="pers-kop" data-cta="personlighet-fordjupat">
              {P.knapp}
              <IkonPil />
            </Link>
          )}
          <div className="pers-pk2-text">
            {medPris ? (
              <p className="pers-pk2-pris" data-prisrad="">
                {kampanj ? (
                  <>
                    <KampanjLiten k={kampanj} enheter={2} />
                    <br />
                  </>
                ) : null}
                {P.pris(prisText)}
              </p>
            ) : null}
            <p className="pers-pk2-fot">{P.fot}</p>
          </div>
        </div>
      </section>
    </PrisYta>
  )
}
