/**
 * /admin/fragor/[kind]/[id] (beställningen omgång 3, B3; copy-omgang3.md 5.5).
 *
 * En fråga: renderad med facit markerat, regel och misstag (genomgångens
 * egna komponenter: matrisens, figurseriernas och deduktivens), raden ur
 * kalibreringsvyn och rapporterna på frågan. Verbalt och numeriskt har ingen
 * genomgång per fråga utan session, så texten, påståendet eller tabellen
 * ritas här med facit och förklaring. Serverrenderat, ingen ny API-rutt.
 */

import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import AdminVagg from '@/components/admin/ny/AdminVagg';
import { utfallText } from '@/components/admin/tester/berakning';
import Golv from '@/components/rum/Golv';
import Rubrik from '@/components/rum/Rubrik';
import { LANK_VAGG } from '@/components/shell/knappar';
import SectionCard from '@/components/admin/SectionCard';
import EmptyState from '@/components/shell/EmptyState';
import { register } from '@/lib/fragor/register.server';
import { kalibreringStatus, STATUS_TEXT } from '@/lib/kalibrering/flaggor';
import { RAPPORT_COPY, type RapportOrsak } from '@/lib/traning/fragaRapport';
import { Tabell, Td, Th, datum } from '../../../innehall/Delar';
import { PStapel, familjText, sekunder } from '../../Delar';
import { hamtaRapporter, hamtaVyRad } from '../../data';
import FragaInnehall from '../../FragaInnehall';
import { VISA_NAMN, arVisaKind } from '../../visaKind';

export const metadata: Metadata = { title: 'Fråga' };
export const dynamic = 'force-dynamic';

interface Sidprops {
  params: Promise<{ kind: string; id: string }>;
}

export default async function FragaSida({ params }: Sidprops) {
  const { kind: k, id: rawId } = await params;
  const id = decodeURIComponent(rawId);
  if (!arVisaKind(k)) notFound();
  const kind = k;
  const rad = register().find((r) => r.test_kind === kind && r.id === id) ?? null;
  const [vy, rapporter] = await Promise.all([hamtaVyRad(id), hamtaRapporter(1, id)]);

  const status = rad && vy ? kalibreringStatus({ svar: vy.svar, konton: vy.konton, p: vy.p, p_prior: rad.p_prior, band: rad.band }) : 'okalibrerad';

  return (
    <>
      <AdminVagg namn="Tester" tat>
        <Link href="/admin/fragor?flik=kalibrering#flikar" className={`${LANK_VAGG} inline-flex min-h-11 items-center`}>
          Alla frågor
        </Link>
        <Rubrik
          liten
          className="break-all"
          titel={id}
          rad={`${VISA_NAMN[kind]}${rad ? `, ${rad.niva}, ${familjText(kind, rad.familj)}` : ''}`}
        />
      </AdminVagg>
      <Golv className="!gap-6">

      <SectionCard rubrik="Frågan">
        <div className="space-y-4" data-admin-fraga={id}>
          <FragaInnehall kind={kind} id={id} />
        </div>
      </SectionCard>

      <SectionCard rubrik="Svar på frågan">
        {!vy || vy.svar === 0 ? (
          <EmptyState bare title="Inga svar än." />
        ) : (
          <dl className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm sm:grid-cols-4">
            <div>
              <dt className="text-meta text-ink-3">Svar</dt>
              <dd className="tabular-nums text-ink-1">{vy.svar}</dd>
            </div>
            <div>
              <dt className="text-meta text-ink-3">Konton</dt>
              <dd className="tabular-nums text-ink-1">{vy.konton}</dd>
            </div>
            <div>
              <dt className="text-meta text-ink-3">Andel rätt</dt>
              <dd>{rad ? <PStapel pPrior={rad.p_prior} p={vy.p} /> : null}</dd>
            </div>
            <div>
              <dt className="text-meta text-ink-3">Mediantid</dt>
              <dd className="tabular-nums text-ink-1">{sekunder(vy.tid_median_s)}</dd>
            </div>
            <div className="col-span-2 sm:col-span-4">
              <dt className="text-meta text-ink-3">Status</dt>
              <dd className="text-ink-1">{STATUS_TEXT[status]}</dd>
            </div>
          </dl>
        )}
      </SectionCard>

      <SectionCard rubrik="Rapporter" naken>
        {rapporter.rader.length === 0 ? (
          <EmptyState bare title="Inga rapporter på den här frågan." />
        ) : (
          <Tabell>
            <thead>
              <tr>
                <Th>Orsak</Th>
                <Th>Kommentar</Th>
                <Th>Läge</Th>
                <Th hoger>Datum</Th>
              </tr>
            </thead>
            <tbody className="divide-y divide-kant">
              {rapporter.rader.map((r) => (
                <tr key={r.id}>
                  <Td>
                    <Link href={`/admin/fragor?rapport=${r.id}`} className="underline decoration-kant-stark underline-offset-4">
                      {RAPPORT_COPY.orsak[r.orsak as RapportOrsak] ?? r.orsak}
                    </Link>
                  </Td>
                  <Td dampad>{r.kommentar ?? 'Ingen kommentar'}</Td>
                  <Td dampad>{r.hanterad_at ? utfallText(r.hanterad_utfall) : 'Att granska'}</Td>
                  <Td hoger tal dampad>
                    {datum(r.created_at)}
                  </Td>
                </tr>
              ))}
            </tbody>
          </Tabell>
        )}
      </SectionCard>
      </Golv>
    </>
  );
}
