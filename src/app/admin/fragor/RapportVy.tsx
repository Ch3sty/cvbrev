/**
 * En rapport från en användare, på /admin/fragor?rapport=<id>: kommentaren,
 * frågan med facit, vad användaren svarade, hur andra har svarat och
 * markeringen när den är klar. Server component.
 */

import Link from 'next/link';
import AdminVagg from '@/components/admin/ny/AdminVagg';
import HanteraRapport from '@/components/admin/tester/HanteraRapport';
import SvarsBild from '@/components/admin/tester/SvarsBild';
import { ORSAK_TEXT, frageKo, svarsfordelning, utfallText } from '@/components/admin/tester/berakning';
import Golv from '@/components/rum/Golv';
import Kort from '@/components/rum/Kort';
import LyftKort from '@/components/rum/LyftKort';
import Rubrik from '@/components/rum/Rubrik';
import { KNAPP_PRIMAR, LANK, LANK_VAGG } from '@/components/shell/knappar';
import { datumKort, tidKort } from '@/lib/admin/tomt';
import { fragaHref } from './Delar';
import FragaInnehall from './FragaInnehall';
import { hamtaOppnaRapporter } from './data';
import { fragaFakta, hamtaRapport, type EnRapport } from './rapport-data';
import { VISA_NAMN } from './visaKind';

const BOKSTAV = 'ABCDEFGH';

function Tillbaka() {
  return (
    <Link href="/admin/fragor?flik=rapporter#flikar" className={`${LANK_VAGG} inline-flex min-h-11 items-center`}>
      Alla rapporter
    </Link>
  );
}

function Kommentar({ r }: { r: EnRapport }) {
  return r.kommentar ? (
    <p className="whitespace-pre-line break-words text-ink-1">{r.kommentar}</p>
  ) : (
    <p className="text-ink-2">Användaren skrev ingen kommentar.</p>
  );
}

