/**
 * Prenumerationer (skissen 2026-12-29).
 *
 * Först de närmaste 30 dagarna och varför kunder slutar, ur Supabase. Allt ur
 * Stripe (inbetalt, köpen, intäkten per dag, kupongerna) ligger i Suspense
 * med reserverad höjd. Köplistan och diagrammen från den förra sidan ligger
 * kvar längre ner.
 */

import type { Metadata } from 'next';
import { Suspense } from 'react';
import AdminVagg from '@/components/admin/ny/AdminVagg';
import Fallut from '@/components/admin/ny/Fallut';
import InbetaltKort, { InbetaltPlats } from '@/components/admin/pren/InbetaltKort';
import KalenderRad from '@/components/admin/pren/KalenderRad';
import NyaUppsagda from '@/components/admin/pren/NyaUppsagda';
import SkalKort from '@/components/admin/pren/SkalKort';
import SlutarSnart from '@/components/admin/pren/SlutarSnart';
import VeckoLista from '@/components/admin/pren/VeckoLista';
import { Fornyas, Slutar } from '@/components/admin/pren/Markeringar';
import { byggKalender, summeraKalender } from '@/components/admin/pren/kalender';
import Golv from '@/components/rum/Golv';
import LyftKort from '@/components/rum/LyftKort';
import Rubrik from '@/components/rum/Rubrik';
import SectionCard from '@/components/admin/SectionCard';
import LoadingSkeleton from '@/components/shell/LoadingSkeleton';
import IntaktDiagram from './components/IntaktDiagram';
import HamtaNu from './components/HamtaNu';
import StripePaneler from './components/StripePaneler';
import { IntaktPerDagSektion, KopSektion } from './components/KopDelar';
import { hamtaIntaktData } from './data';
import { hamtaPrenData } from './pren-data';
import { kronorExakt, byggVattenfall, paketRader } from './format';
import { uppraknat } from './kopFormat';
import { hamtaUndantagCachad } from '@/lib/admin/metrics';
import { undantagText } from '@/lib/admin/undantag';
import { PLANS } from '@/lib/plans/plans';
import { MATSTART, datumKort, kronor, tal, tidKort } from '@/lib/admin/tomt';

