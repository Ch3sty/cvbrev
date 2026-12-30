// Vikt papper: arkets lager uppifrån, i vila och i rörelse. Ren geometri utan
// React, ur samma sekvens som uppgiften redan har. Bankerna ändras inte.
// Koordinaterna är arkets enheter (en ruta = 1). Arket ligger alltid still.
import type { ArkVikFigur, Punkt, Ruta, SpatialFigur } from './types';

type Linje = [Punkt, Punkt];
export interface Lager {
  poly: Punkt[];
  /** Baksidan uppåt. */
  bak: boolean;
  /** Hålens mitt och de bortklippta rutornas hörn, i lagrets eget läge. */
  hal: Punkt[];
  klipp: Punkt[][];
  /** Lagret som vänds just nu: linjen och hur hoptryckt det är. */
  vands?: { linje: Linje; c: number };
}
const EPS = 1e-9;
const sida = (l: Linje, p: Punkt) => (l[1][0] - l[0][0]) * (p[1] - l[0][1]) - (l[1][1] - l[0][1]) * (p[0] - l[0][0]);
const mitt = (P: Punkt[]): Punkt => [P.reduce((s, q) => s + q[0], 0) / P.length, P.reduce((s, q) => s + q[1], 0) / P.length];

/** k = 1 orörd, 0 på högkant, −1 helt vikt över linjen. */
const over = (p: Punkt, l: Linje, k: number): Punkt => {
  const [a, b] = l;
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const t = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy);
  const f: Punkt = [a[0] + t * dx, a[1] + t * dy];
  return [f[0] + k * (p[0] - f[0]), f[1] + k * (p[1] - f[1])];
};

function halva(P: Punkt[], l: Linje, s: number): Punkt[] | null {
  const ut: Punkt[] = [];
  P.forEach((a, i) => {
    const b = P[(i + 1) % P.length];
    const x = s * sida(l, a);
    const y = s * sida(l, b);
    if (x >= -EPS) ut.push(a);
    if ((x > EPS && y < -EPS) || (x < -EPS && y > EPS)) {
      const t = x / (x - y);
      ut.push([a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]);
    }
  });
  const r = ut.filter((p, i) => Math.hypot(p[0] - ut[(i + 1) % ut.length][0], p[1] - ut[(i + 1) % ut.length][1]) > 1e-7);
  const yta = r.reduce((A, p, i) => A + p[0] * r[(i + 1) % r.length][1] - r[(i + 1) % r.length][0] * p[1], 0);
  return r.length > 2 && Math.abs(yta) > 1e-7 ? r : null;
}

export const ruthorn = ([r, c]: Ruta): Punkt[] => [[c, r], [c + 1, r], [c + 1, r + 1], [c, r + 1]];
export const halmitt = ([r, c]: Ruta): Punkt => [c + 0.5, r + 0.5];
export const heltArk = (n: number, hal: Ruta[] = [], klipp: Ruta[] = []): Lager[] => [
  { poly: [[0, 0], [n, 0], [n, n], [0, n]], bak: false, hal: hal.map(halmitt), klipp: klipp.map(ruthorn) },
];
export const vikningar = (sekvens: readonly SpatialFigur[]) => sekvens.filter((f): f is ArkVikFigur => f.kind === 'ark-vik');

/** Lagren (underst först) när vikningen har kommit till vinkeln c = cos: 1 före, −1 efter. */
function vikLager(L: Lager[], f: ArkVikFigur, c: number): Lager[] {
  const s = Math.sign(sida(f.linje, mitt(f.rorlig)));
  const kvar: Lager[] = [];
  const ror: Lager[] = [];
  for (const o of L) {
    const del = (t: number): Lager | null => {
      const poly = halva(o.poly, f.linje, t);
      return poly && { poly, bak: o.bak, hal: o.hal.filter((h) => t * sida(f.linje, h) > 0), klipp: o.klipp.filter((k) => t * sida(f.linje, mitt(k)) > 0) };
    };
    const a = del(-s);
    const b = del(s);
    if (a) kvar.push(a);
    if (b) ror.push(b);
  }
  const flytt = ror.map((o) => ({
    poly: o.poly.map((p) => over(p, f.linje, c)),
    bak: c < 0 ? !o.bak : o.bak,
    hal: o.hal.map((p) => over(p, f.linje, c)),
    klipp: o.klipp.map((k) => k.map((p) => over(p, f.linje, c))),
    ...(c > -1 ? { vands: { linje: f.linje, c } } : {}),
  }));
  return [...kvar, ...(c < 0 ? flytt.reverse() : flytt)];
}

