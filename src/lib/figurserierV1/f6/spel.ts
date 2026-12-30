// src/lib/figurserierV1/f6/spel.ts
// =============================================================================
// Förklaringen som bilder: vad varje ruta i raden visar i ett steg, vid en
// viss tid. Ren funktion av steget och tiden, så att samma bild kommer på
// servern, i webbläsaren och i testerna. Tiden räknas i millisekunder,
// Infinity är steget färdigspelat.
//
//   radSmal  telefon: raden är frågan, en regel i taget lyfts i orange
//   radBred  dator: raden med etiketter mellan figurerna
//   stor     dator: den stora rutan där delen rör sig
// =============================================================================

import { ritaFs6, svgFs6, type DelRorelse, type Facit6, type RitLage } from './rita';

export interface Ruta {
  /** Svg som text, null för den tomma rutan. */
  svg: string | null;
  /** Ramen: rutan som läses nu, delvis ifylld, färdig eller den som inte hör dit. */
  lage?: 'nu' | 'delvis' | 'klar' | 'udda';
  /** Nedtonad. */
  svag?: boolean;
}

export interface Bild {
  rutor: Ruta[];
  /** En rad om vad som händer just nu. */
  text: string;
  /** Etiketten mellan figur i och i + 1 (dator). */
  pilar?: (string | null)[];
}

const START = 700;
const PAUS = 380;
const IHOP = 2200;

const mjuk = (x: number) => (x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2);
const klamp = (x: number) => Math.min(1, Math.max(0, x));
const langd = (d: DelRorelse, dx: number) => 560 + (d.hopp ? 0 : Math.max(0, Math.abs(dx) - 2) * 110);

const rita = (g: Facit6, s: readonly number[], o?: RitLage) => svgFs6({ w: g.w, val: g.val, k: g.k, s }, o);
/** Figuren enligt regeln: i Bryter mönstret hur den borde se ut. */
const enligtRegeln = (g: Facit6, i: number) => (g.ska && i === g.svar ? g.ska : g.s[i]);

/** Var i delens rörelse tiden är: vilken förflyttning, hur långt i den, och om den har börjat. */
function plats(d: DelRorelse, t: number): { n: number; x: number; klar: boolean; borjat: boolean } {
  let u = t - START;
  if (u < 0) return { n: 0, x: 0, klar: d.r.length === 0, borjat: false };
  for (let n = 0; n < d.r.length; n++) {
    const L = langd(d, d.r[n].dx);
    if (u < L + PAUS) return { n, x: klamp(u / L), klar: false, borjat: true };
    u -= L + PAUS;
  }
  return { n: d.r.length - 1, x: 1, klar: true, borjat: true };
}

/** Delens värde mitt i en förflyttning. */
function varde(g: Facit6, j: number, n: number, x: number): number {
  const d = g.delar[j];
  const r = d.r[n];
  const a = enligtRegeln(g, r.fran)[j];
  const b = enligtRegeln(g, r.till)[j];
  if (x >= 1) return b;
  const e = mjuk(x);
  return d.hopp ? (e > 0.5 ? b : a) : a + r.dx * e;
}

/** Streck som blir kvar, och över dem de som försvinner i orange. */
function dubbel(g: Facit6, kvar: number, bort: number, syns = 1): string {
  if (!bort) return rita(g, [kvar]);
  const over = ritaFs6({ w: g.w, val: g.val, k: g.k, s: [bort] }).replace(/<(circle|rect|path|line)[^>]*class="f[rd]"[^>]*\/>/g, '');
  return rita(g, [kvar]).replace('</svg>', `<g class="ton" opacity="${+syns.toFixed(2)}">${over}</g></svg>`);
}

const arOp = (g: Facit6) => g.format === 'ihop';
const arKlass = (g: Facit6) => g.format === 'klass';

/** Stegets längd i millisekunder. */
export function stegLangd(g: Facit6, steg: { j?: number; slut?: boolean; sist?: boolean; fast?: boolean }): number {
  if (arOp(g)) return START + IHOP;
  if (arKlass(g) || steg.slut || steg.sist || steg.j === undefined) return 0;
  const d = g.delar[steg.j];
  return d.r.length ? START + d.r.reduce((sum, r) => sum + langd(d, r.dx) + PAUS, 0) : 0;
}