export const metadata: Metadata = { title: 'Prenumerationer', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

const ALLT_DAGEN_KR = PLANS.find((p) => p.key === 'all_day')?.amount ?? 49;

/** Dagsrader som lases. Vattenfallet behover mer an 30 dagar bakat. */
const FONSTER_DAGAR = 90;
/** MRR-diagrammet visar de senaste 30. */
const DIAGRAM_DAGAR = 30;

/** Datum MATSTART plus antal dagar, som YYYY-MM-DD. */
function dagEfter(dag: string, dagar: number): string {
  const d = new Date(`${dag}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + dagar);
  return d.toISOString().slice(0, 10);
}

export default async function IntakterPage() {
  const [pren, data, u] = await Promise.all([hamtaPrenData(), hamtaIntaktData(FONSTER_DAGAR), hamtaUndantagCachad()]);
  const { senaste, dagar, idagOfullstandig, provperioder } = data;
  const nuMs = Date.now();
  const kalender = byggKalender(pren.kunder, nuMs);
  const summa = summeraKalender(kalender);

  // Aktiva kunder per paket: rader bara for paket med kunder.
  const paket = paketRader(senaste);
  const medKunder = paket.filter((p) => (p.aktiva ?? 0) > 0);
  const utan = paket.filter((p) => !(p.aktiva ?? 0));

  const vattenfall = byggVattenfall(dagar);
  const vattenfallRad = vattenfall
    ? null
    : `MRR-vattenfallet: ritas från ${datumKort(dagEfter(MATSTART.mrr, 30))}, när det finns 30 dagar sann MRR.`;

  // Diagrammet i stigande ordning, de senaste 30 dagarna.
  const mrrRader = [...dagar]
    .slice(0, DIAGRAM_DAGAR)
    .reverse()
    .map((d) => ({ dag: d.dag, mrr: d.mrr_ore }));

  const stora = [
    { belopp: summa.fornyasKr, text: 'förnyas', klass: 'text-koppar-ljus' },
    { belopp: summa.forsvinnerKr, text: 'försvinner', klass: 'text-vagg-ink' },
  ];

  return (
    <>
      <AdminVagg namn="Prenumerationer">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <Rubrik
            titel="De närmaste 30 dagarna"
            rad={
              <span className="hidden flex-wrap gap-x-6 gap-y-1 text-vagg-ink lg:flex">
                <span className="inline-flex items-center gap-2">
                  <Fornyas className="h-4 w-4" />
                  {summa.styckpris === null ? 'Förnyas' : `Förnyas, ${summa.styckpris} kr styck`}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Slutar className="h-4 w-4" />
                  Slutar
                </span>
              </span>
            }
          />
          <dl className="flex shrink-0 gap-7 lg:gap-9">
            {stora.map((t) => (
              <div key={t.text} className="flex flex-col-reverse">
                <dt className="text-[15px] text-vagg-mjuk">{t.text}</dt>
                <dd className={`font-display text-[32px] font-extrabold leading-[38px] tracking-[-.03em] lg:text-[40px] lg:leading-[46px] ${t.klass}`}>
                  {t.belopp.toLocaleString('sv-SE')} kr
                </dd>
              </div>
            ))}
          </dl>
        </div>
        {summa.utanPris ? (
          <p className="mt-3 text-sm text-vagg-mjuk">
            {summa.utanPris} av användarna har ett pris vi inte känner igen, så de räknas inte i kronor.
          </p>
        ) : null}
        <KalenderRad dagar={kalender} />
      </AdminVagg>

      <Golv lyft>
        <LyftKort label="Kalendern per vecka" className="lg:hidden">
          <VeckoLista dagar={kalender} />
        </LyftKort>

        {pren.fel.length ? (
          <p role="status" className="rounded-2xl border border-fel-kant bg-fel-mjuk px-4 py-3 text-sm text-fel lg:order-1">
            {pren.fel.join(' ')} Ladda om sidan om en stund.
          </p>
        ) : null}

        <SkalKort data={pren.skal} />
        <div className="flex flex-col gap-8 lg:order-2">
          <SlutarSnart dagar={kalender} />

          <div className="grid gap-4 xl:grid-cols-[minmax(0,2fr)_minmax(300px,1fr)]">
            <NyaUppsagda manader={pren.manader} />
            <Suspense fallback={<InbetaltPlats nuMs={nuMs} />}>
              <InbetaltKort nuMs={nuMs} />
            </Suspense>
          </div>

      <Fallut rubrik="Alla köp och intäkter" rad="Varje köp, intäkten per dag, uppsägningar och kuponger">
      <div className="self-end">
        <HamtaNu />
      </div>

      <div id="kop" className="scroll-mt-24">
        <Suspense
          fallback={
            <SectionCard rubrik="Köp, senaste 30 dagarna">
              <LoadingSkeleton variant="text" count={5} label="Hämtar köpen från Stripe" />
            </SectionCard>
          }
        >
          <KopSektion nuMs={nuMs} />
        </Suspense>
      </div>

      {/*
        Aktiva kunder per paket, ur de sex kolumnerna i admin_daily_metrics.
        Per manad ar normaliserad: ett veckopaket ar 52/12 veckor i manaden.
      */}
      <SectionCard rubrik="Betalande användare per paket" naken>
        {medKunder.length ? (
          <ul className="divide-y divide-kant">
            {medKunder.map((p) => (
              <li key={p.nyckel} className="flex items-baseline justify-between gap-3 px-4 py-3">
                <span className="min-w-0 text-sm text-ink-1">
                  {p.namn}
                  <span className="ml-2 text-meta text-ink-3">
                    {p.nyckel === 'all_day'
                      ? data.engangsGiltigTill
                        ? `gäller till ${tidKort(data.engangsGiltigTill)}`
                        : 'engångs'
                      : 'löpande'}
                  </span>
                </span>
                <span className="shrink-0 text-sm tabular-nums text-ink-1">
                  {tal(p.aktiva)} användare
                  <span className="text-ink-3">
                    {', '}
                    {p.nyckel === 'all_day'
                      ? `engångs ${ALLT_DAGEN_KR} kr`
                      : `${kronorExakt(p.mrrOre)} i månaden`}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="px-4 py-3 text-sm text-ink-2">
            {senaste ? `0 betalande användare ${datumKort(senaste.dag)}.` : '0 betalande användare.'}
          </p>
        )}
        {utan.length ? (
          <p className="border-t border-kant px-4 py-3 text-meta text-ink-3">
            Inga betalande användare på {uppraknat(utan.map((p) => p.namn))}.
          </p>
        ) : null}
      </SectionCard>

      <Suspense
        fallback={
          <SectionCard rubrik="Intäkt per dag, 30 dagar">
            <div className="h-[240px] rounded-lg bg-insunken" />
          </SectionCard>
        }
      >
        <IntaktPerDagSektion nuMs={nuMs} />
      </Suspense>

      <SectionCard rubrik="MRR per dag, 30 dagar">
        <IntaktDiagram
          data={mrrRader}
          enhet="ore"
          serier={[{ nyckel: 'mrr', namn: 'MRR', typ: 'linje', roll: 'primar' }]}
          matstart={MATSTART.mrr}
          matstartText={`mäts från ${datumKort(MATSTART.mrr)}`}
          tomText="Ingen MRR sedan mätstart."
        />
        <p className="mt-3 text-meta text-ink-3">
          {senaste ? `${kronor(senaste.mrr_ore)} i månaden ${datumKort(senaste.dag)}${idagOfullstandig ? ', i dag samlas fortfarande in' : ''}. ` : ''}
          Stripe har ingen historisk MRR, så linjen börjar vid mätstart.
        </p>
      </SectionCard>

      {vattenfall ? (
        <SectionCard rubrik="MRR-vattenfall">
          <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div>
              <dt className="text-meta text-ink-3">{datumKort(vattenfall.franDag)}</dt>
              <dd className="mt-1 text-kort tabular-nums text-ink-1">{kronorExakt(vattenfall.fran)}</dd>
            </div>
            <div>
              <dt className="text-meta text-ink-3">Nytt</dt>
              <dd className="mt-1 text-kort tabular-nums text-positiv">
                {vattenfall.nytt > 0 ? '+' : ''}
                {kronorExakt(vattenfall.nytt)}
              </dd>
            </div>
            <div>
              <dt className="text-meta text-ink-3">Churn</dt>
              <dd className="mt-1 text-kort tabular-nums text-fel">{kronorExakt(vattenfall.churn)}</dd>
            </div>
            <div>
              <dt className="text-meta text-ink-3">{datumKort(vattenfall.tillDag)}</dt>
              <dd className="mt-1 text-kort tabular-nums text-ink-1">{kronorExakt(vattenfall.till)}</dd>
            </div>
          </dl>
          <p className="mt-3 text-meta text-ink-3">
            Nytt och churn är antalet prenumerationer i fönstret gånger dagens genomsnittliga
            månadsbelopp.
          </p>
        </SectionCard>
      ) : null}

      {/*
        Uppsagningarna, kupongerna och de misslyckade betalningarna finns bara
        i Stripe. Hojden reserveras av skelettet.
      */}
      <Suspense
        fallback={
          <SectionCard rubrik="Uppsägningar, 30 dagar">
            <LoadingSkeleton variant="text" count={2} label="Hämtar uppsägningar från Stripe" />
          </SectionCard>
        }
      >
        <StripePaneler
          flodetStartat={data.uppsagningsflodetStartat}
          vattenfallRad={vattenfallRad}
        />
      </Suspense>

          <p className="text-meta text-ink-3">
            {provperioder.antal
              ? `${tal(provperioder.antal)} provperioder i appen pågår, den sista till ${datumKort(provperioder.sista)}. `
              : 'Ingen provperiod i appen pågår. '}
            {undantagText(u)}.
          </p>
      </Fallut>
        </div>
      </Golv>
    </>
  );
}
