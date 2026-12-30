// src/lib/spatialV1/tarning.ts
// =============================================================================
// Tärningarna (bankversion 6, docs/plan-tarningar-2026-12-30.md): geometri,
// lösare, förklaring och ritare. En fil för testet, artiklarna, mejlen och
// frågeskriptet (scripts/gen-tarningar.mjs), så att bild, facit och text
// alltid räknas ur samma tärning.
//
// Koordinater (a, b, h): h uppåt. De synliga sidorna har normalerna
// t (0,0,1), l (−1,0,0) och r (0,−1,0). Riktningen på en symbol är kvarts
// varv medurs från sidans "upp". Banken och gamla uppgifter har samma format.
//
// Lösaren arbetar i öppen värld: tre sidor syns, tre är dolda, och de sex
// symbolerna är olika. Två vyer kan vara samma tärning om någon av de 24
// vridningarna lägger ihop dem utan motsägelse.
//
// Ritaren använder aldrig papperets och bläckets exakta hexvärden (#FFFFFF,
// #020617, #CBD5E1), för dem färgar .matrisyta om efter tema. Tärningen har
// samma färger på ljus och mörk botten, och kanten håller 3:1 mot båda.
// =============================================================================

import type { KubFigur, KubNatCell, KubSida, KubSymbol } from './types';

export type V3 = [number, number, number];
export type M3 = [V3, V3, V3];
export type Plats = 't' | 'l' | 'r';
export type Vy = Pick<KubFigur, 't' | 'l' | 'r'>;
/** En sida på kroppen. `gissad`: ingen av bilderna visar sidan, symbolen är bara ett exempel. */
export interface Sida { n: V3; s: KubSymbol; upp: V3; gissad?: boolean }
export type Ton = Partial<Record<KubSymbol, 'lika' | 'fel'>>;
export interface Metod {
  lika: boolean;
  /** Rubrik och text: gemensam sida (eller motstående sidor), grannar, riktning. */
  steg: [string, string][];
  slut: string;
  /** Symbolerna där det säger emot. */
  brott: KubSymbol[];
  gemensamma: KubSymbol[];
  /** Vad som avgjorde. */
  orsak: 'lika' | 'ordning' | 'riktning' | 'plats' | 'motstaende';
}

/** Svaren i ord. Ordningen är fast i alla lägen. */
export const PAR_SVAR = ['Ja, lika', 'Nej, olika'] as const;
export const TRE_SVAR = ['1 och 2', '2 och 3', '1 och 3', 'Alla kan vara lika', 'Alla är olika'] as const;
/** Paren i samma ordning som svaren. */
export const TRE_PAR: readonly (readonly [number, number])[] = [[0, 1], [1, 2], [0, 2]];

const dot = (u: V3, v: V3) => u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
const neg = (u: V3): V3 => [-u[0], -u[1], -u[2]];
const lik = (u: V3, v: V3) => dot(u, v) > 0.99;
export const mul = (M: M3, v: V3): V3 => [dot(M[0], v), dot(M[1], v), dot(M[2], v)];
const transp = (M: M3): M3 => [0, 1, 2].map((j) => M.map((r) => r[j])) as unknown as M3;
const mul3 = (A: M3, B: M3): M3 => A.map((r) => [0, 1, 2].map((j) => r[0] * B[0][j] + r[1] * B[1][j] + r[2] * B[2][j])) as unknown as M3;

const POS: Record<Plats, { n: V3; h: V3; ner: V3 }> = {
  t: { n: [0, 0, 1], h: [0, -1, 0], ner: [-1, 0, 0] },
  l: { n: [-1, 0, 0], h: [0, -1, 0], ner: [0, 0, -1] },
  r: { n: [0, -1, 0], h: [1, 0, 0], ner: [0, 0, -1] },
};
/** Medurs runt det närmaste hörnet. */
export const SIDOR: readonly Plats[] = ['t', 'r', 'l'];
export const AXLAR: readonly V3[] = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
export const RIKTADE: ReadonlySet<string> = new Set(['pil', 'triangel', 'halvcirkel', 'hjarta']);
/** Symbolerna i bankversion 6. De äldre (stjarna, dubbelring, kryss) ritas fortfarande. */
export const SYMBOLER: readonly KubSymbol[] = ['prick', 'ring', 'fkvadrat', 'kvadrat', 'kors', 'fyra', 'pil', 'triangel', 'halvcirkel', 'hjarta'];
export const SYMBOL_NAMN: Record<KubSymbol, string> = {
  prick: 'pricken', ring: 'ringen', fkvadrat: 'kvadraten', kvadrat: 'ramen', kors: 'korset', fyra: 'fyran',
  pil: 'pilen', triangel: 'triangeln', halvcirkel: 'halvcirkeln', hjarta: 'hjärtat',
  stjarna: 'stjärnan', dubbelring: 'dubbelringen', kryss: 'krysset',
  ett: 'ettan', tva: 'tvåan', tre: 'trean', fyror: 'fyran', fem: 'femman', sex: 'sexan',
};
const FRAM = (s: KubSymbol) => (s === 'halvcirkel' ? 'åt den runda sidans håll' : 'åt spetsens håll');

