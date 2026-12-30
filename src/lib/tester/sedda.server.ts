// src/lib/tester/sedda.server.ts
// =============================================================================
// Vilka texter och underlag hon har haft, och när, i verbalt och numeriskt
// (beställning omgång 2, B2): över text- och sifferpassen, de riktade
// passen, de klassiska testen, provet och övningsprovet. Passen använder
// listan för karensen på 30 dagar, övningsprovet för att välja det hon inte
// haft först.
//
// Klassiska test och provet sparar inte sitt urval: det räknas om ur
// sessionens id och underlagsversion, samma urval som testvyn visade.
// =============================================================================

import 'server-only';
import type { SupabaseClient } from '@supabase/supabase-js';
import { selectPassagesForSession as verbalGrund } from '@/lib/verbalTestV1/selectPassages.v1';
import { selectPassagesForSession as verbalAvancerad } from '@/lib/verbalTestV2/selectPassages.v2';
import { selectPassagesForSession as verbalExpert } from '@/lib/verbalTestExpert/selectPassages';
import { selectProvPassagesForSession as verbalProv } from '@/lib/verbalTestProv/selectProv';
import { selectPassagesForSession as numGrund } from '@/lib/numericalTest/selectPassages';
import { selectPassagesForSession as numAvancerad } from '@/lib/numericalTestV2/selectPassages';
import { selectPassagesForSession as numExpert } from '@/lib/numericalTestExpert/selectPassages';
import { selectProvPassagesForSession as numProv } from '@/lib/numericalTestProv/selectProv';
import { dagSthlm, type Dag } from '@/lib/traning/datum';
import { FRAGOR_PER_SESSION as FIGUR_PER_SESSION, serieVersion, valjFragor as valjFigurserier } from '@/lib/figurserierV1/select';
import { FRAGOR_PER_SESSION as DEDUKTIV_PER_SESSION, deduktivVersion, valjFragor as valjDeduktiva } from '@/lib/deduktivV1/select';
import { FRAGOR6 } from '@/lib/deduktivV1/d6/till';
import { sparadeDelar, underlagsVersion, type UnderlagVersion } from './underlagVersion';
import type { VnKind } from './pass-typer';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Klient = SupabaseClient<any, any, any>;

type Valj = (id: string, v: UnderlagVersion) => { id: string }[];

/** test_type till urvalet för sessioner som inte sparar sitt urval. */
const KLASSISKA: Record<VnKind, Record<string, Valj>> = {
  verbal: {
    'verbal-resonemang': (id, v) => verbalGrund(id, undefined, v),
    'verbal-reasoning': (id, v) => verbalGrund(id, undefined, v),
    'verbal-resonemang-v2': (id, v) => verbalAvancerad(id, undefined, v),
    'verbal-reasoning-v2': (id, v) => verbalAvancerad(id, undefined, v),
    'verbal-resonemang-expert': (id, v) => verbalExpert(id, undefined, v),
    'verbal-resonemang-prov': (id, v) => verbalProv(id, v),
  },
  numerisk: {
    'numerical-reasoning': (id, v) => numGrund(id, undefined, v),
    'numeriskt-test': (id, v) => numGrund(id, undefined, v),
    'numerical-reasoning-v2': (id, v) => numAvancerad(id, undefined, v),
    'numeriskt-test-v2': (id, v) => numAvancerad(id, undefined, v),
    'numerical-reasoning-expert': (id, v) => numExpert(id, undefined, v),
    'numerical-reasoning-prov': (id, v) => numProv(id, v),
  },
};

/** Typerna som sparar sitt urval i meta: övningsprovet (delar) och passen (underlag_id). */
const MED_META: Record<VnKind, string[]> = {
  verbal: ['verbal-general', 'verbal-pass', 'verbal-riktat', 'verbal-nivakoll'],
  numerisk: ['numerisk-general', 'numerisk-pass', 'numerisk-riktat', 'numerisk-nivakoll'],
};

export function seddaTestTyper(kind: VnKind): string[] {
  return [...Object.keys(KLASSISKA[kind]), ...MED_META[kind]];
}

