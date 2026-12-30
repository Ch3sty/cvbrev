/**
 * Kundkortet: resan på väggen, läget i det lyfta kortet, testerna,
 * händelserna, anteckningarna och köpen.
 *
 * Ritas en gång direkt ur databasen (laddar) och en gång till när Stripe har
 * svarat. Knapparna kommer först då, så att ingen ändrar något innan
 * kundens verkliga läge är känt.
 *
 * Server component.
 */

import Link from 'next/link'
import type { ReactNode } from 'react'
import AdminVagg from '@/components/admin/ny/AdminVagg'
import AdminIkonen, { type IkonNamn } from '@/components/admin/ny/Ikoner'
import KundAvatar, { avatarFarg } from '@/components/admin/ny/KundAvatar'
import Golv from '@/components/rum/Golv'
import Kort from '@/components/rum/Kort'
import LyftKort from '@/components/rum/LyftKort'
import { KNAPP_PRIMAR_SMAL, LANK, LANK_VAGG } from '@/components/shell/knappar'
import { datumKort, kronor } from '@/lib/admin/tomt'
import type { Kundkort } from '@/lib/admin/kunder/kundkort.server'
import {
  byggHandelser,
  byggResan,
  datumLangt,
  kundLage,
  lagesRubrik,
  manaderSomKund,
  provText,
  type Handelse,
  type KundLage,
} from '@/lib/admin/kunder/lage'
import type { StripeKund } from '@/lib/admin/kunder/stripe.server'
import { SKAL, dagarTill, paketNamnForKund, prisKronor } from '@/lib/admin/kunder/urval'
import Anteckningar from './Anteckningar'
import Atgardsknapp, { type Dialogval } from './Atgardsknapp'
import type { DialogKund } from './Dialoger'
import ForsokIgen from './ForsokIgen'
import Inne from './Inne'
import Resan from './Resan'
import TesterPerDag from './TesterPerDag'
import { KNAPP, KortRubrik, Tal } from './delar'

const SYNLIGA = 8
/** Stripe drar kortet så här många gånger innan prenumerationen avslutas. */
const FORSOK = 4

export interface KundVyProps {
  k: Kundkort
  stripe: StripeKund | null
  /** Stripe har inte svarat än. */
  laddar?: boolean
  tillbaka: string
  nu: number
}

