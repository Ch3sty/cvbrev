/**
 * Drift (skissen 2026-12-29).
 *
 * Överst felen per dag, sedan om siffrorna är uppdaterade och vad som har
 * ändrats i adminen. Detaljerna från den förra driftsidan ligger under: fel
 * per plats, hängande analyser, AI-kostnad, mejl i kö, insamlingen och det
 * som inte mäts.
 *
 * Serverkomponent. Allt läses ur Supabase, inget externt anrop. Detaljerna
 * är cachade fem minuter, felen och loggen läses färska.
 */

import type { ReactNode } from 'react';
import AdminVagg from '@/components/admin/ny/AdminVagg';
import Fallut from '@/components/admin/ny/Fallut';
import PeriodVal from '@/components/admin/ny/PeriodVal';
import Golv from '@/components/rum/Golv';
import LyftKort from '@/components/rum/LyftKort';
import Felremsa from '@/components/admin/drift/Felremsa';
import Statusrutor from '@/components/admin/drift/Statusrutor';
import Atgardslista from '@/components/admin/drift/Atgardslista';
import Sektion from '@/components/admin/drift/Sektion';
import { svenskDag } from '@/app/api/admin/oversikt/sedanIgar';
import { hamtaDriftData, HANGANDE_MINUTER, type DriftData } from './data';
import { hamtaFel, hamtaLogg } from './periodData';
import {
  PERIODER,
  felPerDag,
  felPerPlats,
  felRubrik,
  periodFranSok,
  statusRubrik,
  statusrutor,
} from './period';
import { kopText } from './status';
import { MATSTART, tidKort } from '@/lib/admin/tomt';

export const dynamic = 'force-dynamic';

/** Så många åtgärder visas. Filen innehåller fler. */
const LOGGRADER = 20;

const tal = (n: number) => n.toLocaleString('sv-SE');

const kronor = (n: number) =>
  `${n.toLocaleString('sv-SE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} kr`;

/** "22 sep kl. 19.48" i svensk tid, oavsett serverns tidszon. */
const tid = (iso: string | null) => (iso ? tidKort(iso) : 'aldrig');

/** Över två dygn skrivs tiden i dygn: 451 405 minuter säger ingenting. */
function varaktighet(minuter: number): string {
  if (minuter < 90) return `${tal(minuter)} min`;
  const timmar = Math.floor(minuter / 60);
  if (timmar < 48) return `${tal(timmar)} timmar`;
  return `${tal(Math.floor(timmar / 24))} dygn`;
}

/** Det som står still just nu. Källorna och felen har sina egna platser. */
function star(d: DriftData): string[] {
  const ut: string[] = [];
  if (d.hangande.length) {
    ut.push(
      `${d.hangande.length} ${d.hangande.length === 1 ? 'CV-analys hänger' : 'CV-analyser hänger'}, den äldsta i ${varaktighet(d.hangande[0].minuter)}.`
    );
  }
  if (d.misslyckadeJobb) {
    ut.push(
      `${tal(d.misslyckadeJobb)} ${d.misslyckadeJobb === 1 ? 'CV-analys' : 'CV-analyser'} misslyckades det senaste dygnet.`
    );
  }
  if (d.mejlKo.length) ut.push(`${tal(d.mejlKo.length)} mejl i kön har misslyckats minst en gång.`);
  return ut;
}

const TH = 'px-4 py-3 font-medium lg:px-6';
const TD = 'px-4 py-3 lg:px-6';

function Tom({ children }: { children: ReactNode }) {
  return <p className="px-4 py-4 text-sm text-ink-2 lg:px-6">{children}</p>;
}

