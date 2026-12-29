/**
 * Tester (skissen 2026-12-29).
 *
 * Överst: hur många dagar folk kommer, frågorna som användare har rapporterat,
 * var de hoppar av, kommande prov och svårighetsgraden. Under dem ligger de
 * tre flikarna Kalibrering, Per testtyp och Rapporter kvar som förut, med
 * flik, filter och sida i adressen. Undantagna konton räknas aldrig.
 *
 * /admin/fragor?rapport=<id> öppnar en enda rapport. Mejlet till ägaren
 * länkar dit.
 */

import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import AdminVagg from '@/components/admin/ny/AdminVagg';
import Fallut from '@/components/admin/ny/Fallut';
import PeriodVal from '@/components/admin/ny/PeriodVal';
import Avhopp from '@/components/admin/tester/Avhopp';
import GranskaKort from '@/components/admin/tester/GranskaKort';
import PersonBild from '@/components/admin/tester/PersonBild';
import { ProvKort, SvarighetKort } from '@/components/admin/tester/SidoKort';
import { dagRubrik, frageKo, utfallText } from '@/components/admin/tester/berakning';
import Golv from '@/components/rum/Golv';
import Kort from '@/components/rum/Kort';
import Rubrik from '@/components/rum/Rubrik';
import LoadingSkeleton from '@/components/shell/LoadingSkeleton';
import RapportVy from './RapportVy';
import { VISA_NAMN } from './visaKind';
import SectionCard from '@/components/admin/SectionCard';
import EmptyState from '@/components/shell/EmptyState';
import { Flikrad, Tabell, Td, Th, datum } from '../innehall/Delar';
import { Filterrad, NivaStaplar, PStapel, Sidvisning, StatusOrd, familjText, fragaHref, sekunder } from './Delar';
import { FLIKAR, NIVAER, arFlik, hamtaKalibrering, hamtaOppnaRapporter, hamtaPerTestTyp, hamtaRapporter, hamtaVy, slaIhop, SIDSTORLEK, type FlikNyckel } from './data';
import { TEST_PERIODER, hamtaProv, hamtaTestBruk, type TestPeriod } from './test-data';
import { TEST_KINDS, TEST_KIND_NAMN, arTestKind, register, type Niva } from '@/lib/fragor/register.server';
import { STATUS_ORDNING, STATUS_TEXT, type KalibreringStatus } from '@/lib/kalibrering/flaggor';
import { RAPPORT_COPY, type RapportOrsak } from '@/lib/traning/fragaRapport';

