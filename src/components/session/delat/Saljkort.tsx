'use client'

/**
 * Säljkortet under resultaten i testrummet (brief-nivakoll-saljkort-2026-12-04,
 * skissen skiss-nivakoll-saljkort-2026-12-04.html). Ersätter de passiva
 * prisraderna (NivakollKop och StatusKop) i fem vyer: Nivåkollen i matrisen,
 * Nivåkollen i de sju andra typerna, grundnivåtestets resultat (sessionsramen
 * och den gamla vyn) och målgången efter gratispasset.
 *
 * Kortet står direkt under nivån och före genomgången, också på telefon.
 * Nivån ritas här som trappan (Trappan.tsx) i stället för mätaren på väggen.
 * Det säljer bara testernas egen del av Premium. Den som har Premium ser
 * inget kort (vyerna ritar det inte, saljkortVariant ger null).
 *
 *   variant gratispass  matrisens Nivåkoll när dagens gratispass får startas
 *                       (samma beslut som passets spärr). Träna är vyns
 *                       kopparknapp; kortets köpknapp är sekundär.
 *   variant nasta       kortet är nästa steg och bär vyns enda kopparknapp.
 *                       Foten på telefon (SaljFot) visar samma erbjudande först
 *                       när kortet rullat ur bild.
 *
 * Mätning med dagens hakar (useNarRitad, useIBild): betalvagg_visad när kortet
 * är ritat, betalvagg_i_bild när minst halva kortet är i bild, och
 * paywall_cta_clicked vid tryck. Alla märks kalla 'saljkort' så att de går
 * att skilja från prisraden kortet ersatte, och bär yta, kort_variant,
 * trappsteg, bredd, kampanj och niva_heltal. Mätningen väntar aldrig.
 *
 * Inget hämtas efteråt: nivån, statusen och kampanjen finns i resultatets
 * data och i kampanjkontexten från servern. Trappan har fast viewBox per läge.
 */

import '@/components/kampanj/kampanj.css'
import './saljkort.css'
import { useEffect, useId, useRef, type ReactNode } from 'react'
import { SESSION } from '../copy'
import { capture, type BetalvaggExponering, type BetalvaggPlats } from '@/lib/analytics/events'
import { useIBild, useNarRitad } from '@/hooks/useBetalvaggSynlig'
import { useKampanjPris } from '@/components/kampanj/KampanjPrisKontext'
import { KampanjPris } from '@/components/kampanj/KampanjMarke'
import { premiumKnapp, premiumPrisrad, type KampanjVisning } from '@/lib/kampanj/kampanj'
import { kopstegHref } from '@/lib/onboarding/steps'
import { kopKnapp, SALD_PLAN } from '@/lib/plans/plans'
import { KNAPP_PRIMAR, KNAPP_SEKUNDAR } from '@/components/shell/knappar'
import { IkonPil, nivaText } from '../resultat/delar'
import { avrundaNiva, regelord, SALJKORT, saljkortVariant, trappstegFor, type SaljkortLage, type SaljkortVariant } from '@/lib/tester/saljkort'
import { typNamnSmall } from '@/lib/tester/v4/copy'
import type { TestTypId } from '@/lib/tester/v4/typer'
import Trappan from './Trappan'
import Link from 'next/link'

export interface SaljkortProps {
  lage: SaljkortLage
  testKind: string
  /** Testtypens namn i gemener ("figurserier"), ur typNamnSmall. */
  typNamn: string
  variant: SaljkortVariant
  /** Nivån 1 till 10 med decimal (nivakoll, trana_klar). */
  niva?: number | null
  /** trana_klar: nivån före passet. */
  fore?: number | null
  /** Bara matrisen: dagar kvar till provet (status.dagarKvar). */
  dagarKvar?: number | null
  /** nivatest: rätt, antal och om grunden sitter (SITTER_PROCENT). */
  nivatest?: { sitter: boolean; ratt: number; antal: number } | null
  /**
   * Betalväggens plats, densamma som prisraden kortet ersätter: matning
   * (Nivåkollen), testresultat (grundnivåtestet), efter_pass (målgången).
   */
  plats: BetalvaggPlats
  /** Målgången: "Klar för i dag", vart den tysta länken leder. */
  tystHref?: string | null
}

