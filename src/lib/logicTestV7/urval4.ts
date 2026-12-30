// src/lib/logicTestV7/urval4.ts
// =============================================================================
// Urvalet i bankversion 4 (vanliga test och det fria provet):
//
// - Frågor hon inte har sett går först, så att två test i rad inte liknar
//   varandra. Därför sparas urvalet i sessionens meta (urval), det går inte
//   att räkna fram igen när hon har sett fler frågor.
// - Högst två frågor med samma sorts figur i ett test (en i det fria provet).
// - Det fria provet går från lätt till svårt: två Grund, två Avancerad och en
//   Expert. Det är seedat på token som förut.
//
// Bara server: poolerna har facit.
// =============================================================================

import { hashString, mulberry32 } from './blanda';
import type { LayeredQuestion } from './layered.v7';

type Fraga = LayeredQuestion & { p_prior?: number };

const sort = (q: LayeredQuestion): string => {
  const c = q.grid?.[0]?.[0] as { kind?: string; v?: string } | unknown[] | null | undefined;
  if (!c || Array.isArray(c)) return 'lager';
  return c.kind === 'm8' ? `m8-${c.v}` : (c.kind ?? 'okand');
};

function blandaMed<T>(lista: readonly T[], fro: string): T[] {
  const ut = [...lista];
  const rng = mulberry32(hashString(fro));
  for (let i = ut.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [ut[i], ut[j]] = [ut[j], ut[i]];
  }
  return ut;
}

/**
 * `antal` frågor ur poolen: osedda först, högst `perSort` av samma sorts
 * figur. `redan` är frågor som testet redan har (provets andra nivåer).
 */
export function valjUr(
  pool: readonly LayeredQuestion[],
  fro: string,
  antal: number,
  { sedda, perSort = 2, redan = [] }: { sedda?: ReadonlySet<string>; perSort?: number; redan?: readonly LayeredQuestion[] } = {}
): LayeredQuestion[] {
  const blandad = blandaMed(pool, fro);
  const ko = sedda?.size ? [...blandad.filter((q) => !sedda.has(q.id)), ...blandad.filter((q) => sedda.has(q.id))] : blandad;
  const perS = new Map<string, number>();
  for (const q of redan) perS.set(sort(q), (perS.get(sort(q)) ?? 0) + 1);
  const ut: LayeredQuestion[] = [];
  const over: LayeredQuestion[] = [];
  for (const q of ko) {
    if (ut.length === antal) break;
    const n = perS.get(sort(q)) ?? 0;
    if (n >= perSort) {
      over.push(q);
      continue;
    }
    perS.set(sort(q), n + 1);
    ut.push(q);
  }
  // Räcker inte sorterna fylls testet på ändå: antalet frågor går före.
  return [...ut, ...over.slice(0, antal - ut.length)];
}

const p = (q: LayeredQuestion) => (q as Fraga).p_prior ?? 0.5;

/** Det fria provets fem frågor: två Grund, två Avancerad, en Expert, lättast först. */
export function valjFriaProvet(
  pooler: { grund: readonly LayeredQuestion[]; avancerad: readonly LayeredQuestion[]; expert: readonly LayeredQuestion[] },
  fro: string
): LayeredQuestion[] {
  const ut: LayeredQuestion[] = [];
  for (const [niva, antal] of [['grund', 2], ['avancerad', 2], ['expert', 1]] as const) {
    ut.push(...valjUr(pooler[niva], `${fro}:${niva}`, antal, { perSort: 1, redan: ut }).sort((a, b) => p(b) - p(a)));
  }
  return ut;
}

/** Urvalet ur sessionens meta, null på äldre sessioner. */
export function sparatUrval(meta: unknown): string[] | null {
  const u = !!meta && typeof meta === 'object' ? (meta as { urval?: unknown }).urval : null;
  return Array.isArray(u) && u.length > 0 && u.every((x) => typeof x === 'string') ? (u as string[]) : null;
}