const uppFor = (p: Plats, k: number): V3 => [neg(POS[p].ner), POS[p].h, POS[p].ner, neg(POS[p].h)][((k % 4) + 4) % 4];
const vinkel = (Q: M3) => Math.acos(Math.max(-1, Math.min(1, (Q[0][0] + Q[1][1] + Q[2][2] - 1) / 2)));

/** De 24 vridningarna, minsta vinkeln först. Den första är ingen vridning alls. */
export const VRIDNINGAR: readonly M3[] = (() => {
  const ut: M3[] = [];
  for (const p of [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]])
    for (let s = 0; s < 8; s++) {
      const M = [0, 1, 2].map((i) => [0, 1, 2].map((j) => (j === p[i] ? (s & (1 << i) ? -1 : 1) : 0))) as M3;
      const det = M[0][0] * (M[1][1] * M[2][2] - M[1][2] * M[2][1]) - M[0][1] * (M[1][0] * M[2][2] - M[1][2] * M[2][0]) + M[0][2] * (M[1][0] * M[2][1] - M[1][1] * M[2][0]);
      if (det === 1) ut.push(M);
    }
  return ut.sort((a, b) => vinkel(a) - vinkel(b));
})();
export const OVRIDEN = VRIDNINGAR[0];

/** Kroppen sedd i vridningen Q. */
export function vy(kropp: readonly Sida[], Q: M3): Vy {
  const Qt = transp(Q);
  const ut = {} as Record<Plats, KubSida>;
  for (const p of SIDOR) {
    const f = kropp.find((x) => lik(x.n, mul(Qt, POS[p].n)))!;
    const u = mul(Q, f.upp);
    ut[p] = { symbol: f.s, riktning: (RIKTADE.has(f.s) ? [0, 1, 2, 3].find((k) => lik(uppFor(p, k), u))! : 0) as KubSida['riktning'] };
  }
  return ut;
}

/** Vyns tre sidor på kroppen, när vyn är kroppen vriden med Q. */
export function iKropp(v: Vy, Q: M3 = OVRIDEN): Sida[] {
  const Qt = transp(Q);
  return SIDOR.map((p) => ({ n: mul(Qt, POS[p].n), s: v[p].symbol, upp: mul(Qt, uppFor(p, v[p].riktning)) }));
}

/** Slår ihop kroppssidor, eller null om de säger emot varandra. */
function ihop(a: readonly Sida[], b: readonly Sida[]): Sida[] | null {
  const ut = [...a];
  for (const y of b) {
    const x = ut.find((q) => lik(q.n, y.n));
    if (x) {
      if (x.s !== y.s || (RIKTADE.has(x.s) && !lik(x.upp, y.upp))) return null;
    } else {
      if (ut.some((q) => q.s === y.s)) return null;
      ut.push(y);
    }
  }
  return ut;
}

function losning(a: Vy, b: Vy): { Q: M3; kropp: Sida[] } | null {
  for (const Q of VRIDNINGAR) {
    const kropp = ihop(iKropp(a), iKropp(b, Q));
    if (kropp) return { Q, kropp };
  }
  return null;
}
export const kanVaraLika = (a: Vy, b: Vy) => losning(a, b) !== null;
/** Finns det en enda tärning som ger alla tre vyerna? Parvis räcker inte. */
export const allaKanVaraLika = (a: Vy, b: Vy, c: Vy) =>
  VRIDNINGAR.some((Q) => {
    const k = ihop(iKropp(a), iKropp(b, Q));
    return !!k && VRIDNINGAR.some((W) => ihop(k, iKropp(c, W)));
  });

const symboler = (v: Vy) => SIDOR.map((p) => v[p].symbol);
export const gemensamma = (a: Vy, b: Vy) => symboler(a).filter((s) => symboler(b).includes(s));

/* ------------------------------------------------------------- Förklaringen */

