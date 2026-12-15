'use client'

/**
 * Personlighetskortet på testsidan (docs/plan-personlighet-resultat-2026-12.md
 * P4, skissen H1 till H5): ett brett kort över hela rutnätets bredd med
 * vägen i tre steg som en minitrappa, i tre lägen.
 *
 *   ny               H1: frågan, vad man får, Börja med snabbtestet
 *   fran_snabbtest   H2: färgen "troligen", 20 av 50, Fortsätt på påstående 21
 *   pagaende         samma form som H2 utan färg, för en påbörjad session
 *   klar             H3, H5: resultatet i tre korta svar, Se din profil och
 *                    Fördjupat-raden med Premiumkortets tre illustrationer
 *
 * Datan kommer färdig från servern (src/lib/personlighet/kort.server.ts) och
 * innehåller bara det gratiskontot redan ser i sitt resultat. Testerna
 * ostört: kortet länkar bara inom personlighetstestet.
 *
 * Mätning (spec 6.7): Fördjupat-raden för den som saknar Premium skjuter
 * paywall_shown och betalvagg_visad när den kommer i bild (yta
 * personlighet_dashboard, inget pris på raden) och paywall_cta_clicked vid
 * tryck. Raden leder till startskärmen för Fördjupat (H4b), där priset står.
 */

import Link from 'next/link'
import { useEffect, useRef } from 'react'
import Djur from '@/components/personlighet/Djur'
import { IkonPil, IkonRekryt, IkonStyrka, LofteIllustration } from '@/components/personlighet/resultat/Bilder'
import { useKampanjPris } from '@/components/kampanj/KampanjPrisKontext'
import { PERSONLIGHET_PROV_MINUTER, TESTTAL } from '@/components/publikt/testtal'
import { TESTER } from '@/components/tester-v4/tester/copy'
import { FORDJUPAT_HUB, GRUND_HUB, SNABBTEST_HREF } from './lankar'
import { capture, type BetalvaggPlats } from '@/lib/analytics/events'
import { vidIBild } from '@/hooks/useBetalvaggSynlig'
import { SALD_PLAN } from '@/lib/plans/plans'
import type { KortPagar, KortSvar, PersonlighetKort } from '@/lib/personlighet/kort'

const K = TESTER.personlighet.kort
const PLATS: BetalvaggPlats = 'personlighet_dashboard'


const GRUND = TESTTAL.personlighetGrund
const FORDJUPAT = TESTTAL.personlighetFordjupad

type Steg = { lage: 'klar' | 'nu' | 'kommer'; text: string }

/** Minitrappan: tre steg som stiger, grön kant för klart, koppar för pågår (skissen v7). */
export function Minitrappa({ steg }: { steg: [Steg, Steg, Steg] }) {
  const namn = [K.trappa.snabbtest, K.trappa.grund, K.trappa.fordjupat]
  return (
    <ol className="pers-pk-trappa" aria-label={K.trappa.aria}>
      {steg.map((s, i) => (
        <li key={i} data-steg={s.lage}>
          <b>{namn[i]}</b>
          {s.text}
        </li>
      ))}
    </ol>
  )
}

function Framsteg({ pagar, minuter }: { pagar: KortPagar; minuter: number }) {
  const kvar = Math.max(0, pagar.antal - pagar.besvarade)
  const min = Math.max(1, Math.round((minuter * kvar) / pagar.antal))
  return (
    <div className="pers-framsteg pers-pk-framsteg" data-framsteg="">
      <div className="pers-framsteg-bar" role="img" aria-label={K.framstegAria(pagar.besvarade, pagar.antal)}>
        <i style={{ width: `${Math.round((pagar.besvarade / pagar.antal) * 100)}%` }} />
      </div>
      <div className="pers-framsteg-etik">
        <span>{K.framsteg(pagar.besvarade, pagar.antal)}</span>
        <span>{K.minuterKvar(min)}</span>
      </div>
    </div>
  )
}