export const metadata: Metadata = { title: 'Tester', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

const BAS = '/admin/fragor';
const NIVA_NAMN: Record<Niva, string> = { grund: 'Grund', avancerad: 'Avancerad', expert: 'Expert' };

interface Sidprops {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

const las = (v: string | string[] | undefined) => (typeof v === 'string' ? v.trim() : '');

export default async function FragorSida({ searchParams }: Sidprops) {
  const sp = await searchParams;
  const rapport = las(sp.rapport);
  if (rapport) return <RapportVy id={rapport} />;

  const flik: FlikNyckel = arFlik(las(sp.flik)) ? (las(sp.flik) as FlikNyckel) : 'kalibrering';
  const sida = Math.max(1, Number.parseInt(las(sp.sida) || '1', 10) || 1);
  const kind = arTestKind(las(sp.testtyp)) ? (las(sp.testtyp) as (typeof TEST_KINDS)[number]) : null;
  const niva = (NIVAER as readonly string[]).includes(las(sp.niva)) ? (las(sp.niva) as Niva) : null;
  const status = (STATUS_ORDNING as readonly string[]).includes(las(sp.status)) ? (las(sp.status) as KalibreringStatus) : null;

  const dagar: TestPeriod = TEST_PERIODER.find((p) => String(p) === las(sp.dagar)) ?? 30;

  const [bruk, oppna, prov] = await Promise.all([hamtaTestBruk(dagar), hamtaOppnaRapporter(), hamtaProv()]);

  return (
    <>
      <AdminVagg namn="Tester">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <Rubrik
            titel={bruk ? dagRubrik(bruk.grupper, dagar) : 'Testerna gick inte att läsa'}
            rad={
              bruk
                ? `Alla som har startat ett test med konto de senaste ${dagar} dagarna`
                : 'Databasen svarade inte. Ladda om sidan om en stund.'
            }
          />
          <PeriodVal val={TEST_PERIODER.map((p) => ({ etikett: `${p} d`, href: `${BAS}?dagar=${p}`, vald: p === dagar }))} />
        </div>
        {bruk?.grupper.personer ? <PersonBild g={bruk.grupper} /> : null}
      </AdminVagg>

      <Golv lyft>
        <GranskaKort fragor={oppna && frageKo(oppna)} typNamn={VISA_NAMN} />

        <div className="grid gap-4 xl:grid-cols-[minmax(0,2fr)_minmax(300px,1fr)]">
          {bruk ? (
            <Avhopp typer={bruk.typer} pagaende={bruk.pagaende} />
          ) : (
            <Kort label="Var folk hoppar av">
              <p className="text-[15px] text-ink-2">Testerna gick inte att läsa, så avhoppen visas inte.</p>
            </Kort>
          )}
          <div className="flex flex-col gap-4">
            <ProvKort prov={prov} />
            <Suspense fallback={<SvarighetKort klara={null} text="Räknar svaren" />}>
              <Svarighet />
            </Suspense>
          </div>
        </div>

        <Fallut
          id="flikar"
          rubrik="Alla frågor"
          rad="Svårighetsgrad per fråga, siffror per testtyp och alla rapporter"
          oppen={['flik', 'sida', 'testtyp', 'niva', 'status'].some((k) => Boolean(las(sp[k])))}
        >
          <Flikrad bas={BAS} aktiv={flik} flikar={FLIKAR} />
          <Suspense key={JSON.stringify([flik, sida, kind, niva, status])} fallback={<LoadingSkeleton variant="text" count={8} label="Hämtar frågorna" />}>
            {flik === 'kalibrering' ? <KalibreringFlik sida={sida} kind={kind} niva={niva} status={status} /> : null}
            {flik === 'testtyp' ? <TestTypFlik /> : null}
            {flik === 'rapporter' ? <RapportFlik sida={sida} /> : null}
          </Suspense>
        </Fallut>
      </Golv>
    </>
  );
}

async function Svarighet() {
  const vy = await hamtaVy();
  if (!vy) return <SvarighetKort klara={null} text="Svaren gick inte att läsa. Ladda om sidan om en stund." />;
  const alla = slaIhop(register(), vy);
  return <SvarighetKort klara={alla.filter((r) => r.status !== 'okalibrerad').length} totalt={alla.length} />;
}

async function KalibreringFlik({
  sida,
  kind,
  niva,
  status,
}: {
  sida: number;
  kind: (typeof TEST_KINDS)[number] | null;
  niva: Niva | null;
  status: KalibreringStatus | null;
}) {
  const lista = await hamtaKalibrering({ kind, niva, status }, sida);
  const params = { flik: 'kalibrering', testtyp: kind ?? undefined, niva: niva ?? undefined, status: status ?? undefined };
  return (
    <div className="space-y-4">
      <Filterrad
        bas={BAS}
        flik="kalibrering"
        falt={[
          { namn: 'testtyp', etikett: 'Testtyp', varde: kind ?? '', val: TEST_KINDS.map((k) => ({ varde: k, etikett: TEST_KIND_NAMN[k] })) },
          { namn: 'niva', etikett: 'Nivå', varde: niva ?? '', val: NIVAER.map((n) => ({ varde: n, etikett: NIVA_NAMN[n] })) },
          { namn: 'status', etikett: 'Status', varde: status ?? '', val: STATUS_ORDNING.map((s) => ({ varde: s, etikett: STATUS_TEXT[s] })) },
        ]}
      />
      <SectionCard rubrik={`Frågor, ${SIDSTORLEK} per sida, flaggade först`} naken>
        {lista.rader.length === 0 ? (
          <EmptyState bare title="Inga frågor matchar filtret." />
        ) : (
          <>
            <Tabell>
              <thead>
                <tr>
                  <Th>Fråga</Th>
                  <Th>Nivå</Th>
                  <Th>Familj</Th>
                  <Th hoger>Svar</Th>
                  <Th>Andel rätt</Th>
                  <Th hoger>Mediantid</Th>
                  <Th>Status</Th>
                </tr>
              </thead>
              <tbody className="divide-y divide-kant">
                {lista.rader.map((r) => (
                  <tr key={`${r.test_kind}:${r.id}`} data-fraga={r.id}>
                    <Td>
                      <Link href={fragaHref(r.test_kind, r.id)} className="break-all underline decoration-kant-stark underline-offset-4 hover:decoration-ink-1">
                        {r.id}
                      </Link>
                      <span className="mt-0.5 block text-meta text-ink-3">{TEST_KIND_NAMN[r.test_kind]}</span>
                    </Td>
                    <Td dampad>{NIVA_NAMN[r.niva]}</Td>
                    <Td dampad>{familjText(r.test_kind, r.familj)}</Td>
                    <Td hoger tal>
                      {r.svar}
                    </Td>
                    <Td>
                      <PStapel pPrior={r.p_prior} p={r.p} />
                    </Td>
                    <Td hoger tal dampad>
                      {sekunder(r.tid_median_s)}
                    </Td>
                    <Td>
                      <StatusOrd status={r.status} />
                    </Td>
                  </tr>
                ))}
              </tbody>
            </Tabell>
            <Sidvisning bas={BAS} params={params} sida={lista.sida} sidor={lista.sidor} />
          </>
        )}
      </SectionCard>
      <p className="text-meta text-ink-3">
        {lista.vyFinns
          ? 'Okalibrerad: under 30 svar eller 20 konton. Stapeln visar uppmätt andel rätt, strecket den antagna. Ägarens konto och testkonton räknas inte.'
          : 'Kalibreringsvyn gick inte att läsa, så alla frågor står som okalibrerade.'}
      </p>
    </div>
  );
}

async function TestTypFlik() {
  const { rader } = await hamtaPerTestTyp();
  const tom = rader.every((r) => r.svar30 === 0 && r.kalibrerade === 0);
  return (
    <SectionCard rubrik="Per testtyp" naken>
      <Tabell>
        <thead>
          <tr>
            <Th>Testtyp</Th>
            <Th hoger>I bank</Th>
            <Th hoger>Kalibrerade</Th>
            <Th hoger>Svar, 7 dagar</Th>
            <Th hoger>Svar, 30 dagar</Th>
            <Th>Andel rätt: grund, avancerad, expert</Th>
          </tr>
        </thead>
        <tbody className="divide-y divide-kant">
          {rader.map((r) => (
            <tr key={r.kind}>
              <Td>{TEST_KIND_NAMN[r.kind]}</Td>
              <Td hoger tal>
                {r.iBank}
              </Td>
              <Td hoger tal>
                {r.kalibrerade}
              </Td>
              <Td hoger tal>
                {r.svar7}
              </Td>
              <Td hoger tal>
                {r.svar30}
              </Td>
              <Td>
                {NIVAER.every((n) => r.medianP[n].p == null) ? (
                  <span className="text-ink-3">Inga svar än.</span>
                ) : (
                  <NivaStaplar varden={NIVAER.map((n) => ({ niva: NIVA_NAMN[n], ...r.medianP[n] }))} />
                )}
              </Td>
            </tr>
          ))}
        </tbody>
      </Tabell>
      {tom ? <p className="border-t border-kant px-4 py-3 text-meta text-ink-3">Inga svar än.</p> : null}
    </SectionCard>
  );
}

async function RapportFlik({ sida }: { sida: number }) {
  const lista = await hamtaRapporter(sida);
  return (
    <SectionCard rubrik="Rapporter, nyast först" naken>
      {lista.rader.length === 0 ? (
        <EmptyState bare title="Inga rapporter än." />
      ) : (
        <>
          <Tabell>
            <thead>
              <tr>
                <Th>Fråga</Th>
                <Th>Testtyp</Th>
                <Th>Orsak</Th>
                <Th>Kommentar</Th>
                <Th>Läge</Th>
                <Th hoger>Datum</Th>
                <Th hoger>Rapporter på frågan</Th>
              </tr>
            </thead>
            <tbody className="divide-y divide-kant">
              {lista.rader.map((r) => (
                <tr key={r.id} data-rapport={r.id}>
                  <Td>
                    <Link href={`${BAS}?rapport=${r.id}`} className="break-all underline decoration-kant-stark underline-offset-4 hover:decoration-ink-1">
                      {r.q_id}
                    </Link>
                  </Td>
                  <Td dampad>{VISA_NAMN[r.test_kind]}</Td>
                  <Td>{RAPPORT_COPY.orsak[r.orsak as RapportOrsak] ?? r.orsak}</Td>
                  <Td dampad>{r.kommentar ?? 'Ingen kommentar'}</Td>
                  <Td dampad>{r.hanterad_at ? utfallText(r.hanterad_utfall) : 'Att granska'}</Td>
                  <Td hoger tal dampad>
                    {datum(r.created_at)}
                  </Td>
                  <Td hoger tal>
                    {r.paFragan}
                  </Td>
                </tr>
              ))}
            </tbody>
          </Tabell>
          <Sidvisning bas={BAS} params={{ flik: 'rapporter' }} sida={lista.sida} sidor={lista.sidor} />
        </>
      )}
    </SectionCard>
  );
}
