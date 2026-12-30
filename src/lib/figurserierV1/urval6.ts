// src/lib/figurserierV1/urval6.ts
// =============================================================================
// Urvalet ur bankversion 6. Samma regler i alla lägen:
//
// - varje läge har en fast blandning av frågeformer
// - frågor som liknar varandra (samma grupp) hamnar aldrig i samma test
// - det hon inte har fått på 30 dagar väljs först, sedan det äldsta
//
// Ren fil: poolen kommer in som argument, slumpen är seedad.
// =============================================================================

import { valjFigurer } from '@/lib/tester/pass-figur';
import type { Sedda } from '@/lib/tester/pass-urval';
import type { Dag } from '@/lib/traning/datum';
import type { Fs6Format } from './f6/rita';
import type { SerieFraga, SerieNiva } from './types';

export interface Krav6 {
  format: readonly Fs6Format[];
  n: number;
}
/** Vad hon har fått. Utelämnat: ingenting (publika provet, omräkning ur sessionens id). */
export interface Sett {
  sedda: Sedda;
  idag: Dag;
}
const INGET: Sett = { sedda: new Map(), idag: '2000-01-01' };

const formatet = (q: SerieFraga): Fs6Format => q.fraga6!.format;

/** Plockar efter kraven i tur och ordning. `tagna` delas mellan anrop i samma test. */
export function plocka6(pool: readonly SerieFraga[], krav: readonly Krav6[], seed: string, sett: Sett = INGET, tagna: SerieFraga[] = []): { valda: SerieFraga[]; upprepad: boolean } {
  const grupper = new Set(tagna.map((q) => q.fraga6?.g).filter((g) => g !== undefined));
  const ids = new Set(tagna.map((q) => q.id));
  const valda: SerieFraga[] = [];
  let upprepad = false;
  krav.forEach((k, i) => {
    const kandidater = pool.filter((q) => k.format.includes(formatet(q)));
    const per = new Map(kandidater.map((q) => [q.id, q]));
    let kvar = k.n;
    for (const id of valjFigurer(kandidater, kandidater.length, sett.sedda, sett.idag, `${seed}:${i}`).ids) {
      if (!kvar) break;
      const q = per.get(id)!;
      const g = q.fraga6?.g;
      if (ids.has(id) || (g !== undefined && grupper.has(g))) continue;
      ids.add(id);
      if (g !== undefined) grupper.add(g);
      valda.push(q);
      tagna.push(q);
      kvar--;
      if (valjFigurer([q], 1, sett.sedda, sett.idag, seed).upprepad) upprepad = true;
    }
  });
  return { valda, upprepad };
}

/* ------------------------------------------------------------- Nivåtestet */

const MINST: readonly [Fs6Format, number][] = [['nast', 6], ['saknas', 1], ['ihop', 1], ['bryter', 2], ['klass', 0], ['bygg', 1]];
const HOGST: Readonly<Record<Fs6Format, number>> = { nast: 7, saknas: 2, ihop: 2, bryter: 3, klass: 1, bygg: 1 };

/** Femton frågor, lättast först. Resten efter den fasta delen fylls med de former där mest är osett. */
export function nivatest6(pool: readonly SerieFraga[], antal: number, seed: string, sett: Sett = INGET): SerieFraga[] {
  const tagna: SerieFraga[] = [];
  const har = new Map<Fs6Format, number>();
  const ta = (f: Fs6Format, n: number, s: string) => {
    const v = plocka6(pool, [{ format: [f], n }], s, sett, tagna).valda.length;
    har.set(f, (har.get(f) ?? 0) + v);
    return v;
  };
  for (const [f, n] of MINST) ta(f, n, `${seed}:${f}`);
  const osett = (f: Fs6Format) => {
    const alla = pool.filter((q) => formatet(q) === f);
    return alla.length ? alla.filter((q) => !sett.sedda.has(q.id)).length / alla.length : 0;
  };
  const ordning = valjFigurer(Object.keys(HOGST).map((id) => ({ id })), 6, new Map(), sett.idag, `${seed}:ordning`).ids as Fs6Format[];
  for (let i = 0; tagna.length < antal && i < 40; i++) {
    const val = ordning.filter((f) => (har.get(f) ?? 0) < HOGST[f]).sort((a, b) => osett(b) - osett(a) || (har.get(a) ?? 0) / HOGST[a] - (har.get(b) ?? 0) / HOGST[b])[0];
    if (!val || !ta(val, 1, `${seed}:${val}:${i}`)) break;
  }
  return tagna.slice(0, antal).sort((a, b) => b.p_prior - a.p_prior);
}

