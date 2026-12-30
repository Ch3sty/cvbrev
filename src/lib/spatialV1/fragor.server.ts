// src/lib/spatialV1/fragor.server.ts
// =============================================================================
// Serverns väg från bankerna för Spatial förmåga till det klienten får se, och
// rättningen. Samma mönster som deduktivV1/fragor.server.ts: alternativen
// blandas per session och uppgift (logicTestV7/blanda.ts), lagring och
// rättning sker på originalindex. Klienten får aldrig facit, misstag eller
// genomgången förrän testet är avslutat.
// =============================================================================

import { BLANDAD_META, identitet, permutationForSession, tillOriginal, tillVisat, arBlandad } from '@/lib/logicTestV7/blanda';
import { allaSpatial, valjSpatial, spatialVersion, FRAGOR_PER_SESSION, SPATIAL_VERSION, TIDSGRANS_S } from './select';
import { felText, steg } from './kropp8/motor';
import { vrid8, visa8 } from './kropp8/visa';
import type { GenomgangSpatial, SpatialFraga, SpatialNiva, VisadSpatial } from './types';

export const SPATIAL_TEST_TYPER = ['spatial-grund', 'spatial-avancerad', 'spatial-expert'] as const;
export type SpatialTestTyp = (typeof SPATIAL_TEST_TYPER)[number];

export function arSpatialTestTyp(t: unknown): t is SpatialTestTyp {
  return typeof t === 'string' && (SPATIAL_TEST_TYPER as readonly string[]).includes(t);
}

export function nivaForSpatialTestTyp(t: SpatialTestTyp): SpatialNiva {
  return t.slice('spatial-'.length) as SpatialNiva;
}

/** Meta på varje ny session (briefen: meta.spatial_version). */
export function spatialMeta(niva: SpatialNiva) {
  return { ...BLANDAD_META, spatial_version: SPATIAL_VERSION, antal: FRAGOR_PER_SESSION, tidsgrans_s: TIDSGRANS_S[niva] } as const;
}

/** Svar i ord (lika, olika, 1 och 2) och antal klossar står alltid i samma ordning. */
const perm = (q: SpatialFraga, seed: string, blandade: boolean) =>
  q.tarning === 'par' || q.tarning === 'tre' || q.kropp8?.sort === 'antal' ? identitet(q.options.length) : permutationForSession(seed, q, blandade);

/** Uppgiften som den visas. `seed` är sessions-id (eller passets/provets id). */
export function visaSpatial(q: SpatialFraga, seed: string, blandade = true): VisadSpatial {
  const p = perm(q, seed, blandade);
  return {
    id: q.id,
    form: q.form,
    ...(q.klipp ? { klipp: true } : {}),
    difficulty: q.difficulty,
    fraga: q.fraga,
    ...(q.tarning ? { tarning: q.tarning } : {}),
    ...(q.kropp8 ? { kropp8: visa8(q.kropp8, p) } : {}),
    ...(q.referens ? { referens: q.referens } : {}),
    ...(q.sekvens ? { sekvens: q.sekvens } : {}),
    options: p.map((o) => q.options[o]),
  };
}

export function genomgaSpatial(q: SpatialFraga, seed: string, blandade = true): GenomgangSpatial {
  const p = perm(q, seed, blandade);
  if (q.kropp8) {
    // Texterna nämner svaren med bokstav och räknas därför ur den visade ordningen.
    const k = vrid8(q.kropp8, p);
    return {
      ...visaSpatial(q, seed, blandade),
      kropp8: k,
      rattVisat: k.svar,
      misstag: p.map((_, i) => (i === k.svar ? '' : felText(k, i))),
      forklaring: steg(k).map((s) => s.text).join(' '),
    };
  }
  const { kropp8: _utan, ...visad } = visaSpatial(q, seed, blandade);
  return {
    ...visad,
    rattVisat: tillVisat(p, q.correctAnswer),
    misstag: p.map((o) => q.misstag[o] ?? ''),
    forklaring: q.forklaring,
    ...(q.uppvikning ? { uppvikning: q.uppvikning } : {}),
    ...(q.hopvikning ? { hopvikning: q.hopvikning } : {}),
    ...(q.avslojande ? { avslojande: p.map((o) => q.avslojande![o] ?? []) } : {}),
  };
}

