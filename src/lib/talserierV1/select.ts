// src/lib/talserierV1/select.ts
// =============================================================================
// Urvalet: 15 uppgifter ur nivåns pool, seedat på sessionId (samma mekanik som
// figurserierna och deduktivt), med ett tak: högst fem av samma regelfamilj
// per session (TS8). Test- och resultatsida härleder samma urval.
//
// Poolen en session drar ur får aldrig ändras; nya uppgifter läggs till med
// ny TALSERIE_VERSION (meta.talserie_version) och gamla pensioneras med
// pensionerad_fran. Bara serverkod: bankerna har facit.
// =============================================================================

import grund from './bankGrund.json';
import avancerad from './bankAvancerad.json';
import expert from './bankExpert.json';
import { hashString, mulberry32 } from '@/lib/logicTestV7/blanda';
import bank6 from './bank6.json';
import { hela } from './m6/rita';
import type { Form6 } from './m6/rita';
import type { Bank6 } from './m6/motor';
import { sort6 } from './m6/sorter';
import { arOsett, settInomFonstret, type Sedda } from '@/lib/tester/pass-urval';
import type { Dag } from '@/lib/traning/datum';
import type { TalserieFraga, TalserieNiva } from './types';

export const FRAGOR_PER_SESSION = 15;
// 5 (omtaget v3, testansvarig 2026-12-28): ts-g-andra-23 pensioneras, den är
// i praktiken samma serie som artikelexemplet ts-art-fam-andra på talserier.
// 6 (2026-12-30): 900 frågor i tre former (bank6.json). De gamla frågorna
// pensioneras och ritas med sin egen kod i gamla genomgångar. Backa: sätt 5.
export const TALSERIE_VERSION = 6;
/** Högst så många av samma regelfamilj i ett urval (TS8). */
export const MAX_PER_FAMILJ = 5;
/** Ungefärlig tid för nivåtestet (briefen avsnitt 3). */
export const TIDSGRANS_S: Record<TalserieNiva, number> = { grund: 12 * 60, avancerad: 15 * 60, expert: 18 * 60 };
/** Tid per uppgift i provformat (I-prov), läses av passets tidsrad. */
export const SEKUNDER_PER_UPPGIFT = 60;

const BANK: Record<TalserieNiva, TalserieFraga[]> = {
  grund: grund as unknown as TalserieFraga[],
  avancerad: avancerad as unknown as TalserieFraga[],
  expert: expert as unknown as TalserieFraga[],
};

export function talserieVersion(meta: unknown): number {
  const v = (meta as { talserie_version?: unknown } | null)?.talserie_version;
  return typeof v === 'number' ? v : TALSERIE_VERSION;
}

const BANK6 = bank6 as unknown as Bank6[];
const POOL6: Record<TalserieNiva, Bank6[]> = {
  grund: BANK6.filter((q) => q.niva === 'grund'),
  avancerad: BANK6.filter((q) => q.niva === 'avancerad'),
  expert: BANK6.filter((q) => q.niva === 'expert'),
};

export type AllaTalserier = TalserieFraga | Bank6;
/** Frågan i version 6: talen i en rad med tomma rutor, svaren tal för tal. */
export const arV6 = (q: AllaTalserier): q is Bank6 => 'rad' in q;

/** Versionerna med de gamla frågorna. */
type GammalVersion = 1 | 2 | 3 | 4 | 5;

/** Nivåns aktiva frågor. */
export function poolFor(niva: TalserieNiva, version: GammalVersion): TalserieFraga[];
export function poolFor(niva: TalserieNiva, version?: number): AllaTalserier[];
export function poolFor(niva: TalserieNiva, version: number = TALSERIE_VERSION): AllaTalserier[] {
  return version >= 6 ? POOL6[niva] : gammalPool(niva, version);
}

function gammalPool(niva: TalserieNiva, version: number): TalserieFraga[] {
  return BANK[niva].filter((q) => q.fran_version <= version && (!q.pensionerad_fran || q.pensionerad_fran > version));
}