const platsFor = (v: Vy, s: KubSymbol) => SIDOR.find((p) => v[p].symbol === s)!;
/** Var grannen x ligger när man står på s och tittar framåt: 0 framför, 1 till höger, 2 bakom, 3 till vänster. */
const lage = (v: Vy, s: KubSymbol, x: KubSymbol) => {
  const p = platsFor(v, s);
  const n = POS[platsFor(v, x)].n;
  return [0, 1, 2, 3].find((d) => lik(uppFor(p, v[p].riktning + d), n))!;
};
const LAGE = ['framför', 'till höger', 'bakom', 'till vänster'];
/** Symbolerna medurs runt hörnet, från s. */
const runt = (v: Vy, s: KubSymbol) => {
  const i = SIDOR.indexOf(platsFor(v, s));
  return [0, 1, 2].map((k) => v[SIDOR[(i + k) % 3]].symbol);
};
const stor = (t: string) => t[0].toUpperCase() + t.slice(1);
const N = (s: KubSymbol) => SYMBOL_NAMN[s];

/** Metoden i ord: gemensam sida, grannar, riktning. Räknas ur tärningarna, så att texten alltid stämmer med bilden. */
export function forklara(a: Vy, b: Vy, A = 'den första', B = 'den andra'): Metod {
  const g = gemensamma(a, b);
  const steg: [string, string][] = [];
  const klar = (orsak: Metod['orsak'], slut: string, brott: KubSymbol[] = []): Metod => ({ lika: orsak === 'lika', steg, slut, brott, gemensamma: g, orsak });
  steg.push(['Gemensam sida', g.length === 3 ? 'Alla tre symbolerna syns på båda tärningarna.' : g.length === 2 ? `${stor(N(g[0]))} och ${N(g[1])} syns på båda.` : g.length === 1 ? `Bara ${N(g[0])} syns på båda.` : 'Ingen symbol syns på båda.']);
  if (!g.length) {
    steg.push(['Grannar', 'Tärningarna visar sex olika symboler, och en tärning har sex sidor. De kan vara tre sidor framtill och tre baktill.']);
    return klar('lika', 'Inget säger emot, så de kan vara lika.');
  }
  if (g.length === 3) {
    const x = runt(a, g[0]);
    const y = runt(b, g[0]);
    if (x[1] !== y[1]) {
      steg.push(['Grannar', `Läs medurs runt hörnet från ${N(g[0])}. På ${A} kommer ${N(x[1])} och sedan ${N(x[2])}, på ${B} är ordningen omvänd.`]);
      return klar('ordning', 'Omvänd ordning är en spegelbild. Tärningarna är olika.', [x[1], x[2]]);
    }
    steg.push(['Grannar', `Läs medurs runt hörnet: ${x.map(N).join(', ')}. Ordningen är densamma på båda.`]);
  } else if (g.length === 2) {
    let [s, t] = g;
    if (runt(a, s)[1] !== t) [s, t] = [t, s];
    const P = runt(a, s)[2];
    const y = runt(b, s);
    const R = y.find((q) => q !== s && q !== t)!;
    if (y[1] === t) {
      steg.push(['Grannar', `Läs medurs runt hörnet: ${N(s)}, ${N(t)} och sedan ${N(P)} på ${A}. På ${B} kommer ${N(R)} på samma plats.`]);
      return klar('plats', 'En sida kan inte ha två symboler. Tärningarna är olika.', [R]);
    }
    steg.push(['Grannar', `${stor(N(s))} och ${N(t)} har bytt plats, för här ser vi dem från andra hållet. Den tredje sidan är därför en annan: ${N(R)} sitter mittemot ${N(P)}.`]);
  } else {
    const s = g[0];
    const [p, q] = runt(a, s).slice(1);
    const [r, u] = runt(b, s).slice(1);
    steg.push(['Grannar', `Bredvid ${N(s)} ligger ${N(p)} och ${N(q)} på ${A}, men ${N(r)} och ${N(u)} på ${B}. Då måste ${N(r)} och ${N(u)} vara sidor som var dolda.`]);
    if (!RIKTADE.has(s)) {
      steg.push(['Riktning', `${stor(N(s))} har ingen riktning och kan inte avslöja något.`]);
      return klar('lika', 'Inget säger emot, så de kan vara lika.');
    }
    const la = [p, q].map((x) => [x, lage(a, s, x)] as const);
    const lb = [r, u].map((x) => [x, lage(b, s, x)] as const);
    for (const [x, d] of la)
      for (const [y, e] of lb)
        if (d === e) {
          steg.push(['Riktning', `Ställ dig på ${N(s)} och titta ${FRAM(s)}. På ${A} ligger ${N(x)} ${LAGE[d]}, på ${B} ligger ${N(y)} där.`]);
          return klar('riktning', 'En sida kan inte ha två symboler. Tärningarna är olika.', [y]);
        }
    steg.push(['Riktning', `Ställ dig på ${N(s)} och titta ${FRAM(s)}. På ${A} ligger ${N(p)} ${LAGE[la[0][1]]} och ${N(q)} ${LAGE[la[1][1]]}, på ${B} ligger ${N(r)} ${LAGE[lb[0][1]]} och ${N(u)} ${LAGE[lb[1][1]]}. Fyra olika platser.`]);
    return klar('lika', 'Allt går ihop, så de kan vara lika.');
  }
  const rik = g.filter((s) => RIKTADE.has(s));
  for (const s of rik) {
    const x = g.find((q) => q !== s)!;
    const [d, e] = [lage(a, s, x), lage(b, s, x)];
    if (d !== e) {
      steg.push(['Riktning', `Ställ dig på ${N(s)} och titta ${FRAM(s)}. ${stor(N(x))} ligger ${LAGE[d]} på ${A}, men ${LAGE[e]} på ${B}.`]);
      return klar('riktning', `${stor(N(s))} har fel riktning. Tärningarna är olika.`, [s]);
    }
  }
  if (rik.length) {
    const s = rik[0];
    const x = g.find((q) => q !== s)!;
    steg.push(['Riktning', `Ställ dig på ${N(s)} och titta ${FRAM(s)}. ${stor(N(x))} ligger ${LAGE[lage(a, s, x)]} på båda.${rik.length > 1 ? ` ${stor(rik.slice(1).map(N).join(' och '))} stämmer också.` : ''}`]);
  } else steg.push(['Riktning', 'De gemensamma symbolerna ser likadana ut från alla håll, så riktningen avslöjar inget.']);
  return klar('lika', 'Allt går ihop, så de kan vara lika.');
}

