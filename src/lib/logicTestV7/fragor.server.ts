// src/lib/logicTestV7/fragor.server.ts
// =============================================================================
// Serverns enda väg från frågebank till det klienten får se.
//
// - Urvalet (vilka frågor) kommer som förut ur selectQuestions/selectProv,
//   seedat på sessionId.
// - Alternativens ordning kommer ur blanda.ts, seedat på sessionId + frågans
//   id, och bara för sessioner med meta.alternativ_blandade.
// - Klienten får aldrig correctAnswer under testet. Genomgången efter
//   avslutat test får rätt svar som visat index.
// - Svar-rutterna dömer här: visat index in, originalindex lagras.
//
// Importeras bara från serverkod (route handlers, server components,
// getRunData/getResultsData). Banken med facit får inte hamna i klientpaketet;
// testet i __tests__/klientpaket.test.ts vaktar det.
// =============================================================================

import type { SupabaseClient } from '@supabase/supabase-js';
import questionBankV5 from '@/lib/logicTestV5/questionBank.v5.json';
import {
  selectQuestionsForSession,
  selectAvanceradQuestionsForSession,
  selectExpertQuestionsForSession,
  GRUND_POOL,
  AVANCERAD_POOL,
  EXPERT_POOL,
  GRUND_3C,
  AVANCERAD_3C,
  EXPERT_3C,
  GRUND_V3,
  AVANCERAD_V3,
  EXPERT_V3,
  EXPERT_PLUS,
  ALLA_MATRISFRAGOR,
  BANK_VERSION,
  BANK_VERSION_META,
  QUESTIONS_PER_SESSION,
  poolFor,
  bankVersion,
  type BankVersion,
} from './selectQuestions.v7';
import { PROV_PER_LEVEL, selectProvQuestionsForSession } from './selectProv.v7';
import { AVANCERAD_V8, EXPERT_V8, GRUND_V8 } from './m8/bank.server';
import { sparatUrval, valjUr } from './urval4';
import {
  arBlandad,
  BLANDAD_META,
  permutationForSession,
  tillOriginal,
} from './blanda';
import { genomgaFraga, visaFraga } from './visning';
import type { GenomgangsFraga, LayeredQuestion, VisadFraga } from './layered.v7';

export { genomgaFraga, visaFraga };

export type MatrisSlug =
  | 'matrislogik-grund'
  | 'matrislogik-avancerad'
  | 'matrislogik-expert'
  | 'matrislogik-prov';

// Urvalet per slug och bankversion (meta.bank_version, spec-rummen 15).
// Version 1: de 28 frusna per nivå, som före våg 3c. Version 2: alla valbara.
const URVAL: Record<MatrisSlug, (sessionId: string, version: BankVersion) => LayeredQuestion[]> = {
  'matrislogik-grund': (id, v) => selectQuestionsForSession(id, undefined, v),
  'matrislogik-avancerad': (id, v) => selectAvanceradQuestionsForSession(id, undefined, v),
  'matrislogik-expert': (id, v) => selectExpertQuestionsForSession(id, undefined, v),
  'matrislogik-prov': (id, v) => selectProvQuestionsForSession(id, v),
};

const PER_ID = new Map(ALLA_MATRISFRAGOR.map((q) => [q.id, q]));

/** Sessionens frågor: det sparade urvalet (bankversion 4), annars det seedade. */
function fragorFor(slug: MatrisSlug, sessionId: string, version: BankVersion, meta: unknown): LayeredQuestion[] {
  const urval = sparatUrval(meta)?.map((id) => PER_ID.get(id));
  if (urval?.every((q) => q !== undefined)) return urval as LayeredQuestion[];
  return URVAL[slug](sessionId, version);
}

/** Bankversion 4: testets frågor, osedda först. Sparas i meta.urval när sessionen skapas. */
export function valjUrval4(slug: MatrisSlug, fro: string, sedda: ReadonlySet<string>): string[] {
  if (slug !== 'matrislogik-prov') {
    const niva = slug === 'matrislogik-expert' ? 'expert' : slug === 'matrislogik-avancerad' ? 'avancerad' : 'grund';
    return valjUr(poolFor(niva, 4), fro, QUESTIONS_PER_SESSION, { sedda }).map((q) => q.id);
  }
  const ut: LayeredQuestion[] = [];
  for (const niva of ['grund', 'avancerad', 'expert'] as const) {
    ut.push(...valjUr(poolFor(niva, 4), `${fro}:${niva}`, PROV_PER_LEVEL, { sedda, redan: ut }));
  }
  return valjUr(ut, `${fro}:order`, ut.length, { perSort: Infinity }).map((q) => q.id);
}

export function arMatrisSlug(slug: string): slug is MatrisSlug {
  return slug in URVAL;
}

/**
 * Sessionens test_type till slug. Grund lagras med kolumnens default
 * 'matrislogik'.
 */