/** Alla frågor per id, också de pensionerade. De 18 som finns i båda bankerna visas i den nya formen: raden, svaren och ordningen är desamma. */
const PER_ID: ReadonlyMap<string, AllaTalserier> = new Map<string, AllaTalserier>([
  ...(['grund', 'avancerad', 'expert'] as const).flatMap((n) => BANK[n].map((q) => [q.id, q] as const)),
  ...BANK6.map((q) => [q.id, q] as const),
]);

/** Frågorna i bankversion 1 till 5, som de var. */
export const gamlaTalserier = (): TalserieFraga[] => (['grund', 'avancerad', 'expert'] as const).flatMap((n) => BANK[n]);

export function allaTalserier(): AllaTalserier[] {
  return [...PER_ID.values()];
}

export function talserieMedId(id: string): AllaTalserier | undefined {
  return PER_ID.get(id);
}

/** Seedad Fisher-Yates och sedan familjetaket: hoppar över en uppgift vars familj redan har fem. */
export function valjTalserier(niva: TalserieNiva, sessionId: string, antal: number, version: GammalVersion): TalserieFraga[];
export function valjTalserier(niva: TalserieNiva, sessionId: string, antal?: number, version?: number): AllaTalserier[];
export function valjTalserier(
  niva: TalserieNiva,
  sessionId: string,
  antal = FRAGOR_PER_SESSION,
  version: number = TALSERIE_VERSION
): AllaTalserier[] {
  if (version >= 6) return valjTal6({ niva, antal, seed: sessionId }).ids.map((id) => PER_ID.get(id)!);
  const a = [...gammalPool(niva, version)];
  const rng = mulberry32(hashString(sessionId));
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  const ut: TalserieFraga[] = [];
  const per = new Map<string, number>();
  for (const q of a) {
    if (ut.length >= antal) break;
    const n = per.get(q.family) ?? 0;
    if (n >= MAX_PER_FAMILJ) continue;
    per.set(q.family, n + 1);
    ut.push(q);
  }
  return ut;
}

// -----------------------------------------------------------------------------
// Version 6
// -----------------------------------------------------------------------------

/** Formerna i ett urval, i den ordning som är svårast att fylla först. Summan avgör resten. */
const BLANDNING: Record<TalserieNiva, Record<Form6, number>> = {
  grund: { par: 4, mitt: 4, sist: 7 },
  avancerad: { par: 7, mitt: 4, sist: 4 },
  expert: { par: 7, mitt: 4, sist: 4 },
};
/** Högst så många av samma sort i ett nivåtest. */
export const MAX_PER_SORT = 4;

/** Fem steg i rad, som nyckel: två rader som delar en sådan är nästan lika. */
const stegNycklar = new Map<string, string[]>();
function nycklarFor(q: Bank6): string[] {
  let n = stegNycklar.get(q.id);
  if (!n) {
    const x = hela(q);
    const steg = x.slice(1).map((v, i) => v - x[i]);
    // Summor och skillnader med ombytt tecken är samma räkning: båda hållen räknas som lika.
    n = steg.slice(0, -4).flatMap((_, i) => {
      const f = steg.slice(i, i + 5);
      return [f.join(','), f.map((v) => -v).join(',')];
    });
    stegNycklar.set(q.id, n);
  }
  return n;
}

/** Hur många av varje form: hela blandningen för 15 uppgifter, jämnt för korta pass. */
function former(niva: TalserieNiva, antal: number): [Form6, number][] {
  if (antal === FRAGOR_PER_SESSION) return (['par', 'mitt', 'sist'] as const).map((f) => [f, BLANDNING[niva][f]]);
  const ordning: Form6[] = niva === 'grund' ? ['sist', 'mitt', 'par'] : ['par', 'mitt', 'sist'];
  const n = ordning.map((f, i) => [f, Math.floor(antal / 3) + (i < antal % 3 ? 1 : 0)] as [Form6, number]);
  return n.sort((a, b) => 'par,mitt,sist'.indexOf(a[0]) - 'par,mitt,sist'.indexOf(b[0]));
}

