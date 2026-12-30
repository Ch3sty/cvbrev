// src/lib/deduktivV1/fragor.server.ts
// =============================================================================
// Serverns enda väg från deduktivbanken till det klienten får se, och
// rättningen (beställningen omgång 3, B1). Samma mönster som figurserierna.
//
// - Urvalet: 12 ur nivåns pool, seedat på sessionId (select.ts).
// - Alternativens ordning: blanda.ts, seedat på sessionId + uppgiftens id, för
//   sessioner med meta.alternativ_blandade (alla deduktivsessioner).
// - Klienten får aldrig facit, etiketter eller lösningsgång under testet.
//   Genomgången efter avslutat test får rätt svar och etiketterna i visad ordning.
// =============================================================================

import { arBlandad, BLANDAD_META, permutationForSession, tillOriginal, tillVisat } from '@/lib/logicTestV7/blanda';
import { allaFragor, deduktivVersion, valjFragor, FRAGOR_PER_SESSION, DEDUKTIV_VERSION, TIDSGRANS_S } from './select';
import type { DeduktivFraga, DeduktivNiva, GenomgangDeduktiv, VisadDeduktiv } from './types';
import { deduktivLedNamn, deduktivStruktur } from './struktur';
import { avkoda, gar, misstag6 } from './d6/svar';
import { facit6, fastOrdning, visad6 } from './d6/till';
import { arBrade } from './d6/typer';

export const DEDUKTIV_TEST_TYPER = ['deduktiv-grund', 'deduktiv-avancerad', 'deduktiv-expert'] as const;
export type DeduktivTestTyp = (typeof DEDUKTIV_TEST_TYPER)[number];

export function arDeduktivTestTyp(t: unknown): t is DeduktivTestTyp {
  return typeof t === 'string' && (DEDUKTIV_TEST_TYPER as readonly string[]).includes(t);
}

export function nivaForTestTyp(t: DeduktivTestTyp): DeduktivNiva {
  return t.slice('deduktiv-'.length) as DeduktivNiva;
}

/** Meta på varje ny deduktivsession. */
export const DEDUKTIV_META = {
  ...BLANDAD_META,
  deduktiv_version: DEDUKTIV_VERSION,
  antal: FRAGOR_PER_SESSION,
  tidsgrans_s: TIDSGRANS_S,
} as const;

const perm = (q: DeduktivFraga, sessionId: string, blandade: boolean) => permutationForSession(sessionId, q, blandade && !(q.fraga6 && fastOrdning(q.fraga6)));
const paBrade = (q: DeduktivFraga): boolean => !!q.fraga6 && arBrade(q.fraga6.sort);

export function visaDeduktiv(q: DeduktivFraga, sessionId: string, blandade: boolean): VisadDeduktiv {
  const p = perm(q, sessionId, blandade);
  if (q.fraga6) return { id: q.id, difficulty: q.difficulty, intro: q.intro, villkor: q.villkor, fraga: q.fraga, options: p.map((o) => q.options[o]), platser: null, struktur: null, v6: visad6(q.fraga6) };
  return { id: q.id, difficulty: q.difficulty, intro: q.intro, villkor: q.villkor, fraga: q.fraga, options: p.map((o) => q.options[o]), platser: q.losning.schema?.namn.length ?? null, struktur: deduktivStruktur(q.formell) };
}

export function genomgaDeduktiv(q: DeduktivFraga, sessionId: string, blandade: boolean): GenomgangDeduktiv {
  const p = perm(q, sessionId, blandade);
  return {
    ...visaDeduktiv(q, sessionId, blandade),
    typ: q.typ,
    family: q.family,
    rattVisat: paBrade(q) ? q.correctAnswer : tillVisat(p, q.correctAnswer),
    etiketter: p.map((o) => q.etiketter[o] ?? ''),
    misstag: p.map((o) => q.misstag[o] ?? ''),
    losning: q.fraga6 ? { steg: [], schema: null, v6: facit6(q.fraga6, p) } : q.losning,
    ledNamn: deduktivLedNamn(q.formell),
  };
}