export default function KundVy({ k, stripe, laddar, tillbaka, nu }: KundVyProps) {
  const { rad } = k
  const l = kundLage(rad, stripe, nu)
  const namn = rad.namn?.trim() || rad.epost || 'Utan namn'
  const kund: DialogKund = { id: rad.id, namn, epost: rad.epost, avbojt: rad.avbojt, lage: l.lage, slut: l.slut }
  const stripeOk = !laddar && stripe !== null && !stripe.fel
  const paket =
    l.lage === 'gratis'
      ? rad.skapad
        ? `Konto sedan ${datumLangt(rad.skapad)}`
        : 'Gratiskonto'
      : l.lage === 'tidigare'
        ? 'Har betalat tidigare'
        : paketNamnForKund(rad, nu)

  return (
    <>
      <AdminVagg namn="Användare">
        <Link href={tillbaka} className={`${LANK_VAGG} inline-flex min-h-11 items-center`}>
          Tillbaka till listan
        </Link>
        <div className="mt-2 flex items-center gap-4 lg:gap-5">
          <KundAvatar id={rad.id} namn={rad.namn} epost={rad.epost} storlek={76} />
          <div className="min-w-0">
            <h1 className="text-h1 text-vagg-ink [overflow-wrap:anywhere]">{namn}</h1>
            <p className="mt-1 text-[15px] leading-[22px] text-vagg-mjuk [overflow-wrap:anywhere]">
              {rad.namn && rad.epost ? `${rad.epost}, ${paket}` : paket}
            </p>
          </div>
        </div>
        <Resan
          steg={byggResan({ rad, smakprov: k.smakprov, saUpp: k.uppsagningar[0]?.tid ?? null, prov: k.prov }, stripe, l, nu)}
        />
      </AdminVagg>

      <Golv lyft className="pb-10 lg:!gap-5">
        <Laget k={k} l={l} stripe={stripe} stripeOk={stripeOk} laddar={laddar} kund={kund} nu={nu} />

        {!laddar && stripe?.fel ? (
          <div className="flex flex-wrap items-center gap-3 rounded-2xl bg-koppar-mjuk px-5 py-3.5">
            <p role="status" className="min-w-0 flex-1 basis-64 text-sm leading-[21px] text-ink-1">
              Stripe svarar inte just nu. Du kan läsa allt, men inte betala tillbaka eller avsluta.
            </p>
            <ForsokIgen />
          </div>
        ) : null}

        <Inne k={k} nu={nu} />

        <div className="grid gap-4 lg:grid-cols-[minmax(0,9fr)_minmax(0,5fr)] lg:gap-5">
          <TesterPerDag tester={k.tester} nu={nu} />
          <GorNagot kund={kund} l={l} stripeOk={stripeOk} laddar={laddar} />
          <VadSomHant
            handelser={byggHandelser({
              mejl: k.mejl,
              atgarder: k.atgarder,
              tester: k.tester,
              uppsagningar: k.uppsagningar,
              brev: k.brev,
              cv: k.cv,
              inloggad: k.inloggad,
              skapad: rad.skapad,
              betalningar: stripe?.betalningar ?? [],
            })}
          />
          {laddar ? <Vantar className="min-h-64" /> : <Anteckningar id={rad.id} rader={k.anteckningar} />}
        </div>

        <Kop stripe={stripe} laddar={laddar} stripeOk={stripeOk} kund={kund} />

        <div className="flex flex-wrap items-center justify-between gap-3 px-1 pt-2">
          <p className="text-sm leading-[21px] text-ink-2">Kontot raderas för gott, och prenumerationen avslutas i Stripe.</p>
          {laddar ? null : (
            <Atgardsknapp
              kund={kund}
              val={{ typ: 'radera', tillbaka }}
              className="inline-flex h-11 items-center rounded-xl bg-fel-mjuk px-4 text-sm font-semibold text-fel"
            >
              Radera konto
            </Atgardsknapp>
          )}
        </div>
      </Golv>
    </>
  )
}

function Vantar({ className }: { className?: string }) {
  return (
    <div role="status" className={`animate-pulse rounded-2xl border border-kant bg-papper p-6 motion-reduce:animate-none ${className ?? ''}`}>
      <span className="sr-only">Läser från Stripe</span>
      <span className="block h-6 w-40 rounded-lg bg-papper-2" />
      <span className="mt-4 block h-11 rounded-xl bg-papper-2" />
    </div>
  )
}

/** Dagarna som är kvar, i en ring som töms. */
function Ring({ id, dagar, andel }: { id: string; dagar: number; andel: number }) {
  const omkrets = 2 * Math.PI * 42
  return (
    <svg viewBox="0 0 90 90" width={90} height={90} aria-hidden="true" className="shrink-0">
      <circle cx="45" cy="45" r="42" fill="none" strokeWidth="5" className="stroke-kant" />
      {andel > 0 ? (
        <circle
          cx="45"
          cy="45"
          r="42"
          fill="none"
          stroke="var(--koppar)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={`${(omkrets * Math.min(1, andel)).toFixed(1)} ${omkrets.toFixed(1)}`}
          transform="rotate(-90 45 45)"
        />
      ) : null}
      <circle cx="45" cy="45" r="33" fill={avatarFarg(id)} />
      <text x="45" y="52.5" textAnchor="middle" fill="#fff" fontSize="22" fontWeight="700" className="font-display">
        {dagar}
      </text>
    </svg>
  )
}

