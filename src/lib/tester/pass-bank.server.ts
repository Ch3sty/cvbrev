// src/lib/tester/pass-bank.server.ts
// =============================================================================
// Banken bakom text- och sifferpassen: poolerna per nivå i
// underlagsversionen, uppslaget över alla versioner, familjerna per underlag
// och klientens form utan facit. Bara servern: bankerna och facit ska inte
// ligga i klientpaketet.
// =============================================================================

import 'server-only';
import type { Jamfor5 } from '@/lib/verbalV5/typer';
import { POOL_V5 as VERBAL_GRUND } from '@/lib/verbalTestV1/selectPassages.v1';
import { POOL_V5 as VERBAL_AVANCERAD } from '@/lib/verbalTestV2/selectPassages.v2';
import { PROV_MERGED_BANK as VERBAL_ALLA } from '@/lib/verbalTestProv/selectProv';
import { PROV_MERGED_BANK as NUM_ALLA } from '@/lib/numericalTestProv/selectProv';
import { familj6, familjer6, giltigt6, hittaFraga6, plats6, POOL6, type Question6 } from '@/lib/numeriskV6/bank';
import type { Facit6, Fraga6, Underlag6 } from '@/lib/numeriskV6/typer';
import { alternativSeed, blandaAlternativ } from '@/lib/logicTestV7/blanda';
import { visningstitel } from './titel';
import type { NumeriskLosning } from '@/lib/numericalTest/types';
import {
  VERBALA_SVAR,
  VN_FAMILJER,
  VN_MINST_AV_TYP,
  type VnKind,
  type VnNiva,
  type VnPunkt,
  type VnFacitData,
  type VnUnderlag,
} from './pass-typer';

export interface VerbalPastaende {
  text: string;
  correctAnswer: string;
  explanation?: string;
  typ?: string;
  /** Omgång 3: meningarna i texten som avgör påståendet, och den närmaste som inte räcker. */
  stod?: string[];
  narmast?: string;
  /** Underlagsversion 5: stället som avgör och orden som jämförs. */
  jamfor?: Jamfor5;
}
export interface VerbalText {
  id: string;
  title: string;
  topic?: string;
  text: string;
  statements: VerbalPastaende[];
}
export interface NumAlternativ {
  id: string;
  text: string;
  isCorrect?: boolean;
  misstag?: { typ?: string };
}
export interface NumFraga {
  id: string;
  questionText: string;
  options: NumAlternativ[];
  correctAnswerId: string;
  explanation?: string;
  /** Omgång 3: räknevägen och vad frågan använder i underlaget. */
  losning?: NumeriskLosning;
  /** Verbalt expert: meningarna som avgör svaret. */
  stod?: string[];
  /** Underlagsversion 6: svarssättet, utan facit. */
  fraga6?: Fraga6;
}
export interface NumUnderlag {
  id: string;
  title: string;
  topic?: string;
  type?: string;
  contextText?: string;
  dataTable?: VnUnderlag['tabell'];
  chartData?: unknown;
  num6?: Underlag6;
  questions: NumFraga[];
}

const POOLER: Record<VnKind, Record<VnNiva, readonly { id: string }[]>> = {
  verbal: { grund: VERBAL_GRUND as unknown as VerbalText[], avancerad: VERBAL_AVANCERAD as unknown as VerbalText[] },
  numerisk: { grund: POOL6.grund as unknown as NumUnderlag[], avancerad: POOL6.avancerad as unknown as NumUnderlag[] },
};

const VERBAL_PER_ID = new Map<string, VerbalText>((VERBAL_ALLA as unknown as VerbalText[]).map((p) => [p.id, p]));
const NUM_PER_ID = new Map<string, NumUnderlag>((NUM_ALLA as unknown as NumUnderlag[]).map((p) => [p.id, p]));
const NUM_FRAGA = new Map<string, NumFraga>([...NUM_PER_ID.values()].flatMap((p) => p.questions.map((q) => [q.id, q] as const)));

/** Passets pool: nivåns texter i underlagsversion 5 och underlag i version 6. */
export function passPool(kind: VnKind, niva: VnNiva): readonly { id: string }[] {
  return POOLER[kind][niva];
}

