/**
 * Översikt (skissen 2026-12-29).
 *
 * Först pengarna: vad som kommer in varje månad, vad som är uppsagt och när
 * det försvinner. Sedan det som behöver en åtgärd, kunderna som slutar,
 * gårdagen och vägen från besök till köp.
 *
 * Serverkomponent. Allt utom två saker läses ur Supabase och står i första
 * bilden. Beloppen i prognosen och gårdagens köp kommer ur Stripe och ligger
 * i Suspense-gränser med samma mått som det färdiga innehållet.
 */

import { Suspense } from 'react';
import AdminVagg from '@/components/admin/ny/AdminVagg';
import Golv from '@/components/rum/Golv';
import Kort from '@/components/rum/Kort';
import IntaktVagg, { type IntaktVaggProps } from '@/components/admin/oversikt/IntaktVagg';
import { BehoverKort, SlutarKort } from '@/components/admin/oversikt/Behover';
import { TalKort, TrattKort } from '@/components/admin/oversikt/GarOchTratt';
import { hamtaPrognos, hamtaVyData, type VyData } from '@/app/api/admin/oversikt/vyData';
import {
  PERIODER,
  datumUt,
  flyttaDag,
  garTal,
  kopDag,
  periodFranSok,
  trattVecka,
} from '@/app/api/admin/oversikt/vy';
import { lasKopLiggare } from '@/app/admin/intakter/kopKalla';

export const dynamic = 'force-dynamic';

async function IntaktMedPrognos(p: Omit<IntaktVaggProps, 'prognos'>) {
  return <IntaktVagg {...p} prognos={await hamtaPrognos()} />;
}

/** Gårdagens köp ur Stripe. Förnyelser nämns för sig, de är inga köp. */
async function KopKort({ dag }: { dag: string }) {
  const liggare = await lasKopLiggare();
  if (liggare.fel) return <TalKort ikon="mynt" tal={{ nu: null, da: null }} etikett="köp, Stripe svarade inte" />;
  const nu = kopDag(liggare.rader, dag);
  const da = kopDag(liggare.rader, flyttaDag(dag, -7));
  const belopp = nu.antal ? `köp för ${Math.round(nu.ore / 100).toLocaleString('sv-SE')} kr` : 'köp';
  const fornyat = nu.fornyelser ? ` och ${nu.fornyelser} ${nu.fornyelser === 1 ? 'förnyelse' : 'förnyelser'}` : '';
  return <TalKort ikon="mynt" tal={{ nu: nu.antal, da: da.antal }} etikett={`${belopp}${fornyat}`} />;
}

export default async function AdminOversiktPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const period = periodFranSok((await searchParams).period);

  let d: VyData;
  try {
    d = await hamtaVyData(period.dagar);
  } catch (fel) {
    console.error('[admin/oversikt] sidan kunde inte renderas:', fel);
    return (
      <>
        <AdminVagg namn="Översikt" tat>
          <h1 className="pb-4 pt-3 text-h1 text-vagg-ink">Översikten gick inte att läsa</h1>
        </AdminVagg>
        <Golv>
          <Kort>
            <p className="text-[15px] text-ink-1">Databasen svarade inte. Ladda om sidan om en stund.</p>
          </Kort>
        </Golv>
      </>
    );
  }

  const intakt: Omit<IntaktVaggProps, 'prognos'> = {
    rader: d.rader,
    idag: d.idag,
    dagar: period.dagar,
    perioder: PERIODER.map((p) => ({
      etikett: p.etikett,
      href: `/admin?period=${p.nyckel}`,
      vald: p.nyckel === period.nyckel,
    })),
    uppsagda: { antal: d.slutar.length, sista: d.slutar[d.slutar.length - 1]?.dag ?? null },
  };
  const gar = garTal(d.rader, d.idag);

  return (
    <>
      <AdminVagg namn="Översikt">
        <Suspense fallback={<IntaktVagg {...intakt} prognos={undefined} />}>
          <IntaktMedPrognos {...intakt} />
        </Suspense>
      </AdminVagg>

      <Golv lyft>
        <div className="grid gap-4 lg:grid-cols-2">
          <BehoverKort rader={d.behover} nastaFornyelse={d.nastaFornyelse} saknas={d.saknas} />
          <SlutarKort kunder={d.slutar} idag={d.idag} />
        </div>

        <section aria-labelledby="igar-rubrik">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 pb-3 pt-2">
            <h2 id="igar-rubrik" className="text-kort-t text-ink-1">
              {!gar || gar.arIgar ? 'I går' : `Den ${datumUt(gar.dag)}`}
            </h2>
            {gar ? <p className="text-sm text-ink-2">{gar.jamfor}</p> : null}
          </div>
          {gar ? (
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
              <Suspense fallback={<TalKort ikon="mynt" tal={{ nu: null, da: null }} etikett="köp" laddar />}>
                <KopKort dag={gar.dag} />
              </Suspense>
              <TalKort ikon="kunder" tal={gar.konton} etikett="nya konton" />
              <TalKort ikon="tester" tal={gar.tester} etikett="slutförda tester" />
              <TalKort ikon="oversikt" tal={gar.inne} etikett="konton har varit inne" />
            </div>
          ) : (
            <Kort>
              <p className="text-[15px] text-ink-1">
                Det finns inga siffror per dag än. De hämtas varje natt, och läget står under Drift.
              </p>
            </Kort>
          )}
        </section>

        <TrattKort tratt={trattVecka(d.funnel, d.rader, d.idag)} />
      </Golv>
    </>
  );
}