export interface SeddRad {
  id: string;
  test_type: string | null;
  meta: unknown;
  created_at: string;
}

/** Underlagen en session visade. Ren, för tester. */
export function underlagForSession(kind: VnKind, rad: SeddRad): string[] {
  const t = rad.test_type ?? '';
  const valj = KLASSISKA[kind][t];
  // Från underlagsversion 5 (verbalt) och 6 (numeriskt) sparar nivåtesten sitt urval.
  const sparade = t in KLASSISKA[kind] ? sparadeDelar(rad.meta) : null;
  if (sparade) return sparade;
  if (valj) {
    try {
      return valj(rad.id, underlagsVersion(rad.meta)).map((p) => p.id);
    } catch {
      return [];
    }
  }
  const m = (rad.meta ?? {}) as { delar?: unknown; underlag_id?: unknown };
  if (Array.isArray(m.delar)) return m.delar.filter((d): d is string => typeof d === 'string');
  if (typeof m.underlag_id === 'string') return [m.underlag_id];
  return [];
}

/** Senast sedd dag per underlag, ur raderna. Ren, för tester. */
export function seddaUrRader(kind: VnKind, rader: readonly SeddRad[]): Map<string, Dag> {
  const ut = new Map<string, Dag>();
  for (const r of rader) {
    const dag = dagSthlm(r.created_at);
    for (const id of underlagForSession(kind, r)) {
      const forra = ut.get(id);
      if (!forra || forra < dag) ut.set(id, dag);
    }
  }
  return ut;
}

/** Läser hennes sessioner av slaget (de senaste 300) och räknar fram de sedda underlagen. */
export async function lasSeddaUnderlag(admin: Klient, userId: string, kind: VnKind): Promise<{ sedda: Map<string, Dag>; rader: SeddRad[] }> {
  const { data, error } = await admin
    .from('logic_test_v4_sessions')
    .select('id, test_type, meta, created_at')
    .eq('user_id', userId)
    .in('test_type', seddaTestTyper(kind))
    .order('created_at', { ascending: false })
    .limit(300);
  if (error) throw error;
  const rader = (data ?? []) as SeddRad[];
  return { sedda: seddaUrRader(kind, rader), rader };
}

/* ------------------------------ Figurserier ------------------------------ */
// Beställning omgång 3, A3: slaget figurserie räknas över de klassiska
// nivåtesten (urvalet räknas om ur sessionens id), figurpasset och
// övningsprovet (frågornas id i meta.fragor).

export const FIGUR_KLASSISKA = ['figurserier-grund', 'figurserier-avancerad', 'figurserier-expert'] as const;
export const FIGUR_MED_META = ['figurserie-pass', 'figurserie-prov', 'figurserie-nivakoll'] as const;

export function seddaFigurTestTyper(): string[] {
  return [...FIGUR_KLASSISKA, ...FIGUR_MED_META];
}

/** Frågorna en session visade. Ren, för tester. */
export function figurerForSession(rad: SeddRad): string[] {
  const t = rad.test_type ?? '';
  // Från bankversion 6 sparar även nivåtestet sitt urval.
  const sparat = Array.isArray((rad.meta as { fragor?: unknown } | null)?.fragor);
  if (!sparat && (FIGUR_KLASSISKA as readonly string[]).includes(t)) {
    const niva = t.slice('figurserier-'.length) as 'grund' | 'avancerad' | 'expert';
    return valjFigurserier(niva, rad.id, FIGUR_PER_SESSION, serieVersion(rad.meta)).map((q) => q.id);
  }
  // Övningsprovet sparar sitt urval i meta.delar, passen och Nivåkollen i meta.fragor.
  const m = (rad.meta ?? {}) as { fragor?: unknown; delar?: unknown };
  const lista = Array.isArray(m.fragor) ? m.fragor : Array.isArray(m.delar) ? m.delar : [];
  return lista.filter((d): d is string => typeof d === 'string');
}