/** Raden som i frågan. */
const ren = (g: Facit6): Ruta[] => g.s.map((s, i) => (i === g.lucka ? { svg: null } : { svg: rita(g, s) }));

function ihopRutor(g: Facit6, andra: boolean, t: number): { rutor: Ruta[]; text: string } {
  const p = andra ? 3 : 0;
  const [a, b, c] = g.s.slice(p, p + 3).map((s) => s[0]);
  const bort = (a | b) & ~c;
  const rutor = ren(g);
  if (andra) for (let i = 0; i < 3; i++) rutor[i].svag = true;
  const x = klamp((t - START) / IHOP);
  const farg = bort ? 'Det som är orange försvinner.' : 'Inget försvinner.';
  if (x > 0.4) {
    rutor[p] = { ...rutor[p], svg: dubbel(g, a & c, a & ~c) };
    rutor[p + 1] = { ...rutor[p + 1], svg: dubbel(g, b & c, b & ~c) };
  }
  if (x >= 1) rutor[p + 2] = { svg: rita(g, [c]), ...(andra ? { lage: 'klar' as const } : {}) };
  else if (x > 0) rutor[p + 2] = { svg: x > 0.4 ? dubbel(g, c, bort, 1 - Math.max(0, x - 0.6) / 0.4) : rita(g, [a | b]), ...(andra ? { lage: 'delvis' as const } : {}) };
  return { rutor, text: x > 0.4 ? farg : `Figur ${p + 1} och ${p + 2} läggs på varandra.` };
}

/** Telefonens rad i steg i vid tiden t. */
export function radSmal(g: Facit6, i: number, t: number): Bild {
  const steg = g.smal[i];
  if (arOp(g)) return ihopRutor(g, i === 1, t);
  const rutor = ren(g);
  if (arKlass(g)) {
    if (i) rutor.forEach((r, k) => (k === g.svar ? (r.lage = 'udda') : (r.svag = true)));
    return { rutor, text: i ? 'De andra åtta följer regeln.' : 'Jämför varje figur med regeln.' };
  }
  if (steg.slut) {
    rutor[g.svar] = { svg: rita(g, g.s[g.svar], { ton: steg.j }), lage: 'udda' };
    return { rutor, text: 'Det som är fel är orange.' };
  }
  if (steg.sist) {
    rutor[g.lucka!] = { svg: rita(g, g.s[g.lucka!]), lage: 'klar' };
    return { rutor, text: 'Den gröna ramen visar svaret.' };
  }
  const j = steg.j!;
  const d = g.delar[j];
  const bara = g.smal.slice(0, i + 1).map((s) => s.j!);
  const p = plats(d, t);
  const visa = (k: number, v?: number): Ruta => {
    if (k === g.lucka) {
      const s = [...g.s[k]];
      if (v !== undefined) s[j] = v;
      return { svg: rita(g, s, { bara, ton: j }), lage: 'delvis' };
    }
    const s = [...g.s[k]];
    if (v !== undefined && k !== g.svar) s[j] = v;
    return { svg: rita(g, s, { ton: j }) };
  };
  if (p.klar) return { rutor: rutor.map((_, k) => visa(k)), text: 'Det som regeln gäller är orange.' };
  // Luckan visar det som de tidigare reglerna har gett.
  if (i && g.lucka !== null) rutor[g.lucka] = { svg: rita(g, g.s[g.lucka], { bara: bara.slice(0, -1) }), lage: 'delvis' };
  if (!p.borjat) return { rutor, text: 'Följ det som är orange.' };
  for (let n = 0; n <= p.n; n++) {
    const r = d.r[n];
    if (n === 0 || (d.tva && r.fran !== d.r[n - 1].till)) rutor[r.fran] = visa(r.fran);
    rutor[r.till] = n < p.n ? visa(r.till) : visa(r.till, varde(g, j, n, p.x));
  }
  const r = d.r[p.n];
  rutor[r.till].lage = 'nu';
  return { rutor, text: `Figur ${r.fran + 1} till ${r.till + 1}: ${r.text}` };
}