/** Resultatet i tre korta svar (H3, H5). Används också av startskärmen i läget klar. */
export function Svar3({ svar }: { svar: KortSvar }) {
  const S = K.svar
  const st = svar.styrka
  return (
    <div className="pers-pk-svar3" data-svar3="">
      <div className="pers-pk-svar pers-pk-svar-farg" data-farg={svar.farg}>
        <span className="pers-pk-svikon">
          <Djur farg={svar.farg} storlek={46} />
        </span>
        <div>
          <span className="pers-pk-svey">{S.omDig}</span>
          <b>{svar.orden}</b>
          <span className="pers-pk-svsma">{S.fargRad(svar.fargNamn, svar.djur)}</span>
        </div>
      </div>
      <div className="pers-pk-svar">
        <span className="pers-pk-svikon">
          <IkonRekryt />
        </span>
        <div>
          <span className="pers-pk-svey">{S.rekryterare}</span>
          <b>{svar.rekryterare}</b>
        </div>
      </div>
      <div className="pers-pk-svar" data-styrka={st.typ}>
        <span className="pers-pk-svikon">
          <IkonStyrka />
        </span>
        <div>
          <span className="pers-pk-svey">{S.styrka}</span>
          {st.typ === 'omraden' ? (
            <span className="pers-pk-omr">
              <span className="pers-pk-o">{st.namn[0]}</span>
              {st.namn[1] ? (
                <>
                  {S.och}
                  <span className="pers-pk-o">{st.namn[1]}</span>
                </>
              ) : null}
            </span>
          ) : (
            <span className="pers-pk-svtext">{st.typ === 'krock' ? S.krock(st.namn, st.fras) : S.ingenKrock}</span>
          )}
        </div>
      </div>
    </div>
  )
}

/** Fördjupat-raden (H3, H5): vad man får och när, med Premiumkortets tre illustrationer. */
function FordjupatRad({ harPremium, antalYrken, visaYrken }: { harPremium: boolean; antalYrken: number; visaYrken: boolean }) {
  const ref = useRef<HTMLAnchorElement>(null)
  const kampanj = useKampanjPris()
  const kampanjNyckel = kampanj?.nyckel ?? null
  useEffect(() => {
    const el = ref.current
    if (harPremium || !el) return
    try {
      return vidIBild(el, () => {
        capture('paywall_shown', {
          variant: 'personlighet',
          surface: PLATS,
          feature: 'tests_above_base',
          suggestedPlan: SALD_PLAN,
          price_shown: false,
          kampanj: kampanjNyckel,
        })
        capture('betalvagg_visad', { plats: PLATS, dagar_kvar: null, lage: 'personlighet', test_kind: 'personlighet' })
      })
    } catch {
      return
    }
  }, [harPremium, kampanjNyckel])
  return (
    <Link
      ref={ref}
      href={FORDJUPAT_HUB}
      className="pers-pk-djupare"
      data-prisyta={harPremium ? undefined : PLATS}
      onClick={() => {
        if (harPremium) return
        capture('paywall_cta_clicked', {
          variant: 'personlighet',
          surface: PLATS,
          cta: 'primary',
          plan: SALD_PLAN,
          plats: PLATS,
          kampanj: kampanjNyckel,
          lage: 'personlighet',
          test_kind: 'personlighet',
        })
      }}
    >
      <span className="pers-pk-treill" aria-hidden="true">
        <LofteIllustration bild="fraga" />
        {visaYrken ? <LofteIllustration bild="yrken" /> : null}
        <LofteIllustration bild="rapport" />
      </span>
      <span className="pers-pk-djtext">
        <b>{K.fordjupat.rubrik}</b>
        <small>{K.fordjupat.text(antalYrken, visaYrken)}</small>
      </span>
      <span className="pers-chip-glas">{harPremium ? K.fordjupat.chipIngar : K.fordjupat.chip}</span>
    </Link>
  )
}

function stegTre(harPremium: boolean, klarLage: boolean): Steg {
  return { lage: 'kommer', text: klarLage || harPremium ? K.trappa.rad(FORDJUPAT.fragor, FORDJUPAT.minuter) : K.trappa.premium(FORDJUPAT.fragor) }
}