/**
 * Urvalet i version 6. Osedda först, sedan de som sågs för längst sedan.
 * Formerna är fasta, sorterna blandas (ovanliga sorter väger mer per fråga,
 * men inte så mycket att de tar slut före de andra), högst `MAX_PER_SORT` av
 * samma, och aldrig två nästan lika rader.
 * Riktat (`sort`): bara den sorten, ur nivån och vid behov nivåerna bredvid.
 */
export function valjTal6(args: {
  niva: TalserieNiva;
  antal: number;
  seed: string;
  sort?: string | null;
  /** Formerna i tur och ordning i stället för blandningen (det publika provet). Ordningen behålls. */
  former?: readonly Form6[];
  sedda?: Sedda;
  idag?: Dag;
}): { ids: string[]; upprepad: boolean } {
  const { niva, antal } = args;
  const sedda: Sedda = args.sedda ?? new Map();
  const idag = args.idag ?? ('2000-01-01' as Dag);
  const rng = mulberry32(hashString(args.seed));
  const osett = (q: Bank6) => arOsett(q.id, sedda, idag);
  const val: Bank6[] = [];
  const upptagna = new Set<string>();
  const per = new Map<string, number>();

  const dra = (pool: readonly Bank6[], tak: number, likaFar = false): boolean => {
    let k = pool.filter((q) => !val.includes(q) && (per.get(q.sort) ?? 0) < tak && (likaFar || !nycklarFor(q).some((n) => upptagna.has(n))));
    if (!k.length) return false;
    const nya = k.filter(osett);
    if (nya.length) k = nya;
    else {
      const aldst = k.reduce((a, q) => ((sedda.get(q.id) ?? '') < a ? sedda.get(q.id) ?? '' : a), sedda.get(k[0].id) ?? '');
      k = k.filter((q) => (sedda.get(q.id) ?? '') === aldst);
    }
    const antalPer = new Map<string, number>();
    for (const q of k) antalPer.set(q.sort, (antalPer.get(q.sort) ?? 0) + 1);
    let basta = k[0];
    let hogst = -1;
    for (const q of k) {
      const v = rng() ** Math.sqrt(antalPer.get(q.sort)!);
      if (v > hogst) [hogst, basta] = [v, q];
    }
    val.push(basta);
    per.set(basta.sort, (per.get(basta.sort) ?? 0) + 1);
    nycklarFor(basta).forEach((n) => upptagna.add(n));
    return true;
  };

  if (args.sort) {
    const sort = sort6(args.sort);
    const grannar: TalserieNiva[] = niva === 'avancerad' ? ['avancerad', 'grund', 'expert'] : niva === 'grund' ? ['grund', 'avancerad', 'expert'] : ['expert', 'avancerad', 'grund'];
    for (const n of grannar) {
      const pool = POOL6[n].filter((q) => q.sort === sort);
      while (val.length < antal && dra(pool, antal));
    }
    // En ovanlig sort får hellre två rader som liknar varandra än ett kortare pass.
    for (const n of grannar) while (val.length < antal && dra(POOL6[n].filter((q) => q.sort === sort), antal, true));
  } else if (args.former) {
    for (const form of args.former) dra(POOL6[niva].filter((q) => q.form === form), 1);
  } else {
    // Två av samma sort räcker i ett kort pass.
    const tak = antal === FRAGOR_PER_SESSION ? MAX_PER_SORT : 2;
    for (const [form, n] of former(niva, antal)) {
      const pool = POOL6[niva].filter((q) => q.form === form);
      for (let i = 0; i < n; i++) if (!dra(pool, tak)) break;
    }
    while (val.length < antal && dra(POOL6[niva], antal));
  }
  // Blandad ordning, så att formerna inte kommer i klump.
  if (!args.former) for (let i = val.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [val[i], val[j]] = [val[j], val[i]];
  }
  const ids = val.map((q) => q.id);
  return { ids, upprepad: ids.some((id) => settInomFonstret(id, sedda, idag)) };
}