/** Datorns rad i steg i vid tiden t, med etiketter mellan figurerna. */
export function radBred(g: Facit6, i: number, t: number): Bild {
  const steg = g.steg[i];
  if (arOp(g)) {
    const rutor = ren(g).map((r, k): Ruta => (k === g.lucka ? r : { ...r, svag: k < 3 !== (i === 0) }));
    if (i) rutor[g.lucka!] = { svg: rita(g, g.s[g.lucka!]), lage: 'klar' };
    return { rutor, text: '' };
  }
  if (arKlass(g)) return { ...radSmal(g, i, t), text: '' };
  const j = steg.j!;
  const rutor = g.s.map((s, k): Ruta => (k === g.lucka ? { svg: null } : { svg: rita(g, s, { ton: j }) }));
  if (steg.slut) {
    rutor[g.svar].lage = 'udda';
    return { rutor, text: '' };
  }
  if (g.lucka !== null) {
    const klara = g.steg.slice(0, i + 1).map((s) => s.j!);
    const alla = klara.length >= g.k.length;
    const svg = rita(g, g.s[g.lucka], alla ? {} : { bara: klara });
    // En del som inte syns ensam (en ram utan innehåll) lämnar luckan tom.
    if (alla || svg !== rita(g, g.s[g.lucka], { bara: [] })) rutor[g.lucka] = { svg, lage: alla ? 'klar' : 'delvis' };
  }
  const d = g.delar[j];
  const p = plats(d, t);
  const pilar: (string | null)[] = g.s.map(() => null);
  d.r.forEach((r, n) => {
    if ((p.klar || n < p.n || (n === p.n && p.x >= 1)) && r.bubbla) pilar[r.fran] = r.bubbla;
  });
  if (d.tva && !p.klar && p.borjat) rutor.forEach((r, k) => (r.svag = k % 2 !== d.r[p.n].fran % 2));
  return { rutor, text: '', pilar };
}

/** Den stora rutan på dator. */
export function stor(g: Facit6, i: number, t: number): { svg: string; text: string } {
  const steg = g.steg[i];
  if (arOp(g)) {
    const p = i ? 3 : 0;
    const [a, b, c] = g.s.slice(p, p + 3).map((s) => s[0]);
    const bort = (a | b) & ~c;
    const x = klamp((t - START) / IHOP);
    const inne = (s: number) => ritaFs6({ w: g.w, val: g.val, k: g.k, s: [s] });
    if (x < 0.4) {
      const dx = 46 * (1 - x / 0.4);
      return { svg: `<svg viewBox="0 0 100 100" data-fs6="" aria-hidden="true"><g transform="translate(${-dx.toFixed(1)} 0)">${inne(a)}</g><g transform="translate(${dx.toFixed(1)} 0)">${inne(b)}</g></svg>`, text: `Figur ${p + 1} och ${p + 2} läggs på varandra.` };
    }
    if (x >= 1) return { svg: rita(g, [c]), text: `Figur ${p + 1} och ${p + 2} ger figur ${p + 3}.` };
    return { svg: dubbel(g, c, bort, 1 - Math.max(0, x - 0.6) / 0.4), text: bort ? 'Det som är orange försvinner.' : 'Inget försvinner.' };
  }
  if (arKlass(g)) {
    const k = i ? g.svar : (g.svar + 1) % g.s.length;
    return { svg: rita(g, g.s[k]), text: i ? `Figur ${k + 1} hör inte ihop med de andra.` : `Figur ${k + 1} följer regeln.` };
  }
  if (steg.slut) return { svg: rita(g, g.ska!, { ton: steg.j }), text: `Så här skulle figur ${g.svar + 1} se ut.` };
  const j = steg.j!;
  const d = g.delar[j];
  if (!d.r.length) return { svg: rita(g, enligtRegeln(g, 0), { ton: j }), text: 'Likadant i alla figurer.' };
  const p = plats(d, t);
  const r = d.r[p.n];
  const s = [...enligtRegeln(g, p.x > 0.5 ? r.till : r.fran)];
  s[j] = varde(g, j, p.n, p.x);
  return { svg: rita(g, s, { ton: j }), text: p.klar ? `Figur ${r.till + 1}` : `Figur ${r.fran + 1} till ${r.till + 1}: ${r.text}` };
}

/** De två figurerna i sista steget av Bryter mönstret. */
export const jamfor = (g: Facit6): { har: string; borde: string } | null => {
  const j = g.smal.find((s) => s.slut)?.j;
  return g.ska ? { har: rita(g, g.s[g.svar], { ton: j }), borde: rita(g, g.ska, { ton: j }) } : null;
};
