/**
 * Trafik (skissen 2026-12-29): från källa till konto till kund, sidorna där
 * kunderna började och klicken från Google.
 *
 * Källorna läses ur profiles (kall-data.ts) med perioden i adressen. Allt från
 * Google ligger i Suspense: tabellen har tusentals rader. Sidan frågar aldrig
 * Search Console själv. Korten, diagrammen och tabellerna från den förra
 * sidan ligger kvar längre ner.
 */

import type { Metadata } from 'next';
import { Suspense } from 'react';
import MetricCard from '@/components/admin/MetricCard';
import SectionCard from '@/components/admin/SectionCard';
import AdminVagg from '@/components/admin/ny/AdminVagg';
import Fallut from '@/components/admin/ny/Fallut';
import PeriodVal from '@/components/admin/ny/PeriodVal';
import FlodesBild from '@/components/admin/trafik/FlodesBild';
import KallStaplar from '@/components/admin/trafik/KallStaplar';
import KlickKurva from '@/components/admin/trafik/KlickKurva';
import SidorKort from '@/components/admin/trafik/SidorKort';
import { kallRubrik, klickSnitt } from '@/components/admin/trafik/kallor';
import Golv from '@/components/rum/Golv';
import Kort from '@/components/rum/Kort';
import LyftKort from '@/components/rum/LyftKort';
import Rubrik from '@/components/rum/Rubrik';
import { gscEfter } from '@/lib/admin/tomt';
import { dagarMellan } from '@/lib/traning/datum';
import { talOrd } from '@/components/admin/pren/ord';
import { hamtaTrafik, JAMFOR_DAGAR, PERIOD_DAGAR, TOPP_ANTAL } from './data';
import { hamtaKallor, KALL_PERIODER, type KallPeriod } from './kall-data';
import TrafikTabell from './TrafikTabell';
import { KlickDiagram, PositionsDiagram, VisningsDiagram } from './TrafikDiagram';
import { antal, forandring, position, procent } from './format';
import { efterslapFran, fyllTillIdag, idagSverige, intervall, klickText } from './berakning';

export const metadata: Metadata = {
  title: 'Trafik',
  robots: { index: false, follow: false },
};

export const dynamic = 'force-dynamic';

/** Kurvan visar 60 dagar och behöver sex till för det första snittet. */
const KURVA_DAGAR = 60;

function procentDelta(delta: number | null): string | undefined {
  return delta === null ? undefined : `${Math.abs(Math.round(delta * 100))} %`;
}

interface Sidprops {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function TrafikPage({ searchParams }: Sidprops) {
  const sp = await searchParams;
  const dagar: KallPeriod = KALL_PERIODER.find((p) => String(p) === sp.dagar) ?? 60;
  const data = await hamtaKallor(dagar);

