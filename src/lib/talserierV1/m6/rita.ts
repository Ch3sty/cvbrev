/* eslint-disable @typescript-eslint/no-explicit-any */
// src/lib/talserierV1/m6/rita.ts
// =============================================================================
// Talserierna, bankversion 6: raden, facit och svarets form. Ren fil utan
// regler och bank, får importeras i webbläsaren. Bågarna och regeln kommer
// från servern med domen (motor.ts, genomga6).
//
// rita()      bred skärm: raden på en rad med bågar, t = 0 till 1
// ritaSmal()  smal skärm: raden står kvar som i frågan, lösningen i tre steg
//             under den, nu = 0 till 3 (godkänd av ägaren 2026-12-30)
// Båda ger SVG som text: innehållet är bara tal ur banken.
// =============================================================================

export type Form6 = 'sist' | 'mitt' | 'par';

/** Det klienten får före svaret. */
export interface Fraga6 {
  form: Form6;
  /** Raden, null i luckorna. */
  rad: (number | null)[];
  /** Fem tal att välja bland. */
  val: number[];
}

/** Frågan med id, och i träningen ledtråden. */
export interface Visad6 extends Fraga6 {
  id: string;
  ledtrad?: string;
}

/** Det klienten får med domen. */
export interface Facit6 extends Fraga6 {
  sort: string;
  facit: number[];
  regel: any;
  bagar: { f: number[]; t: number; x: string; u: boolean; s?: 0 | 1 }[];
  andra: string[] | null;
  /** Tre steg: rubrik och text. */
  steg: [string, string][];
  /** Kända fel per lucka: talet och vad man i så fall har gjort. */
  fel: { v: number; text: string }[][];
  /** Uträkningen per lucka, för svar utan känt fel. */
  utr: string[];
}

export const FORM_FRAGA: Record<Form6, string> = {
  sist: 'Vilket tal ska stå i den tomma rutan?',
  mitt: 'Vilket tal ska stå i den tomma rutan?',
  par: 'Vilka två tal ska stå i de tomma rutorna?',
};
export const FORM_UNDER: Record<Form6, string> = {
  sist: 'Talen följer en regel. Hitta regeln och räkna ut nästa tal.',
  mitt: 'Talen följer en regel. Samma regel gäller före och efter den tomma rutan.',
  par: 'Talen följer en regel. Välj först talet till ruta 1 och sedan talet till ruta 2.',
};

/** Talet som det visas, med riktigt minustecken. */
export const m = (x: number): string => (x < 0 ? '−' + -x : String(x));
export const luckor = (q: { rad: (number | null)[] }): number[] => q.rad.map((v, i) => (v === null ? i : -1)).filter((i) => i >= 0);
/** Raden med svaren på plats. */
export const hela = (q: { rad: (number | null)[]; facit: number[] }): number[] => { let k = 0; return q.rad.map((v) => (v === null ? q.facit[k++] : v)); };

// -----------------------------------------------------------------------------
// Svaret som ett heltal, så att det går samma väg som alla andra typers svar.
//   ett tal     platsen bland de fem, 0 till 4
//   två tal     5 × första platsen + andra platsen
//   eget tal    SKRIVET + talet (bara i träningen)
//   egna två    SKRIVET_PAR + talen
// -----------------------------------------------------------------------------
const SKRIVET = 10_000_000, SKRIVET_PAR = 100_000_000, NOLL = 10_000, BAS = 20_001;
const giltigt = (v: unknown): v is number => typeof v === 'number' && Number.isInteger(v) && Math.abs(v) < NOLL;
/** Är svaret skrivet med egna siffror? */
export const arSkrivet = (kod: number): boolean => kod >= SKRIVET;
export function kodaSvar(q: Fraga6, tal: number[]): number | null {
  const p = tal.map((v) => q.val.indexOf(v));
  if (p.some((i) => i < 0) || (p.length === 2 && p[0] === p[1])) return null;
  return p.length === 2 ? 5 * p[0] + p[1] : p[0];
}
export function kodaSkrivet(tal: number[]): number | null {
  if (!tal.every(giltigt)) return null;
  return tal.length === 2 ? SKRIVET_PAR + (tal[0] + NOLL) * BAS + tal[1] + NOLL : SKRIVET + tal[0] + NOLL;
}
/** Talen bakom ett svar, eller null när koden inte hör till frågan. */
export function talUrSvar(q: Fraga6, kod: number | null | undefined): number[] | null {
  if (typeof kod !== 'number' || !Number.isInteger(kod) || kod < 0) return null;
  const par = q.form === 'par';
  if (kod >= SKRIVET_PAR) { const k = kod - SKRIVET_PAR, t = [Math.floor(k / BAS) - NOLL, (k % BAS) - NOLL]; return par && t.every(giltigt) ? t : null; }
  if (kod >= SKRIVET) { const t = kod - SKRIVET - NOLL; return !par && giltigt(t) ? [t] : null; }
  if (par) { const a = Math.floor(kod / 5), b = kod % 5; return a < 5 && a !== b ? [q.val[a], q.val[b]] : null; }
  return kod < q.val.length ? [q.val[kod]] : null;
}