/* ------------------------------------------------------------- Vridningen */

/** Sidor som ingen bild visar får lediga symboler, så att ingen sida är tom när tärningen vrids. */
function fyll(kropp: readonly Sida[], upptagna: readonly KubSymbol[]): Sida[] {
  const lediga = SYMBOLER.filter((x) => !upptagna.includes(x)).sort((x, y) => Number(RIKTADE.has(x)) - Number(RIKTADE.has(y)));
  const ut = [...kropp];
  for (const ax of AXLAR) if (!ut.some((x) => lik(x.n, ax))) ut.push({ n: ax, s: lediga.shift()!, upp: AXLAR.find((x) => Math.abs(dot(x, ax)) < 0.1)!, gissad: true });
  return ut;
}

/** Vridningen som facit spelar upp: lösningen, eller den vridning där flest sidor stämmer. */
export function rorelse(a: Vy, b: Vy): { Q: M3; kropp: Sida[]; lika: boolean } {
  const syns = [...symboler(a), ...symboler(b)];
  const l = losning(a, b);
  if (l) return { Q: l.Q, kropp: fyll(l.kropp, syns), lika: true };
  const A = iKropp(a);
  let bast: { Q: M3; n: number } | null = null;
  for (const Q of VRIDNINGAR.slice(1)) {
    const n = iKropp(b, Q).reduce((m, y) => {
      const x = A.find((q) => lik(q.n, y.n));
      return m + (x && x.s === y.s ? (RIKTADE.has(x.s) && !lik(x.upp, y.upp) ? 1 : 2) : 0);
    }, 0);
    if (!bast || n > bast.n) bast = { Q, n };
  }
  const k = [...A];
  for (const y of iKropp(b, bast!.Q)) if (!k.some((x) => lik(x.n, y.n) || x.s === y.s)) k.push(y);
  return { Q: bast!.Q, kropp: fyll(k, syns), lika: false };
}

/** Symbolerna som krockar när vridningen är klar. */
export function krockar(kropp: readonly Sida[], Q: M3, b: Vy): Ton {
  const ut: Ton = {};
  for (const y of iKropp(b, Q)) {
    const x = kropp.find((q) => lik(q.n, y.n))!;
    if (x.s !== y.s || (RIKTADE.has(x.s) && !lik(x.upp, y.upp))) {
      ut[y.s] = 'fel';
      if (!x.gissad) ut[x.s] = 'fel';
    }
  }
  return ut;
}