/* ------------------------------------------------------- Pass, prov, Nivåkoll */

const RUTAN: readonly Fs6Format[] = ['saknas', 'ihop', 'bygg'];
const UDDA: readonly Fs6Format[] = ['bryter', 'klass'];

/** Träningens fyra: två härnäst, en med lucka, ihop eller bygg, och en där en figur inte hör dit. */
export function pass6(pool: readonly SerieFraga[], seed: string, sett: Sett = INGET): { ids: string[]; upprepad: boolean } {
  const v = plocka6(pool, [{ format: ['nast'], n: 2 }, { format: RUTAN, n: 1 }, { format: UDDA, n: 1 }], seed, sett);
  return { ids: v.valda.map((q) => q.id), upprepad: v.upprepad };
}

type Pooler = (niva: SerieNiva) => readonly SerieFraga[];

/** Nivåkollens nio: en av varje sort per nivå, så att nivåerna mäts på samma sätt. */
export function nivakoll6(pool: Pooler, seed: string, sett: Sett = INGET): { ids: string[]; upprepad: boolean } {
  const tagna: SerieFraga[] = [];
  let upprepad = false;
  for (const n of ['grund', 'avancerad', 'expert'] as const) {
    const v = plocka6(pool(n), [{ format: ['nast'], n: 1 }, { format: ['saknas', 'ihop'], n: 1 }, { format: UDDA, n: 1 }], `${seed}:${n}`, sett, tagna);
    upprepad ||= v.upprepad;
  }
  return { ids: tagna.map((q) => q.id), upprepad };
}

/** Övningsprovets tjugo: hälften om den tomma rutan, hälften om figuren som inte hör dit. */
export const PROV6: Readonly<Record<SerieNiva, { rutan: number; udda: number }>> = {
  grund: { rutan: 3, udda: 3 },
  avancerad: { rutan: 5, udda: 5 },
  expert: { rutan: 2, udda: 2 },
};
export function ovningsprov6(pool: Pooler, seed: string, sett: Sett = INGET): string[] {
  const tagna: SerieFraga[] = [];
  const ut: string[] = [];
  for (const n of ['grund', 'avancerad', 'expert'] as const) {
    const { rutan, udda } = PROV6[n];
    const v = plocka6(pool(n), [{ format: ['nast'], n: rutan - 1 }, { format: ['saknas', 'ihop'], n: 1 }, { format: UDDA, n: udda }], `${seed}:${n}`, sett, tagna).valda;
    ut.push(...v.sort((a, b) => b.p_prior - a.p_prior).map((q) => q.id));
  }
  return ut;
}

/** Det fria provets fem: börjar med den vanligaste formen och slutar med figuren som bryter mönstret. */
export function friaProvet6(pool: Pooler, seed: string): { id: string; niva: SerieNiva }[] {
  const tagna: SerieFraga[] = [];
  const steg: [SerieNiva, readonly Fs6Format[]][] = [['grund', ['nast']], ['grund', ['nast']], ['avancerad', ['saknas']], ['avancerad', ['ihop']], ['expert', ['bryter']]];
  steg.forEach(([n, format], i) => plocka6(pool(n), [{ format, n: 1 }], `${seed}:${i}`, INGET, tagna));
  return tagna.map((q) => ({ id: q.id, niva: q.niva }));
}