/** Ramens läge i mätningen: nivakoll, nivatest eller trana. */
function matLage(lage: SaljkortLage): string {
  return lage === 'trana_klar' ? 'trana' : lage
}

function bredd(): 'mobil' | 'dator' {
  try {
    return typeof window !== 'undefined' && window.matchMedia?.('(min-width: 1024px)').matches ? 'dator' : 'mobil'
  } catch {
    return 'mobil'
  }
}

/** Egenskaperna kortet och foten mäts med. Räknas när händelsen skjuts (bredden läses då). */
export function saljkortEgenskaper(
  p: Pick<SaljkortProps, 'lage' | 'testKind' | 'variant' | 'niva' | 'dagarKvar' | 'plats'>,
  yta: 'kort' | 'fot',
  kampanj: KampanjVisning | null
): BetalvaggExponering {
  const niva = p.niva ?? null
  return {
    plats: p.plats,
    dagar_kvar: p.dagarKvar ?? null,
    kalla: 'saljkort',
    test_kind: p.testKind,
    lage: matLage(p.lage),
    yta,
    kort_variant: p.variant,
    bredd: bredd(),
    kampanj: kampanj?.nyckel ?? null,
    niva_heltal: niva != null ? Math.floor(avrundaNiva(niva)) : null,
    trappsteg: niva != null ? trappstegFor(niva) : 1,
  }
}

/** Tryck på kortets eller fotens köpknapp. Skjuts före navigeringen; väntar aldrig. */
export function saljkortTryck(e: BetalvaggExponering, sekundar: boolean): void {
  capture('paywall_cta_clicked', {
    variant: 'testniva',
    surface: typeof window === 'undefined' ? '' : window.location.pathname,
    cta: sekundar ? 'secondary' : 'primary',
    plan: SALD_PLAN,
    plats: e.plats,
    kampanj: e.kampanj ?? null,
    test_kind: e.test_kind,
    lage: e.lage,
    kalla: 'saljkort',
    yta: e.yta,
    kort_variant: e.kort_variant,
    trappsteg: e.trappsteg,
    bredd: e.bredd,
  })
}

/** Köpknappens text: lång, och under kampanj den korta under 380 px (kopparknappen bryts aldrig). */
function KnappText({ k }: { k: KampanjVisning | null }) {
  if (!k) return <>{kopKnapp(SALD_PLAN)}</>
  return (
    <>
      <span className="sk-lang">{premiumKnapp(k)}</span>
      <span className="sk-kort-text">{k.copy.kortKnapp}</span>
    </>
  )
}

export function SaljKopKnapp({
  k,
  sekundar,
  egenskaper,
  plats,
  className = '',
}: {
  k: KampanjVisning | null
  sekundar: boolean
  egenskaper: () => BetalvaggExponering
  plats: BetalvaggPlats
  className?: string
}) {
  return (
    <a
      href={kopstegHref(SALD_PLAN, plats)}
      className={`${sekundar ? KNAPP_SEKUNDAR : KNAPP_PRIMAR} ${sekundar ? 'sk-knapp-sek' : 'sk-knapp'} ${className}`}
      data-cta="saljkort-kop"
      onClick={() => saljkortTryck(egenskaper(), sekundar)}
    >
      <KnappText k={k} />
      {sekundar ? null : (
        <span className="sk-pil" aria-hidden="true">
          <IkonPil />
        </span>
      )}
    </a>
  )
}