/** En del av vridningen Q, t från 0 till 1 (Rodrigues formel). */
export function delvis(Q: M3, t: number): M3 {
  const th = vinkel(Q);
  if (th < 1e-6) return OVRIDEN;
  let x: number[];
  if (Math.PI - th < 1e-6) {
    const k = [0, 1, 2].reduce((m, i) => (Q[i][i] > Q[m][m] ? i : m), 0);
    x = [0, 1, 2].map((i) => Q[i][k] + (i === k ? 1 : 0));
  } else x = [Q[2][1] - Q[1][2], Q[0][2] - Q[2][0], Q[1][0] - Q[0][1]];
  const L = Math.hypot(...x);
  const [a, b, c] = x.map((v) => v / L);
  const [C, S] = [Math.cos(th * t), Math.sin(th * t)];
  const D = 1 - C;
  return [
    [C + a * a * D, a * b * D - c * S, a * c * D + b * S],
    [b * a * D + c * S, C + b * b * D, b * c * D - a * S],
    [c * a * D - b * S, c * b * D + a * S, C + c * c * D],
  ];
}

/* --------------------------------------------------------- Utvikt tärning */

const DRAG = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const lagg = (a: V3, b: V3, x: number, y: number): V3 => [a[0] * x + b[0] * y, a[1] * x + b[1] * y, a[2] * x + b[2] * y];
const skala = (a: V3, x: number): V3 => [a[0] * x, a[1] * x, a[2] * x];
const plus = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
interface Vikt { cell: KubNatCell; c: V3; u: V3; v: V3; n: V3 }

/** Cellernas lägen vid vikningen th (0 platt, PI/2 klar). Cellerna viks bakåt, mönstret är på utsidan. */
function vikt(celler: readonly KubNatCell[], th: number): Vikt[] {
  const [C, S] = [Math.cos(th), Math.sin(th)];
  const nyckel = (c: KubNatCell) => `${c.x},${c.y}`;
  const rot = celler[2];
  const ut = new Map<string, Vikt>([[nyckel(rot), { cell: rot, c: [0, 0, 0], u: [1, 0, 0], v: [0, -1, 0], n: [0, 0, 1] }]]);
  const ko = [rot];
  while (ko.length) {
    const c = ko.shift()!;
    const f = ut.get(nyckel(c))!;
    for (const [dx, dy] of DRAG) {
      const g = celler.find((q) => q.x === c.x + dx && q.y === c.y + dy);
      if (!g || ut.has(nyckel(g))) continue;
      const e = dx ? skala(f.u, dx) : skala(f.v, dy);
      const e2 = lagg(e, f.n, C, -S);
      ut.set(nyckel(g), { cell: g, c: plus(plus(f.c, e), e2), u: dx ? skala(e2, dx) : f.u, v: dy ? skala(e2, dy) : f.v, n: lagg(f.n, e, C, S) });
      ko.push(g);
    }
  }
  return celler.map((c) => ut.get(nyckel(c))!);
}
const rund = (v: V3): V3 => v.map((x) => Math.round(x) + 0) as V3;
/** Den färdiga tärningen. */
export const vikIhop = (nat: readonly KubNatCell[]): Sida[] =>
  vikt(nat, Math.PI / 2).map((f) => ({ n: rund(f.n), s: f.cell.symbol, upp: rund([neg(f.v), f.u, f.v, neg(f.u)][f.cell.riktning]) }));

/** Förklaringen för en utvikt tärning mot ett alternativ, och vridningen som visar den. */
export function forklaraNat(nat: readonly KubNatCell[], v: Vy, B = 'alternativet'): Metod & { Q: M3 } {
  const K = vikIhop(nat);
  const S = symboler(v);
  const sida = (s: KubSymbol) => K.find((x) => x.s === s)!;
  for (const [x, y] of [[0, 1], [1, 2], [0, 2]])
    if (dot(sida(S[x]).n, sida(S[y]).n) < -0.5) {
      const Q = VRIDNINGAR.map((W) => [W, SIDOR.filter((p) => vy(K, W)[p].symbol === v[p].symbol).length] as const).sort((p, q) => q[1] - p[1])[0][0];
      return { lika: false, orsak: 'motstaende', Q, brott: [S[x], S[y]], gemensamma: S, slut: 'De två kan aldrig synas samtidigt. Alternativet är fel.', steg: [['Motstående sidor', `Vik ihop i tanken. ${stor(N(S[x]))} och ${N(S[y])} hamnar mittemot varandra.`]] };
    }
  const poang = (w: Vy) => SIDOR.reduce((m, p) => m + (w[p].symbol === v[p].symbol ? (w[p].riktning === v[p].riktning ? 3 : 1) : 0), 0);
  const Q = VRIDNINGAR.filter((W) => symboler(vy(K, W)).every((s) => S.includes(s))).sort((p, q) => poang(vy(K, q)) - poang(vy(K, p)))[0];
  const f = forklara(vy(K, Q), v, 'den ihopvikta tärningen', B);
  f.steg[0] = ['Motstående sidor', `Vik ihop i tanken. ${stor(N(S[0]))}, ${N(S[1])} och ${N(S[2])} möts i samma hörn, så de kan synas samtidigt.`];
  return { ...f, Q, slut: f.lika ? 'Allt går ihop. Det här är rätt tärning.' : f.slut.replace('Tärningarna är olika.', 'Alternativet är fel.') };
}