/** Varför hennes svar är fel, i klartext. Null när det är rätt eller obesvarat. */
export function deduktivMisstag(q: DeduktivFraga, sessionId: string, blandade: boolean, visat: number | null): string | null {
  if (visat === null) return null;
  const g = genomgaDeduktiv(q, sessionId, blandade);
  if (visat === g.rattVisat) return null;
  return q.fraga6 ? misstag6(q.fraga6.sort, q.fraga6.data, q.villkor, g.losning.v6!, visat) : g.misstag[visat] || null;
}

/** Frågorna en nivåtestsession visar: de sparade, annars räknade ur sessionens id. */
export function sessionensFragor(niva: DeduktivNiva, session: { id: string; meta?: unknown }): DeduktivFraga[] {
  const sparade = (session.meta as { fragor?: unknown } | null)?.fragor;
  const lista = Array.isArray(sparade) ? sparade.map((id) => hittaDeduktivFraga(String(id))) : [];
  if (lista.length && lista.every((q): q is DeduktivFraga => !!q)) return lista;
  return valjFragor(niva, session.id, FRAGOR_PER_SESSION, deduktivVersion(session.meta));
}

/** Allt klienten behöver om en sessionsrad: uppgifterna, och genomgången när testet är avslutat. */
export function deduktivInnehall(session: {
  id: string;
  test_type?: string | null;
  meta?: unknown;
  completed_at?: string | null;
}): { fragor: VisadDeduktiv[]; genomgang: GenomgangDeduktiv[] | null } {
  if (!arDeduktivTestTyp(session.test_type)) return { fragor: [], genomgang: null };
  const niva = nivaForTestTyp(session.test_type);
  const blandade = arBlandad(session.meta);
  const urval = sessionensFragor(niva, session);
  return {
    fragor: urval.map((q) => visaDeduktiv(q, session.id, blandade)),
    genomgang: session.completed_at ? urval.map((q) => genomgaDeduktiv(q, session.id, blandade)) : null,
  };
}

const PER_ID = new Map(allaFragor().map((q) => [q.id, q]));

export function hittaDeduktivFraga(id: string): DeduktivFraga | undefined {
  return PER_ID.get(id);
}

/** Dömer ett svar: visat index in, originalindex lagras och rättas. Null när indexet inte finns. */
export function bedomDeduktivSvar(q: DeduktivFraga, sessionId: string, blandade: boolean, visat: unknown) {
  if (typeof visat !== 'number' || !Number.isInteger(visat)) return null;
  if (paBrade(q)) {
    // Placeringen är talet (d6/svar.ts): samma tal lagras, visas och jämförs med lösningens.
    const v = avkoda(q.fraga6!.data, visat);
    return v && gar(q.fraga6!.data, v) ? { selected: visat, visat, correct: visat === q.correctAnswer } : null;
  }
  const selected = tillOriginal(perm(q, sessionId, blandade), visat);
  if (selected < 0) return null;
  return { selected, visat, correct: selected === q.correctAnswer };
}

/** Poängen: svar vars originalindex är uppgiftens facit, räknat om mot banken. */
export function rattaDeduktivSvar(answers: readonly unknown[]): number {
  const facit = new Map(allaFragor().map((q) => [q.id, q.correctAnswer]));
  let ratt = 0;
  for (const rad of answers) {
    const a = (rad ?? {}) as { q_id?: unknown; selected?: unknown };
    if (typeof a.q_id === 'string' && typeof a.selected === 'number' && facit.get(a.q_id) === a.selected) ratt++;
  }
  return ratt;
}

/** Frågestatistiken (kontrakt-kalibrering): en rad per besvarad uppgift, test_kind deduktiv. */
export function deduktivStatistik(answers: readonly { q_id: string; correct: boolean; time_spent?: number; selected: number }[]) {
  return answers.map((a) => ({ fraga_id: a.q_id, test_kind: 'deduktiv', correct: a.correct, tid_s: a.time_spent ?? 0, selected: a.selected, typ: 'klassisk' }));
}
