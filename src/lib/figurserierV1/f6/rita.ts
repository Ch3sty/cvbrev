// src/lib/figurserierV1/f6/rita.ts
// =============================================================================
// Figurserierna i bankversion 6: formerna klienten får se, och ritningen.
// Ren fil utan regler och utan frågor, får importeras från klienten.
//
// En figur är en värld (w), hur världen är inställd (val), vilka delar den
// har (k) och delarnas värden (s). Regeln som ändrar värdena finns bara på
// servern (motor.ts, genomgang.ts).
// =============================================================================

import type { Fs6Cell } from '@/lib/logicTestV7/types.v7';
import { giltigt, ritaInre } from './ritare';

export type Fs6Format = 'nast' | 'saknas' | 'ihop' | 'bryter' | 'klass' | 'bygg';

export interface RitLage {
  /** Delen som lyfts i orange, övriga tonas ned. */
  ton?: number;
  /** Bara de här delarna syns. */
  bara?: number[];
}

type Varld = Pick<Fs6Cell, 'w' | 'val' | 'k'>;

/** Figurens innehåll, utan svg-skal. */
export const ritaFs6 = (c: Varld & { s: readonly number[] }, o: RitLage = {}): string => ritaInre(c.w, c.val, c.k, c.s, o);

/** Går värdena att rita, eller hamnar två delar på samma plats? */
export const giltigFs6 = (c: Varld & { s: readonly number[] }): boolean => giltigt(c.w, c.val, c.k, c.s);

/** Hel svg med samma skal som i FigurV7. */
export const svgFs6 = (c: Varld & { s: readonly number[] }, o: RitLage = {}): string =>
  `<svg viewBox="0 0 100 100" data-fs6="" aria-hidden="true" focusable="false">${ritaFs6(c, o)}</svg>`;

/** Fasta färger i stället för klasser: mejlens bilder och admin läser ingen css. */
const FAST: Record<string, string> = {
  fs: 'fill="#020617" stroke="#020617"',
  fv: 'fill="#FFFFFF" stroke="#020617"',
  fl: 'fill="none" stroke="#020617"',
  fr: 'fill="none" stroke="#64748B" stroke-width="1.6"',
  fd: 'fill="#64748B"',
  fp: 'fill="#FFFFFF"',
};
export const ritaFs6Fast = (c: Varld & { s: readonly number[] }): string =>
  ritaFs6(c).replace(/class="(f[svlrdp])"/g, (_, k: string) => `${FAST[k]} stroke-linejoin="round" stroke-linecap="round"`);

/* ------------------------------------------------------------ Bygg själv */

/** En del i "Bygg själv": namnet, knapparna och vad värdena heter. */
export interface ByggDel {
  namn: string;
  /** En knapp (Byt) eller två (Moturs, Medurs). */
  knappar: string[];
  typ: 'cyk' | 'lin' | 'kat';
  n: number;
  min: number;
  max: number;
  /** Värdenas namn, null när läget bara syns i bilden. */
  varden: (string | null)[] | null;
}

export interface Bygg6 {
  start: number[];
  delar: ByggDel[];
}

/** Svaret i "Bygg själv" som ett tal, så att det sparas som alla andra svar. */
export const kodaBygg = (s: readonly number[]): number => s.reduce((sum, v, j) => sum + v * 32 ** j, 0);
export const lasBygg = (kod: number, n: number): number[] => Array.from({ length: n }, (_, j) => Math.floor(kod / 32 ** j) % 32);

/** Nästa värde på del j åt hållet d. Hoppar över lägen som inte går att rita. */
export function vridBygg(c: Varld, b: Bygg6, s: readonly number[], j: number, d: 1 | -1): number[] {
  const m = b.delar[j];
  let v = s[j];
  for (let g = 0; g < 13; g++) {
    v += d;
    if (m.typ !== 'lin') v = ((v % m.n) + m.n) % m.n;
    else if (v < m.min || v > m.max) return [...s];
    const t = s.map((x, i) => (i === j ? v : x));
    if (giltigFs6({ ...c, s: t })) return t;
  }
  return [...s];
}

/* --------------------------------------------------- Frågan och förklaringen */

/** Det klienten får om frågan före svaret, utöver figurerna. */
export interface Visad6 {
  format: Fs6Format;
  rubrik: string;
  hjalp: string;
  /** Tomma rutans plats i raden, null när figurerna är svaren. */
  lucka: number | null;
  bygg?: Bygg6;
}

export interface Steg6 {
  rubrik: string;
  text: string;
  /** Delen steget handlar om. */
  j?: number;
  fast?: boolean;
  slut?: boolean;
  sist?: boolean;
}

export interface Rorelse6 {
  fran: number;
  till: number;
  dx: number;
  text: string;
  bubbla: string;
}

/** En dels rörelse genom raden. */
export interface DelRorelse {
  /** Byter värde på en gång i stället för att glida. */
  hopp: boolean;
  /** Varannan figur hör ihop. */
  tva: boolean;
  /** Vad plus och minus betyder i etiketterna. */
  tecken: string;
  r: Rorelse6[];
}

/** Lösningen, bara efter svaret (RamFacit.data). */
export interface Facit6 {
  fs6: true;
  format: Fs6Format;
  w: string;
  val: Fs6Cell['val'];
  k: string[];
  /** Alla figurer, den rätta i luckan inräknad. */
  s: number[][];
  lucka: number | null;
  /** Platsen svaret gäller: luckan, eller figuren som inte hör dit. */
  svar: number;
  /** Bryter mönstret: hur figuren borde se ut. */
  ska: number[] | null;
  /** Stegen på bred skärm, alla synliga samtidigt. */
  steg: Steg6[];
  /** Stegen på smal skärm, ett i taget. */
  smal: Steg6[];
  delar: DelRorelse[];
}

export const arFacit6 = (d: unknown): d is Facit6 => !!d && typeof d === 'object' && (d as Facit6).fs6 === true;