export function slugForTestType(testType: string | null | undefined): MatrisSlug {
  switch (testType) {
    case 'matrislogik-avancerad':
      return 'matrislogik-avancerad';
    case 'matrislogik-expert':
      return 'matrislogik-expert';
    case 'matrislogik-prov':
      return 'matrislogik-prov';
    default:
      return 'matrislogik-grund';
  }
}

/** Testets frågor så som klienten ska visa dem. */
export function visadeFragor(
  slug: MatrisSlug,
  sessionId: string,
  blandade: boolean,
  version: BankVersion = 1,
  meta?: unknown
): VisadFraga[] {
  return fragorFor(slug, sessionId, version, meta).map((q) => visaFraga(q, sessionId, blandade));
}

/** Genomgångens frågor. Anropas bara för avslutade sessioner. */
export function genomgangsFragor(
  slug: MatrisSlug,
  sessionId: string,
  blandade: boolean,
  version: BankVersion = 1,
  meta?: unknown
): GenomgangsFraga[] {
  return fragorFor(slug, sessionId, version, meta).map((q) => genomgaFraga(q, sessionId, blandade));
}

/**
 * Allt klienten behöver om en sessionsrad: frågorna i visad ordning, och
 * genomgången (med rätt svar) först när testet är avslutat.
 */
export function matrisInnehall(session: {
  id: string;
  test_type?: string | null;
  meta?: unknown;
  completed_at?: string | null;
}): { fragor: VisadFraga[]; genomgang: GenomgangsFraga[] | null } {
  const slug = slugForTestType(session.test_type);
  const blandade = arBlandad(session.meta);
  // Test- och resultatsida läser bankversionen ur samma meta (spec 15).
  const version = bankVersion(session.meta);
  return {
    fragor: visadeFragor(slug, session.id, blandade, version, session.meta),
    genomgang: session.completed_at ? genomgangsFragor(slug, session.id, blandade, version, session.meta) : null,
  };
}

/* ------------------------------ Rättningen ------------------------------ */

type BankFraga = { id: string; correctAnswer: number; options: unknown[] };

const V5 = questionBankV5 as unknown as BankFraga[];
const G = GRUND_POOL as unknown as BankFraga[];
const A = AVANCERAD_POOL as unknown as BankFraga[];
const E = EXPERT_POOL as unknown as BankFraga[];
// Våg 3c: nya frågor rättas i samma rutter som sin nivå, så att passen kan
// dra dem utan att rättningen behöver byggas om.
const G3 = GRUND_3C as unknown as BankFraga[];
const A3 = AVANCERAD_3C as unknown as BankFraga[];
const E3 = EXPERT_3C as unknown as BankFraga[];
// Bank_version 3: nya filer och plus-bandet rättas på samma sätt.
const GV3 = GRUND_V3 as unknown as BankFraga[];
const AV3 = AVANCERAD_V3 as unknown as BankFraga[];
const EV3 = [...EXPERT_V3, ...EXPERT_PLUS] as unknown as BankFraga[];
// Bankversion 8 (träningen) och 4 (de vanliga testen).
const G8 = GRUND_V8 as unknown as BankFraga[];
const A8 = AVANCERAD_V8 as unknown as BankFraga[];
const E8 = EXPERT_V8 as unknown as BankFraga[];

/**
 * Bankerna varje svar-rutt slår upp facit i. V5 ligger kvar för sessioner
 * som startades innan V7 (de visas inte längre, men kan rättas).
 */
export const BANK_FOR_RUTT = {
  /** /api/logicTestV4/answer: grund och expert (plus V5). */
  v4: [...V5, ...G, ...E, ...G3, ...E3, ...GV3, ...EV3, ...G8, ...E8],
  /** /api/logicTestV6/answer: avancerad. */
  v6: [...A, ...A3, ...AV3, ...A8],
  /** /api/logicTestProv/answer: alla nivåer. */
  prov: [...V5, ...G, ...A, ...E, ...G3, ...A3, ...E3, ...GV3, ...AV3, ...EV3, ...G8, ...A8, ...E8],
} as const;

export function hittaFraga(
  bank: readonly BankFraga[],
  questionId: string
): BankFraga | undefined {
  return bank.find((q) => q.id === questionId);
}

export interface BedomtSvar {
  /** Originalindex i banken. Det som lagras och rättas. */
  selected: number;
  /** Positionen hon klickade på. */
  visat: number;
  correct: boolean;
}

/**
 * Dömer ett svar. `visat` är positionen klienten skickade; servern räknar
 * om till originalindex med sessionens permutation och jämför mot facit.
 * Null när indexet inte finns bland alternativen.
 */
