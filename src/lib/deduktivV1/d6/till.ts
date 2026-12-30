// src/lib/deduktivV1/d6/till.ts
// =============================================================================
// bank6.json till deduktivens vanliga frågeform. Bara serverkod: banken har
// facit. `fraga6` bär det som bara version 6 har; klienten får det uppdelat i
// Visad6 (före svaret) och Facit6 (efter), se fragor.server.ts.
// =============================================================================

import bank from '../bank6.json';
import type { DeduktivFamilj, DeduktivFraga, DeduktivNiva } from '../types';
import { rattKod } from './svar';
import { arBrade, type Facit6, type Fraga6, type Visad6 } from './typer';

const SVARIGHET: Record<DeduktivNiva, number> = { grund: 1, avancerad: 2, expert: 3 };

function tillFraga(q: Fraga6): DeduktivFraga {
  return {
    id: q.id,
    niva: q.niva,
    typ: 'D5',
    family: (q.familj ?? q.sort) as DeduktivFamilj,
    difficulty: SVARIGHET[q.niva],
    p_prior: q.p,
    intro: q.intro,
    villkor: q.villkor,
    fraga: q.fraga,
    options: q.alternativ ?? [],
    correctAnswer: rattKod(q.data, q.ratt),
    etiketter: [],
    misstag: q.fel?.map((f) => (f ? (f.rubrik ? `${f.rubrik}. ${f.text}` : f.text) : '')) ?? [],
    losning: { steg: [], schema: null },
    fran_version: 6,
    ...(q.ersatter ? { ersatter: q.ersatter } : {}),
    fraga6: q,
  };
}

export const FRAGOR6: DeduktivFraga[] = (bank as unknown as Fraga6[]).map(tillFraga);

/** Svaren i Stämmer slutsatsen står alltid i samma ordning. */
export const fastOrdning = (q: Fraga6): boolean => arBrade(q.sort) || q.sort === 'slutsats';

export function visad6(q: Fraga6): Visad6 {
  return {
    sort: q.sort,
    hjalp: q.hjalp,
    ...(q.tydning ? { tydning: q.tydning } : {}),
    ...(q.slutsats ? { pastaende: q.slutsats } : {}),
    data: q.data,
    ...(q.bricka ? { bricka: q.bricka } : {}),
    ...(q.data.form === 'plan' ? { fast: q.data.saker.map((_, i) => ((q.data as { fasta: number[] }).fasta.includes(i) ? (q.ratt as number[])[i] : null)) } : {}),
  };
}

/** `ordning`: originalindex per visat alternativ. */
export function facit6(q: Fraga6, ordning: readonly number[]): Facit6 {
  const alt = !arBrade(q.sort);
  return {
    v: 6,
    ratt: alt ? ordning.indexOf(q.ratt as number) : q.ratt,
    steg: q.steg,
    ...(q.formell ? { formell: q.formell } : {}),
    ...(q.fel ? { fel: ordning.map((o) => q.fel![o]) } : {}),
  };
}