/** Arket efter t vikningar; bråkdelen är vikningen i rörelse. */
export function arketVid(ark: Lager[], vik: ArkVikFigur[], t: number): Lager[] {
  let L = ark;
  const hela = Math.min(vik.length, Math.floor(t + EPS));
  for (let i = 0; i < hela; i++) L = vikLager(L, vik[i], -1);
  const rest = t - hela;
  return hela < vik.length && rest > EPS ? vikLager(L, vik[hela], Math.cos(Math.PI * rest)) : L;
}

export const inomPoly = (P: Punkt[], p: Punkt) => {
  let t = 0;
  for (let i = 0; i < P.length; i++) {
    const k = sida([P[i], P[(i + 1) % P.length]], p);
    if (Math.abs(k) < EPS) continue;
    if (t && Math.sign(k) !== t) return false;
    t = Math.sign(k);
  }
  return true;
};
/** Hålets rand med radien r, hoptryckt när lagret vänds. */
export function halRand(o: Lager, h: Punkt, r: number): Punkt[] {
  const cirkel = Array.from({ length: 24 }, (_, i): Punkt => [h[0] + r * Math.cos((i * Math.PI) / 12), h[1] + r * Math.sin((i * Math.PI) / 12)]);
  if (!o.vands) return cirkel;
  const [a, b] = o.vands.linje;
  const genomH: Linje = [h, [h[0] + b[0] - a[0], h[1] + b[1] - a[1]]];
  return cirkel.map((p) => over(p, genomH, o.vands!.c));
}
const nara = (a: Punkt, b: Punkt) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 1e-6;
/** Går hålet genom alla lager som ligger där? */
export const genomAlla = (L: Lager[], h: Punkt) => L.filter((o) => inomPoly(o.poly, h)).every((o) => o.hal.some((x) => nara(x, h)) || o.klipp.some((k) => inomPoly(k, h)));

/** Lagrets kanter: utan klipp polygonen, med klipp rutkanterna där papper möter tomrum. */
export function kanter(o: Lager): [Punkt, Punkt][] {
  const runt = (P: Punkt[]) => P.map((p, i): [Punkt, Punkt] => [p, P[(i + 1) % P.length]]);
  if (!o.klipp.length) return runt(o.poly);
  // Dela polygonens kanter vid klippens hörn; kanter som förekommer två gånger tar ut varandra.
  const horn = o.klipp.flat();
  const bitar = [o.poly, ...o.klipp].flatMap(runt).flatMap(([a, b]) => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (l < 1e-6) return [];
    const T = [0, 1];
    for (const h of horn) {
      const t = ((h[0] - a[0]) * (b[0] - a[0]) + (h[1] - a[1]) * (b[1] - a[1])) / (l * l);
      if (t > 1e-6 && t < 1 - 1e-6 && Math.abs(sida([a, b], h)) / l < 1e-6) T.push(t);
    }
    const U = [...T].sort((x, y) => x - y).filter((t, i, A) => !i || t - A[i - 1] > 1e-6);
    const vid = (t: number): Punkt => [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])];
    return U.slice(1).map((t, i): [Punkt, Punkt] => [vid(U[i]), vid(t)]);
  });
  return bitar.filter(([a, b], i) => bitar.every(([c, d], j) => i === j || !((nara(a, c) && nara(b, d)) || (nara(a, d) && nara(b, c)))));
}