/** Allt klienten behöver om en sessionsrad. */
export function spatialInnehall(session: { id: string; test_type?: string | null; meta?: unknown; completed_at?: string | null }): {
  fragor: VisadSpatial[];
  genomgang: GenomgangSpatial[] | null;
} {
  if (!arSpatialTestTyp(session.test_type)) return { fragor: [], genomgang: null };
  const blandade = arBlandad(session.meta);
  // Från version 8 är urvalet sparat i sessionen (osedda först). Saknas det dras det ur sessionens id.
  const sparade = (session.meta as { fragor?: unknown } | null)?.fragor;
  const urval = Array.isArray(sparade)
    ? sparade.map((id) => hittaSpatial(String(id))).filter((q): q is SpatialFraga => !!q)
    : valjSpatial(nivaForSpatialTestTyp(session.test_type), session.id, spatialVersion(session.meta));
  return {
    fragor: urval.map((q) => visaSpatial(q, session.id, blandade)),
    genomgang: session.completed_at ? urval.map((q) => genomgaSpatial(q, session.id, blandade)) : null,
  };
}

const PER_ID = new Map(allaSpatial().map((q) => [q.id, q]));
export function hittaSpatial(id: string): SpatialFraga | undefined {
  return PER_ID.get(id);
}

/** Dömer ett svar: visat index in, originalindex lagras och rättas. */
export function bedomSpatialSvar(q: SpatialFraga, seed: string, blandade: boolean, visat: unknown) {
  if (typeof visat !== 'number' || !Number.isInteger(visat)) return null;
  const selected = tillOriginal(perm(q, seed, blandade), visat);
  if (selected < 0) return null;
  return { selected, visat, correct: selected === q.correctAnswer };
}

export function rattaSpatialSvar(answers: readonly unknown[]): number {
  const facit = new Map(allaSpatial().map((q) => [q.id, q.correctAnswer]));
  let ratt = 0;
  for (const rad of answers) {
    const a = (rad ?? {}) as { q_id?: unknown; selected?: unknown };
    if (typeof a.q_id === 'string' && typeof a.selected === 'number' && facit.get(a.q_id) === a.selected) ratt++;
  }
  return ratt;
}

/** Antal rätt per form, för "Var du tappar" (A, B, C, D). */
export function spatialPerForm(answers: readonly { q_id: string; correct: boolean }[]) {
  const form = new Map(allaSpatial().map((q) => [q.id, q.form]));
  const ut: Record<'A' | 'B' | 'C' | 'D', { ratt: number; antal: number }> = { A: { ratt: 0, antal: 0 }, B: { ratt: 0, antal: 0 }, C: { ratt: 0, antal: 0 }, D: { ratt: 0, antal: 0 } };
  for (const a of answers) {
    const f = form.get(a.q_id);
    if (!f) continue;
    ut[f].antal++;
    if (a.correct) ut[f].ratt++;
  }
  return ut;
}

/** Frågestatistiken: test_kind spatial, typ = formen (briefen avsnitt 7). */
export function spatialStatistik(answers: readonly { q_id: string; correct: boolean; time_spent?: number; selected: number }[]) {
  const form = new Map(allaSpatial().map((q) => [q.id, q.form]));
  return answers.map((a) => ({ fraga_id: a.q_id, test_kind: 'spatial', correct: a.correct, tid_s: a.time_spent ?? 0, selected: a.selected, typ: form.get(a.q_id) ?? 'A' }));
}
