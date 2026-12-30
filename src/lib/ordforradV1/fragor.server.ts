// src/lib/ordforradV1/fragor.server.ts
// =============================================================================
// Serverns väg från ordförrådsbanken till klienten, och rättningen. Samma
// mönster som deduktivV1: alternativen blandas per session och uppgift
// (logicTestV7/blanda.ts), lagring och rättning på originalindex, facit och
// misstag först efter avslutat test.
// =============================================================================

import { BLANDAD_META, arBlandad, permutationForSession, tillOriginal, tillVisat } from '@/lib/logicTestV7/blanda';
import { ordMedId, valjOrd, ordVersion, FRAGOR_PER_SESSION, ORD_VERSION, TIDSGRANS_S } from './select';
import { valjOrd5 } from './v5/valj';
import type { GenomgangOrd, OrdFraga, OrdNiva, VisadOrd } from './types';

export const ORD_TEST_TYPER = ['ordforrad-grund', 'ordforrad-avancerad', 'ordforrad-expert'] as const;
export type OrdTestTyp = (typeof ORD_TEST_TYPER)[number];

export function arOrdTestTyp(t: unknown): t is OrdTestTyp {
  return typeof t === 'string' && (ORD_TEST_TYPER as readonly string[]).includes(t);
}

export function nivaForOrdTestTyp(t: OrdTestTyp): OrdNiva {
  return t.slice('ordforrad-'.length) as OrdNiva;
}

export function ordMeta(niva: OrdNiva) {
  return { ...BLANDAD_META, ord_version: ORD_VERSION, antal: FRAGOR_PER_SESSION, tidsgrans_s: TIDSGRANS_S[niva] } as const;
}

const perm = (q: OrdFraga, seed: string, blandade: boolean) => permutationForSession(seed, q, blandade);

export function visaOrd(q: OrdFraga, seed: string, blandade = true): VisadOrd {
  const p = perm(q, seed, blandade);
  return {
    id: q.id,
    typ: q.typ,
    // I ord i mening är ordet svaret: det får inte följa med uppgiften.
    ord: q.typ === 'ordmening' ? '' : q.ord,
    options: p.map((o) => q.options[o]),
    ...(q.v5?.mening ? { mening: q.v5.mening } : {}),
    ...(q.v5?.par ? { par: q.v5.par } : {}),
  };
}

export function genomgaOrd(q: OrdFraga, seed: string, blandade = true): GenomgangOrd {
  const p = perm(q, seed, blandade);
  return {
    ...visaOrd(q, seed, blandade),
    rattVisat: tillVisat(p, q.correctAnswer),
    misstag: p.map((o) => q.misstag[o] ?? ''),
    facit_betyder: q.facit_betyder,
    exempel: q.exempel,
    arMotsats: p.map((o) => q.typ === 'synonym' && q.typer[o] === 'antonym'),
    // Källan till definitionen, bara i genomgången (efter svaret), aldrig i den visade uppgiften.
    ...(q.facit_betyder_kalla ? { facit_betyder_kalla: q.facit_betyder_kalla } : {}),
    ...(q.v5 ? { v5: { ordBetyder: q.v5.ordBetyder, minne: q.v5.minne, betyder: p.map((o) => q.v5!.betyder[o] ?? '') } } : {}),
    ...(q.facit_betyder_kalla === 'belagg' ? { kalla_namn: q.kalla?.verifierad_mot ?? null } : {}),
  };
}

export function ordInnehall(session: { id: string; test_type?: string | null; meta?: unknown; completed_at?: string | null }): {
  fragor: VisadOrd[];
  genomgang: GenomgangOrd[] | null;
} {
  if (!arOrdTestTyp(session.test_type)) return { fragor: [], genomgang: null };
  const blandade = arBlandad(session.meta);
  // Från version 5 sparas urvalet i sessionen (osedda ord först). Äldre: seedat på sessionens id.
  const sparade = (session.meta as { fragor?: unknown } | null)?.fragor;
  const urMeta = Array.isArray(sparade) ? sparade.map((id) => ordMedId(String(id))).filter((q): q is OrdFraga => !!q) : [];
  const niva = nivaForOrdTestTyp(session.test_type);
  const version = ordVersion(session.meta);
  const urval = urMeta.length
    ? urMeta
    : version > 4
      ? valjOrd5({ niva, seed: session.id }).ids.map((id) => ordMedId(id)!)
      : valjOrd(niva, session.id, version).map((q) => ordMedId(q.id) ?? q);
  return {
    fragor: urval.map((q) => visaOrd(q, session.id, blandade)),
    genomgang: session.completed_at ? urval.map((q) => genomgaOrd(q, session.id, blandade)) : null,
  };
}

export function hittaOrd(id: string): OrdFraga | undefined {
  return ordMedId(id);
}

export function bedomOrdSvar(q: OrdFraga, seed: string, blandade: boolean, visat: unknown) {
  if (typeof visat !== 'number' || !Number.isInteger(visat)) return null;
  const selected = tillOriginal(perm(q, seed, blandade), visat);
  if (selected < 0) return null;
  return { selected, visat, correct: selected === q.correctAnswer };
}

export function rattaOrdSvar(answers: readonly unknown[]): number {
  let ratt = 0;
  for (const rad of answers) {
    const a = (rad ?? {}) as { q_id?: unknown; selected?: unknown };
    if (typeof a.q_id === 'string' && typeof a.selected === 'number' && ordMedId(a.q_id)?.correctAnswer === a.selected) ratt++;
  }
  return ratt;
}

/** Frågestatistiken: test_kind ordforrad, typ synonym eller antonym (briefen avsnitt 7). */
export function ordStatistik(answers: readonly { q_id: string; correct: boolean; time_spent?: number; selected: number }[]) {
  return answers.map((a) => ({ fraga_id: a.q_id, test_kind: 'ordforrad', correct: a.correct, tid_s: a.time_spent ?? 0, selected: a.selected, typ: ordMedId(a.q_id)?.typ ?? 'synonym' }));
}