/* ---------------------------------------------------------------- Ritaren */

type P2 = [number, number];
const r2 = (x: number) => Math.round(x * 100) / 100;
const cirkel = (R: number, n = 24): P2[] => Array.from({ length: n }, (_, i) => [R * Math.cos((i / n) * 2 * Math.PI), R * Math.sin((i / n) * 2 * Math.PI)]);
const bage = (cx: number, cy: number, R: number, a: number, b: number, n = 5): P2[] =>
  Array.from({ length: n }, (_, i) => {
    const w = ((a + ((b - a) * i) / (n - 1)) * Math.PI) / 180;
    return [cx + R * Math.cos(w), cy + R * Math.sin(w)];
  });
const rundruta = (s: number, R: number): P2[] => [...bage(s - R, -s + R, R, -90, 0), ...bage(s - R, s - R, R, 0, 90), ...bage(-s + R, s - R, R, 90, 180), ...bage(-s + R, -s + R, R, 180, 270)];
const stang = (k: number, r: number): P2[] => [[-k, -r], [k, -r], [k, -k], [r, -k], [r, k], [k, k], [k, r], [-k, r], [-k, k], [-r, k], [-r, -k], [-k, -k]];
const ogon = (...p: P2[]): P2[][] => p.map(([x, y]) => cirkel(0.17, 16).map(([a, b]): P2 => [a + x * 0.45, b + y * 0.45]));
/** Symbolerna i sidans koordinater, −1 till 1 med y nedåt. Två banor i samma symbol ger ett hål. */
const FORM: Record<KubSymbol, P2[][]> = {
  prick: [cirkel(0.4)],
  ring: [cirkel(0.56), cirkel(0.32, 18)],
  dubbelring: [cirkel(0.6), cirkel(0.44), cirkel(0.22, 16)],
  fkvadrat: [rundruta(0.44, 0.05)],
  kvadrat: [rundruta(0.5, 0.05), rundruta(0.3, 0.03)],
  kors: [stang(0.17, 0.58)],
  kryss: [stang(0.15, 0.62).map(([x, y]) => [(x - y) * 0.7071, (x + y) * 0.7071])],
  stjarna: [Array.from({ length: 16 }, (_, i): P2 => { const R = i % 2 ? 0.27 : 0.64; const w = (i / 16) * 2 * Math.PI; return [R * Math.sin(w), -R * Math.cos(w)]; })],
  fyra: ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as P2[]).map(([x, y]) => cirkel(0.21, 14).map(([a, b]): P2 => [a + x * 0.33, b + y * 0.33])),
  pil: [[[0, -0.66], [0.52, -0.08], [0.18, -0.08], [0.18, 0.6], [-0.18, 0.6], [-0.18, -0.08], [-0.52, -0.08]]],
  triangel: [[[0, -0.62], [0.54, 0.46], [-0.54, 0.46]]],
  halvcirkel: [bage(0, 0.27, 0.6, 180, 360, 16)],
  ett: ogon([0, 0]),
  tva: ogon([-1, -1], [1, 1]),
  tre: ogon([-1, -1], [0, 0], [1, 1]),
  fyror: ogon([-1, -1], [1, -1], [1, 1], [-1, 1]),
  fem: ogon([-1, -1], [1, -1], [1, 1], [-1, 1], [0, 0]),
  sex: ogon([-1, -1], [-1, 0], [-1, 1], [1, -1], [1, 0], [1, 1]),
  hjarta: [[[0, -0.6], ...bage(0.29, 0.2, 0.31, -35, 160, 12), ...bage(-0.29, 0.2, 0.31, 20, 215, 12)]],
};
export const TARNING_FARG = { kant: '#7A84C2', ljus: '#FEFEFF', skugga: '#BFC7EC', ink: '#1B2246', lika: '#FFC58F', fel: '#FF9C93' } as const;
const FARG = TARNING_FARG;

