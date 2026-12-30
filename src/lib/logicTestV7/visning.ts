// src/lib/logicTestV7/visning.ts
// =============================================================================
// En bankfråga till det klienten får se: alternativen i sessionens visade
// ordning, utan facit (VisadFraga), eller efter avslutat test med var rätt
// svar stod (GenomgangsFraga). Ingen frågebank importeras här, så filen går
// att använda från proxyn och andra ställen som inte ska dra in bankerna.
// =============================================================================

import { permutationForSession, tillVisat } from './blanda';
import { likaRad, steg8, type M8Rad } from './m8/regler.server';
import type { GenomgangsFraga, LayeredQuestion, MatrisRegler, VisadFraga } from './layered.v7';

/** En fråga i visad ordning, utan facit. */
export function visaFraga(
  q: LayeredQuestion,
  seedId: string,
  blandade: boolean
): VisadFraga {
  const perm = permutationForSession(seedId, q, blandade);
  return {
    id: q.id,
    // Titeln och regeln beskriver mönstret och hör till genomgången.
    title: '',
    rule: '',
    difficulty: q.difficulty,
    grid: q.grid,
    options: perm.map((orig) => q.options[orig]),
  };
}

/** Reglerna steg för steg för frågor i bankversion 8, med svaren i visad ordning. Annars null. */
export function reglerFor(q: LayeredQuestion, seedId: string, blandade: boolean): MatrisRegler | null {
  const rad = (q as { m8?: M8Rad }).m8;
  if (!rad) return null;
  const perm = permutationForSession(seedId, q, blandade);
  return { steg: steg8(rad).map((s) => ({ ...s, stryk: perm.map((o) => s.stryk[o]) })), lika: likaRad(rad) };
}

/** En fråga i visad ordning, med var rätt svar stod. Bara efter avslutat test. */
export function genomgaFraga(
  q: LayeredQuestion,
  seedId: string,
  blandade: boolean
): GenomgangsFraga {
  const perm = permutationForSession(seedId, q, blandade);
  return {
    ...visaFraga(q, seedId, blandade),
    title: q.title,
    rule: q.rule,
    rattVisat: tillVisat(perm, q.correctAnswer),
    // Familjen visas i genomgången efter avslutat test (15.9), aldrig under testet.
    family: q.family ?? null,
    ...(q.misstag?.length === q.options.length ? { misstagVisat: perm.map((o) => q.misstag![o] ?? '') } : {}),
    regler: reglerFor(q, seedId, blandade),
  };
}
