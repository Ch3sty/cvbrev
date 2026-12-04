'use client'

/**
 * Köpsteget (spec-rummen våg 5, copy-premium avsnitt 3).
 *
 * Bara Jobbcoach Premium, 149 kr i månaden, säljs, så steget har inget
 * spårval och inget längdval längre. Det visar Premium direkt:
 *
 *   kop        Rubriken "Jobbcoach Premium" (fulla namnet en gång), prisraden
 *              i kort form, vad som ingår, villkorsraderna, första steget,
 *              ångerrättssamtycket (lagkrav, oförändrat) och knappen "Till
 *              betalning, 149 kr". Foten har "Börja gratis i stället".
 *
 * "Börja gratis i stället" går rakt till hemskärmen. Frågan "Vad vill du
 * börja med?" (steget gratisval) är borttagen sedan 2026-12-02
 * (beslut-landning-utan-fraga): alla tre svaren ledde ändå till hemskärmen.
 *
 * Platsen (?plats=) följer med till create-plan-session som source, så att
 * köpet kan räknas per betalvägg (spec-rummen avsnitt 7). Ett 400 med
 * saljs: false (gammal klient, osålt paket) visas som ett fel, aldrig som
 * klart.
 */

import './kopsteg.css'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import FlowShell from '@/components/shell/FlowShell'
import { useFriSikt } from '@/components/shared/useFriSikt'
import FlowError from '@/components/shell/FlowError'
import { Check } from '@/components/illustrations/RumIkoner'
import { capture } from '@/lib/analytics/events'
import { sidaForeKop } from '@/lib/flow/flodeshistorik'
import type { Track } from '@/lib/onboarding/program'
import { PLAN_BY_KEY, SALD_PLAN, type PlanKey } from '@/lib/plans/plans'
import { KAMPANJ_ORD, type KampanjVisning } from '@/lib/kampanj/kampanj'
import { KampanjUr } from '@/components/kampanj/KampanjMarke'
import { DORR_IKON } from '@/components/rum/Dorrnav'
import { RUM_NAMN } from '@/lib/rum/copy'
import {
  KOPSTEG,
  LAPP,
  PAKET_KORT,
  SPARVAL,
  nastaDragningText,
  samtyckeVidKop,
} from '@/components/pricing/paket-copy'

/**
 * Köpets ursprung som source i sessionens metadata. Prissidan,
 * registreringen och prenumerationssidan står för sig själva, allt annat är en betalvägg
 * ("betalvagg:matning"), och utan plats är det köpsteget självt.
 */
export function kopSource(plats: string | null | undefined): string {
  if (!plats) return 'onboarding_paket'
  if (plats === 'priser' || plats === 'registrering' || plats === 'prenumeration') return plats
  return `betalvagg:${plats}`
}

/** Sidan före köpsteget som fält i kassans kropp, eller inget. Får aldrig stoppa köpet. */
function franForeKop(): { fran?: string } {
  try {
    const fran = sidaForeKop()
    return fran ? { fran } : {}
  } catch {
    return {}
  }
}

export interface ValjSparClientProps {
  /** Spåret som redan är sparat i profilen, om något. */
  initialTrack: Track | null
  /** Paketet som säljs. Sidan normaliserar ?paket= med saljbarPlan. */
  plan?: PlanKey
  /** ?plats=, betalväggen eller ytan köpet startade på. */
  plats?: string | null
  /** ?mall=, mallen köpet gäller (mallflödet), med i source. */
  mall?: string | null
  /** ?retur=, galleriet med CV och mall valda, dit kassan skickar tillbaka. */
  retur?: string | null
  /** Kampanjpriset som gäller kontot just nu, eller null (lib/kampanj). */
  kampanj?: KampanjVisning | null
}

