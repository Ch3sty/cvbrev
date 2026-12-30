// src/lib/email/lifecycle/forberedelse.ts
// Personens egna siffror till mejlet dagen före provet. Bara det som stämmer:
// saknas underlaget blir fältet null och mejlet säger något allmänt i stället.

import type { AnySupabase } from './types';

/** Testtypen ur test_type, i löptext efter "på" och "omgång". */
const NAMN: ReadonlyArray<readonly [RegExp, string]> = [
  [/^matrislogik/, 'matrislogik'],
  [/^figurserie/, 'figurserier'],
  [/^talserie/, 'talserier'],
  [/^deduktiv/, 'deduktiv slutledning'],
  [/^spatial/, 'spatial förmåga'],
  [/^ordforrad/, 'ordförråd'],
  [/^verbal/, 'verbala uppgifter'],
  [/^numeri/, 'numeriska uppgifter'],
];

export interface Forberedelse {
  omgangar: number;
  bast: { namn: string; ratt: number; antal: number } | null;
  /** Snittsekunder per uppgift, när felen tydligt tar längre tid än rätten. */
  langsammaFel: { fel: number; ratt: number } | null;
}

interface Svar {
  correct?: boolean;
  time_spent?: number;
}

export function raknaForberedelse(rader: readonly { test_type: string; completed_at: string; answers: unknown }[]): Forberedelse {
  const omgangar = rader
    .map((r) => ({
      namn: NAMN.find(([re]) => re.test(r.test_type))?.[1] ?? null,
      at: r.completed_at,
      svar: (Array.isArray(r.answers) ? r.answers : []) as Svar[],
    }))
    .filter((r) => r.svar.length >= 5)
    .sort((a, b) => (a.at < b.at ? 1 : -1));

  // Den senaste omgången per typ, och den bästa av dem om den är bra.
  const senaste = new Map<string, Svar[]>();
  for (const o of omgangar) if (o.namn && !senaste.has(o.namn)) senaste.set(o.namn, o.svar);
  const tal = [...senaste].map(([namn, s]) => ({ namn, ratt: s.filter((x) => x.correct === true).length, antal: s.length }));
  const topp = tal.sort((a, b) => b.ratt / b.antal - a.ratt / a.antal)[0];
  const bast = topp && topp.ratt / topp.antal >= 0.6 ? topp : null;

  // time_spent är sekunder. Över tio minuter har personen lämnat uppgiften.
  const tider = omgangar.flatMap((o) => o.svar).filter((s) => typeof s.time_spent === 'number' && s.time_spent > 0 && s.time_spent < 600);
  const fel = tider.filter((s) => s.correct === false).map((s) => s.time_spent!);
  const ratt = tider.filter((s) => s.correct === true).map((s) => s.time_spent!);
  const snitt = (l: number[]) => Math.round(l.reduce((a, b) => a + b, 0) / l.length);
  const langsammaFel =
    fel.length >= 5 && ratt.length >= 5 && snitt(fel) >= snitt(ratt) * 1.3 ? { fel: snitt(fel), ratt: snitt(ratt) } : null;
  return { omgangar: omgangar.length, bast, langsammaFel };
}

export async function lasForberedelse(admin: AnySupabase, userId: string, now: Date = new Date()): Promise<Forberedelse> {
  const { data, error } = await (admin as any)
    .from('logic_test_v4_sessions')
    .select('test_type, completed_at, answers')
    .eq('user_id', userId)
    .gte('completed_at', new Date(now.getTime() - 60 * 86400000).toISOString())
    .limit(200);
  if (error) throw error;
  return raknaForberedelse(data ?? []);
}