export function verbalText(id: string): VerbalText | null {
  return VERBAL_PER_ID.get(id) ?? null;
}

export function numUnderlag(id: string): NumUnderlag | null {
  return NUM_PER_ID.get(id) ?? null;
}

export function finnsUnderlag(kind: VnKind, id: string): boolean {
  return kind === 'verbal' ? VERBAL_PER_ID.has(id) : NUM_PER_ID.has(id);
}

/**
 * Familjerna per uppgift i underlaget, i ordning. Verbalt: påståendets typ
 * (frysta texter saknar fältet: 'okand'). Numeriskt: distraktorernas
 * misstagstyper (en fråga kan ha flera).
 */
export function familjerPerUppgift(kind: VnKind, id: string): string[][] {
  if (kind === 'verbal') return (verbalText(id)?.statements ?? []).map((s) => [s.typ ?? 'okand']);
  return (numUnderlag(id)?.questions ?? []).map((q) => q.fraga6 ? familjer6(q as unknown as Question6) : [
    ...new Set(q.options.map((o) => o.misstag?.typ).filter((t): t is string => typeof t === 'string')),
  ]);
}

/** Antal uppgifter i underlaget av familjen. */
export function antalAvFamilj(kind: VnKind, id: string, familj: string): number {
  return familjerPerUppgift(kind, id).filter((f) => f.includes(familj)).length;
}

/** Har underlaget minst VN_MINST_AV_TYP uppgifter av familjen? */
export function harFamilj(kind: VnKind, id: string, familj: string): boolean {
  return familjerPerUppgift(kind, id).filter((f) => f.includes(familj)).length >= VN_MINST_AV_TYP[kind];
}

/** Familjen ett svar räknas i för "Var du tappade": påståendets typ, eller det valda alternativets misstag. */
export function familjForSvar(kind: VnKind, nyckel: string, svar: string | null): string | null {
  if (kind === 'verbal') {
    const [id, i] = splitNyckel(nyckel);
    const typ = verbalText(id)?.statements[Number(i)]?.typ;
    return typ && VN_FAMILJER.verbal.includes(typ) ? typ : null;
  }
  const q = NUM_FRAGA.get(nyckel);
  const q6 = hittaFraga6(nyckel);
  if (q6) return svar === null ? null : svar === q6.correctAnswerId ? familjer6(q6)[0] ?? null : familj6(q6, svar);
  if (q) {
    const vald = q.options.find((o) => o.id === svar);
    const typ = vald?.misstag?.typ;
    if (typ && VN_FAMILJER.numerisk.includes(typ)) return typ;
    // Rätt svar: frågans första misstagstyp i familjelistan, så att också rätt räknas in.
    if (svar === q.correctAnswerId) {
      return q.options.map((o) => o.misstag?.typ).find((t): t is string => !!t && VN_FAMILJER.numerisk.includes(t)) ?? null;
    }
    return null;
  }
  return null;
}

function splitNyckel(nyckel: string): [string, string] {
  const i = nyckel.lastIndexOf(':');
  return i < 0 ? [nyckel, ''] : [nyckel.slice(0, i), nyckel.slice(i + 1)];
}

const VERBALA_ETIKETTER: Record<string, string> = { true: 'Sant', false: 'Falskt', cannot_say: 'Går inte att avgöra' };

/**
 * Underlaget och uppgifterna i klientens form, utan facit. Numeriska
 * alternativ blandas per session och fråga. Riktat textpass: påståendena av
 * familjens typ först (testansvarig 2026-10-12), övriga i textens ordning.
 */
