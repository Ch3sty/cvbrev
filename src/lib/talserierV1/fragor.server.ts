// src/lib/talserierV1/fragor.server.ts
// =============================================================================
// Serverns väg från talseriebanken till det klienten får se, och rättningen.
// Samma mönster som deduktivV1/fragor.server.ts, med en skillnad: alternativen
// blandas aldrig (de står sorterade som en tallinje), så visat index är
// originalindex.
// =============================================================================

import { arV6, talserieMedId, valjTalserier, talserieVersion, FRAGOR_PER_SESSION, TALSERIE_VERSION, TIDSGRANS_S, type AllaTalserier } from './select';
import { genomga6, ledtrad6, regel6 } from './m6/motor';
import { arSkrivet, kodaSvar, talUrSvar, misstag6, type Facit6, type Visad6 } from './m6/rita';
import { sort6, SORT } from './m6/sorter';
import type { GenomgangTalserie, TalserieFraga, TalserieNiva, VisadTalserie } from './types';

export const TALSERIE_TEST_TYPER = ['talserier-grund', 'talserier-avancerad', 'talserier-expert'] as const;
export type TalserieTestTyp = (typeof TALSERIE_TEST_TYPER)[number];

export function arTalserieTestTyp(t: unknown): t is TalserieTestTyp {
  return typeof t === 'string' && (TALSERIE_TEST_TYPER as readonly string[]).includes(t);
}

export function nivaForTalserieTestTyp(t: TalserieTestTyp): TalserieNiva {
  return t.slice('talserier-'.length) as TalserieNiva;
}

/** Meta på varje ny talseriesession. */
export function talserieMeta(niva: TalserieNiva) {
  return { talserie_version: TALSERIE_VERSION, antal: FRAGOR_PER_SESSION, tidsgrans_s: TIDSGRANS_S[niva] } as const;
}

/** Genomgången i version 6. */
export interface Genomgang6 extends Facit6 {
  id: string;
  rattVisat: number;
  /** Alltid tom: feltexterna ligger per ruta i `fel`. */
  misstag: string[];
}

export function visaTalserie(q: AllaTalserier): VisadTalserie | Visad6 {
  return arV6(q) ? { id: q.id, form: q.form, rad: q.rad, val: q.val } : visaGammal(q);
}

export function genomgaTalserie(q: AllaTalserier): GenomgangTalserie | Genomgang6 {
  return arV6(q) ? { id: q.id, ...genomga6(q), rattVisat: kodaSvar(q, q.facit)!, misstag: [] } : genomgaGammal(q);
}

function visaGammal(q: TalserieFraga): VisadTalserie {
  return { id: q.id, difficulty: q.difficulty, visade: q.visade, luckor: q.luckor, options: q.options };
}

function genomgaGammal(q: TalserieFraga): GenomgangTalserie {
  return { ...visaGammal(q), family: q.family, regel: q.regel, bagar: q.bagar, rattVisat: q.correctAnswer, misstag: q.misstag };
}

/** Allt klienten behöver om en sessionsrad: uppgifterna, och genomgången när testet är avslutat. */
export function talserieInnehall(session: { id: string; test_type?: string | null; meta?: unknown; completed_at?: string | null }): {
  fragor: (VisadTalserie | Visad6)[];
  genomgang: (GenomgangTalserie | Genomgang6)[] | null;
} {
  if (!arTalserieTestTyp(session.test_type)) return { fragor: [], genomgang: null };
  // Från version 6 sparas urvalet i sessionen (osedda först beror på vad hon sett). Utan det: seedat på sessionens id.
  const sparade = (session.meta as { fragor?: unknown } | null)?.fragor;
  const urMeta = Array.isArray(sparade) ? sparade.map((id) => talserieMedId(String(id))).filter((q): q is AllaTalserier => !!q) : [];
  const urval = urMeta.length ? urMeta : valjTalserier(nivaForTalserieTestTyp(session.test_type), session.id, FRAGOR_PER_SESSION, talserieVersion(session.meta));
  return { fragor: urval.map(visaTalserie), genomgang: session.completed_at ? urval.map(genomgaTalserie) : null };
}

export const hittaTalserie = talserieMedId;

/** Sorten frågan räknas i, också för de gamla frågorna. */
export function talserieSort(q: AllaTalserier): string {
  return arV6(q) ? q.sort : sort6(q.family) ?? q.family;
}

/** Regeln i en mening. */
export const talserieRegel = (q: AllaTalserier): string => (arV6(q) ? regel6(q) : q.regel);
/** Vad ett fel svar beror på, null när svaret är rätt eller obesvarat. */
export function talserieMisstag(q: AllaTalserier, valt: number): string | null {
  if (!arV6(q)) return q.misstag[valt] || null;
  return misstag6(genomga6(q), valt).map((f) => `${f.dom} ${f.varfor}`).join(' ') || null;
}
/** Ledtråden: var man börjar, aldrig svaret. Bara i version 6. */
export const talserieLedtrad = (q: AllaTalserier): string | null => (arV6(q) ? ledtrad6(q) : null);
export const talserieSortNamn = (q: AllaTalserier): string => SORT[talserieSort(q) as keyof typeof SORT] ?? talserieSort(q);

/**
 * Dömer ett svar. Gamla frågor: index i den sorterade listan. Version 6: se
 * kodaSvar i m6/rita.ts. Tal skrivna med egna siffror godtas bara i träningen
 * (`skrivet`). Null när svaret inte hör till frågan.
 */
export function bedomTalserieSvar(q: AllaTalserier, valt: unknown, skrivet = false) {
  if (arV6(q)) {
    if (typeof valt !== 'number' || (arSkrivet(valt) && !skrivet)) return null;
    const tal = talUrSvar(q, valt);
    return tal ? { selected: valt, visat: valt, correct: tal.every((v, k) => v === q.facit[k]) } : null;
  }
  if (typeof valt !== 'number' || !Number.isInteger(valt) || valt < 0 || valt >= q.options.length) return null;
  return { selected: valt, visat: valt, correct: valt === q.correctAnswer };
}

/** Poängen räknad om mot banken. */
export function rattaTalserieSvar(answers: readonly unknown[]): number {
  let ratt = 0;
  for (const rad of answers) {
    const a = (rad ?? {}) as { q_id?: unknown; selected?: unknown };
    const q = typeof a.q_id === 'string' ? talserieMedId(a.q_id) : undefined;
    if (q && bedomTalserieSvar(q, a.selected)?.correct) ratt++;
  }
  return ratt;
}

/** Frågestatistiken: en rad per besvarad uppgift, test_kind talserie. */
export function talserieStatistik(answers: readonly { q_id: string; correct: boolean; time_spent?: number; selected: number }[]) {
  return answers.map((a) => ({ fraga_id: a.q_id, test_kind: 'talserie', correct: a.correct, tid_s: a.time_spent ?? 0, selected: a.selected, typ: 'klassisk' }));
}