/** Senast sedd dag per figurseriefråga. Ren, för tester. */
export function seddaFigurerUrRader(rader: readonly SeddRad[]): Map<string, Dag> {
  const ut = new Map<string, Dag>();
  for (const r of rader) {
    const dag = dagSthlm(r.created_at);
    for (const id of figurerForSession(r)) {
      const forra = ut.get(id);
      if (!forra || forra < dag) ut.set(id, dag);
    }
  }
  return ut;
}

/** Läser hennes senaste 300 sessioner med figurserier. */
export async function lasSeddaFigurer(admin: Klient, userId: string): Promise<Map<string, Dag>> {
  const { data, error } = await admin
    .from('logic_test_v4_sessions')
    .select('id, test_type, meta, created_at')
    .eq('user_id', userId)
    .in('test_type', seddaFigurTestTyper())
    .order('created_at', { ascending: false })
    .limit(300);
  if (error) throw error;
  return seddaFigurerUrRader((data ?? []) as SeddRad[]);
}

/* ------------------------------ Deduktivt ------------------------------- */
// Testplanen steg 1 (2026-11-09): slaget deduktiv räknas över de klassiska
// nivåtesten (urvalet räknas om ur sessionens id och bankversion),
// deduktivpasset, Nivåkollen och övningsprovet (uppgifternas id i
// meta.fragor eller meta.delar).

export const DEDUKTIV_KLASSISKA = ['deduktiv-grund', 'deduktiv-avancerad', 'deduktiv-expert'] as const;
export const DEDUKTIV_MED_META = ['deduktiv-pass', 'deduktiv-nivakoll', 'deduktiv-prov'] as const;

export function seddaDeduktivTestTyper(): string[] {
  return [...DEDUKTIV_KLASSISKA, ...DEDUKTIV_MED_META];
}

/** Uppgifterna en deduktiv session visade. Ren, för tester. */
export function deduktivaForSession(rad: SeddRad): string[] {
  const t = rad.test_type ?? '';
  // Från bankversion 6 sparar även nivåtestet sitt urval.
  const sparat = Array.isArray((rad.meta as { fragor?: unknown } | null)?.fragor);
  if (!sparat && (DEDUKTIV_KLASSISKA as readonly string[]).includes(t)) {
    const niva = t.slice('deduktiv-'.length) as 'grund' | 'avancerad' | 'expert';
    return valjDeduktiva(niva, rad.id, DEDUKTIV_PER_SESSION, deduktivVersion(rad.meta)).map((q) => q.id);
  }
  const m = (rad.meta ?? {}) as { fragor?: unknown; delar?: unknown };
  const lista = Array.isArray(m.fragor) ? m.fragor : Array.isArray(m.delar) ? m.delar : [];
  return lista.filter((d): d is string => typeof d === 'string');
}

const KOPIOR = new Map(FRAGOR6.flatMap((q) => (q.ersatter ? [[q.ersatter, q.id] as const] : [])));
const kopiaAv = (id: string): string | undefined => KOPIOR.get(id);

/** Senast sedd dag per deduktiv uppgift. Ren, för tester. */
export function seddaDeduktivaUrRader(rader: readonly SeddRad[]): Map<string, Dag> {
  const ut = new Map<string, Dag>();
  for (const r of rader) {
    const dag = dagSthlm(r.created_at);
    for (const id of deduktivaForSession(r)) {
      // En behållen fråga och dess kopia i version 6 räknas som samma fråga.
      for (const n of [id, kopiaAv(id)]) {
        const forra = n ? ut.get(n) : undefined;
        if (n && (!forra || forra < dag)) ut.set(n, dag);
      }
    }
  }
  return ut;
}

/** Läser hennes senaste 300 sessioner med deduktiv slutledning. */
export async function lasSeddaDeduktiva(admin: Klient, userId: string): Promise<Map<string, Dag>> {
  const { data, error } = await admin
    .from('logic_test_v4_sessions')
    .select('id, test_type, meta, created_at')
    .eq('user_id', userId)
    .in('test_type', seddaDeduktivTestTyper())
    .order('created_at', { ascending: false })
    .limit(300);
  if (error) throw error;
  return seddaDeduktivaUrRader((data ?? []) as SeddRad[]);
}