export default function PersonlighetsKort({ kort, premium: harPremium }: { kort: PersonlighetKort; premium: boolean }) {
  if (kort.lage === 'klar') {
    const f = kort.fordjupat
    const tre: Steg = f.klar ? { lage: 'klar', text: K.trappa.klart } : f.pagar ? { lage: 'nu', text: K.trappa.nu(f.pagar.besvarade + 1, f.pagar.antal) } : stegTre(harPremium, true)
    return (
      <section className="pers-pk pers-pk-klar" data-pkort="klar" aria-label={kort.antal === 120 ? K.namnFordjupat : K.namn}>
        <div className="pers-pk-namn">
          <b>{kort.antal === 120 ? K.namnFordjupat : K.namn}</b>
          <span>{K.klart(kort.dag)}</span>
        </div>
        <Svar3 svar={kort.svar} />
        <Link href={kort.resultatHref} className="pers-knapp-vit pers-pk-knapp">
          {K.seProfil}
        </Link>
        <Minitrappa steg={[{ lage: 'klar', text: K.trappa.klart }, { lage: 'klar', text: K.trappa.klart }, tre]} />
        {f.klar ? null : <FordjupatRad harPremium={harPremium} antalYrken={kort.yrken.antal} visaYrken={kort.yrken.visa} />}
      </section>
    )
  }

  if (kort.lage === 'fran_snabbtest') {
    const pagar = { besvarade: 20, antal: GRUND.fragor }
    const farg = kort.farg ?? 'mittemellan'
    return (
      <section className="pers-pk pers-pk-prov" data-pkort="fran_snabbtest" aria-labelledby="pers-pk-rubrik">
        <div className="pers-pk-topp">
          <div>
            <p className="pers-pk-ey">{K.eyPagar(K.namn)}</p>
            <h3 id="pers-pk-rubrik">{K.prov.rubrik}</h3>
            <p>{K.prov.text}</p>
          </div>
          <span className="pers-pk-scen" data-farg={farg}>
            <Djur farg={farg} storlek={62} />
          </span>
        </div>
        {kort.fargNamn ? (
          <div className="pers-pk-resultat" data-farg={farg}>
            <span className="pers-pk-resey">{K.prov.fargEy}</span>
            <b>{kort.fargNamn}</b>
            {kort.rubrik ? <span>{kort.rubrik}</span> : null}
          </div>
        ) : null}
        <Framsteg pagar={pagar} minuter={GRUND.minuter} />
        <Minitrappa
          steg={[
            { lage: 'klar', text: kort.provDag ? K.trappa.klartDag(kort.provDag) : K.trappa.klart },
            { lage: 'nu', text: K.trappa.nu(pagar.besvarade + 1, pagar.antal) },
            stegTre(harPremium, false),
          ]}
        />
        <Link href={GRUND_HUB} className="pers-kop pers-pk-knapp">
          {K.fortsatt(pagar.besvarade + 1)}
          <IkonPil />
        </Link>
      </section>
    )
  }

  if (kort.lage === 'pagaende') {
    const fordjupat = kort.test === 'personlighet-avancerad'
    const p = kort.pagar
    const nu: Steg = { lage: 'nu', text: K.trappa.nu(p.besvarade + 1, p.antal) }
    return (
      <section className="pers-pk pers-pk-prov" data-pkort="pagaende" aria-labelledby="pers-pk-rubrik">
        <div className="pers-pk-topp">
          <div>
            <p className="pers-pk-ey">{K.eyPagar(fordjupat ? K.namnFordjupat : K.namn)}</p>
            <h3 id="pers-pk-rubrik">{K.pagar.rubrik}</h3>
            <p>{fordjupat ? K.pagar.textFordjupat : K.pagar.text}</p>
          </div>
          <span className="pers-pk-scen" data-farg="mittemellan">
            <Djur farg="mittemellan" storlek={58} />
          </span>
        </div>
        <Framsteg pagar={p} minuter={fordjupat ? FORDJUPAT.minuter : GRUND.minuter} />
        <Minitrappa
          steg={
            fordjupat
              ? [{ lage: 'kommer', text: K.trappa.rad(TESTTAL.personlighetProv, PERSONLIGHET_PROV_MINUTER) }, { lage: 'kommer', text: K.trappa.rad(GRUND.fragor, GRUND.minuter) }, nu]
              : [{ lage: 'klar', text: K.trappa.klart }, nu, stegTre(harPremium, false)]
          }
        />
        <Link href={fordjupat ? FORDJUPAT_HUB : GRUND_HUB} className="pers-kop pers-pk-knapp">
          {K.fortsatt(p.besvarade + 1)}
          <IkonPil />
        </Link>
      </section>
    )
  }

  return (
    <section className="pers-pk pers-pk-ny" data-pkort="ny" aria-labelledby="pers-pk-rubrik">
      <div className="pers-pk-topp">
        <div>
          <p className="pers-pk-ey">{K.ey}</p>
          <h3 id="pers-pk-rubrik">{K.ny.rubrik}</h3>
          <p>{K.ny.text}</p>
        </div>
        <span className="pers-pk-scen" data-farg="mittemellan">
          <Djur farg="mittemellan" storlek={58} />
        </span>
      </div>
      <Minitrappa
        steg={[
          { lage: 'nu', text: K.trappa.rad(TESTTAL.personlighetProv, PERSONLIGHET_PROV_MINUTER) },
          { lage: 'kommer', text: K.trappa.rad(GRUND.fragor, GRUND.minuter) },
          stegTre(harPremium, false),
        ]}
      />
      <Link href={SNABBTEST_HREF} className="pers-kop pers-pk-knapp">
        {K.ny.knapp}
        <IkonPil />
      </Link>
      <p className="pers-pk-liten">{kort.gammalt ? `${K.ny.gammalt} ${K.ny.liten}` : K.ny.liten}</p>
    </section>
  )
}