export default function ValjSparClient({
  initialTrack,
  plan = SALD_PLAN,
  plats = null,
  mall = null,
  retur = null,
  kampanj: kampanjFranServern = null,
}: ValjSparClientProps) {
  const router = useRouter()
  const [samtycke, setSamtycke] = useState(false)
  // Ett tryck på köpknappen utan kryss: knappen är aldrig avstängd till
  // utseendet (släpp 1, 2026-11-23). Trycket kryssar aldrig rutan och öppnar
  // aldrig kassan, det flyttar fokus till rutan och sätter påminnelseläget.
  const [pamind, setPamind] = useState(false)
  // Tryck utan kryss i den här visningen (beslutet 2026-12-04, brief avsnitt
  // 9). Räknaren byter också nyckel på beskedet, så att skärmläsaren läser
  // det igen vid varje tryck, och växlar rutans ryck mellan två likadana
  // animationer så att det spelas en gång per tryck.
  const [utanKryss, setUtanKryss] = useState(0)
  const forstaBesked = useRef<number | null>(null)
  const rutaRef = useRef<HTMLInputElement | null>(null)
  // Kampanjen kan bytas av kassan (409 prisAndrat) om den börjar eller slutar
  // medan steget är öppet. Då visas det nya priset och rutan kryssas ur.
  const [kampanj, setKampanj] = useState<KampanjVisning | null>(kampanjFranServern)
  const [busy, setBusy] = useState(false)
  const [fel, setFel] = useState<string | null>(null)
  // Spårkunden (409 med upgradeAvailable) byter på prenumerationssidan, inte i
  // en ny kassa. Då leder felraden dit i stället för "Försök igen".
  const [tillByte, setTillByte] = useState<string | null>(null)
  const engangs = PLAN_BY_KEY[plan].mode === 'payment'

  // pricing_viewed, paywall_shown och purchase_step_viewed en gång per
  // montering. purchase_step_viewed är trattens fjärde steg.
  const sagt = useRef(false)
  useEffect(() => {
    if (sagt.current) return
    sagt.current = true
    capture('pricing_viewed', { trigger: 'cta' })
    capture('paywall_shown', { variant: 'onboarding_paket', surface: '/dashboard/valj-spar' })
    capture('purchase_step_viewed', { plan, surface: '/dashboard/valj-spar' })
  }, [plan])

  // consent_checked första gången rutan kryssas i. Skiljer "läste och
  // tvekade vid kryssrutan" från "tryckte Till betalning och kom inte fram".
  const samtyckeMatt = useRef(false)
  // Samtycket till kakor ligger aldrig över köpvillkoret (klicktestet
  // 2026-11-08: på Pixel 7 täckte det rutan som måste kryssas för kassan).
  const villkorRef = useRef<HTMLLabelElement | null>(null)
  useFriSikt(villkorRef, true)
  const bockaSamtycke = useCallback(
    (checked: boolean) => {
      setSamtycke(checked)
      if (checked) setPamind(false)
      if (checked && !samtyckeMatt.current) {
        samtyckeMatt.current = true
        const vid = forstaBesked.current
        capture(
          'consent_checked',
          vid != null ? { plan, efter_besked: true, ms_efter_besked: Math.max(0, Math.round(Date.now() - vid)) } : { plan }
        )
      }
    },
    [plan]
  )

  const sparaSpar = useCallback(async (valt: Track | null, intent: 'purchase' | 'free') => {
    try {
      const res = await fetch('/api/onboarding/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ track: valt }),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(json?.error || KOPSTEG.sparaFel)

      if (valt) capture('track_selected', { track: valt, surface: 'onboarding', intent })
      const innan = (json?.previousTrack as Track | null) ?? null
      if (innan && valt && innan !== valt) {
        capture('track_changed', { from: innan, to: valt, surface: 'onboarding' })
      }
      capture('onboarding_step_completed', { track: valt, step: 'track_choice', index: 0 })
      return true
    } catch (error: any) {
      setFel(error?.message || KOPSTEG.sparaFel)
      return false
    }
  }, [])

  /* ------------------------------------------------------- Börja gratis */

  // Rakt till hemskärmen, utan fråga (beslut-landning-utan-fraga avsnitt 3).
  // Spåret sparas som förut: det som redan står i profilen, eller null med
  // tidsstämpel när inget är valt.
  const borjaGratis = useCallback(async () => {
    if (busy) return
    setBusy(true)
    setFel(null)
    const ok = await sparaSpar(initialTrack, 'free')
    setBusy(false)
    if (ok) router.push('/dashboard')
  }, [initialTrack, busy, sparaSpar, router])

  /* ------------------------------------------------------- till kassan */

  // Knappens tryck. Utan kryss: fokus på rutan och påminnelsen, aldrig
  // samtycket och aldrig kassan. Enter på knappen ger samma klick.
  const tryckKop = useCallback(() => {
    if (busy) return
    if (!samtycke) {
      const gang = utanKryss + 1
      setUtanKryss(gang)
      if (forstaBesked.current == null) forstaBesked.current = Date.now()
      setPamind(true)
      rutaRef.current?.focus()
      // Mätningen väntar aldrig: capture() kastar inte och returnerar direkt.
      capture('kop_utan_samtycke', { plan, plats: plats ?? null, gang, kampanj: kampanj?.nyckel ?? null })
      return
    }
    void tillKassan()
  }, [busy, samtycke, utanKryss, plan, plats, kampanj]) // eslint-disable-line react-hooks/exhaustive-deps

  const tillKassan = useCallback(async () => {
    if (!samtycke || busy) return
    setBusy(true)
    setFel(null)
    setTillByte(null)
    capture('paywall_cta_clicked', {
      variant: 'onboarding_paket',
      surface: '/dashboard/valj-spar',
      plan,
      cta: 'primary',
    })
    // Premium ger allt, så spåret blir allt. Annars säger profilen CV och
    // kvittot Premium, och hemskärmen ordnas efter fel spår.
    if (initialTrack !== 'allt') {
      const ok = await sparaSpar('allt', 'purchase')
      if (!ok) {
        setBusy(false)
        return
      }
    }
    try {
      const res = await fetch('/api/stripe/create-plan-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // Rutten läser fältet `plan`. consent är ångerrättssamtycket:
        // rutten svarar 400 utan det, och kryssrutan spärrar redan knappen,
        // så fältet är alltid true här. Det är beviskedjan: kryssrutan blir
        // ett fält i kroppen som blir metadata på sessionen.
        body: JSON.stringify({
          plan,
          source: mall ? `${kopSource(plats)}:${mall}` : kopSource(plats),
          consent: samtycke,
          kampanj: kampanj?.nyckel ?? null,
          ...(retur ? { retur } : {}),
          // Sidan köparen stod på, så att tacksidan kan leda tillbaka dit
          // (spec-tacksida-efter-kalla avsnitt 2.2). Kassan prövar den igen.
          ...(retur ? {} : franForeKop()),
        }),
      })
      const json = await res.json().catch(() => ({}))
      if (res.status === 409 && json?.prisAndrat) {
        setBusy(false)
        setKampanj((json.kampanj as KampanjVisning | null) ?? null)
        setSamtycke(false)
        setFel(json?.error || KOPSTEG.felKassa)
        capture('kampanj_pris_andrat', { till: json?.kampanj?.nyckel ?? 'ordinarie' })
        return
      }
      // 400 med saljs: false betyder att paketet inte säljs. Det är ett fel
      // med en förklaring, aldrig ett tyst "klart".
      if (res.status === 400 && json?.saljs === false) throw new Error(KOPSTEG.saljsInte)
      if (res.status === 409 && json?.upgradeAvailable) {
        setBusy(false)
        setTillByte(typeof json?.bytUrl === 'string' ? json.bytUrl : KOPSTEG.prenumerationHref)
        setFel(json?.error || KOPSTEG.redan)
        return
      }
      if (res.status === 409) throw new Error(json?.error || KOPSTEG.redan)
      if (!res.ok || !json?.url) throw new Error(json?.error || KOPSTEG.felKassa)
      // Omdirigeringen till Stripe är trattens femte steg. Skjuts precis
      // före hoppet: efter det finns ingen sida kvar som kan skicka något.
      capture('checkout_started', { plan, length: PLAN_BY_KEY[plan].length, kampanj: kampanj?.nyckel ?? null })
      window.location.href = json.url as string
    } catch (error: any) {
      setBusy(false)
      setFel(error?.message || KOPSTEG.felKassa)
    }
  }, [samtycke, busy, plan, plats, mall, retur, initialTrack, sparaSpar, kampanj])

  const felBanner = fel ? (
    tillByte ? (
      <FlowError
        message={fel}
        onRetry={() => router.push(tillByte)}
        retryLabel={KOPSTEG.tillPrenumeration}
      />
    ) : (
      <FlowError message={fel} onRetry={() => setFel(null)} retryLabel={KOPSTEG.forsokIgen} />
    )
  ) : undefined

  /* ============================================================ köpsteget */

  const datum = nastaDragningText(plan)

  // Köpsteget i rummens form (spec-kampanjmarke-2026-11-23 avsnitt 6.4):
  // väggen bär namnet och priset, två lyfta kort bär vad som ingår och
  // villkoren, foten bär samtycket direkt intill knappen. Juridiken
  // (samtycket, villkorens värden) står ordagrant som förut, och kryssrutan
  // spärrar fortfarande knappen. data-rum="tran" ger indigons tokens.
  // Den som inte bett om köp (ingen ?plats=, till exempel ett nytt konto som
  // landar här direkt efter registreringen) ska se gratisvägen utan att
  // rulla: länken står då i den fasta foten. Den som kom från en betalvägg
  // eller ett mejl har länken kvar under korten.
  const gratisIFot = !plats
  // Beskedet om rutan står efter ett tryck utan kryss, tills rutan kryssas.
  const visaBesked = pamind && !samtycke

  return (
    <div data-rum="tran" className="contents">
      <FlowShell
        title={KOPSTEG.topp}
        step={1}
        totalSteps={1}
        utanRaknare
        bred
        onExit={() => router.push('/dashboard')}
        banner={felBanner ? <div className="px-4 pt-4">{felBanner}</div> : undefined}
        footer={
          <div className={`kop-fot${visaBesked ? ' kop-pamind' : ''}`}>
            <label ref={villkorRef} className="kop-samtycke" data-ryck={visaBesked ? utanKryss % 2 : undefined}>
              <input
                ref={rutaRef}
                type="checkbox"
                checked={samtycke}
                onChange={(e) => bockaSamtycke(e.target.checked)}
                aria-describedby="kop-hjalp"
              />
              <span>{samtyckeVidKop(plan, new Date(), kampanj)}</span>
            </label>
            <div className="kop-betala">
              {/* Regionen finns från början och fylls vid trycket, så att
                  skärmläsaren läser beskedet. Nyckeln byts per tryck. */}
              <div className="kop-besked-region" aria-live="assertive" aria-atomic="true">
                {visaBesked ? (
                  <p key={utanKryss} className="kop-besked" data-kop-besked="">
                    <span className="kop-besked-ikon" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 19V5M5.5 11.5L12 5l6.5 6.5" />
                      </svg>
                    </span>
                    <span className="kop-besked-tel">{KOPSTEG.samtyckeBeskedTel}</span>
                    <span className="kop-besked-dator">{KOPSTEG.samtyckeBeskedDator}</span>
                  </p>
                ) : null}
              </div>
              <button
                type="button"
                className="kop-knapp kop-knapp-full"
                onClick={tryckKop}
                disabled={busy}
                aria-disabled={!samtycke ? true : undefined}
              >
                {busy ? KOPSTEG.busy : KOPSTEG.primar(plan, kampanj)}
              </button>
              <p id="kop-hjalp" className="kop-hjalp" aria-live="polite">
                {samtycke ? KOPSTEG.fotnot : visaBesked ? null : KOPSTEG.samtyckeSparr}
              </p>
            </div>
            {gratisIFot ? (
              <p className="kop-gratis kop-gratis-fot">
                <button type="button" onClick={borjaGratis} disabled={busy}>
                  {SPARVAL.sekundar}
                </button>
              </p>
            ) : null}
          </div>
        }
      >
        <div className={`kop${kampanj ? ` km-tema-${kampanj.tema}` : ' kop-v2'}`}>
          <section className="kop-vagg" aria-label={KOPSTEG.rubrik(plan)}>
            <div className="kop-vagg-in">
              <div>
                {kampanj ? (
                  <p className="kop-huvud">
                    <span className="km-platta">{kampanj.namn}</span>
                    <span className="kop-forsta">{KAMPANJ_ORD.forsta}</span>
                  </p>
                ) : null}
                <h2 className="kop-rubrik">{KOPSTEG.rubrik(plan)}</h2>
                {kampanj ? (
                  <>
                    <p className="kop-pris">
                      <b>{kampanj.pris} kr</b>
                      <span className="kop-bredvid">
                        <s>
                          <span className="sr-only">{KAMPANJ_ORD.ordinarie} </span>
                          {PLAN_BY_KEY[plan].amount} kr
                        </s>
                        <span className="km-spar">{KAMPANJ_ORD.sparar(kampanj)}</span>
                      </span>
                    </p>
                    <p className="kop-prisrad">{KOPSTEG.prisradKampanjUtanBelopp()}</p>
                  </>
                ) : (
                  // Ordinarie (släpp 2): prisraden som på lapparna, beloppet
                  // med perioden och pillen bredvid.
                  <p className="kop-pris">
                    <b>{PLAN_BY_KEY[plan].amount} kr</b>{' '}
                    <span className="kop-bredvid">
                      <span className="kop-period">{KOPSTEG.period(plan)}</span>{' '}
                      <span className="kop-pill">{KOPSTEG.pill}</span>
                    </span>
                  </p>
                )}
                <p className="kop-under">{KOPSTEG.under}</p>
              </div>
              {kampanj ? (
                <div className="kop-tid">
                  <KampanjUr k={kampanj} storlek="stor" />
                </div>
              ) : (
                // De fyra delarna: plattorna i en ruta från 1024 px, och under
                // 440 px lappens remsa med namnen på en rad under (plattorna
                // ryms inte två i bredd i smala telefoner).
                <div className="kop-delar-ruta">
                  <p className="kop-delar-ey">{LAPP.delarEtikett}</p>
                  <ul className="kop-delar" aria-label={LAPP.delarEtikett}>
                    {(['tran', 'cv', 'brev', 'jobb'] as const).map((del) => {
                      const Ikon = DORR_IKON[del]
                      return (
                        <li key={del} data-del={del}>
                          <i aria-hidden="true">
                            <Ikon size={18} />
                          </i>
                          {RUM_NAMN[del]}
                        </li>
                      )
                    })}
                  </ul>
                  <div className="kop-remsa-tel">
                    <span className="ob-remsa" aria-hidden="true">
                      {(['tran', 'cv', 'brev', 'jobb'] as const).map((del) => {
                        const Ikon = DORR_IKON[del]
                        return (
                          <span key={del} data-del={del}>
                            <Ikon size={22} />
                          </span>
                        )
                      })}
                    </span>
                    <p className="kop-delar-namn">{LAPP.delarNamn}</p>
                  </div>
                </div>
              )}
            </div>
          </section>

          <div className="kop-golv">
            <section className="kop-kort" aria-label={KOPSTEG.farEtikett}>
              <p className="kop-ey">{KOPSTEG.farEtikett}</p>
              <ul className="kop-lista">
                {PAKET_KORT.allt.ingar.map((rad) => (
                  <li key={rad}>
                    <span className="kop-bock" aria-hidden="true">
                      <Check strokeWidth={3} />
                    </span>
                    <span>{rad}</span>
                  </li>
                ))}
              </ul>
            </section>
            <section className="kop-kort" aria-label="Villkor">
              <dl className="kop-villkor">
                <div>
                  <dt>{engangs ? KOPSTEG.villkor.galler : KOPSTEG.villkor.fornyas}</dt>
                  <dd>{KOPSTEG.fornyasVarde(plan, datum)}</dd>
                </div>
                <div>
                  <dt>{KOPSTEG.villkor.uppsagning}</dt>
                  <dd>{KOPSTEG.villkor.uppsagningVarde}</dd>
                </div>
                <div>
                  <dt>{KOPSTEG.villkor.angerratt}</dt>
                  <dd>{KOPSTEG.villkor.angerrattVarde}</dd>
                </div>
              </dl>
            </section>
            {gratisIFot ? null : (
              <p className="kop-gratis">
                <button type="button" onClick={borjaGratis} disabled={busy}>
                  {SPARVAL.sekundar}
                </button>
              </p>
            )}
          </div>
        </div>
      </FlowShell>
    </div>
  )
}