function Pris({ k }: { k: KampanjVisning | null }) {
  if (k) {
    // Kampanjbiljetten (5.4): kampanjmärkets egna delar med namn, slutdatum
    // och nedräkning. Fulla namnet står mellan plattan och beloppet.
    return (
      <div className={`sk-biljett km-tema-${k.tema}`} data-saljkort-kampanj={k.nyckel}>
        <p className="sk-biljett-namn">{SALJKORT.prisNamn()}</p>
        <KampanjPris k={k} storlek="mellan" />
      </div>
    )
  }
  return (
    <div className="sk-pris" data-saljkort-pris="">
      <p className="sr-only">{premiumPrisrad(null)}</p>
      <div className="sk-pris-in" aria-hidden="true">
        <span className="sk-pris-namn">
          <b>{SALJKORT.prisNamn()}</b>
          <span>{SALJKORT.uppsagning}</span>
        </span>
        <span className="sk-pris-belopp">
          <b>{SALJKORT.belopp()}</b>
          <span>{SALJKORT.period()}</span>
        </span>
      </div>
    </div>
  )
}

function Las() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7.5 10.5V8a4.5 4.5 0 019 0v2.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
      <rect x="5" y="10.5" width="14" height="10" rx="3" fill="currentColor" />
    </svg>
  )
}

export default function Saljkort(p: SaljkortProps) {
  const k = useKampanjPris()
  const id = useId().replace(/:/g, '')
  const ref = useRef<HTMLElement | null>(null)
  const egenskaper = () => saljkortEgenskaper(p, 'kort', k)
  useNarRitad(ref, true, () => capture('betalvagg_visad', egenskaper()))
  useIBild(ref, true, () => capture('betalvagg_i_bild', egenskaper()))

  const niva = p.niva ?? null
  const sekundar = p.variant === 'gratispass'

  let etikett: string
  let rubrik: string
  let brod: string | null
  let bild: ReactNode
  if (p.lage === 'nivatest' && p.nivatest) {
    const t = p.nivatest
    etikett = SALJKORT.nivatest.etikett(p.typNamn)
    rubrik = t.sitter ? SALJKORT.nivatest.rubrikSitter : SALJKORT.nivatest.rubrikInte
    brod = t.sitter ? SALJKORT.nivatest.brodSitter(p.testKind) : SALJKORT.nivatest.brodInte(p.testKind)
    bild = <Trappan lage="nivatest" ratt={t.ratt} antal={t.antal} sitter={t.sitter} regler={regelord(p.testKind)} idPrefix={id} />
  } else {
    const n = niva ?? 1
    etikett = SALJKORT.etikett
    if (p.lage === 'trana_klar') {
      rubrik = SALJKORT.mal.rubrik()
      brod = SALJKORT.mal.brod(nivaText(n))
    } else {
      rubrik = SALJKORT.rubrik(n, p.dagarKvar)
      brod = SALJKORT.brod(n)
    }
    bild = <Trappan lage="niva" niva={n} fore={p.lage === 'trana_klar' ? p.fore ?? null : null} idPrefix={id} />
  }

  const medProv = p.dagarKvar != null && p.dagarKvar > 0
  const under = p.lage === 'nivakoll' && !sekundar ? SALJKORT.underNivakoll : p.lage === 'nivatest' ? SALJKORT.nivatest.under : null

  return (
    <section
      ref={ref}
      className="sk"
      aria-labelledby={`${id}-h`}
      data-saljkort={p.lage}
      data-saljkort-variant={p.variant}
    >
      <div className="sk-vanster">
        <p className="sk-ey">{etikett}</p>
        <div className="sk-bild">{bild}</div>
        <h2 id={`${id}-h`} className="sk-h">
          {rubrik}
        </h2>
        {brod ? <p className={`sk-p${sekundar ? ' sk-p-dator' : ''}`}>{brod}</p> : null}
      </div>
      <div className="sk-hoger">
        {sekundar ? (
          <div className="sk-plan" data-saljkort-plan="">
            <div>
              <i className="gjord" aria-hidden="true" />
              <span>
                <b>{SALJKORT.rad1.titel}</b>
                <span className="s">{SALJKORT.rad1.meta}</span>
              </span>
              <em className="sk-chip sk-chip-gratis">{SALJKORT.rad1.bricka}</em>
            </div>
            <div>
              <i className="sen" aria-hidden="true" />
              <span>
                <b>{SALJKORT.rad2.titel}</b>
                <span className="s">{SALJKORT.rad2.meta(medProv)}</span>
              </span>
              <em className="sk-chip sk-chip-prem">
                <Las />
                {SALJKORT.rad2.bricka()}
              </em>
            </div>
          </div>
        ) : (
          <p className="sk-ingar">
            <b>{SALJKORT.ingarFet()}</b> {SALJKORT.ingarResten}
          </p>
        )}
        <Pris k={k} />
        <SaljKopKnapp k={k} sekundar={sekundar} egenskaper={egenskaper} plats={p.plats} />
        {under ? <p className="sk-not">{under}</p> : null}
        {p.lage === 'trana_klar' && p.tystHref ? (
          <Link href={p.tystHref} className="sk-tyst" data-resultat-tillbaka="">
            {SALJKORT.mal.tyst}
          </Link>
        ) : null}
      </div>
    </section>
  )
}

