// src/lib/deduktivV1/d6/svar.ts
// =============================================================================
// Svaren på brädet. Placeringen blir ett heltal, så att den sparas, skickas
// och räknas på samma sätt som ett vanligt svar i alla lägen. Varje fråga på
// brädet har exakt en lösning, så talet är rätt precis när det är lösningens.
//
// brutna(): vilka villkor en placering bryter mot, för förklaringen.
//
// Ren fil, samma kod på servern och i webbläsaren.
// =============================================================================

import { arBrade, type Data6, type Facit6, type Sort6, type Villkor6 } from './typer';

/** Dagen är arton halvtimmar, 8.00 till 17.00. */
export const DAG = 18;

/** Hur många saker som ska placeras och hur många platser varje sak kan ha. */
export function storlek(d: Data6): { antal: number; bas: number } | null {
  switch (d.form) {
    case 'rad':
    case 'lod':
      return { antal: d.saker.length, bas: d.saker.length };
    case 'plan':
      return { antal: d.saker.length, bas: 2 * d.kol };
    case 'dag':
      return { antal: d.saker.length, bas: DAG };
    case 'para':
      return { antal: 2 * d.personer.length, bas: d.personer.length };
    case 'fack':
      return { antal: d.fall.length, bas: d.fack.length };
    case 'kal':
      return { antal: 1, bas: DAG };
    default:
      return null;
  }
}

export function koda(d: Data6, v: readonly number[]): number {
  const { bas } = storlek(d)!;
  return v.reduce((s, x) => s * bas + x, 0);
}

/** Placeringen ur talet. Null när talet inte är en placering. */
export function avkoda(d: Data6, kod: number | null): number[] | null {
  const s = storlek(d);
  if (!s || kod === null || !Number.isInteger(kod) || kod < 0 || kod >= s.bas ** s.antal) return null;
  const v: number[] = [];
  for (let i = 0; i < s.antal; i++) {
    v.unshift(kod % s.bas);
    kod = Math.floor(kod / s.bas);
  }
  return v;
}

/** Går placeringen att lägga på brädet? Ingen plats dubbelt, inget som krockar. */
export function gar(d: Data6, v: readonly number[]): boolean {
  if (d.form === 'rad' || d.form === 'lod' || d.form === 'plan') return new Set(v).size === v.length;
  if (d.form === 'para') {
    const n = d.personer.length;
    return new Set(v.slice(0, n)).size === n && new Set(v.slice(n)).size === n;
  }
  if (d.form === 'kal') return v[0] + d.langd <= DAG;
  if (d.form === 'dag') return v.every((a, i) => krock(d, v, i, a) === null);
  return true;
}

/** Det som är i vägen om sak i börjar vid a: slutet på dagen, något bokat eller en annan sak. */
export function krock(d: Extract<Data6, { form: 'dag' }>, v: readonly (number | null)[], i: number, a: number): { slut: true } | { namn: string } | null {
  const b = a + d.langd[i];
  if (b > DAG) return { slut: true };
  const bokad = d.bokat.find((x) => a < x.fran + x.langd && x.fran < b);
  if (bokad) return { namn: bokad.namn };
  const j = v.findIndex((h, k) => k !== i && h !== null && a < h + d.langd[k] && h < b);
  return j < 0 ? null : { namn: d.saker[j] };
}

/* ------------------------------------------------------- Vilka villkor bryts */

const ORDNING: Record<string, (a: number, b: number, c: number) => boolean> = {
  fore: (a, b) => a < b,
  direkt: (a, b) => b === a + 1,
  granne: (a, b) => Math.abs(a - b) === 1,
  ejgranne: (a, b) => Math.abs(a - b) > 1,
  enmellan: (a, b) => Math.abs(a - b) === 2,
  mellan: (a, b, c) => a < b && b < c,
};

function platsen(f: Villkor6, v: readonly number[], n: number): boolean {
  const [a, b, c] = f.x!.map((i) => v[i]);
  switch (f.typ) {
    case 'plats':
      return a === f.k;
    case 'ejplats':
      return a !== f.k;
    case 'ande':
      return a === 0 || a === n - 1;
    case 'tva':
      return a < 2;
    case 'tvasist':
      return a >= n - 2;
    default:
      return ORDNING[f.typ](a, b, c);
  }
}

function tiden(f: Villkor6, v: readonly number[], langd: readonly number[]): boolean {
  const [i, j] = f.x!;
  const a = v[i];
  const b = v[j];
  const la = langd[i];
  const k = f.k!;
  switch (f.typ) {
    case 'senast':
      return a + la <= k;
    case 'tidigast':
      return a >= k;
    case 'fore':
      return a + la <= b;
    case 'direkt':
      return a + la === b;
    case 'gap':
      return (a < b ? b - a - la : a - b - langd[j]) >= k;
    case 'slutar_vid':
      return a + la === k;
    case 'borjar_vid':
      return a === k;
    case 'inte_efter':
      return a !== k;
    case 'fm':
      return a + la <= 8;
    case 'em':
      return a >= 10;
    case 'forst':
      return a === 0;
    case 'sist':
      return a + la === DAG;
    default:
      return true;
  }
}