/** Vad det egna svaret beror på, en rad per ruta som blev fel. */
export function misstag6(q: Facit6, kod: number | null): { dom: string; varfor: string }[] {
  const sv = talUrSvar(q, kod);
  if (!sv) return [];
  if (sv.length === 2 && sv[0] === q.facit[1] && sv[1] === q.facit[0]) return [{ dom: `Du svarade ${m(sv[0])} och ${m(sv[1])}. Rätt är ${m(q.facit[0])} och ${m(q.facit[1])}.`, varfor: 'Båda talen är rätt, men de står i fel ordning.' }];
  return sv.flatMap((v, k) => (v === q.facit[k] ? [] : [{
    dom: `Du svarade ${m(v)}${sv.length > 1 ? ` i ruta ${k + 1}` : ''}. Rätt är ${m(q.facit[k])}.`,
    varfor: q.fel[k]?.find((f) => f.v === v)?.text ?? `${m(v)} stämmer inte med regeln. Så här räknar du: ${q.utr[k]}.`,
  }]));
}

/** Stegets text som HTML: räknesätten bryts inte från talen, varje ruta och serie på egen rad, serierna i sin färg. */
export const stegHtml = (s: string): string =>
  s
    .replace(/ ([+−×÷=]) /g, '\u00a0$1\u00a0')
    .replace(' Ruta 2:', '<br>Ruta 2:')
    .replace(' Andra serien:', '<br>Andra serien:')
    .replace(' I andra serien', '<br>I andra serien')
    .replace(/([Ff]örsta serien)/g, '<em data-s="1">$1</em>')
    .replace(/([Aa]ndra serien)/g, '<em data-s="2">$1</em>');

// -------------------------------------------------------------------- bilden
const BW = 66, BH = 62, G = 12, PAD = 8;
export const F1 = '#93A0EC', F2 = '#F4B98A', INK = '#1B2246', ORANGE = '#E8843C';
const kl = (v: number) => Math.max(0, Math.min(1, v)), r1 = (v: number) => Math.round(v * 10) / 10;
const fs = (t: string) => (t.length > 4 ? 19 : t.length > 3 ? 23 : 27);
/** Tidslinjen: hur många delar varje steg har. */
export function tidslinje(q: any) { const B = q.bagar, a = B.filter((b: any) => !b.u).length, u = B.filter((b: any) => b.u).length; return { a: a, b: 2, c: u + 1, tot: a + 2 + u + 1 }; }
/**
 * Raden som SVG. t = 0 till 1: 0 är frågan, 1 är hela facit. o.fyllt = egna tal i luckorna under frågan,
 * o.facit = visa bågar (platsen för dem finns då från början).
 */