function Tabell({ huvud, children }: { huvud: Array<[string, boolean?]>; children: ReactNode }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[560px] text-sm">
        <thead>
          <tr className="border-b border-kant text-left text-ink-3">
            {huvud.map(([h, hoger]) => (
              <th key={h} scope="col" className={`${TH} ${hoger ? 'text-right' : ''}`}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-kant">{children}</tbody>
      </table>
    </div>
  );
}

function Uppgift({ namn, varde, not }: { namn: string; varde?: ReactNode; not?: ReactNode }) {
  return (
    <li className="px-4 py-3 lg:px-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <span className="text-sm font-medium text-ink-1">{namn}</span>
        {varde !== undefined ? <span className="text-sm text-ink-1">{varde}</span> : null}
      </div>
      {not ? <p className="mt-1 max-w-[80ch] text-sm leading-5 text-ink-2">{not}</p> : null}
    </li>
  );
}

const DELSTEG: Record<string, string> = {
  Stripe: 'Stripe',
  GSC: 'Google',
  PostHog: 'Besök',
  Supabase: 'Konton och tester',
};

export default async function AdminDriftPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const dagar = periodFranSok((await searchParams).period);
  const [d, fel, logg] = await Promise.all([hamtaDriftData(), hamtaFel(dagar), hamtaLogg(LOGGRADER)]);

  const idag = svenskDag(Date.now());
  const perDag = felPerDag(fel ?? [], idag, dagar);
  const antal = perDag.reduce((s, x) => s + x.antal, 0);
  const plats = felPerPlats((fel ?? []).filter((f) => svenskDag(f.tid) >= perDag[0].dag));
  const rutor = statusrutor(d.delsteg, d.cron.senasteInsamling, idag);
  const stillastaende = star(d);

  return (
    <>
      <AdminVagg namn="Drift">
        <div className="flex flex-col gap-4 pt-3 lg:flex-row lg:items-end lg:justify-between">
          <h1 className="text-h1 text-vagg-ink">{fel ? felRubrik(antal, dagar) : 'Felloggen gick inte att läsa'}</h1>
          <PeriodVal
            val={PERIODER.map((p) => ({ etikett: `${p} d`, href: `/admin/drift?period=${p}`, vald: p === dagar }))}
          />
        </div>
        <div className="pb-4 pt-5">
          {fel ? (
            <Felremsa dagar={perDag} />
          ) : (
            <p className="flex h-[128px] items-center text-sm text-vagg-mjuk">
              Databasen svarade inte. Ladda om sidan om en stund.
            </p>
          )}
        </div>
      </AdminVagg>

      <Golv lyft>
        <LyftKort
          label="Siffrornas läge"
          titel={statusRubrik(rutor, d.cron.timmarSedan)}
          className="lg:!p-6"
        >
          <Statusrutor rutor={rutor} />
          {stillastaende.length ? (
            <ul className="mt-4 space-y-1.5 border-t border-kant pt-4">
              {stillastaende.map((t) => (
                <li key={t} className="text-[15px] font-medium text-fel">
                  {t}
                </li>
              ))}
            </ul>
          ) : null}
        </LyftKort>

        <Atgardslista {...logg} />

        <Fallut rubrik="Detaljer" rad="Fel per plats, hängande analyser, AI-kostnad, mejlkön och insamlingen">

        <Sektion rubrik="Fel per plats" rad={`Senaste ${dagar} dagarna`}>
          {plats.length ? (
            <Tabell huvud={[['Plats'], ['Antal', true], ['Senast'], ['Meddelande']]}>
              {plats.map((f) => (
                <tr key={`${f.plats}${f.kalla}`}>
                  <td className={`${TD} text-ink-1`}>{f.plats}</td>
                  <td className={`${TD} text-right text-ink-1`}>{tal(f.antal)}</td>
                  <td className={`${TD} whitespace-nowrap text-ink-2`}>{tid(f.senaste)}</td>
                  <td className={`${TD} max-w-[420px] break-words text-ink-2`}>{f.meddelande}</td>
                </tr>
              ))}
            </Tabell>
          ) : (
            <Tom>
              {!fel
                ? 'Felloggen gick inte att läsa.'
                : d.fellogg.senaste
                  ? `Inga fel under perioden. Det senaste kom ${tid(d.fellogg.senaste)}.`
                  : 'Inga fel sedan loggen skapades.'}
            </Tom>
          )}
          {d.undantagnaFel > 0 ? (
            <p className="border-t border-kant px-4 py-3 text-sm text-ink-2 lg:px-6">
              {tal(d.undantagnaFel)} fel det senaste dygnet kom från dina egna konton och testkonton. De räknas inte.
            </p>
          ) : null}
        </Sektion>

        <Sektion rubrik="CV-analyser som hänger" rad={`Har pågått i mer än ${HANGANDE_MINUTER} minuter`}>
          {d.hangande.length ? (
            <ul className="divide-y divide-kant">
              {d.hangande.map((j) => (
                <Uppgift
                  key={j.id}
                  namn={`Analys ${j.id.slice(0, 8)}`}
                  varde={varaktighet(j.minuter)}
                  not={`Startade ${tid(j.startad)}`}
                />
              ))}
            </ul>
          ) : (
            <Tom>Ingen analys hänger just nu.</Tom>
          )}
        </Sektion>

        <Sektion rubrik="AI-kostnad" rad={`${kronor(d.aiKostnadTotalSek)} det senaste dygnet`}>
          {d.aiKostnad.length ? (
            <Tabell huvud={[['Funktion'], ['Anrop', true], ['Kostnad', true], ['Senast', true]]}>
              {d.aiKostnad.map((k) => (
                <tr key={k.funktion}>
                  <td className={`${TD} text-ink-1`}>{k.funktion}</td>
                  <td className={`${TD} text-right text-ink-1`}>{tal(k.anrop)}</td>
                  <td className={`${TD} whitespace-nowrap text-right text-ink-1`}>{kronor(k.sek)}</td>
                  <td className={`${TD} whitespace-nowrap text-right text-ink-2`}>{tid(k.senast)}</td>
                </tr>
              ))}
            </Tabell>
          ) : (
            <Tom>Inga AI-anrop det senaste dygnet.</Tom>
          )}
        </Sektion>

        <Sektion rubrik="Mejl som inte gått iväg">
          {d.mejlKo.length ? (
            <ul className="divide-y divide-kant">
              {d.mejlKo.map((m) => (
                <Uppgift
                  key={m.id}
                  namn={m.typ}
                  varde={`${tal(m.forsok)} försök`}
                  not={`${m.fel ? `${m.fel}. ` : ''}Skulle skickas ${tid(m.skickasEfter)}.`}
                />
              ))}
            </ul>
          ) : (
            <Tom>Inga misslyckade mejl i kön.</Tom>
          )}
        </Sektion>

        <Sektion rubrik="Insamlingen" rad={`Senast ${tid(d.cron.senasteInsamling)}`}>
          <ul className="divide-y divide-kant">
            {d.delsteg.map((s) => (
              <Uppgift
                key={s.namn}
                namn={DELSTEG[s.namn] ?? s.namn}
                varde={
                  <span className={`font-semibold ${s.ok ? 'text-positiv' : 'text-fel'}`}>{s.ok ? 'I tid' : 'Saknas'}</span>
                }
                not={s.text}
              />
            ))}
            <Uppgift
              namn="Köp från Stripe till kontot"
              not={`${kopText(d.senasteKop, MATSTART.paket)} Förnyelser syns inte här.`}
            />
            <Uppgift
              namn="Stopp vid gratiskvoten"
              varde={`${tal(d.kvottraffar)} det senaste dygnet`}
              not={`Senast ${tid(d.kvotSenast ?? d.kvotSenastNagonsin)}.`}
            />
            <Uppgift
              namn="Schema"
              not="Körs varje natt vid midnatt och samlar gårdagen. Prissynken går också klockan sex på morgonen."
            />
          </ul>
        </Sektion>

        <Sektion rubrik="Mäts inte">
          <ul className="divide-y divide-kant">
            <Uppgift namn="Betalväggen" not={d.betalvaggNot} />
            <Uppgift namn="Utloggningar när sessionen gått ut" not={d.tokenRevokedNot} />
          </ul>
        </Sektion>

        <p className="text-sm text-ink-2">
          Detaljerna hämtades {tid(d.hamtad)} och uppdateras var femte minut. Dina egna konton och testkonton räknas
          inte.
        </p>
        </Fallut>
      </Golv>
    </>
  );
}