function skissen(f: Villkor6, v: readonly number[], kol: number): boolean {
  const [a, b] = f.x!.map((i) => v[i]);
  const rad = (p: number) => (p < kol ? 0 : 1);
  const plats = (p: number) => p % kol;
  const bredvid = rad(a) === rad(b) && Math.abs(a - b) === 1;
  const mitt = plats(a) === plats(b) && rad(a) !== rad(b);
  const ande = plats(a) === (f.k ? kol - 1 : 0);
  switch (f.typ) {
    case 'bredvid':
      return bredvid;
    case 'ejbredvid':
      return !bredvid;
    case 'samma':
      return rad(a) === rad(b);
    case 'olika':
      return rad(a) !== rad(b);
    case 'mitt':
      return mitt;
    case 'ejmitt':
      return !mitt;
    case 'ande':
      return ande;
    case 'ejande':
      return !ande;
    case 'sida':
      return rad(a) === f.k;
    case 'mitten':
      return plats(a) > 0 && plats(a) < kol - 1;
    default:
      return true;
  }
}

function paren(f: Villkor6, v: readonly number[], n: number): boolean {
  const [a, b] = f.x!.map((i) => v[i]);
  const p = f.p ?? [];
  if (f.typ === 'fore' || f.typ === 'dfore') {
    const nar = v.slice(n);
    const u = f.m === 1 ? a : p[0];
    const w = f.m === 2 ? a : f.m === 1 ? p[0] : p[1];
    const tu = nar.indexOf(u);
    const tw = nar.indexOf(w);
    return u !== w && (f.typ === 'dfore' ? tw === tu + 1 : tu < tw);
  }
  switch (f.typ) {
    case 'ar':
      return a === p[0];
    case 'inte':
      return a !== p[0];
    case 'kopp':
      return a === b;
    case 'ejkopp':
      return a !== b;
    case 'varken':
      return !p.includes(a);
    case 'antingen':
      return a === p[0] || b === p[0];
    default:
      return true;
  }
}

function motet(f: Villkor6, a: number, D: Extract<Data6, { form: 'kal' }>): boolean {
  const b = a + D.langd;
  const d = f.d as number;
  switch (f.typ) {
    case 'tidigast':
      return a >= d;
    case 'senast':
      return b <= d;
    case 'hel':
      return a % 2 === 0;
    case 'lunch':
      return b <= 8 || a >= 10;
    case 'fore':
      return ledig(D, d, a - 1, a);
    case 'efter':
      return ledig(D, d, b, b + 1);
    case 'minst':
      return (f.d as number[]).some((p) => ledig(D, p, a, b));
    case 'om_em':
      return a < 8 || ledig(D, d, a, b);
    default:
      return true;
  }
}

/** Är person p ledig från a till b? */
export function ledig(D: Extract<Data6, { form: 'kal' }>, p: number, a: number, b: number): boolean {
  if (a < 0 || b > DAG) return false;
  return !D.kal[p].slice(a, b).includes('1');
}

/** Villkorens nummer som placeringen inte följer. Korten i Följ reglerna räknas för sig (felKort). */
export function brutna(d: Data6, formell: readonly Villkor6[] | undefined, v: readonly number[]): number[] {
  if (!formell) return [];
  if (d.form === 'kal') {
    const alla = d.personer.every((_, i) => d.valfria.includes(i) || ledig(d, i, v[0], v[0] + d.langd));
    return [...(alla ? [] : [1]), ...formell.flatMap((f, i) => (motet(f, v[0], d) ? [] : [i + 2]))];
  }
  const ok = (f: Villkor6): boolean => {
    if (d.form === 'rad' || d.form === 'lod') return platsen(f, v, d.saker.length);
    if (d.form === 'dag') return tiden(f, v, d.langd);
    if (d.form === 'plan') return skissen(f, v, d.kol);
    if (d.form === 'para') return paren(f, v, d.personer.length);
    return true;
  };
  return formell.flatMap((f, i) => (ok(f) ? [] : [i + 1]));
}

/** Rätt svar som tal: alternativets nummer eller lösningens placering. */
export const rattKod = (d: Data6, ratt: number | readonly number[]): number => (typeof ratt === 'number' ? ratt : koda(d, ratt));

const lista = (l: readonly (string | number)[]) => (l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} och ${l[l.length - 1]}`);

/** Varför svaret är fel, i klartext. Null när det är rätt eller obesvarat. */
export function misstag6(sort: Sort6, d: Data6, villkor: readonly string[], g: Pick<Facit6, 'ratt' | 'formell' | 'fel'>, kod: number | null): string | null {
  if (kod === null) return null;
  if (!arBrade(sort)) {
    const f = g.fel?.[kod];
    return f ? (f.rubrik ? `${f.rubrik}. ${f.text}` : f.text) : null;
  }
  const v = avkoda(d, kod);
  if (!v || kod === rattKod(d, g.ratt)) return null;
  if (d.form === 'fack') {
    const fel = v.flatMap((b, i) => (b === (g.ratt as number[])[i] ? [] : [i]));
    return `${d.sak} ${lista(fel.map((i) => 'ABCDEFGH'[i]))} hamnade fel. ${v.length - fel.length} av ${v.length} är rätt.`;
  }
  const b = brutna(d, g.formell, v);
  if (b.length === 1) return `Villkor ${b[0]} följs inte: ”${villkor[b[0] - 1]}”`;
  return b.length ? `Villkor ${lista(b)} följs inte.` : null;
}