function Laget({
  k,
  l,
  stripe,
  stripeOk,
  laddar,
  kund,
  nu,
}: {
  k: Kundkort
  l: KundLage
  stripe: StripeKund | null
  stripeOk: boolean
  laddar?: boolean
  kund: DialogKund
  nu: number
}) {
  const { rad } = k
  const skal = k.uppsagningar[0] ? (SKAL[k.uppsagningar[0].skal] ?? null) : null
  const rubrik = lagesRubrik(l, skal, nu)
  const prov = provText(rad.provdatum, k.prov, l, nu)
  const pris = prisKronor(rad, nu)
  const tester = <Tal tal={k.tester.length} ord={k.tester.length === 1 ? 'test' : 'tester'} />
  const kvar = l.slut ? Math.max(0, dagarTill(l.slut, nu)) : null
  const start = stripe?.pren?.start ?? rad.kundSedan
  const vantar = <Tal tal={<span className="inline-block h-6 w-14 animate-pulse rounded-lg bg-papper-2 align-middle motion-reduce:animate-none" />} ord="hämtas" />
  const okant = <Tal tal="Okänt" ord="Stripe svarar inte" />
  /** Tal som bara Stripe kan ge. */
  const urStripe = (nod: ReactNode) => (laddar ? vantar : stripeOk ? nod : okant)
  const manader = (till: string | null) => {
    const n = manaderSomKund(start, till, nu)
    return n === null ? null : <Tal tal={n} ord={n === 1 ? 'månad som betalande' : 'månader som betalande'} />
  }

  let tal: ReactNode = null
  if (l.lage === 'betalar') {
    tal = (
      <>
        {tester}
        {pris !== null ? <Tal tal={`${pris} kr`} ord="nästa betalning" /> : null}
        {manader(null)}
      </>
    )
  } else if (l.lage === 'tidigare') {
    const summa = (stripe?.betalningar ?? []).reduce((a, b) => a + b.belopp - b.aterbetalt, 0)
    tal = (
      <>
        {tester}
        {urStripe(<Tal tal={kronor(summa)} ord="betalat totalt" />)}
        {manader(l.slut)}
      </>
    )
  } else if (l.lage === 'misslyckad') {
    const o = stripe?.obetald
    tal = urStripe(
      o ? (
        <>
          <Tal tal={o.forsok} ord={o.forsok <= FORSOK ? `försök av ${FORSOK}` : 'försök'} />
          <Tal tal={kronor(o.belopp)} ord="obetalt" />
          <Tal tal={o.nasta ? datumKort(o.nasta) : 'Inget'} ord="nästa försök" />
        </>
      ) : (
        tester
      )
    )
  } else if (l.lage === 'dagspass' || l.lage === 'bonus') {
    tal = (
      <>
        {tester}
        {kvar !== null ? <Tal tal={kvar} ord={kvar === 1 ? 'dag kvar' : 'dagar kvar'} /> : null}
        <Tal tal={rad.cv} ord="CV" />
      </>
    )
  } else if (l.lage === 'gratis') {
    tal = (
      <>
        {tester}
        <Tal tal={rad.cv} ord="CV" />
        <Tal tal={k.prisbesok} ord={k.prisbesok === 1 ? 'gång på prissidan' : 'gånger på prissidan'} />
      </>
    )
  }

  const knapp = (val: Dialogval, text: string, primar?: boolean) => (
    <Atgardsknapp kund={kund} val={val} className={primar ? KNAPP_PRIMAR_SMAL : KNAPP.replace('h-11', 'h-12')}>
      {text}
    </Atgardsknapp>
  )
  const betallank = l.lage === 'misslyckad' && stripeOk && Boolean(stripe?.obetald)
  let andra: ReactNode = null
  if (l.lage === 'uppsagd') andra = stripeOk ? knapp({ typ: 'angra', pris }, 'Användaren ångrar sig') : null
  else if (l.lage === 'betalar') andra = stripeOk ? knapp({ typ: 'avsluta' }, 'Avsluta åt användaren') : null
  else if (l.lage === 'tidigare') {
    andra = (
      <a href="#kop" className={KNAPP.replace('h-11', 'h-12')}>
        Öppna kvitton
      </a>
    )
  } else andra = knapp({ typ: 'dagar' }, 'Ge fler dagar')

  const period = stripe?.pren?.periodStart && l.slut ? (Date.parse(l.slut) - Date.parse(stripe.pren.periodStart)) / 86_400_000 : 30

  return (
    <LyftKort label="Läget nu" className="lg:p-7">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
        <div className="flex min-w-0 flex-1 items-center gap-4 lg:gap-6">
          {l.lage === 'uppsagd' && kvar !== null ? <Ring id={rad.id} dagar={kvar} andel={kvar / Math.max(1, period)} /> : null}
          <div className="min-w-0 flex-1">
            <h2 className="font-display text-tal-tre text-ink-1">{rubrik}</h2>
            {prov ? <p className="mt-1.5 text-sm leading-[21px] text-ink-2">{prov}</p> : null}
            {tal ? <div className="mt-4 grid max-w-xl grid-cols-3 gap-4">{tal}</div> : null}
          </div>
        </div>
        {laddar ? (
          <div aria-hidden="true" className="h-12 w-full animate-pulse rounded-xl bg-papper-2 motion-reduce:animate-none lg:w-64" />
        ) : (
          <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row-reverse sm:justify-end">
            {betallank ? knapp({ typ: 'betalningslank' }, 'Mejla betalningslänk', true) : knapp({ typ: 'mejl' }, 'Skicka mejl', true)}
            {andra}
          </div>
        )}
      </div>
    </LyftKort>
  )
}