/** Kamerans avstånd i halva kantlängder: lite perspektiv, som en riktig tärning. */
const AVST = 9;
const skarm = (v: V3, st = 1, sk = 1): P2 => {
  const p = (sk * 23) / (1 - (st * (-v[0] - v[1] + v[2])) / 1.7321 / AVST);
  return [50 + (v[0] - v[1]) * 0.7071 * p, 51 - ((v[0] + v[1] + 2 * v[2]) / 2.4495) * p];
};
const djup = (n: V3) => (-n[0] - n[1] + n[2]) / 1.7321;
const blanda = (a: string, b: string, t: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
function holje(punkter: P2[]): P2[] {
  const p = [...punkter].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const kryss = (o: P2, a: P2, b: P2) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const halva = (q: P2[]) => {
    const u: P2[] = [];
    for (const x of q) {
      while (u.length > 1 && kryss(u[u.length - 2], u[u.length - 1], x) <= 0) u.pop();
      u.push(x);
    }
    u.pop();
    return u;
  };
  return [...halva(p), ...halva([...p].reverse())];
}
/** Relativa mått i steg om 0,05: syns inte för ögat, och artiklarna blir flera kB lättare. */
const bana = (p: P2[]) => {
  const q = p.map((x) => x.map((v) => Math.round(v * 20)));
  const t = (v: number) => String(r2(v / 20));
  return `M${t(q[0][0])} ${t(q[0][1])}${q.slice(1).map((x, i) => `l${t(x[0] - q[i][0])} ${t(x[1] - q[i][1])}`).join('')}z`;
};
const HORN: V3[] = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [i & 1 ? 0.95 : -0.95, i & 2 ? 0.95 : -0.95, i & 4 ? 0.95 : -0.95]);

/** Symbolen med en ljus kant under. En gissad sida ritas blekare. */
function symbol(s: KubSymbol, gissad: boolean, P: (p: P2) => P2, botten: string): string {
  const d = (dy: number) => FORM[s].map((q) => bana(q.map(([x, y]) => P([x, y + dy])))).join('');
  return `<path d="${d(0.045)}" fill="#fff" fill-opacity=".75" fill-rule="evenodd"/><path d="${d(0)}" fill="${gissad ? blanda(FARG.ink, botten, 0.55) : FARG.ink}" fill-rule="evenodd"/>`;
}

/** SVG-innehållet (0 till 100) för en kropp i vridningen M. `ton` färgar sidorna med de symbolerna. */
export function ritaKropp(kropp: readonly Sida[], M: M3 = OVRIDEN, ton: Ton = {}): string {
  let ut = '<ellipse cx="50" cy="90.5" rx="27" ry="4.6" fill="#000" fill-opacity=".2"/>';
  ut += `<path d="${bana(holje(HORN.map((h) => skarm(mul(M, h)))))}" fill="${FARG.kant}" stroke="${FARG.kant}" stroke-width="5.4" stroke-linejoin="round"/>`;
  for (const ax of AXLAR) {
    const n = mul(M, ax);
    if (djup(n) < 1 / AVST + 0.03) continue;
    const f = kropp.find((x) => lik(x.n, ax));
    const u = mul(M, f ? f.upp : AXLAR.find((x) => Math.abs(dot(x, ax)) < 0.1)!);
    const h: V3 = [u[1] * n[2] - u[2] * n[1], u[2] * n[0] - u[0] * n[2], u[0] * n[1] - u[1] * n[0]];
    const P = ([x, y]: P2) => skarm([0, 1, 2].map((i) => n[i] + h[i] * x - u[i] * y) as V3);
    const morker = Math.max(0, Math.min(1, 0.5 - (n[2] * 0.75 - n[1] * 0.28 + n[0] * 0.22) * 0.62));
    const T = f && ton[f.s];
    const botten = T ? blanda(FARG[T], '#B9785A', morker * 0.22) : blanda(FARG.ljus, FARG.skugga, morker);
    ut += `<path d="${bana(rundruta(0.89, 0.19).map(P))}" fill="${botten}"/>`;
    if (f) ut += symbol(f.s, !!f.gissad, P, botten);
  }
  return ut;
}
export const ritaVy = (v: Vy, ton?: Ton) => ritaKropp(iKropp(v), OVRIDEN, ton);

const NATYTA = '#F3F5FD';
const varv = ([x, y]: P2, k: number): P2 => { let q: P2 = [x, y]; for (let i = 0; i < k; i++) q = [-q[1], q[0]]; return q; };

