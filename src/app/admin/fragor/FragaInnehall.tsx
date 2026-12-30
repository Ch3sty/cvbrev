/**
 * En fråga med figurer, alternativ, facit och förklaring, för alla testtyper.
 * Alternativen står i bankens ordning, samma ordning som statistiken räknar
 * i. I testet blandas de per person. Används av frågesidan och rapporten.
 * Server component.
 */

import EmptyState from '@/components/shell/EmptyState';
import NumericalTable from '@/components/tests/numerical-shared/NumericalTable';
import MatrixQuestionReview from '@/components/tests/shared/reviews/MatrixQuestionReview';
import FigurserieReview from '@/components/tests/serie/FigurserieReview';
import Figurfraga6 from '@/components/tests/serie/Figurfraga6';
import Deduktivfraga6 from '@/components/tests/deduktiv/Deduktivfraga6';
import { DeduktivGenomgang } from '@/components/tests/deduktiv/DeduktivReview';
import Sifferfraga6 from '@/components/tests/numerical-shared/Sifferfraga6';
import { SpatialUppgift, Steg2Genomgang } from '@/components/tests/steg2/Uppgifter';
import { ALLA_MATRISFRAGOR } from '@/lib/logicTestV7/selectQuestions.v7';
import { genomgaFraga } from '@/lib/logicTestV7/visning';
import { genomgaFigur, genomgaSerie, hittaFigurFraga } from '@/lib/figurserierV1/fragor.server';
import type { GenomgangSerie } from '@/lib/figurserierV1/types';
import { genomgaDeduktiv, hittaDeduktivFraga } from '@/lib/deduktivV1/fragor.server';
import { genomgaTalserie, hittaTalserie } from '@/lib/talserierV1/fragor.server';
import { genomgaSpatial, hittaSpatial, visaSpatial } from '@/lib/spatialV1/fragor.server';
import { genomgaOrd, hittaOrd } from '@/lib/ordforradV1/fragor.server';
import { hittaUnderlagsfraga } from '@/lib/fragor/visning.server';
import type { LayeredQuestion } from '@/lib/logicTestV7/layered.v7';
import type { VisaKind } from './visaKind';

const FACIT_ORD: Record<string, string> = { true: 'Sant', false: 'Falskt', cannot_say: 'Går inte att avgöra' };

export default function FragaInnehall({ kind, id }: { kind: VisaKind; id: string }) {
  if (kind === 'matris') {
    const q = (ALLA_MATRISFRAGOR as LayeredQuestion[]).find((x) => x.id === id);
    if (!q) return <EmptyState bare title="Frågan finns inte i banken." />;
    return <MatrixQuestionReview slug="matrislogik-grund" answers={[]} fragor={[genomgaFraga(q, 'admin', false)]} allaOppna utanTid utanKategorier utanRubrik />;
  }
  if (kind === 'figurserie') {
    const q = hittaFigurFraga(id);
    if (!q) return <EmptyState bare title="Frågan finns inte i banken." />;
    if (q.fraga6) return <Figurfraga6 q={genomgaFigur(q, 'admin')} />;
    // Bryter mönstret har figurerna i raden som alternativ, inte i options.
    const g: GenomgangSerie =
      q.form === 'bryter'
        ? { id: q.id, form: 'bryter', difficulty: q.difficulty, rad: q.rad, options: [], title: q.title, rule: q.rule, family: q.family, rattVisat: q.correctAnswer, misstag: q.misstag }
        : genomgaSerie(q, 'admin', false);
    return <FigurserieReview answers={[]} fragor={[g]} oppnaFran={[0]} />;
  }
  if (kind === 'deduktiv') {
    const q = hittaDeduktivFraga(id);
    if (!q) return <EmptyState bare title="Frågan finns inte i banken." />;
    if (q.fraga6) return <Deduktivfraga6 q={genomgaDeduktiv(q, 'admin', false)} />;
    return <DeduktivGenomgang q={genomgaDeduktiv(q, 'admin', false)} nr={1} antal={1} />;
  }
  if (kind === 'talserie') {
    const q = hittaTalserie(id);
    if (!q) return <EmptyState bare title="Frågan finns inte i banken." />;
    return <Steg2Genomgang kind="talserie" g={genomgaTalserie(q)} valt={null} />;
  }
  if (kind === 'spatial') {
    const q = hittaSpatial(id);
    if (!q) return <EmptyState bare title="Frågan finns inte i banken." />;
    return (
      <>
        {q.kropp8 ? null : <SpatialUppgift u={visaSpatial(q, 'admin', false)} valt={null} ratt={q.correctAnswer} disabled />}
        <Steg2Genomgang kind="spatial" g={genomgaSpatial(q, 'admin', false)} valt={null} />
      </>
    );
  }
  if (kind === 'ordforrad') {
    const q = hittaOrd(id);
    if (!q) return <EmptyState bare title="Frågan finns inte i banken." />;
    return <Steg2Genomgang kind="ordforrad" g={genomgaOrd(q, 'admin', false)} valt={null} />;
  }
  const u = hittaUnderlagsfraga(kind, id);
  if (!u) return <EmptyState bare title="Frågan finns inte i banken." />;
  if (u.num6) return <Sifferfraga6 underlag={u.num6.underlag} fraga={u.num6.fraga} />;
  return (
    <>
      <div>
        <p className="text-ey uppercase text-ink-3">{u.titel}</p>
        {u.text ? <p className="mt-1.5 whitespace-pre-line text-sm leading-[22px] text-ink-1">{u.text}</p> : null}
      </div>
      {u.tabell ? <NumericalTable data={u.tabell as never} /> : null}
      <p className="font-display text-lg font-bold leading-[24px] text-ink-1">{u.fraga}</p>
      {u.alternativ ? (
        <ul className="space-y-2">
          {u.alternativ.map((a) => (
            <li
              key={a.id}
              className={`rounded-xl border px-3.5 py-2.5 text-sm ${a.ratt ? 'border-koppar text-ink-1 shadow-[inset_0_0_0_1px_var(--koppar)]' : 'border-kant text-ink-2'}`}
            >
              {a.text}
              {a.ratt ? <span className="ml-2 text-meta text-koppar-ink">facit</span> : null}
              {a.misstag ? <span className="mt-0.5 block text-meta text-ink-3">{a.misstag}</span> : null}
            </li>
          ))}
        </ul>
      ) : null}
      {u.facit ? (
        <p className="text-sm text-ink-1">
          <span className="text-meta text-ink-3">Facit </span>
          {FACIT_ORD[u.facit] ?? u.facit}
        </p>
      ) : null}
      {u.forklaring ? (
        <div className="regelpanel rounded-[14px] bg-ton px-4 py-3.5">
          <p className="text-ey uppercase text-ton-ink">Förklaringen</p>
          <p className="regelpanel-regel mt-1 text-sm leading-[21px]">{u.forklaring}</p>
        </div>
      ) : null}
    </>
  );
}