/**
 * Resultatskärmens saljkort-prop ur kortets props: kortet, läget och foten.
 * null när kortProps är null (kontot har Premium).
 */
export function saljkortRam(kortProps: SaljkortProps | null): { kort: ReactNode; variant: SaljkortVariant; fot: (synlig: boolean) => ReactNode } | null {
  if (!kortProps) return null
  return { kort: <Saljkort {...kortProps} />, variant: kortProps.variant, fot: (synlig) => <SaljFot {...kortProps} synlig={synlig} /> }
}

/**
 * Nivåkollen i de sju typerna utan gratispass (figurserie, deduktiv,
 * verbal, numerisk, talserie, spatial, ordförråd): kortet är alltid nästa steg.
 */
export function nivakollSaljkort(kind: TestTypId, niva: number, betalande: boolean) {
  const variant = saljkortVariant({ lage: 'nivakoll', testKind: kind, betalande })
  return saljkortRam(variant ? { lage: 'nivakoll', testKind: kind, typNamn: typNamnSmall(kind), variant, niva, plats: 'matning' } : null)
}

/**
 * Foten på telefon när kortet är nästa steg (variant nasta): samma erbjudande
 * som kortet, synlig först när kortets överkant har lämnat bilden uppåt, så
 * att två köpknappar aldrig syns samtidigt. Dold fot är inert och
 * aria-hidden. Mäts med yta 'fot' första gången den glider upp.
 */
export function SaljFot({ synlig, ...p }: SaljkortProps & { synlig: boolean }) {
  const k = useKampanjPris()
  const egenskaper = () => saljkortEgenskaper(p, 'fot', k)
  const sagd = useRef(false)
  const senaste = useRef(egenskaper)
  senaste.current = egenskaper
  useEffect(() => {
    if (!synlig || sagd.current) return
    sagd.current = true
    const e = senaste.current()
    capture('betalvagg_visad', e)
    capture('betalvagg_i_bild', e)
  }, [synlig])
  return (
    <div className="res-fot sk-fot" data-synlig={synlig ? '' : undefined} data-saljfot="" aria-hidden={synlig ? undefined : true} inert={!synlig || undefined}>
      <div className="mx-auto flex w-full max-w-[560px] flex-col gap-2.5">
        <p className="m-0 text-[13px] leading-[18px] text-vagg-mjuk">
          <b className="font-semibold text-vagg-ink">{SESSION.resultat.nastaSteg}:</b> {SALJKORT.fot(p.typNamn)}
        </p>
        <SaljKopKnapp k={k} sekundar={false} egenskaper={egenskaper} plats={p.plats} className="!h-14" />
      </div>
    </div>
  )
}