export function klientform(kind: VnKind, id: string, sessionId: string, familj: string | null = null): { underlag: VnUnderlag; punkter: VnPunkt[] } | null {
  if (kind === 'verbal') {
    const p = verbalText(id);
    if (!p) return null;
    const ordning = p.statements.map((s, i) => ({ s, i }));
    if (familj) ordning.sort((a, b) => Number(b.s.typ === familj) - Number(a.s.typ === familj) || a.i - b.i);
    return {
      underlag: { id: p.id, titel: visningstitel(p.title), amne: p.topic ?? null, text: p.text },
      punkter: ordning.map(({ s, i }) => ({
        nyckel: `${p.id}:${i}`,
        text: s.text,
        alternativ: VERBALA_SVAR.map((v) => ({ id: v, text: VERBALA_ETIKETTER[v] })),
      })),
    };
  }
  const p = numUnderlag(id);
  if (!p) return null;
  return {
    underlag: {
      id: p.id,
      titel: visningstitel(p.title),
      amne: p.topic ?? null,
      kontext: p.contextText ?? '',
      tabell: p.dataTable ?? null,
      diagram: p.chartData ?? null,
      ...(p.num6 ? { num6: p.num6 } : {}),
    },
    punkter: p.questions.map((q) => ({
      nyckel: q.id,
      text: q.questionText,
      alternativ: (q.fraga6 ? q : blandaAlternativ(alternativSeed(sessionId, q.id), q)).options.map((o) => ({ id: o.id, text: o.text })),
      ...(q.fraga6 ? { fraga6: q.fraga6 } : {}),
    })),
  };
}

/** Nycklarna i underlaget, i ordning. */
export function nycklarFor(kind: VnKind, id: string): string[] {
  if (kind === 'verbal') return (verbalText(id)?.statements ?? []).map((_, i) => `${id}:${i}`);
  return (numUnderlag(id)?.questions ?? []).map((q) => q.id);
}

/**
 * Det strukturerade facit för en uppgift (omgång 3, steg 2b): bara fält som
 * finns i banken, null när inget finns. Avslöjar svaret, så det får bara
 * följa med rättningen.
 */
export function vnFacitData(q: { losning?: NumeriskLosning; stod?: string[]; narmast?: string; jamfor?: Jamfor5; facit6?: Facit6 } | null | undefined): VnFacitData | null {
  if (!q) return null;
  const ut: VnFacitData = {};
  if (q.losning && Array.isArray(q.losning.steg)) ut.losning = q.losning;
  if (Array.isArray(q.stod)) ut.stod = q.stod.filter((s) => typeof s === 'string');
  if (typeof q.narmast === 'string' && q.narmast.trim()) ut.narmast = q.narmast;
  if (q.jamfor) ut.jamfor = q.jamfor;
  if (q.facit6) ut.num6 = q.facit6;
  return ut.num6 || ut.losning || ut.stod?.length || ut.narmast || ut.jamfor ? ut : null;
}

/**
 * Rättningen av ett svar: rätt svar, förklaringen och originalindex (för
 * frågestatistiken). Null när nyckeln inte hör till underlaget eller svaret
 * inte är ett giltigt svar.
 */
export function ratta(
  kind: VnKind,
  underlagId: string,
  nyckel: string,
  svar: unknown,
  sessionId: string
): { correct: boolean; ratt: string; forklaring: string | null; vnFacit: VnFacitData | null; selected: number; visat: number } | null {
  if (typeof svar !== 'string') return null;
  if (kind === 'verbal') {
    const [id, i] = splitNyckel(nyckel);
    if (id !== underlagId) return null;
    const s = verbalText(id)?.statements[Number(i)];
    const idx = (VERBALA_SVAR as readonly string[]).indexOf(svar);
    if (!s || idx < 0) return null;
    return { correct: svar === s.correctAnswer, ratt: s.correctAnswer, forklaring: s.explanation ?? null, vnFacit: vnFacitData(s), selected: idx, visat: idx };
  }
  const q = numUnderlag(underlagId)?.questions.find((x) => x.id === nyckel);
  if (!q) return null;
  if (q.fraga6) {
    const q6 = q as unknown as Question6;
    if (!giltigt6(q6, svar)) return null;
    const plats = plats6(q6, svar);
    return { correct: svar === q6.correctAnswerId, ratt: q6.correctAnswerId, forklaring: q6.explanation, vnFacit: vnFacitData(q6), selected: plats, visat: plats };
  }
  const selected = q.options.findIndex((o) => o.id === svar);
  if (selected < 0) return null;
  const { permutation } = blandaAlternativ(alternativSeed(sessionId, q.id), q);
  return {
    correct: svar === q.correctAnswerId,
    ratt: q.correctAnswerId,
    forklaring: q.explanation ?? null,
    vnFacit: vnFacitData(q),
    selected,
    visat: permutation.indexOf(selected),
  };
}
