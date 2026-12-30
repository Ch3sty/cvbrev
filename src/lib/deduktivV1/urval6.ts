// src/lib/deduktivV1/urval6.ts
// =============================================================================
// Urvalet ur bankversion 6. Samma regler i alla lägen:
//
// - varje läge har en fast blandning av sorter
// - samma scen (tavlorna på väggen, dagens möten) kommer aldrig två gånger i
//   ett test
// - det hon inte har fått på 30 dagar väljs först, sedan det äldsta
//
// Ren fil: poolen kommer in som argument, slumpen är seedad.
// =============================================================================

import { valjFigurer } from '@/lib/tester/pass-figur';
import type { Sedda } from '@/lib/tester/pass-urval';
import type { Dag } from '@/lib/traning/datum';
import type { DeduktivFraga, DeduktivNiva } from './types';

export interface Sett {
  sedda: Sedda;
  idag: Dag;
}
const INGET: Sett = { sedda: new Map(), idag: '2000-01-01' };

const NIVAER: readonly DeduktivNiva[] = ['grund', 'avancerad', 'expert'];
/** På brädet, och de med svar att välja bland. Familjen är sorten, eller den gamla familjen för de behållna frågorna. */
const BRADE = ['ordna', 'schema', 'placera', 'para', 'sortera', 'tid'];
const REGLER = ['villkor', 'om_sa'];
const SLUTSATS = ['slutsats', 'premiss', 'kvantor', 'sanning'];
const MOJLIGT = ['mojligt'];

interface Krav {
  sorter: readonly string[];
  n: number;
}

function plocka(pool: readonly DeduktivFraga[], krav: readonly Krav[], seed: string, sett: Sett, tagna: DeduktivFraga[]): { valda: DeduktivFraga[]; upprepad: boolean } {
  const scener = new Set(tagna.map((q) => q.fraga6?.scen).filter(Boolean));
  const ids = new Set(tagna.map((q) => q.id));
  const valda: DeduktivFraga[] = [];
  let upprepad = false;
  krav.forEach((k, i) => {
    const kandidater = pool.filter((q) => k.sorter.includes(q.family));
    const per = new Map(kandidater.map((q) => [q.id, q]));
    let kvar = k.n;
    for (const id of valjFigurer(kandidater, kandidater.length, sett.sedda, sett.idag, `${seed}:${i}`).ids) {
      if (!kvar) break;
      const q = per.get(id)!;
      const scen = q.fraga6?.scen;
      if (ids.has(id) || (scen && scener.has(scen))) continue;
      ids.add(id);
      if (scen) scener.add(scen);
      valda.push(q);
      tagna.push(q);
      kvar--;
      if (valjFigurer([q], 1, sett.sedda, sett.idag, seed).upprepad) upprepad = true;
    }
  });
  return { valda, upprepad };
}

const blandad = (l: readonly string[], seed: string): string[] => valjFigurer(l.map((id) => ({ id })), l.length, new Map(), INGET.idag, seed).ids;
const en = (sorter: readonly string[]): Krav => ({ sorter, n: 1 });

/** Nivåtestets tolv, lättast först: åtta på brädet och fyra med svar att välja bland. */
export function nivatest6(pool: readonly DeduktivFraga[], antal: number, seed: string, sett: Sett = INGET): DeduktivFraga[] {
  const tagna: DeduktivFraga[] = [];
  const krav: Krav[] = [
    { sorter: ['ordna'], n: 2 }, { sorter: ['schema'], n: 2 }, en(['placera']), en(['para']), en(['sortera']), en(['tid']),
    en(['slutsats']), en(REGLER), en(MOJLIGT), en(['premiss', 'kvantor', 'sanning']),
  ];
  plocka(pool, krav, seed, sett, tagna);
  return tagna.slice(0, antal).sort((a, b) => b.p_prior - a.p_prior);
}

/** Träningens fyra: två på brädet och två med svar att välja bland, växelvis. */
export function pass6(pool: readonly DeduktivFraga[], seed: string, sett: Sett = INGET): { ids: string[]; upprepad: boolean } {
  const [a, b] = blandad(BRADE, `${seed}:brade`);
  const [c, d] = [en(SLUTSATS), en([...REGLER, ...MOJLIGT])];
  const v = plocka(pool, [en([a]), c, en([b]), d], seed, sett, []);
  return { ids: v.valda.map((q) => q.id), upprepad: v.upprepad };
}

type Pooler = (niva: DeduktivNiva) => readonly DeduktivFraga[];

/** Nivåkollens sex: en på brädet och en med svar per nivå, så att nivåerna mäts på samma sätt. */
export function nivakoll6(pool: Pooler, seed: string, sett: Sett = INGET): { ids: string[]; upprepad: boolean } {
  const tagna: DeduktivFraga[] = [];
  const brade = blandad(['ordna', 'placera', 'para', 'tid'], `${seed}:brade`);
  const svar = blandad(['slutsats', 'villkor', 'mojligt'], `${seed}:svar`);
  let upprepad = false;
  NIVAER.forEach((n, i) => {
    upprepad = plocka(pool(n), [en([brade[i]]), en([svar[i]])], `${seed}:${n}`, sett, tagna).upprepad || upprepad;
  });
  return { ids: tagna.map((q) => q.id), upprepad };
}

/** Övningsprovet: två tredjedelar på brädet, sorterna så jämnt fördelade som antalet tillåter, de svåraste sist. */
export function ovningsprov6(pool: Pooler, perNiva: Readonly<Record<DeduktivNiva, number>>, seed: string, sett: Sett = INGET): string[] {
  const tagna: DeduktivFraga[] = [];
  const brade = blandad(BRADE, `${seed}:brade`);
  const svar = [SLUTSATS, REGLER, MOJLIGT];
  let b = 0;
  let s = 0;
  return NIVAER.flatMap((n) => {
    const pa = Math.round((perNiva[n] * 2) / 3);
    const krav = Array.from({ length: perNiva[n] }, (_, i) => (i < pa ? en([brade[b++ % brade.length]]) : en(svar[s++ % svar.length])));
    return plocka(pool(n), krav, `${seed}:${n}`, sett, tagna).valda.sort((x, y) => y.p_prior - x.p_prior).map((q) => q.id);
  });
}

/** Det fria provets fem: brädet först, och en av varje sätt att svara. */
export function friaProvet6(pool: Pooler, seed: string): { id: string; niva: DeduktivNiva }[] {
  const tagna: DeduktivFraga[] = [];
  const steg: [DeduktivNiva, string][] = [['grund', 'ordna'], ['grund', 'slutsats'], ['avancerad', 'para'], ['avancerad', 'villkor'], ['expert', 'tid']];
  steg.forEach(([n, sort], i) => plocka(pool(n), [en([sort])], `${seed}:${i}`, INGET, tagna));
  return tagna.map((q) => ({ id: q.id, niva: q.niva }));
}