export function rita(q: any, o: any = {}): string {
  const n = q.rad.length, cols = Math.min(o.cols || n, n), rader = Math.ceil(n / cols), L = luckor(q), t = o.t || 0, fac = !!o.facit;
  const ser = q.sort === 'serier', summa = q.sort === 'summa' || q.sort === 'skillnad', pot = q.sort === 'potens', tva = q.andra;
  const OVER = !fac ? 6 : ser ? 50 : tva ? 84 : summa ? 44 : pot ? 38 : 52, UNDER = !fac ? (L.length > 1 ? 24 : 2) : ser ? 50 : summa ? 50 : 10;
  const RH = OVER + BH + UNDER, MEL = rader > 1 ? (fac ? 8 : 6) : 0, W = cols * BW + (cols - 1) * G + 2 * PAD, H = rader * RH + (rader - 1) * MEL;
  const rr = (i: any) => Math.floor(i / cols), cx = (i: any) => PAD + (i % cols) * (BW + G) + BW / 2, ty = (i: any) => rr(i) * (RH + MEL) + OVER;
  const T = fac ? tidslinje(q) : { a: 0, b: 0, c: 0, tot: 1 }, nu = t * T.tot;
  let under = '', over = '';
  const B = fac ? q.bagar : [], kanda = B.filter((b: any) => !b.u), okanda = B.filter((b: any) => b.u);
  const pb = new Map(); kanda.forEach((b: any, i: any) => pb.set(b, kl(nu - i))); okanda.forEach((b: any, i: any) => pb.set(b, kl(nu - T.a - T.b - i)));
  const regelP = kl((nu - T.a) / T.b), svarP = kl(nu - T.a - T.b - okanda.length), aktiv = [...pb].find(([, p]) => p > 0 && p < 1);
  // luckan fylls när bågen in i den är ritad (sista luckan sist)
  const fylld = (i: any) => { if (!fac) return 0; const b = okanda.find((z: any) => z.t === i); return b ? kl((pb.get(b) - 0.75) * 4) : svarP; };
  const LIT = n > 5 && rader > 1 && cols < 5 ? 14 : cols > 4 && rader > 1 || n <= 5 ? 17 : 14; // läsbart också när bilden krymps på telefon
  const pill = (x: any, y: any, s: any, farg: any, p: any, stor = s.length > 5 ? 13.5 : LIT) => { if (p <= 0) return ''; const w = s.length * stor * 0.6 + 14; return `<g opacity="${r1(p)}"><rect x="${r1(x - w / 2)}" y="${r1(y - 11)}" width="${r1(w)}" height="22" rx="8" fill="${farg}"/><text x="${r1(x)}" y="${r1(y + 4.8)}" font-size="${stor}" text-anchor="middle" fill="${INK}">${s}</text></g>`; };
  const linje = (d: any, farg: any, p: any, w = 2.8) => (p <= 0 ? '' : `<path d="${d}" pathLength="1" fill="none" stroke="${farg}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${p >= 1 ? 'none' : `${r1(p * 100) / 100} 2`}"/>`);
  const spets = (x: any, y: any, ned: any, farg: any, p: any) => (p < 0.95 ? '' : `<path d="M${x - 5} ${y - 6 * ned}L${x} ${y}L${x + 5} ${y - 6 * ned}" fill="none" stroke="${farg}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>`);
  const mitt = []; // pillernas platser, för andra raden bågar
  for (const b of B) {
    const p = pb.get(b), a = b.f[b.f.length - 1], z = b.t, farg = b.s === 1 ? F2 : F1;
    if (pot) { over += pill(cx(z), ty(z) - 19, b.x, F1, kl(p * 2)); continue; }
    if (summa) {
      const visas = t >= 1 ? z === L[L.length - 1] : p > 0 && (aktiv ? aktiv[0] === b : p >= 1 && b === (okanda.length && pb.get(okanda[0]) > 0 ? okanda.filter((q: any) => pb.get(q) > 0).pop() : kanda[kanda.length - 1]));
      // En uträkning i taget. När luckan är fylld står dess uträkning kvar, ruta 2 på en egen rad under.
      if (visas || (L.includes(z) && p >= 1)) {
        const stl = cols <= 4 ? 15.5 : rader > 1 || n <= 5 ? 19.5 : 17, hb = b.x.length * stl * 0.29 + 4, rad2 = b.u && z !== L[0];
        under += `<text x="${r1(Math.min(W - hb, Math.max(hb, cx(z))))}" y="${ty(z) + BH + (rad2 ? 41 : 19)}" font-size="${stl}" text-anchor="middle" fill="#F5F6FC" opacity="${r1(kl(p * 2))}">${b.x}</text>`;
      }
      if (visas) {
        const y = ty(a) - 10; let x0 = cx(b.f[0]) - 22, x1 = cx(a) + 22;
        if (rr(b.f[0]) !== rr(a)) x0 = Math.min(...b.f.filter((i: any) => rr(i) === rr(a)).map(cx)) - 22;
        over += linje(`M${x0} ${y}v-7h${x1 - x0}v7`, F1, kl(p * 2));
        b.f.filter((i: any) => rr(i) !== rr(a)).forEach((i: any) => (over += linje(`M${cx(i) - 22} ${ty(i) - 10}v-7h44v7`, F1, kl(p * 2))));
        const mx = (x0 + x1) / 2;
        if (rr(a) === rr(z)) over += linje(`M${mx} ${y - 7}C${mx} ${y - 34} ${cx(z)} ${y - 34} ${cx(z)} ${y + 5}`, F1, kl(p * 2 - 0.6)) + spets(cx(z), y + 5, 1, F1, p);
        else over += linje(`M${mx} ${y - 7}C${mx} ${y - 24} ${W - 14} ${y - 26} ${W - 2} ${y - 20}`, F1, kl(p * 2 - 0.4)) + linje(`M2 ${ty(z) - 28}Q${cx(z)} ${ty(z) - 34} ${cx(z)} ${ty(z) - 5}`, F1, kl(p * 2 - 1)) + spets(cx(z), ty(z) - 5, 1, F1, p);
      }
      continue;
    }
    const ned = b.s === 1, dir = ned ? 1 : -1, h = ser ? 38 : 38, ya = ned ? ty(a) + BH + 5 : ty(a) - 5, yz = ned ? ty(z) + BH + 5 : ty(z) - 5, xa = cx(a) + (ser ? 8 : 7), xz = cx(z) - (ser ? 8 : 7);
    if (rr(a) === rr(z)) {
      under += linje(`M${xa} ${ya}C${xa + 6} ${ya + dir * h} ${xz - 6} ${ya + dir * h} ${xz} ${yz}`, farg, p) + spets(xz, yz, -dir, farg, p);
      const px = (xa + xz) / 2, py = ya + dir * h * 0.75; over += pill(px, py, b.x, farg, kl(p * 2 - 0.8)); mitt.push([px, py, rr(a), p, b]);
    } else {
      const kant = W - 1, my = ya + dir * h * 0.75;
      under += linje(`M${xa} ${ya}C${xa + 4} ${ya + dir * h * 0.7} ${kant - 14} ${my} ${kant} ${my}`, farg, kl(p * 2)) + linje(`M1 ${yz + dir * h * 0.75}C14 ${yz + dir * h * 0.75} ${xz - 3} ${yz + dir * h * 0.6} ${xz} ${yz}`, farg, kl(p * 2 - 1)) + spets(xz, yz, -dir, farg, p);
      const w = b.x.length * 13.5 * 0.6 + 14, px = Math.min(ser ? (xa + kant) / 2 : cx(a) + BW / 2 - 2, W - w / 2); over += pill(px, my, b.x, farg, kl(p * 2 - 0.5)); mitt.push([px, my, rr(a), p, b]);
    }
  }
  // stegens egna steg
  if (tva && fac) for (let i = 0; i + 1 < mitt.length; i++) {
    const [x0, y0, ra, p0, b0] = mitt[i], [x1, , rb, p1, b1] = mitt[i + 1]; if (ra !== rb) continue;
    const kand = !b0.u && !b1.u, p = kand ? regelP : Math.min(p0, p1, regelP); if (p <= 0) continue;
    under += linje(`M${x0 + 4} ${y0 - 13}Q${(x0 + x1) / 2} ${y0 - 34} ${x1 - 4} ${y0 - 13}`, F2, p, 2.2);
    over += `<text x="${r1((x0 + x1) / 2)}" y="${y0 - 30}" font-size="13.5" text-anchor="middle" fill="${F2}" opacity="${r1(kl(p * 2 - 1))}">${tva[i]}</text>`;
  }
  // rutorna
  let rut = '';
  q.rad.forEach((v: any, i: any) => {
    const x = cx(i) - BW / 2, y = ty(i), k = L.indexOf(i);
    const ruta = (yta: any, kant: any, text: any, extra = '', ink = INK) => `<g ${extra}><rect x="${x}" y="${y}" width="${BW}" height="${BH}" rx="13" fill="${kant}"/><rect x="${x}" y="${y}" width="${BW}" height="${BH - 5}" rx="13" fill="${yta}"/><text x="${cx(i)}" y="${r1(y + (BH - 5) / 2 + fs(text) * 0.36)}" font-size="${fs(text)}" text-anchor="middle" fill="${ink}">${text}</text></g>`;
    if (k < 0) {
      const kant = ser && fac && nu > 0 ? (i % 2 ? F2 : F1) : '#C3C9E6';
      rut += ruta('#FFFFFF', kant, m(v));
    } else {
      const p = fylld(i), eget = !fac && o.fyllt && o.fyllt[k] != null ? String(o.fyllt[k]).replace('-', '−') : null;
      const tom = `<rect x="${x + 1.5}" y="${y + 1.5}" width="${BW - 3}" height="${BH - 3}" rx="12" fill="#2B3470" stroke="${ORANGE}" stroke-width="3" ${eget ? '' : 'stroke-dasharray="7 6"'}/>`;
      rut += `<g data-lucka="${k}">` + (p < 1 ? tom + `<text x="${cx(i)}" y="${r1(y + BH / 2 + (eget ? fs(eget) : 28) * 0.36)}" font-size="${eget ? fs(eget) : 28}" text-anchor="middle" fill="#FFC79B">${eget ?? '?'}</text>` : '') + (p > 0 ? ruta('#D5F0DF', '#3FA071', m(q.facit[k]), `opacity="${r1(p)}"`) : '') + '</g>';
      if (!fac && L.length > 1) rut += `<text x="${cx(i)}" y="${y + BH + 18}" font-size="13" text-anchor="middle" fill="#FFC79B">ruta ${k + 1}</text>`;
    }
  });
  if (aktiv && nu > 0) { const z = aktiv[0].t; rut += `<rect x="${cx(z) - BW / 2 - 3}" y="${ty(z) - 3}" width="${BW + 6}" height="${BH + 6}" rx="16" fill="none" stroke="#FFC79B" stroke-width="2.6"/>`; }
  const las = q.rad.map((v: any, i: any) => (v === null ? (fac && t >= 1 ? `rätt svar ${m(q.facit[L.indexOf(i)])}` : L.length > 1 ? `tom ruta ${L.indexOf(i) + 1}` : 'tom ruta') : m(v))).join(', ');
  return `<svg viewBox="0 0 ${W} ${r1(H)}" role="img" aria-label="Talraden: ${las}" style="max-width:${Math.round(W * (o.skala || 1.18))}px" font-family="inherit" font-weight="800">${under}${rut}${over}</svg>`;
}
/** Hur länge ett steg spelas på smal skärm, i millisekunder. */
export function stegtid(q: any, s: number): number { const k = q.bagar.filter((b: any) => !b.u).length, u = q.bagar.length - k; return s === 1 ? Math.max(1400, k * 480) : s === 2 ? 1500 : Math.max(1100, u * 650); }
/**
 * Facit på smal skärm. Raden ser ut som i frågan: samma rutor på samma plats. Under den visas lösningen.
 * o.nu = 0 till 3: steg 1 är klart vid 1, steg 2 vid 2 och steg 3 vid 3.
 */