  return (
    <>
      <AdminVagg namn="Trafik">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <Rubrik
            titel={data ? kallRubrik(data, dagar) : 'Källorna gick inte att läsa'}
            rad={
              data
                ? `${antal(data.konton)} nya konton på ${dagar} dagar. ${antal(data.kunder)} har köpt, och ${antal(data.betalar)} av dem betalar i dag. Raderade konton räknas inte.`
                : 'Databasen svarade inte. Ladda om sidan om en stund.'
            }
          />
          <PeriodVal
            val={KALL_PERIODER.map((p) => ({ etikett: `${p} d`, href: `/admin/trafik?dagar=${p}`, vald: p === dagar }))}
          />
        </div>
        {data?.konton ? <FlodesBild data={data} /> : null}
      </AdminVagg>

      <Golv lyft={Boolean(data)}>
        {data ? (
          <>
            <LyftKort label="Källor" titel="Källor" className="lg:hidden">
              {data.kallor.length ? <KallStaplar kallor={data.kallor} /> : <p className="mt-2 text-sm text-ink-2">Inga nya konton i perioden.</p>}
            </LyftKort>
            <SidorKort data={data} />
          </>
        ) : null}
        <Suspense
          fallback={
            <Kort label="Klick från Google" className="min-h-[300px] lg:p-6">
              <h2 className="text-kort-t text-ink-1">Klick från Google</h2>
              <p className="mt-2 text-sm text-ink-2" role="status">Hämtar siffrorna</p>
            </Kort>
          }
        >
          <GoogleDel />
        </Suspense>
      </Golv>
    </>
  );
}

async function GoogleDel() {
  const data = await hamtaTrafik(KURVA_DAGAR + 6);
  const idag = idagSverige();
  const helSerie = fyllTillIdag(data.serie, idag);
  const punkter = klickSnitt(helSerie, KURVA_DAGAR);
  const efter = data.senastMedData ? dagarMellan(data.senastMedData, idag) : null;

  // Serien fylls fram till i dag, sa att dagarna Google inte levererat far en
  // plats pa x-axeln och kan ritas som zonen "Google ligger efter".
  const serie = helSerie.slice(-30);
  const zonFran = efterslapFran(serie, data.senastMedData);
  const senasteKlick =
    serie.find((r) => r.dag === data.senastMedData)?.klick ?? null;

  const j = data.jamforelse;
  const kanJamfora = j.antalNu === JAMFOR_DAGAR && j.antalFore === JAMFOR_DAGAR;
  const nu = j.period;
  const fore = j.foregaende;

  const klickDelta = kanJamfora ? forandring(nu.klick, fore.klick) : null;
  const visningsDelta = kanJamfora ? forandring(nu.visningar, fore.visningar) : null;
  const ctrDelta =
    kanJamfora && nu.ctr !== null && fore.ctr !== null ? forandring(nu.ctr, fore.ctr) : null;

  // Position: hogre tal ar samre placering. MetricCard far inverterad, sa
  // ett stigande tal blir rott utan att tecknet vands.
  const positionsDelta =
    kanJamfora && nu.position !== null && fore.position !== null
      ? nu.position - fore.position
      : null;

  const jamforelse = kanJamfora
    ? `${intervall(j.granser.start, j.granser.slut)} mot ${intervall(
        j.granser.foreStart,
        j.granser.foreSlut
      )}`
    : j.antalNu
      ? `${j.antalNu + j.antalFore} dagar med data, jämförelsen kräver ${JAMFOR_DAGAR * 2}`
      : 'Google har inte levererat någon dag än';

  // Ingen visning betyder ingen CTR och ingen placering. Det star som text,
  // aldrig som streck.
  const ctrVarde = nu.ctr === null ? '0 %' : procent(nu.ctr);
  const positionVarde = nu.position === null ? 'ingen visning' : position(nu.position);

  return (
    <div className="flex flex-col gap-6">
      <Kort label="Klick från Google" className="lg:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h2 className="text-kort-t text-ink-1">Klick från Google</h2>
          <p className="text-sm text-ink-2">
            Snitt över sju dagar.{' '}
            {efter === null
              ? 'Google har inte levererat någon dag än.'
              : efter === 0
                ? 'Siffrorna är från i dag.'
                : `Google ligger ${talOrd(efter)} ${efter === 1 ? 'dag' : 'dagar'} efter.`}
          </p>
        </div>
        <KlickKurva punkter={punkter} />
      </Kort>

      <Fallut rubrik="Alla siffror från Google" rad="Klick, visningar, placeringar, sidor och sökord">
        <p className="max-w-[70ch] text-sm leading-[21px] text-ink-2">
          {`Korten jämför de ${JAMFOR_DAGAR} senaste dagarna med data mot de ${JAMFOR_DAGAR} före, tabellerna ${PERIOD_DAGAR} dagar mot de ${PERIOD_DAGAR} innan.`}
        </p>

      {/* Fordrojningen star forst. Utan den ser de tomma dagarna langst till
          hoger i diagrammen ut som att trafiken dog i forrgar. */}
      <div className="rounded-xl border border-kant bg-insunken px-4 py-3">
        <p className="text-sm text-ink-2">
          {gscEfter(data.senastMedData, senasteKlick, idag)} Jämförelserna räknas
          bakåt därifrån, inte från i dag.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          etikett={`Klick, ${JAMFOR_DAGAR} dagar`}
          varde={antal(nu.klick)}
          delta={klickDelta}
          deltaText={procentDelta(klickDelta)}
          jamforelse={jamforelse}
        />
        <MetricCard
          etikett={`Visningar, ${JAMFOR_DAGAR} dagar`}
          varde={antal(nu.visningar)}
          delta={visningsDelta}
          deltaText={procentDelta(visningsDelta)}
          jamforelse={jamforelse}
        />
        <MetricCard
          etikett="CTR"
          varde={ctrVarde}
          delta={ctrDelta}
          deltaText={procentDelta(ctrDelta)}
          jamforelse={jamforelse}
        />
        <MetricCard
          etikett="Snittposition"
          varde={positionVarde}
          delta={positionsDelta}
          inverterad
          deltaText={
            positionsDelta === null
              ? undefined
              : `${(Math.abs(Math.round(positionsDelta * 10) / 10)).toLocaleString('sv-SE', {
                  minimumFractionDigits: 1,
                  maximumFractionDigits: 1,
                })} steg`
          }
          jamforelse={jamforelse}
        />
      </div>

      {/* Tva diagram, inte ett med tva y-axlar. 8 klick och 927 visningar i
          samma ruta gor klicklinjen till en rak nolla. */}
      <SectionCard rubrik="Klick per dag">
        <KlickDiagram serie={serie} efterslapFran={zonFran} />
        <p className="mt-3 text-sm leading-[22px] text-ink-2">
          {klickText(serie, data.senastMedData)}
        </p>
      </SectionCard>

      <SectionCard rubrik="Visningar per dag">
        <VisningsDiagram serie={serie} efterslapFran={zonFran} />
      </SectionCard>

      <SectionCard rubrik="Snittposition per dag">
        <PositionsDiagram serie={serie} efterslapFran={zonFran} />
        <p className="mt-3 text-meta text-ink-3">
          Skalan är vänd: uppåt betyder bättre placering.
        </p>
      </SectionCard>

      <SectionCard rubrik={`Sidor som tappar (${data.tappare.length})`} naken>
        <TrafikTabell
          rader={data.tappare}
          sort="page"
          visaPositionsdelta
          tomText="Ingen sida har tappat mer än tre positioner eller trettio procent av klicken."
        />
      </SectionCard>

      <SectionCard rubrik={`Toppsidor (${Math.min(data.toppsidor.length, TOPP_ANTAL)})`} naken>
        <TrafikTabell
          rader={data.toppsidor}
          sort="page"
          tomText="Inga sidor med visningar i perioden."
        />
      </SectionCard>

      <SectionCard rubrik={`Toppord (${Math.min(data.toppord.length, TOPP_ANTAL)})`} naken>
        <TrafikTabell
          rader={data.toppord}
          sort="query"
          tomText="Inga sökord med visningar i perioden."
        />
      </SectionCard>
      </Fallut>
    </div>
  );
}
