// @ts-nocheck
/* eslint-disable */
// src/lib/figurserierV1/f6/ritare.ts
// Ritningen av figurserierna i bankversion 6. Skriven av
// scripts/figurserier6/dela.cjs ur motor.cjs, ändra där och inte här.
// Får ligga i klienten: här finns varken frågor, regler eller rätt svar.
// Skrivna typer finns i rita.ts.

export const mod = (a, n) => ((a % n) + n) % n;
const f1 = (x) => +x.toFixed(2);
export const vink = (a, r, cx = 50, cy = 50) => [cx + r * Math.sin((a * Math.PI) / 180), cy - r * Math.cos((a * Math.PI) / 180)];
const P = (pts) => 'M' + pts.map((p) => f1(p[0]) + ' ' + f1(p[1])).join('L') + 'Z';
const REG = (n, r, v = 0, cx = 50, cy = 50) => Array.from({ length: n }, (_, i) => vink(v + (360 / n) * i, r, cx, cy));
export const FORM = {
  cirkel: (x, y, r) => REG(36, r, 0, x, y), kvadrat: (x, y, r) => REG(4, r * 1.2, 45, x, y), triangel: (x, y, r) => REG(3, r * 1.24, 0, x, y + r * 0.2),
  romb: (x, y, r) => REG(4, r * 1.24, 0, x, y), sexhorn: (x, y, r) => REG(6, r * 1.06, 30, x, y),
  plus: (x, y, r) => { const a = r * 0.36, b = r * 1.05; return [[-a, -b], [a, -b], [a, -a], [b, -a], [b, a], [a, a], [a, b], [-a, b], [-a, a], [-b, a], [-b, -a], [-a, -a]].map((p) => [x + p[0], y + p[1]]); },
};
export const FORMNAMN = { cirkel: 'cirkel', kvadrat: 'kvadrat', triangel: 'triangel', romb: 'romb', sexhorn: 'sexhörning', plus: 'plustecken' };
export const FORMBEST = { cirkel: 'cirkeln', kvadrat: 'kvadraten', triangel: 'triangeln', romb: 'romben', sexhorn: 'sexhörningen', plus: 'plustecknet' };
export const FYLL = ['svart', 'vit', 'randig'];
/** Lutande ränder inuti en konvex månghörning, uträknade så att inga masker behövs. */
function rander(pts, d = 9) {
  let ut = ''; const c = pts.map((p) => p[0] + p[1]), lo = Math.min(...c), hi = Math.max(...c), n = Math.max(1, Math.round((hi - lo) / d) - 1), st = (hi - lo) / (n + 1);
  for (let j = 1; j <= n; j++) { const k = lo + st * j, t = []; pts.forEach((a, i) => { const b = pts[(i + 1) % pts.length], u = a[0] + a[1] - k, v = b[0] + b[1] - k; if (u * v < 0) { const q = u / (u - v); t.push([a[0] + q * (b[0] - a[0]), a[1] + q * (b[1] - a[1])]); } }); if (t.length > 1) ut += `M${f1(t[0][0])} ${f1(t[0][1])}L${f1(t[1][0])} ${f1(t[1][1])}`; }
  return ut;
}
const yta = (pts, fyll, w = 4) => `<path class="${fyll === 'svart' ? 'fs' : 'fv'}" stroke-width="${w}" d="${P(pts)}"/>` + (fyll === 'randig' ? `<path class="fl" stroke-width="${f1(w * 1.05)}" d="${rander(pts, w * 2.5)}"/>` : '');
const form = (namn, x, y, r, fyll, w = 4) => yta(FORM[namn](x, y, r), fyll, w);
const linje = (d, w = 4) => `<path class="fl" stroke-width="${w}" d="${d}"/>`;
const prick = (x, y, r) => `<circle class="fs" stroke-width="0" cx="${f1(x)}" cy="${f1(y)}" r="${r}"/>`;
const vridg = (g, inre) => `<g transform="rotate(${f1(g)} 50 50)">${inre}</g>`;
const kant = (N) => { const u = []; for (let c = 0; c < N; c++) u.push([0, c]); for (let r = 1; r < N; r++) u.push([r, N - 1]); for (let c = N - 2; c >= 0; c--) u.push([N - 1, c]); for (let r = N - 2; r > 0; r--) u.push([r, 0]); return u; };
const KANT = { 3: kant(3), 4: kant(4) };
const rutmatt = (N) => { const yt = 88, s = yt / N; return { s, mitt: (r, c) => [6 + s * (c + 0.5), 6 + s * (r + 0.5)] }; };
/** Plats längs kanten, även mellan två rutor (för rörelsen). */
const kantplats = (N, p) => { const K = KANT[N], a = K[mod(Math.floor(p), K.length)], b = K[mod(Math.floor(p) + 1, K.length)], t = p - Math.floor(p), m = rutmatt(N), A = m.mitt(...a), B = m.mitt(...b); return [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t]; };
const natet = (N) => { const s = 88 / N; let d = ''; for (let i = 1; i < N; i++) d += `M${f1(6 + s * i)} 6V94M6 ${f1(6 + s * i)}H94`; return `<rect class="fr" x="6" y="6" width="88" height="88" rx="5"/><path class="fr" d="${d}"/>`; };
const VRID = {
  flagga: (f) => linje('M38 90V12', 5) + yta([[38, 12], [76, 26], [38, 44]], f),
  vinkel: (f) => yta([[34, 12], [54, 12], [54, 68], [80, 68], [80, 88], [34, 88]], f),
  nyckel: (f) => linje('M50 48V90M50 88H68M50 72H64', 5) + yta(FORM.cirkel(50, 29, 18), f),
  blixt: (f) => yta([[58, 8], [28, 54], [48, 54], [40, 92], [74, 42], [53, 42]], f),
  halvskiva: (f) => yta([...Array.from({ length: 19 }, (_, i) => vink(-90 + i * 10, 38, 50, 62))], f) + linje('M50 62V88', 5),
  trappa: (f) => yta([[24, 84], [24, 18], [44, 18], [44, 40], [62, 40], [62, 62], [80, 62], [80, 84]], f),
  pil: (f) => linje('M50 90V44', 6) + yta([[50, 10], [76, 48], [24, 48]], f),
  glas: (f) => yta([[24, 14], [76, 14], [50, 52]], f) + linje('M50 52V86M34 87H66', 5),
};
export const PLUR = { cirkel: 'cirklar', kvadrat: 'kvadrater', triangel: 'trianglar', romb: 'romber' };
export const VRIDNAMN = { flagga: 'flaggan', vinkel: 'vinkeln', nyckel: 'nyckeln', blixt: 'blixten', halvskiva: 'paraplyet', trappa: 'trappan', pil: 'pilen', glas: 'glaset' };
const SKEV = ['flagga', 'vinkel', 'nyckel', 'blixt', 'trappa'];
// sju streckplatser plus diagonaler på ett prickat fält, för överlagringen
export const STR = (() => { const g = [14, 50, 86], u = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) u.push([g[c], g[r], g[c + 1], g[r]]); for (let c = 0; c < 3; c++) for (let r = 0; r < 2; r++) u.push([g[c], g[r], g[c], g[r + 1]]); u.push([14, 14, 50, 50], [50, 50, 86, 86], [86, 14, 50, 50], [50, 50, 14, 86]); return u; })();
const RADER = { 1: [1], 2: [2], 3: [3], 4: [2, 2], 5: [3, 2], 6: [3, 3], 7: [2, 3, 2], 8: [3, 2, 3], 9: [3, 3, 3] };
export const TARN = { 0: [], 1: [4], 2: [2, 6], 3: [2, 4, 6], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
export const PERM = {}; for (const n of [3, 4]) { const u = [], g = (p, k) => { if (!k.length) u.push(p); k.forEach((x, i) => g([...p, x], [...k.slice(0, i), ...k.slice(i + 1)])); }; g([], [...Array(n).keys()]); PERM[n] = u; }
export const cyk = (n, o) => ({ typ: 'cyk', n, ...o }), lin = (min, max, o) => ({ typ: 'lin', min, max, ...o }), kat = (v, o) => ({ typ: 'kat', v, n: v.length, ...o });
export const fyllkat = (o) => kat(FYLL, { slag: 'kat', ...o });
// del(k, val): vad delen heter och vilka värden den kan ha. rita(val, S, G): S(k) ger värdet, G(k eller [k], svg) lägger svg i delens grupp.

/** Världarna: rita(val, S, G) där S(k) ger delens värde och G(k, svg) lägger svg i delens grupp. */
const V = {
  brade: {
    rita(v, S, G) { const N = v.N, s = 88 / N, r = N === 4 ? 8.4 : 11; let u = natet(N); v.former.forEach((f, i) => { const [x, y] = kantplats(N, S('p' + i)); u += G('p' + i, form(f, x, y, r, ['svart', 'vit', 'randig'][i], N === 4 ? 3.2 : 3.6)); }); if (v.mitt) u += G('m', form(v.mitt, 50, 50, N === 4 ? 17 : 13, FYLL[S('m')], 3.6)); return u; },
    giltig: (v, S) => { const p = v.former.map((_, i) => S('p' + i)); return new Set(p).size === p.length; },
  },
  vrid: {
    rita(v, S, G) { const z = S('z') ?? 3, k = [0, 0.58, 0.78, 0.99][Math.round(z)], sp = S('s') === 1; return G(['g', 'f', 'z', 's'], `<g transform="translate(50 50) rotate(${f1(S('g') * 45)}) scale(${sp ? -k : k} ${k}) translate(-50 -50)">${VRID[v.form](FYLL[S('f') ?? 0])}</g>`); },
  },
  lager: {
    rita(v, S, G) { const yf = v.yf[S('y')], i = v.inf[S('i')], fy = ['vit', 'randig'][S('fy') ?? 0]; const R = { cirkel: 42, kvadrat: 34, triangel: 37, romb: 36, sexhorn: 40 }[yf], c = yf === 'triangel' ? 56 : 50, ir = yf === 'triangel' ? 12.5 : 16; return G(['y', 'fy'], form(yf, 50, yf === 'triangel' ? 50 : 50, R, fy)) + `<path class="fp" d="${P(FORM.cirkel(50, c + (yf === 'triangel' ? 2 : 0), ir + 7))}"/>` + G(['i', 'fi'], form(i, 50, c + (yf === 'triangel' ? 2 : 0), ir, ['svart', 'vit'][S('fi') ?? 0], 3.6)); },
  },
  antal: {
    rita(v, S, G) { const n = Math.round(S('n')), fo = v.former ? v.former[S('o')] : v.form, b = S('b'); let u = ''; const rr = RADER[n]; let i = 0; for (let y = 0; y < rr.length; y++) for (let x = 0; x < rr[y]; x++, i++) u += form(fo, 50 + 30 * (x - (rr[y] - 1) / 2), 50 + 30 * (y - (rr.length - 1) / 2), 10.4, b !== undefined ? (i < b ? 'svart' : 'vit') : FYLL[S('f') ?? 0], 3.6); return G(['n', 'b', 'o', 'f'], u); },
    giltig: (v, S) => S('b') === undefined || S('b') <= S('n'),
  },
  domino: {
    rita(v, S, G) { const h = (n, x, y) => TARN[Math.round(n)].map((q) => prick(x + 12 * ((q % 3) - 1), y + 11.5 * (Math.floor(q / 3) - 1), 4.9)).join(''); const ram = '<rect class="fv" stroke-width="4" x="26" y="5" width="48" height="90" rx="9"/><path class="fl" stroke-width="3" d="M33 50H67"/>'; const inre = G('l', ram) + G('a', h(S('a'), 50, 27.5)) + G('b', h(S('b'), 50, 72.5)); return S('l') === 1 ? vridg(-90, inre) : inre; },
  },
  horn: {
    rita(v, S, G) {
      const n = Math.round(S('h') ?? v.fast), pts = REG(n, 40); let u = G('h', `<path class="fv" stroke-width="4" d="${P(pts)}"/>` + pts.map((p) => prick(p[0], p[1], 5)).join(''));
      const o = S('o'); if (o !== undefined) { const a = pts[mod(Math.floor(o), n)], b = pts[mod(Math.floor(o) + 1, n)], t = o - Math.floor(o); u += G('o', `<circle class="fs" stroke-width="0" cx="${f1(a[0] + (b[0] - a[0]) * t)}" cy="${f1(a[1] + (b[1] - a[1]) * t)}" r="10"/>`); }
      const p = S('p'); if (p !== undefined) { const c = n === 3 ? 54 : 50, d = n === 3 ? 9.4 : 13; u += G('p', TARN[Math.round(p)].map((q) => prick(50 + d * ((q % 3) - 1), c + d * (Math.floor(q / 3) - 1), n === 3 ? 4.1 : 5.3)).join('')); }
      const f = S('f'); if (f !== undefined) u += G('f', form(v.mitt, 50, n === 3 ? 54 : 50, n === 3 ? 12 : 16, FYLL[f], 3.6)); return u;
    },
  },
  staplar: {
    rita(v, S, G) { const w = 22; let u = '<path class="fr" d="M6 13H94M6 29H94M6 45H94M6 61H94M6 77H94"/>'; for (let i = 0; i < 3; i++) { const h = S('h' + i), t = 93 - 16 * h, sv = S('x') !== undefined && mod(Math.round(S('x')), 3) === i; const s = `<rect class="${sv ? 'fs' : 'fv'}" stroke-width="4" x="${11 + i * 28}" y="${f1(t)}" width="${w}" height="${f1(93 - t)}" rx="3"/>`; u += G(sv ? ['h' + i, 'x'] : 'h' + i, s); } return u + '<path class="fl" stroke-width="4" d="M5 93H95"/>'; },
  },
  ringar: {
    rita(v, S, G) { const b = (r, g, w, op) => { const a = vink(op, r), c = vink(-op, r); return vridg(g * 45, `<path class="fl" style="stroke-linecap:butt" stroke-width="${w}" d="M${f1(a[0])} ${f1(a[1])}A${r} ${r} 0 1 1 ${f1(c[0])} ${f1(c[1])}"/>`); }; return G('y', b(39, S('y'), 9, 19)) + G('i', b(22.5, S('i'), 8, 27)) + (S('m') !== undefined ? G('m', `<circle class="${S('m') ? 'fv' : 'fs'}" stroke-width="3.4" cx="50" cy="50" r="7"/>`) : ''); },
  },
  klocka: {
    rita(v, S, G) { let u = '<circle class="fv" stroke-width="4" cx="50" cy="50" r="42"/>'; for (let i = 0; i < 8; i++) { const a = vink(i * 45, 36), b = vink(i * 45, 40); u += `<path class="fr" style="stroke-width:2.6" d="M${f1(a[0])} ${f1(a[1])}L${f1(b[0])} ${f1(b[1])}"/>`; } const vis = (g, l, w) => vridg(g * 45, `<path class="fl" stroke-width="${w}" d="M50 50V${50 - l}"/>`); return G('v', vis(0, 0, 0)) && u + G('v', vis(S('v'), 32, 4)) + G('w', vis(S('w'), 16, 9)) + (S('m') !== undefined ? G('m', `<circle class="${S('m') ? 'fv' : 'fs'}" stroke-width="3.4" cx="50" cy="50" r="7"/>`) : prick(50, 50, 5.4)); },
    giltig: (v, S) => S('v') !== S('w'),
  },
  fyra: {
    rita(v, S, G) { const H = [[23, 23], [77, 23], [77, 77], [23, 77]], r = S('r'); let u = '<rect class="fr" x="5" y="5" width="90" height="90" rx="6"/>', a = ''; v.former.forEach((f, i) => { const q = i + r, A = H[mod(Math.floor(q), 4)], B = H[mod(Math.floor(q) + 1, 4)], t = q - Math.floor(q), sv = t === 0 && mod(q, 4) === mod(Math.round(S('x') ?? -9), 4) && S('x') !== undefined; a += G(sv ? ['r', 'x'] : 'r', form(f, A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, 12.5, sv ? 'svart' : 'vit')); }); return u + a + (v.mitt ? G('m', form(v.mitt[S('m')], 50, 50, 10.5, 'vit', 4)) : ''); },
  },
  orm: {
    rita(v, S, G) { const p = S('p'), l = S('l') ?? v.langd, pt = []; for (let j = 0; j <= (l - 1) * 4; j++) pt.push(kantplats(4, p - j / 4)); const h = pt[0]; return natet(4) + G(['p', 'l'], `<path class="fl" stroke-width="9" d="M${pt.map((q) => f1(q[0]) + ' ' + f1(q[1])).join('L')}"/><circle class="fv" stroke-width="4" cx="${f1(h[0])}" cy="${f1(h[1])}" r="7.6"/><circle class="fs" stroke-width="0" cx="${f1(h[0])}" cy="${f1(h[1])}" r="2.8"/>`) + (v.mitt ? G('m', form(v.mitt, 50, 50, 14, FYLL[S('m')], 3.6)) : ''); },
  },
  rander: {
    rita(v, S, G) { const ram = v.ram[S('o') ?? 0], pts = FORM[ram](50, 50, { cirkel: 42, kvadrat: 35, romb: 37, sexhorn: 41 }[ram]), n = Math.round(S('n') ?? v.n), ink = { cirkel: 42, kvadrat: 42, romb: 32, sexhorn: 37 }[ram]; const g = S('g') * 45, th = (g * Math.PI) / 180, nx = Math.cos(th), ny = Math.sin(th); let d = ''; const st = Math.min(16, ram === 'kvadrat' ? 59.4 / (n + 1) : (ink * 1.62) / n); for (let j = 0; j < n; j++) { const c = (j - (n - 1) / 2) * st, t = []; pts.forEach((a, i) => { const b = pts[(i + 1) % pts.length], u = (a[0] - 50) * nx + (a[1] - 50) * ny - c, w = (b[0] - 50) * nx + (b[1] - 50) * ny - c; if (u * w < 0 || u === 0) { const q = u / (u - w); t.push([a[0] + q * (b[0] - a[0]), a[1] + q * (b[1] - a[1])]); } }); if (t.length > 1) d += `M${f1(t[0][0])} ${f1(t[0][1])}L${f1(t[1][0])} ${f1(t[1][1])}`; } return G('o', yta(pts, 'vit')) + G(['n', 'g'], linje(d, f1(Math.min(5, st * 0.56)))); },
  },
  slack: {
    rita(v, S, G) { const s = 88 / 5, K = S('k'), R = S('r'); const ka = f1(6 + s * mod(K, 5)), ra = f1(6 + s * mod(R, 5)), sf = f1(s); return G('k', `<rect class="fs" stroke-width="0" x="${ka}" y="6" width="${sf}" height="88"/>`) + G('r', `<rect class="fs" stroke-width="0" x="6" y="${ra}" width="88" height="${sf}"/>`) + G(['k', 'r'], `<rect class="fp" x="${ka}" y="${ra}" width="${sf}" height="${sf}"/>`) + (S('m') !== undefined && !S('m') ? G('m', prick(+ka + s / 2, +ra + s / 2, 6)) : '') + natet(5); },
  },
  tarta: {
    rita(v, S, G) { const N = v.N, w = 360 / N, falt = (p, f) => yta([[50, 50], ...Array.from({ length: 10 }, (_, i) => vink(p * w + (w * i) / 9, 43))], f, 3); let u = '<circle class="fv" stroke-width="4" cx="50" cy="50" r="43"/>', d = ''; if (S('n') !== undefined) { let x = ''; for (let i = 0; i < Math.round(S('n')); i++) x += falt(i, 'svart'); u += G('n', x); } for (let i = 0; i < N; i++) { const p = vink(i * w, 43); d += `M50 50L${f1(p[0])} ${f1(p[1])}`; } u += linje(d, 2.6); if (S('b') !== undefined) u += G('b', falt(S('b'), 'randig')); if (S('a') !== undefined) u += G('a', falt(S('a'), 'svart')); if (S('n') !== undefined) { let x = ''; for (let i = 1; i < Math.round(S('n')); i++) { const p = vink(i * w, 41); x += `M50 50L${f1(p[0])} ${f1(p[1])}`; } u += `<path style="fill:none;stroke:#fff;stroke-width:2.4" d="${x}"/>`; } if (S('m') !== undefined) u += '<circle class="fp" cx="50" cy="50" r="20"/>' + G('m', form('cirkel', 50, 50, 13.5, FYLL[S('m')], 3.6)); return u; },
    giltig: (v, S) => S('b') === undefined || S('a') !== S('b'),
  },
  reglage: {
    rita(v, S, G) { const x = (p) => 16 + (68 / (v.N - 1)) * (p - 1); let u = ''; for (let i = 0; i < 3; i++) { const y = 19 + i * 31; let d = `M8 ${y}H92`; for (let p = 1; p <= v.N; p++) d += `M${f1(x(p))} ${y - 6}V${y + 6}`; u += `<path class="fr" style="stroke-width:2.6" d="${d}"/>`; } for (let i = 0; i < 3; i++) u += G('r' + i, form(v.former[i], x(S('r' + i)), 19 + i * 31, 10.5, ['svart', 'vit', 'svart'][i], 3.8)); return u; },
  },
  sol: {
    rita(v, S, G) { const n = Math.round(S('n')), R = S('l') === 0 ? 35 : 46; let d = ''; for (let i = 0; i < n; i++) { const a = vink((360 / n) * i, 27), b = vink((360 / n) * i, R); d += `M${f1(a[0])} ${f1(a[1])}L${f1(b[0])} ${f1(b[1])}`; } return G(['n', 'l'], linje(d, 6)) + G(['o', 'f'], form(v.former[S('o') ?? 0], 50, 50, 16, FYLL[S('f') ?? 1], 4)); },
  },
  trio: {
    rita(v, S, G) { const N = v.former.length, s = 92 / N, r = N === 3 ? 11.5 : 8.4, p = PERM[N][S('o')]; let u = '', d = ''; for (let i = 1; i < N; i++) d += `M${f1(4 + s * i)} 24V76`; u += `<rect class="fr" x="4" y="24" width="92" height="52" rx="5"/><path class="fr" d="${d}"/>`; const sv = S('x') === undefined ? -1 : mod(Math.round(S('x')), N); for (let i = 0; i < N; i++) u += G(sv === i ? ['o', 'x'] : 'o', form(v.former[p[i]], 4 + s * (i + 0.5), 50, r, sv === i ? 'svart' : 'vit', N === 3 ? 4 : 3.4)); return u; },
  },
  torn: {
    rita(v, S, G) { const n = Math.round(S('n')); let u = linje('M8 95H92', 4), x = S('x'); for (let i = 1; i <= n; i++) { const sv = x !== undefined && Math.round(x) === i; u += G(sv ? ['n', 'x'] : 'n', `<rect class="${sv ? 'fs' : 'fv'}" stroke-width="3.6" x="20" y="${f1(95 - 11 * i)}" width="60" height="11" rx="2"/>`); } if (S('o') !== undefined) u += G('o', form(v.former[S('o')], 50, 95 - 11 * n - 13.6, 11, 'svart', 2)); return u; },
    giltig: (v, S) => S('x') === undefined || S('x') <= S('n'),
  },
  pilar: {
    rita(v, S, G) { const p = (cx, cy, g) => `<g transform="translate(${cx} ${cy}) rotate(${f1(g * 90)})">${yta([[0, -19], [16, 1], [6.5, 1], [6.5, 19], [-6.5, 19], [-6.5, 1], [-16, 1]], S('f') ? 'vit' : 'svart', 4)}</g>`; return '<rect class="fr" x="4" y="4" width="92" height="92" rx="6"/>' + G(['a', 'f'], p(29, 29, S('a'))) + G(['b', 'f'], p(71, 71, S('b'))); },
  },
  hornet: {
    rita(v, S, G) { const H = [[20, 20], [80, 20], [80, 80], [20, 80]], q = S('p'), A = H[mod(Math.floor(q), 4)], B = H[mod(Math.floor(q) + 1, 4)], t = q - Math.floor(q); return '<rect class="fv" stroke-width="4" x="5" y="5" width="90" height="90" rx="3"/>' + G('g', vridg(S('g') * 90, yta([[5, 5], [51, 5], [5, 51]], 'svart', 3))) + G('m', form(v.mitt, 50, 50, 15.5, FYLL[S('m') ?? 1], 3.6)) + G('p', `<circle class="fv" stroke-width="4" cx="${f1(A[0] + (B[0] - A[0]) * t)}" cy="${f1(A[1] + (B[1] - A[1]) * t)}" r="8"/>`); },
  },
  bagar: {
    rita(v, S, G) { const n = Math.round(S('n')); let d = ''; for (let i = 0; i < n; i++) { const r = 20 + 11.4 * i, a = vink(-40, r, 50, 82), b = vink(40, r, 50, 82); d += `M${f1(a[0])} ${f1(a[1])}A${r} ${r} 0 0 1 ${f1(b[0])} ${f1(b[1])}`; } return vridg((S('g') ?? 0) * 45, G(['n', 'g'], linje(d, 6)) + G(['f', 'g'], yta(FORM.cirkel(50, 82, 9), FYLL[S('f') ?? 0], 3.6))); },
  },
  sicksack: {
    rita(v, S, G) { const n = Math.round(S('n')), y = (i) => (i % 2 ? 24 : 76); let d = 'M16 76'; for (let i = 1; i <= n; i++) d += `L${f1(16 + (68 / n) * i)} ${y(i)}`; return G('n', linje(d, 5)) + G('a', form(v.af[S('a')], 16, 76, 10.5, 'svart', 2)) + G('b', form(v.bf[S('b')], 84, y(n), 10.5, 'vit', 4)); },
  },
  kvist: {
    rita(v, S, G) { const blad = (n, s) => { let u = ''; for (let i = 0; i < Math.round(n); i++) { const y = 88 - 15 * i; u += `<path class="fs" stroke-width="1" d="M50 ${y}Q${50 + s * 16} ${y - 13} ${50 + s * 36} ${y - 7}Q${50 + s * 20} ${y + 3} 50 ${y}Z"/>`; } return u; }; return linje('M50 95V24', 5) + G('v', blad(S('v'), -1)) + G('h', blad(S('h'), 1)) + G('t', form(v.topp, 50, 15, 11, FYLL[S('t') ?? 0], 3.6)); },
  },
  rutor: {
    rita(v, S, G) { const s = 88 / 3, m = S('m'); let u = ''; for (let i = 0; i < 9; i++) if ((m >> i) & 1) u += `<rect class="fs" stroke-width="0" x="${f1(6 + s * (i % 3) + 2)}" y="${f1(6 + s * Math.floor(i / 3) + 2)}" width="${f1(s - 4)}" height="${f1(s - 4)}" rx="3"/>`; return natet(3) + G('m', u); },
  },
  streck: {
    rita(v, S, G) { const g = [14, 50, 86]; let u = ''; for (const x of g) for (const y of g) u += `<circle class="fd" cx="${x}" cy="${y}" r="3"/>`; const m = S('m'); const pu = new Set(); STR.forEach((l, i) => { if ((m >> i) & 1) pu.add(l[0] + ' ' + l[1]).add(l[2] + ' ' + l[3]); }); return u + G('m', linje(STR.map((l, i) => (m >> i) & 1 ? `M${l[0]} ${l[1]}L${l[2]} ${l[3]}` : '').join(''), 5.4) + [...pu].map((p) => prick(+p.split(' ')[0], +p.split(' ')[1], 5.6)).join('')); },
  },
};

/** Figuren som svg-innehåll. ton: delen som lyfts, bara: de delar som visas. */
export function ritaInre(w, val, k, s, o = {}) {
  const S = (x) => { const i = k.indexOf(x); return i < 0 ? undefined : s[i]; };
  const G = (x, svg) => { const ks = Array.isArray(x) ? x : [x]; if (o.ton === undefined && !o.bara) return `<g>${svg}</g>`; const h = o.ton !== undefined && ks.includes(k[o.ton]), syns = o.bara && ks.every((y) => k.indexOf(y) < 0 || o.bara.includes(k.indexOf(y))); return `<g class="${h ? 'ton' : o.bara ? (syns ? '' : 'bort') : 'dim'}">${svg}</g>`; };
  return V[w].rita(val, S, G);
}
/** Går värdena att rita ihop? Två delar får till exempel inte stå på samma plats. */
export const giltigt = (w, val, k, s) => !V[w].giltig || V[w].giltig(val, (x) => { const i = k.indexOf(x); return i < 0 ? undefined : s[i]; });