/** Den utvikta tärningen, platt. */
export function ritaNat(nat: readonly KubNatCell[], ton: Ton = {}): string {
  const [X, Y] = [nat.map((c) => c.x), nat.map((c) => c.y)];
  const [x0, y0] = [Math.min(...X), Math.min(...Y)];
  const [b, h] = [Math.max(...X) - x0 + 1, Math.max(...Y) - y0 + 1];
  const z = Math.min(48 / b, 48 / h, 13);
  const P = (c: KubNatCell) => ([x, y]: P2): P2 => [50 + ((c.x - x0) * 2 + 1 - b + x) * z, 50 + ((c.y - y0) * 2 + 1 - h + y) * z];
  return (
    nat.map((c) => `<path d="${bana(rundruta(0.98, 0.1).map(P(c)))}" fill="${FARG.kant}" stroke="${FARG.kant}" stroke-width="1.6" stroke-linejoin="round"/>`).join('') +
    nat.map((c) => {
      const T = ton[c.symbol];
      return `<path d="${bana(rundruta(0.89, 0.19).map(P(c)))}" fill="${T ? FARG[T] : NATYTA}"/>` + symbol(c.symbol, false, (p) => P(c)(varv(p, c.riktning)), NATYTA);
    }).join('')
  );
}

/** Vikningen från platt till tärningen sedd i vridningen Q, t från 0 till 1. */
export function ritaVikning(nat: readonly KubNatCell[], Q: M3, t: number, ton: Ton = {}): string {
  if (t <= 0) return ritaNat(nat, ton);
  if (t >= 1) return ritaKropp(vikIhop(nat), Q, ton);
  const F = vikt(nat, (Math.min(1, t * 1.25) * Math.PI) / 2);
  const mitt = [0, 1, 2].map((i) => F.reduce((m, f) => m + f.c[i], 0) / 6);
  const [a, b, d] = [0.7071, 0.40825, 0.57735];
  const M0: M3 = [[a, b, -d], [-a, b, -d], [0, 2 * b, d]];
  const w = t < 0.35 ? 0 : (t - 0.35) / 0.65;
  const M = mul3(delvis(mul3(Q, transp(M0)), w * w * (3 - 2 * w)), M0);
  const rum = F.map((f) => ({ cell: f.cell, c: mul(M, f.c.map((x, i) => x - mitt[i]) as V3), u: mul(M, f.u), v: mul(M, f.v), n: mul(M, f.n) }));
  const pkt = (g: (typeof rum)[number], [x, y]: P2, sk: number) => skarm([0, 1, 2].map((i) => g.c[i] + g.u[i] * x + g.v[i] * y) as V3, t, sk);
  const hornen: P2[] = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  const vidd = Math.max(...rum.flatMap((g) => hornen.map((q) => pkt(g, q, 1))).flatMap(([x, y]) => [Math.abs(x - 50), Math.abs(y - 51)]));
  const sk = Math.min(1, 46 / vidd);
  return rum
    .sort((p, q) => djup(p.c) - djup(q.c))
    .map((g) => {
      const P = (q: P2) => pkt(g, q, sk);
      const kant = `<path d="${bana(hornen.map(([x, y]): P2 => P([x * 0.97, y * 0.97])))}" fill="${FARG.kant}" stroke="${FARG.kant}" stroke-width="2.6" stroke-linejoin="round"/>`;
      if (djup(g.n) < 0.02) return kant;
      const T = ton[g.cell.symbol];
      const botten = T ? FARG[T] : NATYTA;
      return kant + `<path d="${bana(rundruta(0.89, 0.19).map(P))}" fill="${botten}"/>` + symbol(g.cell.symbol, false, (p) => P(varv(p, g.cell.riktning)), botten);
    })
    .join('');
}

/** Pilen runt hörnet, medurs: metodens steg om grannarna. */
export const RUNT_HORNET =
  '<path d="M50 44.5A7.5 7.5 0 1 1 42.9 49.6" fill="none" stroke="#E8590C" stroke-width="2.6" stroke-linecap="round"/><path d="M39.8 51.6L43 48.2L46 52" fill="none" stroke="#E8590C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>';

/** Tärningen i ord, för skärmläsaren. */
/** I äldre lösningstexter heter ramen kvadrat, därför "den tomma kvadraten" här. */
const syn = (s: KubSymbol) => (s === 'kvadrat' ? 'den tomma kvadraten' : s === 'fkvadrat' ? 'den fyllda kvadraten' : N(s));
export const beskrivTarning = (v: Vy) => `Tärning med ${syn(v.t.symbol)} överst, ${syn(v.l.symbol)} till vänster och ${syn(v.r.symbol)} till höger`;
export const beskrivNat = (nat: readonly KubNatCell[]) => `Utvikt tärning med ${nat.map((c) => N(c.symbol)).join(', ')}`;