export default async function RapportVy({ id }: { id: string }) {
  const [d, oppna] = await Promise.all([hamtaRapport(id), hamtaOppnaRapporter()]);
  if (d === 'saknas' || d === 'fel') {
    return (
      <AdminVagg namn="Tester">
        <Tillbaka />
        <Rubrik
          liten
          titel={d === 'saknas' ? 'Rapporten finns inte' : 'Rapporten gick inte att läsa'}
          rad={d === 'saknas' ? 'Länken kan vara fel, eller så är kontot som skickade den raderat.' : 'Databasen svarade inte. Ladda om sidan om en stund.'}
        />
      </AdminVagg>
    );
  }

  const { rapport: r, andra, svar, statistik } = d;
  const fakta = fragaFakta(r.kind, r.q_id);
  const attHantera = [r, ...andra].filter((x) => !x.hanterad_at);
  const nasta = frageKo((oppna ?? []).filter((x) => x.q_id !== r.q_id))[0];
  const nastaHref = nasta ? `/admin/fragor?rapport=${nasta.id}` : null;
  const misstag = svar && !svar.ratt && svar.valt >= 0 ? fakta?.misstag[svar.valt] : null;

  return (
    <>
      <AdminVagg namn="Tester">
        <Tillbaka />
        <Rubrik liten titel={ORSAK_TEXT[r.orsak] ?? r.orsak} rad={`${VISA_NAMN[r.kind]}, rapporterad ${tidKort(r.created_at)}`} />
      </AdminVagg>
      <Golv lyft>
        <LyftKort label="Rapporten" className="lg:p-7">
          <h2 className="text-kort-t text-ink-1">Användarens kommentar</h2>
          <div className="mt-2 text-lg leading-7">
            <Kommentar r={r} />
          </div>
          <Link href={`/admin/anvandare/${r.user_id}`} className={`${LANK} mt-1 inline-flex min-h-11 items-center`}>
            Öppna kontot som rapporterade
          </Link>
          {d.lasfel.andra ? <p className="text-sm text-ink-2">Andra rapporter på samma fråga gick inte att läsa.</p> : null}
          {andra.length ? (
            <div className="mt-2 border-t border-kant pt-3">
              <h3 className="text-[15px] font-semibold text-ink-1">
                {andra.length === 1 ? 'En rapport till på samma fråga' : `${andra.length} rapporter till på samma fråga`}
              </h3>
              <ul className="divide-y divide-kant">
                {andra.map((x) => (
                  <li key={x.id} className="py-2.5 text-[15px] leading-[22px]">
                    <Link href={`/admin/fragor?rapport=${x.id}`} className="font-semibold text-ink-1 underline decoration-kant-stark underline-offset-4">
                      {ORSAK_TEXT[x.orsak] ?? x.orsak}, {datumKort(x.created_at)}
                    </Link>
                    {x.hanterad_at ? <span className="text-ink-2">, klar</span> : null}
                    <Kommentar r={x} />
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="mt-3 border-t border-kant pt-1">
            {r.hanterad_at ? (
              <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[15px] leading-[22px] text-ink-1">
                  <span className="font-semibold text-positiv">Klar {datumKort(r.hanterad_at)}.</span> {utfallText(r.hanterad_utfall)}.
                </p>
                {nastaHref ? (
                  <Link href={nastaHref} className={`${KNAPP_PRIMAR} sm:w-auto`}>
                    Granska nästa
                  </Link>
                ) : (
                  <p className="text-sm text-ink-2">Det finns inga fler frågor att granska.</p>
                )}
              </div>
            ) : (
              <>
                <HanteraRapport key={attHantera.map((x) => x.id).join()} ids={attHantera.map((x) => x.id)} />
                {nastaHref ? (
                  <Link href={nastaHref} className={`${LANK} mt-2 inline-flex min-h-11 items-center`}>
                    Hoppa till nästa fråga
                  </Link>
                ) : null}
              </>
            )}
          </div>
        </LyftKort>

        <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,3fr)_minmax(320px,2fr)]">
          <Kort label="Frågan" className="lg:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-x-4">
              <h2 className="text-kort-t text-ink-1">Frågan</h2>
              <Link href={fragaHref(r.kind, r.q_id)} className={`${LANK} inline-flex min-h-11 items-center break-all`}>
                {r.q_id}
              </Link>
            </div>
            <div className="space-y-4" data-admin-fraga={r.q_id}>
              <FragaInnehall kind={r.kind} id={r.q_id} />
            </div>
          </Kort>

          <Kort label="Svaren" className="lg:p-6">
            <h2 className="text-kort-t text-ink-1">Svaren</h2>
            <div className="mt-2 text-[15px] leading-[22px] text-ink-2">
              {svar && fakta ? (
                <>
                  <p>
                    Användaren svarade{' '}
                    <span className="font-semibold text-ink-1">{svar.valt < 0 ? 'Vet inte' : (fakta.etiketter[svar.valt] ?? (fakta.bygg ? 'ett eget svar' : 'ett okänt alternativ'))}</span>
                    {svar.valt < 0 ? '' : svar.ratt ? ', som är facit' : ', som inte är facit'}
                    {svar.sekunder !== null ? `, efter ${svar.sekunder} sekunder` : ''}.
                  </p>
                  {misstag ? <p className="mt-1">{misstag}</p> : null}
                  {svar.visat !== null && svar.valt >= 0 && svar.visat !== svar.valt ? (
                    <p className="mt-1">I testet låg det som alternativ {BOKSTAV[svar.visat]}, eftersom ordningen blandas för varje person.</p>
                  ) : null}
                </>
              ) : (
                <p>
                  {d.lasfel.svar
                    ? 'Svaret gick inte att läsa. Ladda om sidan om en stund.'
                    : !d.harSession
                    ? 'Rapporten är inte kopplad till något test, så svaret går inte att visa.'
                    : !fakta
                      ? 'Frågan finns inte kvar i banken, så svaret går inte att visa.'
                      : 'Svaret finns inte sparat i testet. Det kan vara avbrutet.'}
                </p>
              )}
            </div>
            <h3 className="mb-3 mt-5 text-[15px] font-semibold text-ink-1">Så har alla svarat</h3>
            {statistik?.antal && fakta ? (
              <>
                {fakta.bygg ? null : <SvarsBild rader={svarsfordelning(statistik.val, fakta.etiketter, fakta.ratt, svar?.valt ?? null)} />}
                <p className="mt-4 text-sm leading-5 text-ink-2">
                  {statistik.ratt} av {statistik.antal} svarade rätt.{svar ? ' Användarens eget svar kan vara inräknat.' : ''}
                  {statistik.antal < 10 ? ' Det är för få svar för att dra en slutsats av.' : ''}
                </p>
              </>
            ) : (
              <p className="text-[15px] text-ink-2">{d.lasfel.statistik ? 'Statistiken gick inte att läsa. Ladda om sidan om en stund.' : 'Det finns inga sparade svar på frågan än.'}</p>
            )}
          </Kort>
        </div>
      </Golv>
    </>
  );
}