export function ritaSmal(q: any, o: { nu: number }): string {
  const n = q.rad.length, cols = Math.ceil(n / 2), L = luckor(q), P1 = kl(o.nu), P2 = kl(o.nu - 1), P3 = kl(o.nu - 2), par2 = L.length > 1;
  const ser = q.sort === 'serier', summa = q.sort === 'summa' || q.sort === 'skillnad', pot = q.sort === 'potens', grann = !ser && !summa && !pot, tva = q.andra;
  const W = cols * BW + (cols - 1) * G + 2 * PAD, f = W / 316, LAPP = par2 ? 24 : 2, OV = grann ? 46 : pot ? 32 : 6, KAN = grann ? 98 : pot ? LAPP + 32 : LAPP + 12;
  const rr = (i: any) => Math.floor(i / cols), cx = (i: any) => PAD + (i % cols) * (BW + G) + BW / 2, ty = (i: any) => OV + rr(i) * (BH + KAN);
  const kanda = q.bagar.filter((b: any) => !b.u), okanda = q.bagar.filter((b: any) => b.u), del = (lista: any, b: any, p: any) => kl(p * lista.length - lista.indexOf(b));
  const pb = (b: any) => (b.u ? del(okanda, b, P3) : del(kanda, b, ser ? P2 : P1));
  const fylld = (i: any) => { if (P3 >= 1) return 1; const b = okanda.find((z: any) => z.t === i); return b ? kl((pb(b) - 0.7) * 4) : kl((P3 - 0.85) * 7); };
  const linje = (d: any, farg: any, p: any, w = 2.8) => (p <= 0 ? '' : `<path d="${d}" pathLength="1" fill="none" stroke="${farg}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${p >= 1 ? 'none' : `${r1(p * 100) / 100} 2`}"/>`);
  const spets = (x: any, y: any, farg: any, p: any) => (p < 0.95 ? '' : `<path d="M${r1(x - 5)} ${r1(y - 6)}L${r1(x)} ${r1(y)}L${r1(x + 5)} ${r1(y - 6)}" fill="none" stroke="${farg}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>`);
  const pill = (x: any, y: any, s: any, farg: any, p: any, stl = Math.min(18, 15 * f)) => { if (p <= 0) return ''; const w = s.length * stl * 0.6 + 13; return `<g opacity="${r1(p)}"><rect x="${r1(x - w / 2)}" y="${r1(y - 11)}" width="${r1(w)}" height="22" rx="8" fill="${farg}"/><text x="${r1(x)}" y="${r1(y + stl * 0.35)}" font-size="${r1(stl)}" text-anchor="middle" fill="${INK}">${s}</text></g>`; };
  const text = (x: any, y: any, s: any, stl: any, farg: any, p = 1, ank = 'middle') => (p <= 0 ? '' : `<text x="${r1(x)}" y="${r1(y)}" font-size="${r1(stl)}" text-anchor="${ank}" fill="${farg}" opacity="${r1(p)}">${s}</text>`);
  const ring = (i: any, farg: any, p: any) => (p <= 0 ? '' : `<rect data-ring x="${cx(i) - BW / 2 - 3.5}" y="${ty(i) - 3.5}" width="${BW + 7}" height="${BH + 7}" rx="16" fill="none" stroke="${farg}" stroke-width="3.4" opacity="${r1(p)}"/>`);
  let under = '', over = '', ner = '', H = ty(n - 1) + BH + LAPP + 2;

  // Stegen som turas om får varsin färg när regeln visas.
  const r = q.regel, antalTur = r.t === 'turas' ? r.ops.length : r.t === 'varannan' || r.t === 'hall' ? 2 : 1, TUR = [F1, F2, '#9ED8B4'];
  const tur = (i: any) => (antalTur > 1 && P2 > 0.35 ? TUR[i % antalTur] : F1);
  if (grann) for (const b of q.bagar) {
    const p = pb(b), a = b.f[0], z = b.t, farg = tur(a), pp = kl(p * 2 - 0.8); if (p <= 0) continue;
    if (rr(a) === rr(z)) {
      const xa = cx(a) + 8, xz = cx(z) - 8, y = ty(a) - 5;
      under += linje(`M${xa} ${y}C${xa + 6} ${y - 38} ${xz - 6} ${y - 38} ${xz} ${y}`, farg, p) + spets(xz, y, farg, p); over += pill((xa + xz) / 2, y - 28, b.x, farg, pp);
    } else { // radbytet: en hel pil ner till nästa rad
      const xa = cx(a) + 27, ya = ty(a) + BH + 3, xz = cx(z) - 16, yz = ty(z) - 5, ym = ty(a) + BH + 30;
      under += linje(`M${xa} ${ya}V${ym - 9}Q${xa} ${ym} ${xa - 9} ${ym}H${xz + 9}Q${xz} ${ym} ${xz} ${ym + 9}V${yz}`, farg, p) + spets(xz, yz, farg, p); over += pill(W / 2, ym, b.x, farg, pp);
    }
  }
  if (pot) for (const b of q.bagar) over += pill(cx(b.t), ty(b.t) - 17, b.x, F1, b.u ? pb(b) : del(kanda, b, P1), 13.5);

  // Det som växer eller krymper: stegen för sig, på en egen rad.
  if (grann && tva) {
    const s = q.bagar, k = s.length, d = Math.min(56, 300 / k), x = (i: any) => 158 + (i - (k - 1) / 2) * d, stl = Math.min(15, (d - 7) / (Math.max(...s.map((b: any) => b.x.length)) * 0.6)), y = 62;
    ner += text(158, 14, 'Så ändras stegen', 14, '#C9CFF0', kl(P2 * 4));
    s.forEach((b: any, i: any) => {
      const pi = b.u ? pb(b) : kl(P2 * 2.5 - i * 0.15), w = d - 5; if (pi > 0) ner += `<g opacity="${r1(pi)}"><rect x="${r1(x(i) - w / 2)}" y="${y - 12}" width="${r1(w)}" height="24" rx="8" fill="${F1}"/>${text(x(i), y + stl * 0.35, b.x, stl, INK)}</g>`;
      if (i) { const e = s[i - 1], p = b.u || e.u ? Math.min(b.u ? pb(b) : 1, e.u ? pb(e) : 1) * (P3 > 0 ? 1 : 0) : kl(P2 * 3 - 1.2 - i * 0.15); ner += linje(`M${r1(x(i - 1) + 3)} ${y - 15}Q${r1((x(i - 1) + x(i)) / 2)} ${y - 29} ${r1(x(i) - 3)} ${y - 15}`, F2, p, 2.2) + text((x(i - 1) + x(i)) / 2, y - 26, tva[i - 1], Math.min(13.5, (d - 4) / (tva[i - 1].length * 0.6)), F2, kl(p * 2 - 1)); }
    });
    H += 78 * f + 8;
  }
  // Två serier: var och en på en egen rad under, från vänster till höger.
  if (ser) {
    const x = hela(q); [0, 1].forEach((s) => {
      const idx = q.rad.map((_: any, i: any) => i).filter((i: any) => i % 2 === s), farg = s ? F2 : F1, d = 62, bw = 52, bh = 36, y = 50 + s * 98, px = (j: any) => 158 + (j - (idx.length - 1) / 2) * d, syn = kl(P1 * 2.2 - s * 1.1);
      ner += text(px(0) - bw / 2, y - 38, s ? 'Andra serien' : 'Första serien', 14, farg, kl(syn * 4), 'start');
      idx.forEach((i: any, j: any) => {
        const k = L.indexOf(i), p = kl(syn * idx.length - j), ff = k >= 0 ? fylld(i) : 0, t = k < 0 ? m(x[i]) : ff > 0.5 ? m(x[i]) : '?', X = px(j) - bw / 2; if (p <= 0) return;
        ner += `<g opacity="${r1(p)}">` + (k >= 0 && ff <= 0.5 ? `<rect x="${X + 1.5}" y="${y + 1.5}" width="${bw - 3}" height="${bh - 3}" rx="9" fill="#2B3470" stroke="${ORANGE}" stroke-width="2.6" stroke-dasharray="6 5"/>` : `<rect x="${X}" y="${y}" width="${bw}" height="${bh}" rx="10" fill="${k >= 0 ? '#3FA071' : farg}"/><rect x="${X}" y="${y}" width="${bw}" height="${bh - 4}" rx="10" fill="${k >= 0 ? '#D5F0DF' : '#fff'}"/>`) + text(px(j), y + 23.5, t, t.length > 3 ? 17 : 20, k >= 0 && ff <= 0.5 ? '#FFC79B' : INK) + '</g>';
      });
      q.bagar.filter((b: any) => b.s === s).forEach((b: any) => { const p = pb(b), j = idx.indexOf(b.t), xa = px(j - 1) + 7, xz = px(j) - 7, y0 = y - 4; ner += linje(`M${xa} ${y0}C${xa + 5} ${y0 - 24} ${xz - 5} ${y0 - 24} ${xz} ${y0}`, farg, p, 2.5) + spets(xz, y0, farg, p) + pill((xa + xz) / 2, y0 - 17, b.x, farg, kl(p * 2 - 0.8), 13.5); });
      // samma serie lyser upp i raden medan den läses
      if (syn > 0 && syn < 1) idx.forEach((i: any, j: any) => (over += ring(i, farg, kl(syn * idx.length - j))));
    });
    H += 190 * f + 6;
  }
  // Summa och skillnad: räkningen skrivs ut, och talen som används får en ring.
  if (summa) {
    const x = hela(q), visa = kanda.slice(0, 2), sv = okanda.filter((b: any) => L.includes(b.t)), nyss = P3 > 0 ? sv : visa, pp = P3 > 0 ? P3 : P1;
    const rader = nyss.map((b: any) => `${b.x} = ${m(x[b.t])}`), langst = Math.max(...[...visa, ...sv].map((b) => `${b.x} = ${m(x[b.t])}`.length)), stl = Math.min(21, 300 / ((langst + (par2 ? 8 : 0)) * 0.55));
    nyss.forEach((b: any, i: any) => {
      const p = kl(pp * nyss.length - i), aktiv = pp < 1 ? p > 0 && p < 1 : i === nyss.length - 1; if (p <= 0) return;
      ner += text(158, 24 + i * 32, (P3 > 0 && par2 ? `Ruta ${L.indexOf(b.t) + 1}: ` : '') + rader[i], stl, aktiv ? '#fff' : '#B9C0E6', kl(p * 3));
      if (aktiv) { b.f.forEach((k: any) => (over += ring(k, F1, kl(p * 3)))); over += ring(b.t, F2, kl(p * 3 - 1)); }
    });
    H += 66 * f + 8;
  }

  let rut = '';
  q.rad.forEach((v: any, i: any) => {
    const x = cx(i) - BW / 2, y = ty(i), k = L.indexOf(i);
    const ruta = (yta: any, kant: any, s: any, extra = '') => `<g ${extra}><rect x="${x}" y="${y}" width="${BW}" height="${BH}" rx="13" fill="${kant}"/><rect x="${x}" y="${y}" width="${BW}" height="${BH - 5}" rx="13" fill="${yta}"/><text x="${cx(i)}" y="${r1(y + (BH - 5) / 2 + fs(s) * 0.36)}" font-size="${fs(s)}" text-anchor="middle" fill="${INK}">${s}</text></g>`;
    if (k < 0) { rut += ruta('#FFFFFF', ser && P1 > (i % 2 ? 0.5 : 0) ? (i % 2 ? F2 : F1) : '#C3C9E6', m(v)); return; }
    const p = fylld(i);
    rut += `<g data-lucka="${k}">` + (p < 1 ? `<rect x="${x + 1.5}" y="${y + 1.5}" width="${BW - 3}" height="${BH - 3}" rx="12" fill="#2B3470" stroke="${ORANGE}" stroke-width="3" stroke-dasharray="7 6"/><text x="${cx(i)}" y="${r1(y + BH / 2 + 10)}" font-size="28" text-anchor="middle" fill="#FFC79B">?</text>` : '') + (p > 0 ? ruta('#D5F0DF', '#3FA071', m(q.facit[k]), `opacity="${r1(p)}"`) : '') + '</g>';
    if (par2) rut += text(cx(i), y + BH + 18, `ruta ${k + 1}`, 13 * Math.max(1, Math.min(1.2, f)), '#FFC79B');
  });
  const las = q.rad.map((v: any, i: any) => (v === null ? (P3 >= 1 ? `rätt svar ${m(q.facit[L.indexOf(i)])}` : par2 ? `tom ruta ${L.indexOf(i) + 1}` : 'tom ruta') : m(v))).join(', ');
  return `<svg data-smal viewBox="0 0 ${W} ${r1(H)}" role="img" aria-label="Talraden: ${las}" style="max-width:${Math.round(W * 1.18)}px" font-family="inherit" font-weight="800">${under}${rut}${over}${ner ? `<g transform="translate(0 ${r1(ty(n - 1) + BH + LAPP + 8)}) scale(${r1(f * 1000) / 1000})">${ner}</g>` : ''}</svg>`;
}