export function bedomSvar(
  q: BankFraga,
  sessionId: string,
  blandade: boolean,
  visat: unknown
): BedomtSvar | null {
  if (typeof visat !== 'number' || !Number.isInteger(visat)) return null;
  const perm = permutationForSession(sessionId, q, blandade);
  const selected = tillOriginal(perm, visat);
  if (selected < 0) return null;
  return { selected, visat, correct: selected === q.correctAnswer };
}

const FACIT = new Map(BANK_FOR_RUTT.prov.map((q) => [q.id, q.correctAnswer]));

/**
 * Poängen för en matrissession: antal svar vars originalindex (`selected`)
 * är frågans facit. Räknas om mot banken i stället för att lita på svarets
 * `correct`, så att poängen bara beror på vad hon valde. Anroparen skickar
 * redan unika svar (unikaSvar i src/lib/tests/sparaSvar.ts).
 */
export function rattaMatrisSvar(answers: readonly unknown[]): number {
  let ratt = 0;
  for (const rad of answers) {
    const a = (rad ?? {}) as { q_id?: unknown; selected?: unknown };
    if (typeof a.q_id !== 'string' || typeof a.selected !== 'number') continue;
    const facit = FACIT.get(a.q_id);
    if (facit !== undefined && facit === a.selected) ratt++;
  }
  return ratt;
}

/* ------------------------------ Percentilen ------------------------------ */

/**
 * Begränsar en percentilfråga mot logic_test_v4_sessions till sessionens
 * bankversion (spec-rummen 15): ett 15-frågorstest ur 90 frågor jämförs inte
 * med ett ur 28. Version 2 och 3: meta.bank_version = 2 respektive 3.
 * Version 1: fältet saknas.
 * Regeln om minst 25 sessioner gäller per version, så percentilen börjar om
 * på version 2.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function medBankversion<Q extends { eq: any; is: any }>(fraga: Q, version: BankVersion): Q {
  return version === 1 ? fraga.is('meta->>bank_version', null) : fraga.eq('meta->>bank_version', String(version));
}

export { bankVersion };
export type { BankVersion };

/* ---------------------------- Nya sessioner ---------------------------- */

/**
 * Urvalet till en ny vanlig session i bankversion 4, annars tomt. Kan
 * historiken inte läsas väljs frågorna utan den: testet ska alltid starta.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function urvalMeta(client: SupabaseClient<any>, table: string, row: Record<string, unknown>): Promise<{ urval?: string[] }> {
  if ((BANK_VERSION as number) < 4 || table !== 'logic_test_v4_sessions' || typeof row.user_id !== 'string') return {};
  const { data } = await client
    .from(table)
    .select('answers')
    .eq('user_id', row.user_id)
    .order('created_at', { ascending: false })
    .limit(100);
  const sedda = new Set<string>();
  for (const r of (data ?? []) as { answers?: unknown }[]) {
    if (Array.isArray(r.answers)) for (const s of r.answers) if (typeof s?.q_id === 'string') sedda.add(s.q_id);
  }
  return { urval: valjUrval4(slugForTestType(row.test_type as string | undefined), crypto.randomUUID(), sedda) };
}

/** PostgREST/Postgres-koderna för en kolumn som inte finns. */
function saknarKolumn(error: { code?: string; message?: string } | null): boolean {
  if (!error) return false;
  return (
    error.code === 'PGRST204' ||
    error.code === '42703' ||
    /\bmeta\b/.test(error.message ?? '')
  );
}

/**
 * Skapar en rad med meta.alternativ_blandade och meta.bank_version: 2 satta
 * (alla anropare är klassiska matrissessioner: grund, avancerad, expert,
 * provet och smakprovet). Finns inte kolumnen
 * (migreringen 20261010200000_alternativ_blandade ännu inte körd) skapas raden
 * utan flaggan, och testet beter sig som före fixen i stället för att falla.
 */
export async function skapaMedBlandning<T = Record<string, unknown>>(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  client: SupabaseClient<any>,
  table: string,
  row: Record<string, unknown>,
  select = '*'
): Promise<{ data: T | null; error: { code?: string; message?: string } | null }> {
  const meta = { ...BLANDAD_META, ...BANK_VERSION_META, ...(await urvalMeta(client, table, row)) };
  const forsta = await client
    .from(table)
    // Nya klassiska sessioner (grund, avancerad, expert, provet, smakprovet)
    // får både blandningen och bankversion 2 (spec-rummen 15).
    .insert({ ...row, meta })
    .select(select)
    .single();
  if (!forsta.error || !saknarKolumn(forsta.error)) {
    return { data: forsta.data as T | null, error: forsta.error };
  }
  console.error(
    `[blandning] ${table}.meta saknas, sessionen skapas oblandad. Kör migreringen alternativ_blandade.`
  );
  const utanMeta = select
    .split(',')
    .map((c) => c.trim())
    .filter((c) => c !== 'meta')
    .join(', ');
  const andra = await client.from(table).insert(row).select(utanMeta).single();
  return { data: andra.data as T | null, error: andra.error };
}