function GorNagot({ kund, l, stripeOk, laddar }: { kund: DialogKund; l: KundLage; stripeOk: boolean; laddar?: boolean }) {
  if (laddar) return <Vantar />
  const rutor: { typ: 'mejl' | 'dagar' | 'losenord' | 'uppgifter'; ikon: IkonNamn; text: string }[] = [
    { typ: 'mejl', ikon: 'mejl', text: 'Skicka mejl' },
    { typ: 'dagar', ikon: 'plus', text: 'Ge fler dagar' },
    { typ: 'losenord', ikon: 'las', text: 'Skicka ny lösenordslänk' },
    { typ: 'uppgifter', ikon: 'ner', text: 'Hämta uppgifter' },
  ]
  const kanAvslutas = stripeOk && (l.lage === 'uppsagd' || l.lage === 'misslyckad' || l.lage === 'dagspass')
  return (
    <Kort className="lg:p-6">
      <KortRubrik>Gör något</KortRubrik>
      <div className="mt-4 grid grid-cols-2 gap-2.5">
        {rutor.map((r) => (
          <Atgardsknapp
            key={r.typ}
            kund={kund}
            val={{ typ: r.typ }}
            className="flex min-h-[92px] flex-col items-start justify-between gap-3 rounded-xl bg-papper-2 p-4 text-left text-sm font-semibold leading-5 text-ink-1 transition-colors hover:bg-ton"
          >
            <AdminIkonen namn={r.ikon} size={24} className="text-rum" />
            {r.text}
          </Atgardsknapp>
        ))}
      </div>
      {kanAvslutas ? (
        <Atgardsknapp kund={kund} val={{ typ: 'avsluta' }} className={`${LANK} mt-3 inline-flex min-h-11 items-center`}>
          Avsluta Premium nu
        </Atgardsknapp>
      ) : null}
    </Kort>
  )
}

function HandelseRad({ h }: { h: Handelse }) {
  return (
    <li className="flex items-center gap-4 border-b border-kant py-4 last:border-b-0">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ton text-ton-ink">
        <AdminIkonen namn={h.ikon} size={22} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-display text-[17px] font-bold leading-[22px] text-ink-1 [overflow-wrap:anywhere]">{h.rubrik}</span>
        {h.detalj ? <span className="block text-sm leading-5 text-ink-2 [overflow-wrap:anywhere]">{h.detalj}</span> : null}
      </span>
      <time dateTime={h.tid} className="shrink-0 text-sm text-ink-2">
        {datumKort(h.tid)}
      </time>
    </li>
  )
}

function VadSomHant({ handelser }: { handelser: Handelse[] }) {
  const resten = handelser.slice(SYNLIGA)
  return (
    <Kort className="lg:p-6">
      <KortRubrik>Vad som har hänt</KortRubrik>
      {handelser.length ? (
        <ul className="mt-1">
          {handelser.slice(0, SYNLIGA).map((h) => (
            <HandelseRad key={h.id} h={h} />
          ))}
        </ul>
      ) : (
        <p className="mt-3 text-sm text-ink-2">Inget har hänt på kontot än.</p>
      )}
      {resten.length ? (
        <details className="border-t border-kant">
          <summary className={`${LANK} flex min-h-12 cursor-pointer list-none items-center [&::-webkit-details-marker]:hidden`}>
            {resten.length === 1 ? 'Visa en till' : `Visa ${resten.length} till`}
          </summary>
          <ul>
            {resten.map((h) => (
              <HandelseRad key={h.id} h={h} />
            ))}
          </ul>
        </details>
      ) : null}
    </Kort>
  )
}

function Kop({ stripe, laddar, stripeOk, kund }: { stripe: StripeKund | null; laddar?: boolean; stripeOk: boolean; kund: DialogKund }) {
  if (laddar) return <Vantar />
  const kop = stripe?.betalningar ?? []
  return (
    <section id="kop" aria-label="Köp och kvitton" className="scroll-mt-6 rounded-2xl border border-kant bg-papper p-4 lg:p-6">
      <KortRubrik>Köp och kvitton</KortRubrik>
      {kop.length === 0 ? (
        <p className="mt-3 text-sm text-ink-2">{stripeOk ? 'Inga köp än.' : 'Köpen visas när Stripe svarar igen.'}</p>
      ) : (
        <ul className="mt-3 border-t border-kant">
          {kop.map((b) => {
            const kvar = b.belopp - b.aterbetalt
            return (
              <li key={b.id} className="flex flex-wrap items-center gap-x-4 gap-y-3 border-b border-kant py-3.5 last:border-b-0 last:pb-0">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ton text-ton-ink">
                  <AdminIkonen namn="mynt" size={22} />
                </span>
                <span className="min-w-0 flex-1 basis-40">
                  <span className="block font-display text-[17px] font-bold leading-[22px] text-ink-1">{b.paketNamn}</span>
                  <span className="block text-sm leading-5 text-ink-2">
                    {[datumLangt(b.tid), b.betalsatt?.toLowerCase()].filter(Boolean).join(', ')}
                  </span>
                  {b.aterbetalt > 0 ? (
                    <span className="block text-sm font-semibold leading-5 text-koppar-ink">
                      {kvar > 0 ? `${kronor(b.aterbetalt)} är återbetalt` : 'Allt är återbetalt'}
                    </span>
                  ) : null}
                  {b.tvist ? <span className="block text-sm font-semibold leading-5 text-fel">Köpet är bestritt hos banken. Hantera det i Stripe.</span> : null}
                </span>
                <span className="font-display text-tal-tre text-ink-1">{kronor(b.belopp)}</span>
                <span className="flex gap-2.5 max-sm:w-full max-sm:[&>*]:flex-1">
                  {b.kvitto ? (
                    <a href={b.kvitto} target="_blank" rel="noreferrer" className={KNAPP}>
                      Öppna kvitto
                    </a>
                  ) : null}
                  {kvar > 0 && !b.tvist ? (
                    <Atgardsknapp kund={kund} val={{ typ: 'aterbetala', kop: b }} className={KNAPP}>
                      Betala tillbaka
                    </Atgardsknapp>
                  ) : null}
                </span>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
