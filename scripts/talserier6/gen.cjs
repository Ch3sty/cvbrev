// Generatorn: bygger de tre bankerna. node gen.cjs
// Regel och parametrar väljs här, raden och facit räknas ur regeln i motor.js. Lösaren (losare.cjs) är skriven
// för sig och används som spärr: rader som kan läsas på ett annat sätt med ett annat svar släpps aldrig in.
const fs = require('fs'), T = require('./motor.cjs'), L = require('./losare.cjs');
const GAMMAL = 'C:/Users/chris/cvbrev-vikning/src/lib/talserierV1/', ART = 'C:/Users/chris/cvbrev-vikning/src/lib/artikelfigurer/talserier.json';
let fro = 20261230; const R = () => { fro |= 0; fro = (fro + 0x6d2b79f5) | 0; let t = Math.imul(fro ^ (fro >>> 15), 1 | fro); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const heltal = (a, b) => a + Math.floor(R() * (b - a + 1)), blanda = (a) => { const x = [...a]; for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; };
const span = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i), P = (v) => ['+', v];

// antal frågor per sort: [ett tal sist, lucka inne i raden, två tal]
const PLAN = {
  grund: { steg: [12, 6, 4], ganger: [6, 2, 0], vaxer: [20, 12, 8], turas2: [32, 16, 20], dubblas: [2, 1, 0], serier: [23, 15, 19], summa: [2, 2, 2], potens: [3, 2, 2] },
  avancerad: { rakna2: [12, 10, 28], vaxer: [6, 6, 20], turas2: [4, 4, 14], turas3: [18, 14, 0], dubblas: [2, 2, 0], serier: [12, 14, 37], summa: [3, 3, 8], hall: [5, 4, 7], faktor: [1, 2, 0] },
  expert: { rakna2: [12, 10, 38], vaxer: [4, 6, 14], turas3: [20, 16, 0], dubblas: [1, 0, 0], serier: [12, 15, 38], summa: [5, 6, 14], hall: [4, 5, 20], faktor: [2, 2, 0] },
};
// Andra omgången, 691 till 900. De gamla sorterna var slut: varje steg, faktor och startsteg fanns redan i banken (kast "samma regel").
// Därför mest nya sorters regler. Första omgången ändras aldrig: den byggs först, med samma slump och samma id.
const PLAN2 = {
  grund: { trappa: [7, 7, 8], varannan: [7, 9, 7], turas3: [12, 0, 0], summa: [4, 2, 0], skillnad: [3, 0, 0], serier: [4, 5, 8], turas2: [3, 1, 2] },
  avancerad: { trappa: [2, 3, 4], varannan: [4, 5, 5], skillnad: [3, 4, 5], rakna3: [3, 3, 4], serier: [3, 4, 6], vaxer3: [2, 2, 2] },
  expert: { varannan: [2, 2, 2], skillnad: [3, 3, 2], rakna3: [4, 5, 4], serier: [5, 4, 4], stegsumma: [3, 3, 2], vaxer3: [2, 3, 1], dubblas: [1, 0, 1] },
};
const SPANN = { grund: [1, 3.7], avancerad: [3, 4.7], expert: [3.9, 5.5] }; // svårighetsmåttet i andra omgången
const TAK = { grund: [0, 200], avancerad: [-60, 600], expert: [-250, 999] };
const NEG = { grund: 0, avancerad: 0.2, expert: 0.4 }; // högst så stor andel rader med minustal
// antal tal i raden, luckorna inräknade
const LANGD = {
  sist: { steg: 6, ganger: 6, vaxer: [6, 7], turas2: 7, turas3: 8, rakna2: 7, dubblas: 6, serier: [7, 8], summa: 7, hall: 7, faktor: 6, potens: 6, trappa: [7, 8], varannan: 8, rakna3: 8, skillnad: 7, stegsumma: 7, vaxer3: 7 },
  mitt: { steg: 6, ganger: 6, vaxer: 7, turas2: 7, turas3: 8, rakna2: 8, dubblas: 7, serier: 8, summa: 8, hall: 8, faktor: 6, potens: 7, trappa: 8, varannan: 9, rakna3: 9, skillnad: 8, stegsumma: 8, vaxer3: 8 },
  par: { steg: 7, ganger: 7, vaxer: 7, turas2: 8, rakna2: 8, dubblas: 7, serier: 8, summa: 8, hall: 8, faktor: 7, potens: 8, trappa: 9, varannan: 9, rakna3: 9, skillnad: 8, stegsumma: 8, vaxer3: 8 },
};
/** Slumpar en regel och ett startvärde för sorten och nivån. */
function regel(sort, niva) {
  const g = niva === 'grund', e = niva === 'expert', v = (a) => a[Math.floor(R() * a.length)], tk = () => (R() < 0.5 ? -1 : 1);
  switch (sort) {
    case 'steg': { const d = heltal(3, 26) * tk(); return [{ t: 'steg', d }, [d > 0 ? heltal(1, 45) : heltal(-d * 5 + 1, -d * 5 + 60)]]; }
    case 'ganger': { const k = v([2, 2, 2, 3, 3, 4, 5]); return R() < 0.55 ? [{ t: 'ganger', op: ['*', k] }, [heltal(1, k === 2 ? 14 : 4)]] : [{ t: 'ganger', op: ['/', k] }, [k ** 5 * heltal(1, k === 2 ? 12 : 3)]]; }
    case 'vaxer': {
      if (g) { const s = v([1, 1, 2, 2, 3, 4, 5, -1, -2, -3]), d = s > 0 ? heltal(1, 22) : heltal(-s * 6 + 1, -s * 6 + 20); return R() < 0.7 ? [{ t: 'vaxer', d, s }, [heltal(1, 40)]] : [{ t: 'vaxer', d: -d, s: -s }, [heltal(90, 190)]]; }
      const s = heltal(e ? 4 : 3, e ? 11 : 8) * tk(), d = heltal(3, e ? 34 : 24) * tk(); return [{ t: 'vaxer', d, s }, [e ? heltal(-90, 260) : heltal(-20, 220)]];
    }
    case 'turas2': { const a = heltal(3, g ? 15 : 45), b = heltal(1, g ? 12 : 38), f = R(); if (Math.abs(a - b) < 2 && f < 0.8) return regel(sort, niva); const o = f < 0.8 ? [P(a), P(-b)] : [P(a), P(b)]; return [{ t: 'turas', ops: R() < 0.5 ? o : [o[1], o[0]] }, [heltal(g ? 5 : 20, g ? 60 : 160)]]; }
    case 'turas3': { const m = e ? 24 : 14, o = [heltal(2, m) * tk(), heltal(2, m) * tk(), heltal(2, m) * tk()]; if (new Set(o.map(Math.abs)).size < 3 || new Set(o.map(Math.sign)).size < 2) return regel(sort, niva); return [{ t: 'turas', ops: o.map(P) }, [heltal(e ? -20 : 15, e ? 150 : 90)]]; }
    case 'rakna2': {
      const k = v(e ? [2, 2, 3, 3, 4] : [2, 2, 2, 3]), del = R() < 0.3, c = heltal(1, e ? 24 : 12) * tk();
      const o = [[del ? '/' : '*', del ? v(e ? [2, 3] : [2]) : k], P(del ? Math.abs(c) * 2 : c)];
      if (R() < (e ? 0.18 : 0.1)) { const a = v([[3, 2], [4, 2], [5, 2], [6, 3], [2, 4], [6, 2], [3, 6], [10, 5]]); o[0] = ['*', a[0]]; o[1] = ['/', a[1]]; }
      return [{ t: 'turas', ops: R() < 0.5 ? o : [o[1], o[0]] }, [heltal(e ? -12 : 1, 60)]];
    }
    case 'dubblas': {
      const ned = R() < 0.45, k = g ? 2 : v([2, 2, 3]), d = (ned ? k ** 6 * v(k === 2 ? [1, 2, 3, 0.5, 1.5] : [1, 1 / 3, 2 / 3]) : heltal(1, g ? 5 : k === 2 ? 9 : 4)) * (g ? (R() < 0.7 ? 1 : -1) : tk());
      return [{ t: 'dubblas', d, k, ...(ned ? { ned: 1 } : {}) }, [g ? (d > 0 ? heltal(1, 40) : heltal(130, 200)) : heltal(e ? -120 : 0, 560)]];
    }
    case 'serier': {
      if (g) { const a = heltal(2, 12) * tk(), b = heltal(2, 12) * tk(); return [{ t: 'serier', a: P(a), b: P(b) }, [heltal(1, 90), heltal(1, 90)]]; }
      if (niva === 'avancerad' && R() < 0.62) return [{ t: 'serier', a: P(heltal(3, 25) * tk()), b: P(heltal(3, 25) * tk()) }, [heltal(5, 220), heltal(5, 220)]];
      const G = () => (R() < 0.7 ? [['*', v([2, 2, 3])], heltal(1, 14)] : (() => { const k = v([2, 2, 3]); return [['/', k], k ** 4 * heltal(1, k === 2 ? 14 : 4)]; })());
      const x = G(), y = e && R() < 0.35 ? G() : [P(heltal(3, 28) * tk()), heltal(e ? -30 : 10, 200)];
      const [m, n] = R() < 0.5 ? [x, y] : [y, x]; return [{ t: 'serier', a: m[0], b: n[0] }, [m[1], n[1]]];
    }
    case 'summa': {
      if (g) return [{ t: 'summa', n: 2, c: 0 }, [heltal(1, 9), heltal(1, 12)]];
      const n = e && R() < 0.4 ? 3 : 2, c = R() < (e ? 0.4 : 0.15) ? v([1, -1, 2, -2]) : 0;
      return [{ t: 'summa', n, c }, Array.from({ length: n }, () => (e ? heltal(-14, 24) : heltal(1, 28)))];
    }
    case 'hall': return [{ t: 'hall', d: heltal(1, e ? 14 : 8), s: heltal(1, e ? 9 : 5), v: tk() }, [heltal(e ? -20 : 20, 150)]];
    case 'faktor': { const o = R() < 0.6 ? '*' : '/'; if (o === '*') { const s = v([1, 1, -1, 2, 2]), k = s > 0 ? heltal(1, 3) : heltal(5, 6); return [{ t: 'faktor', op: '*', k, s }, [heltal(1, 9)]]; } const s = v([1, -1]), k = s > 0 ? heltal(1, 2) : heltal(5, 6); return [{ t: 'faktor', op: '/', k, s }, [v([120, 240, 360, 480, 720, 600, 840, 960, 144])]]; }
    case 'potens': { const p = R() < 0.72 ? 2 : 3, ned = R() < 0.25; const n0 = p === 2 ? (ned ? heltal(9, 13) : heltal(1, 6)) : 1; return [{ t: 'potens', p, c: v(p === 2 ? [0, 0, 1, -1, 2, 3, 5] : [0, 1, -1, 2]), n0, v: p === 2 && ned ? -1 : 1 }, []]; }
  }
}
/** Andra omgångens regler. Allt som inte står här slumpas som i första omgången. */
function regel2(sort, niva) {
  const g = niva === 'grund', e = niva === 'expert', v = (a) => a[Math.floor(R() * a.length)], tk = () => (R() < 0.5 ? -1 : 1);
  switch (sort) {
    case 'trappa': { const d = g ? heltal(1, 14) : heltal(3, 26), s = (g ? heltal(1, 6) : heltal(2, 9)) * (R() < 0.7 ? 1 : -1), t = tk(); return [{ t: 'trappa', d: d * t, s: s * t }, [t > 0 ? heltal(1, g ? 40 : 90) : heltal(g ? 70 : 100, g ? 190 : 320)]]; }
    case 'varannan': { const a = g ? heltal(2, 14) : heltal(4, e ? 48 : 32), d = g ? heltal(1, 9) : heltal(2, e ? 30 : 18), s = (g ? heltal(1, 3) : heltal(e ? 3 : 2, e ? 9 : 6)) * (R() < 0.75 ? 1 : -1), t = tk(), t2 = g && R() < 0.5 ? t : tk(); return [{ t: 'varannan', fast: P(a * t), d: d * t2, s: s * t2, f: heltal(0, 1) }, [heltal(g ? 3 : e ? -40 : 20, g ? 120 : 260)]]; }
    case 'rakna3': { const del = R() < 0.3, k = del ? 2 : v(e ? [2, 2, 3] : [2, 2, 2, 3]), t = R() < 0.6 ? 1 : -1; return [{ t: 'varannan', fast: [del ? '/' : '*', k], d: heltal(1, e ? 14 : 8) * t, s: heltal(1, e ? 5 : 3) * t * (R() < 0.85 ? 1 : -1), f: heltal(0, 1) }, [del ? heltal(100, e ? 900 : 500) : heltal(e ? 2 : 1, e ? 30 : 18)]]; }
    case 'skillnad': { // räknas bakifrån, annars blir talen snabbt minus
      let b = e ? heltal(-6, 14) : heltal(1, g ? 4 : 9), a = e ? heltal(2, 24) : b + heltal(1, g ? 5 : 12); for (let i = heltal(g ? 5 : 4, g ? 6 : 5); i > 0; i--) [a, b] = [a + b, a]; return [{ t: 'skillnad' }, [a, b]];
    }
    case 'stegsumma': { const t = R() < 0.65 ? 1 : -1; return [{ t: 'stegsumma', d: [heltal(1, 14) * t, heltal(2, 18) * t] }, [t > 0 ? heltal(-30, 180) : heltal(150, 500)]]; }
    case 'vaxer3': { const t = R() < 0.6 ? 1 : -1; return [{ t: 'vaxer3', d: heltal(1, e ? 12 : 7) * t, s: heltal(1, e ? 8 : 5) * t, u: heltal(1, e ? 6 : 3) * t }, [t > 0 ? heltal(e ? -50 : 1, e ? 160 : 90) : heltal(200, e ? 500 : 350)]]; }
    case 'dubblas': return [{ t: 'dubblas', d: v([1, 3, 5, 7, 9]) * tk(), k: 2, byt: 1 }, [heltal(20, 260)]];
    case 'serier': {
      if (g) return regel(sort, niva);
      const vx = heltal(0, 1), t = tk(), d = heltal(1, e ? 16 : 9), s = heltal(1, e ? 7 : 4) * (R() < 0.75 ? 1 : -1), vax = [P(d * t), t > 0 ? heltal(1, 120) : heltal(60, 240)];
      const an = e && R() < 0.45 ? (R() < 0.6 ? [['*', 2], heltal(2, 15)] : [['/', 2], 16 * heltal(1, 14)]) : [P(heltal(3, e ? 28 : 20) * tk()), heltal(10, 200)];
      const [m, n] = vx ? [an, vax] : [vax, an]; return [{ t: 'serier', a: m[0], b: n[0], vx, s: s * t }, [m[1], n[1]]];
    }
    case 'turas3': { const o = [heltal(1, 9), heltal(1, 9), heltal(1, 9)]; if (new Set(o).size < 3) return regel2(sort, niva); if (R() < 0.6) o[heltal(0, 2)] *= -1; const t = R() < 0.75 ? 1 : -1; return [{ t: 'turas', ops: o.map((x) => P(x * t)) }, [t > 0 ? heltal(3, 50) : heltal(60, 140)]]; }
    case 'hall': return [{ t: 'hall', d: heltal(1, 7), s: heltal(1, 4), v: tk() }, [heltal(25, 90)]];
    default: return regel(sort, niva);
  }
}
/** Steg som ändras får aldrig byta håll mitt i raden: då stämmer inte orden ökning och minskning. */
const sammaHall = (r, n) => { const h = r.t === 'trappa' || r.t === 'varannan' ? Array.from({ length: Math.ceil(n / 2) }, (_, k) => r.d + k * r.s) : r.t === 'serier' && r.s ? Array.from({ length: n >> 1 }, (_, k) => [r.a, r.b][r.vx][1] + k * r.s) : [1]; return h.every((y) => y > 0) || h.every((y) => y < 0); };
/** Regelns nyckel utan startvärde. Samma regel får bara finnas en gång i hela banken; upp och ner räknas som samma. */
function nyckel(r, start) {
  const ab = (x) => Math.abs(x);
  if (r.t === 'steg') return `steg ${ab(r.d)}`;
  if (r.t === 'ganger') { let c = r.op[0] === '/' ? start[0] : start[0]; while (c % r.op[1] === 0) c /= r.op[1]; return `ganger ${r.op[1]} ${c}`; }
  if (r.t === 'vaxer') return r.d < 0 || (r.d === 0 && r.s < 0) ? `vaxer ${-r.d} ${-r.s}` : `vaxer ${r.d} ${r.s}`;
  if (r.t === 'turas') { const varv = (o) => o.map((_, i) => [...o.slice(i), ...o.slice(0, i)].map(T.opT).join(' ')).sort()[0]; const plus = r.ops.every((o) => o[0] === '+'); return 'turas ' + (plus ? [varv(r.ops), varv(r.ops.map((o) => P(-o[1])))].sort()[0] : varv(r.ops)); }
  if (r.t === 'trappa') return `trappa ${r.d * Math.sign(r.d)} ${r.s * Math.sign(r.d)}`;
  if (r.t === 'varannan') return `varannan ${T.opT(r.fast)} ${r.d} ${r.s}`;
  if (r.t === 'skillnad') return `skillnad ${start}`;
  if (r.t === 'stegsumma') return `stegsumma ${r.d.map(ab)}`;
  if (r.t === 'vaxer3') return `vaxer3 ${ab(r.d)} ${ab(r.s)} ${ab(r.u)}`;
  if (r.byt) return `dubblas byt ${ab(r.d)}`;
  if (r.t === 'dubblas') { let c = Math.abs(r.d); while (c % r.k === 0) c /= r.k; return `dubblas ${c} ${r.k} ${Math.sign(r.d)} ${r.ned ? 'ned' : ''}`; }
  if (r.t === 'serier' && r.s) return `serier vaxer ${T.opT([r.a, r.b][1 - r.vx])} ${ab([r.a, r.b][r.vx][1])} ${ab(r.s)}`;
  if (r.t === 'serier') return 'serier ' + [r.a, r.b].map(T.opT).sort().join(' ') + (r.a[0] !== '+' && r.b[0] !== '+' ? ` ${start}` : '');
  if (r.t === 'summa') return `summa ${r.n} ${r.c} ${start}`;
  if (r.t === 'hall') return `hall ${r.d} ${r.s}`;
  if (r.t === 'faktor') return `faktor ${r.op} ${r.k} ${r.s}`;
  return `potens ${r.p} ${r.c} ${r.n0} ${r.v}`;
}
const steglista = (x) => x.slice(1).map((v, i) => v - x[i]);
const stegnyckel = (x) => { const d = steglista(x), n = d.map((v) => -v); return [d, n, [...d].reverse(), [...n].reverse()].map((a) => a.join()).sort()[0]; };
/** Fyra tal i rad, och för serier med egna steg även fyra steg i rad, får inte finnas i två frågor. */
const fonster = (sort, x) => { const ut = [], d = steglista(x); for (let i = 0; i + 4 <= x.length; i++) ut.push('t' + x.slice(i, i + 4)); if (['vaxer', 'dubblas', 'hall', 'trappa', 'stegsumma', 'vaxer3'].includes(sort)) for (let i = 0; i + 4 <= d.length; i++) { const w = d.slice(i, i + 4); ut.push(...[w, w.map((v) => -v), [...w].reverse(), [...w].reverse().map((v) => -v)].map((z) => 's' + z)); } return ut; };
const fon = new Set();
/** Nästan lika: fem steg i rad gemensamma med en annan fråga, eller hela den kortare radens steg. Upp, ner och baklänges räknas som samma. */
const stegfonster = (x) => { const d = steglista(x), ut = []; for (let i = 0; i + 5 <= d.length; i++) { const w = d.slice(i, i + 5); ut.push([w, w.map((v) => -v), [...w].reverse(), [...w].reverse().map((v) => -v)].map((z) => z.join()).sort()[0]); } return ut; };
const stegfon = new Set(), nastan = (x) => stegfonster(x).some((w) => stegfon.has(w));
const FORM = ['sist', 'mitt', 'par'];
const EXTRA = { serier: (r, form, n) => (r.s ? { sist: 9, mitt: 10, par: 10 }[form] : r.a[0] !== '+' || r.b[0] !== '+' ? (form === 'par' ? 10 : 9) : n) }; // en serie med gånger måste visa fyra tal

let slumpa = regel;
function bygg(niva, sort, form) {
  let [r, start] = slumpa(sort, niva), n = LANGD[form][sort]; if (Array.isArray(n)) n = n[Math.floor(R() * n.length)]; if (EXTRA[sort]) n = EXTRA[sort](r, form, n);
  const x = T.rad(r, start, n), [lo, hi] = TAK[niva], max = sort === 'ganger' || sort === 'potens' ? Math.max(hi, 500) : hi;
  if (!x.every((v) => Number.isInteger(v) && v >= (sort === 'ganger' ? 1 : lo) && v <= max)) return null;
  if (new Set(x).size < n - (sort === 'faktor' ? 1 : 0)) return null; // inget tal två gånger
  if (niva === 'expert' && Math.max(...x.map(Math.abs)) < 15) return null;
  const ny = nyckel(r, start), st = stegnyckel(x); if (nycklar.has(ny) || steg.has(st)) return null;
  if (fonster(sort, x).some((w) => fon.has(w))) return null;
  if (!sammaHall(r, n)) return null;
  if (r.t === 'stegsumma' && Math.abs(x[2] - x[1] - x[0]) < 6) return null; // annars syns summan av talen före lättare än stegen
  if (r.t === 'skillnad' && niva !== 'expert' && x.some((y) => y < 1)) return null;
  if (slumpa === regel2 && nastan(x)) return null;
  if (r.t === 'faktor' && Array.from({ length: n - 1 }, (_, i) => r.k + i * r.s).some((k) => k < 1)) return null;
  let g;
  if (form === 'sist') g = [n - 1];
  else if (form === 'par') g = [n - 2, n - 1];
  else { const a = ['serier', 'summa', 'turas3', 'rakna2', 'hall', 'varannan', 'rakna3', 'skillnad'].includes(sort) ? 3 : 2; const b = sort === 'potens' ? n - 3 : n - 3; g = [heltal(Math.min(a, b), b)]; if (sort === 'serier') g = [heltal(2, n - 3)]; }
  const q = { niva, form, sort, regel: r, rad: x.map((v, i) => (g.includes(i) ? null : v)), facit: g.map((i) => x[i]) };
  if (sort === 'serier' && Math.max(...[0, 1].map((u) => Math.min(...x.filter((_, i) => i % 2 === u)))) > Math.min(...[0, 1].map((u) => Math.max(...x.filter((_, i) => i % 2 === u)))) + 260) return null;
  // spärren: lösaren får bara raden
  if (form === 'mitt') { const s = L.inuti(q.rad); if (s.size !== 1 || !s.has(q.facit[0])) return null; }
  else { const syns = q.rad.filter((v) => v !== null), l = L.framat(syns, g.length); if (!l.length || l.some((z) => z.tal.join() !== q.facit.join())) return null; if (sort === 'serier' && L.svaga(syns, g.length).some((z) => z.tal !== q.facit[z.plats])) return null; }
  // alla typiska fel, per tom ruta
  q.fel = g.flatMap((i, k) => T.felFor(r, x, i, form).map((e) => ({ ...e, plats: k })));
  q.nyckel = ny; q.start = start; q.steg = st;
  return q;
}

/** Sant när rätt svar är det enda med flest likar på slutsiffran: då kan man gissa på den. */
const siffra = (u, f) => { const e = (v) => Math.abs(v) % 10, alla = [f, ...u.map((x) => x.v)], n = (v) => alla.filter((w) => e(w) === e(v)).length; return n(f) > 1; };
/** Fyra fel svar (eller tre, när man väljer två tal av fem). Rätt svars plats styrs så att den fördelas jämnt. */
function valjSvar(q, plats) {
  const syns = new Set(q.rad.filter((v) => v !== null)), alla0 = q.rad.filter((v) => v !== null).every((v) => v >= 0), lo = TAK[q.niva][0];
  const duger = (v) => !syns.has(v) && !q.facit.includes(v) && String(Math.abs(v)).length <= 4 && (v >= 0 || !alla0 || q.facit.some((f) => f < 0)) && v >= Math.min(lo, -250) && v <= 1400;
  const kand = []; for (const e of q.fel) if (duger(e.v) && !kand.some((k) => k.v === e.v)) kand.push(e);
  const taken = q.sort === 'steg' ? 4 : q.sort === 'ganger' ? 3 : q.sort === 'potens' || q.sort === 'skillnad' ? 2 : 1, ut = [], antal = q.form === 'par' ? 3 : 4;
  for (let f = 0; f < 400; f++) {
    const u = blanda(kand).slice(0, antal); if (u.length < antal) return null;
    if (u.filter((e) => e.typ === 'slarv').length > taken) continue;
    if (q.form === 'par' && new Set(u.map((e) => e.plats)).size < 2 && kand.some((e) => e.plats === 0) && kand.some((e) => e.plats === 1)) continue;
    const val = [...q.facit, ...u.map((e) => e.v)].sort((a, b) => a - b), pl = q.facit.map((v) => val.indexOf(v)).join();
    // ett fel som ligger långt utanför de andra går att stryka utan att räkna
    const sp = Math.max(...q.facit.map((v) => Math.abs(v - (syns.size ? [...syns].pop() : 0))), 6), langst = Math.max(...u.map((e) => Math.min(...q.facit.map((v) => Math.abs(e.v - v)))));
    ut.push({ val, pl, p: Math.abs(langst / sp - 1.2) + (u.some((e) => e.typ === 'samma') ? 0 : 0.8) + (q.form !== 'par' && siffra(u, q.facit[0]) ? (slumpa === regel2 ? 1.6 : 0.9) : 0) + R() * 0.3 });
  }
  const r = ut.filter((o) => o.pl === plats); const lista = r.length ? r : ut; if (!lista.length) return null;
  lista.sort((a, b) => a.p - b.p); return lista[0];
}

/** Svårighet ur det som gör en rad svår: regelns sort, hur stora tal man räknar med, minustal, luckans plats. */
function svarighet(q) {
  const S = { steg: 1, ganger: 1.4, vaxer: 2, turas2: 2, potens: 2.3, dubblas: 2.6, serier: 2.7, summa: 3.1, rakna2: 3.2, turas3: 3.4, hall: 3.6, faktor: 3.4, trappa: 2.5, varannan: 2.9, skillnad: 3.2, stegsumma: 3.5, vaxer3: 3.6, rakna3: 3.8 }, x = T.hela(q);
  const steg = q.sort === 'serier' ? x.slice(2).map((v, i) => Math.abs(v - x[i])) : steglista(x).map(Math.abs), md = steg.sort((a, b) => a - b)[steg.length >> 1];
  let s = S[q.sort] + Math.min(1, md / 40) + (x.some((v) => v < 0) ? 0.5 : 0) + { sist: 0, mitt: 0.35, par: 0.5 }[q.form] + (Math.max(...x) > 300 ? 0.3 : 0);
  if (q.sort === 'serier' && (q.regel.a[0] !== '+' || q.regel.b[0] !== '+')) s += 0.7;
  if (q.sort === 'serier' && q.regel.a[0] !== '+' && q.regel.b[0] !== '+') s += 0.3;
  if (q.regel.n === 3 || q.regel.c && q.sort === 'summa') s += 0.5;
  if (q.regel.byt || (q.sort === 'serier' && q.regel.s)) s += 0.8;
  return Math.round(s * 100) / 100;
}

// ------------------------------------------------ de gamla frågorna som är bra nog
const FAM = { aritmetisk: 'steg', geometrisk: 'ganger', andra_ordningen: 'vaxer', vaxelvis: 'turas2' };
const hall = (r, start) => ({ r, start });
function tolka(o) { // gammal parameter till ny regel
  const p = o.params;
  if (o.family === 'aritmetisk') return hall({ t: 'steg', d: p.d }, [p.a]);
  if (o.family === 'geometrisk') return p.kv ? hall({ t: 'turas', ops: p.kv.map(([a, b]) => (b === 1 ? ['*', a] : ['/', b])) }, [p.a]) : hall({ t: 'ganger', op: p.q === 1 ? ['*', p.r] : ['/', p.q] }, [p.a]);
  if (o.family === 'andra_ordningen' && !p.t) return hall({ t: 'vaxer', d: p.d, s: p.s }, [p.a]);
  if (o.family === 'vaxelvis' && !p.steg) return hall({ t: 'turas', ops: p.forst === 'upp' ? [P(p.upp), P(-p.ned)] : [P(-p.ned), P(p.upp)] }, [p.a]);
  return null;
}
const gamla = JSON.parse(fs.readFileSync(GAMMAL + 'bankGrund.json', 'utf8')).filter((q) => !q.pensionerad_fran || q.pensionerad_fran > 5);
const allaGamla = ['Grund', 'Avancerad', 'Expert'].flatMap((n) => JSON.parse(fs.readFileSync(GAMMAL + `bank${n}.json`, 'utf8')));
const art = []; (function ga(o) { if (o && typeof o === 'object') { if (Array.isArray(o.rad)) art.push({ visade: o.rad.filter((v) => v !== null) }); Object.values(o).forEach(ga); } })(JSON.parse(fs.readFileSync(ART, 'utf8')));
const redan = new Set([...allaGamla, ...art].map((q) => q.visade.join())), artSteg = new Set(art.map((q) => stegnyckel(q.visade)));

const nycklar = new Set(), steg = new Set(), banker = {}, skal = {}, behallna = [];
const platser = {};
const nastaPlats = (niva, form) => { const lista = form === 'par' ? ['0,1', '1,2', '2,3', '3,4', '0,2', '1,3', '2,4', '0,3', '1,4', '0,4', '1,0', '2,1', '3,2', '4,3', '2,0', '3,1', '4,2'] : ['0', '1', '2', '3', '4']; const m = (platser[niva + form] ??= Object.fromEntries(lista.map((l) => [l, 0]))); return [...lista].sort((a, b) => m[a] - m[b] || R() - 0.5); };
const ta = (q, plats) => { nycklar.add(q.nyckel); steg.add(q.steg); for (const w of fonster(q.sort, T.hela(q))) fon.add(w); for (const w of stegfonster(T.hela(q))) stegfon.add(w); platser[q.niva + q.form] ??= {}; platser[q.niva + q.form][plats] = (platser[q.niva + q.form][plats] || 0) + 1; };

// gamla: högst så många per sort, och bara med riktiga räknefel i alternativen (inte bara "ett mer, ett mindre")
const GAMMALTAK = { steg: 4, ganger: 2, vaxer: 14, turas2: 16 }, tagna = {};
for (const o of blanda(gamla)) {
  const t = tolka(o), nej = (s) => { (skal[s] ??= []).push(o.id); };
  if (o.params.steg) { nej('tre steg, men steget som frågas syns bara en gång i raden'); continue; }
  if (!t || (o.params.kv)) { nej('två räknesätt med gånger och delat, ersätts på avancerad och expert'); continue; }
  const sort = FAM[o.family], x = T.rad(t.r, t.start, o.visade.length + 1), i = o.visade.length;
  const q = { id: o.id, niva: 'grund', form: 'sist', sort, regel: t.r, start: t.start, rad: [...o.visade, null], facit: o.options[o.correctAnswer], val: o.options.map((v) => v[0]), nyckel: nyckel(t.r, t.start), steg: stegnyckel(x), behallen: true };
  if (x[i] !== q.facit[0] || o.visade.some((v, k) => v !== x[k])) { nej('raden stämmer inte med regeln'); continue; }
  if (artSteg.has(stegnyckel(o.visade)) ) { nej('samma stegserie som ett exempel i artikeln'); continue; }
  if (nycklar.has(q.nyckel)) { nej('samma regel som en annan fråga i banken'); continue; }
  const fel = T.felFor(t.r, x, i, 'sist').map((e) => ({ ...e, plats: 0 }));
  if (fonster(sort, x).some((w) => fon.has(w))) { nej('nästan samma rad som en annan fråga i banken'); continue; }
  const utan = q.val.filter((v) => v !== q.facit[0] && !fel.some((e) => e.v === v));
  if (utan.length) { nej('minst ett svar har ingen förklaring som bygger på ett verkligt tankefel'); continue; }
  if ((tagna[sort] || 0) >= GAMMALTAK[sort]) { nej('bra nog, men sorten är redan full: banken får en jämnare blandning'); continue; }
  tagna[sort] = (tagna[sort] || 0) + 1; q.fel = fel; behallna.push(q); ta(q, String(q.val.indexOf(q.facit[0])));
}

const brist = [];
/** Fyller banken b på nivån efter planen. */
const fyll = (niva, b, plan) => {
  const negSort = {};
  for (const [sort, antal] of Object.entries(plan)) for (let f = 0; f < 3; f++) {
    let kvar = antal[f] - b.filter((q) => q.sort === sort && q.form === FORM[f]).length; if (kvar <= 0) continue;
    for (let forsok = 0; forsok < 25000 && kvar > 0; forsok++) {
      const q = bygg(niva, sort, FORM[f]); if (!q) continue;
      const syns = q.rad.filter((v) => v !== null); if (redan.has(syns.join()) || artSteg.has(stegnyckel(syns))) continue;
      if (slumpa === regel2) { const sv = svarighet(q); if (sv < SPANN[niva][0] || sv > SPANN[niva][1]) continue; }
      const arNeg = [...syns, ...q.facit].some((v) => v < 0); if (arNeg && (negSort[sort] || 0) >= Math.ceil(NEG[niva] * antal.reduce((a, c) => a + c))) continue;
      let s = null; for (const pl of nastaPlats(niva, q.form)) { const v = valjSvar(q, pl); if (!v) break; if (v.pl === pl) { s = v; break; } s ??= v; } if (!s) continue;
      q.val = s.val; if (arNeg) negSort[sort] = (negSort[sort] || 0) + 1;
      ta(q, s.pl); b.push(q); kvar--;
    }
    if (kvar > 0) brist.push(`${niva} ${sort} ${FORM[f]}: ${kvar} saknas`);
  }
};
for (const niva of ['grund', 'avancerad', 'expert']) fyll(niva, (banker[niva] = niva === 'grund' ? [...behallna] : []), PLAN[niva]);
// id, svårighet, startvärde för andel rätt och förklaring
const K = { grund: 'g', avancerad: 'a', expert: 'e' }, BAND = { grund: [0.9, 0.6], avancerad: [0.7, 0.4], expert: [0.52, 0.24] };
const post = (q, niva, p) => {
    const f = T.forklara(q);
    return { id: q.id, niva, form: q.form, sort: q.sort, rad: q.rad, val: q.val, facit: q.facit, regel: q.regel, start: q.start, regeltext: f.regel, steg: f.steg, annat: f.alt, fel: q.fel, svarighet: q.svarighet, p_prior: Math.round((BAND[niva][0] - p * (BAND[niva][0] - BAND[niva][1])) * 100) / 100, fran_version: q.behallen ? 1 : 6 };
};
const klara = {}, lopnr = {}, svar1 = {};
for (const [niva, b] of Object.entries(banker)) {
  const nr = (lopnr[niva] = {}); b.forEach((q) => (q.svarighet = svarighet(q))); const sv = (svar1[niva] = b.map((q) => q.svarighet).sort((x, y) => x - y));
  const ut = blanda(b).map((q) => {
    q.id ??= `ts6-${K[niva]}-${q.sort}-${String((nr[q.sort] = (nr[q.sort] || 0) + 1)).padStart(2, '0')}`;
    return post(q, niva, sv.indexOf(q.svarighet) / (sv.length - 1));
  });
  // 32, 43, 40, 44, __, 52, 56, 67 går också att läsa som två serier där svaret blir 48. Därför får 48 inte vara ett svarsval.
  const dubbel = ut.find((q) => q.rad.join() === '32,43,40,44,,52,56,67'); if (dubbel) { dubbel.val = dubbel.val.map((v) => (v === 48 ? 47 : v)); dubbel.fel = dubbel.fel.map((e) => (e.v === 48 ? { ...e, v: 47, text: '47 får du om du räknar 44 + 3. Steget −3 kommer sedan, och det går nedåt. Nu är det +11.' } : e)); dubbel.extra = dubbel.fel.filter((e) => e.v === 47); }
  klara[niva] = ut;
}
// ------------------------------------------------ andra omgången
fro = 90020261; slumpa = regel2;
for (const niva of ['grund', 'avancerad', 'expert']) {
  const nya = []; fyll(niva, nya, PLAN2[niva]); const sv = svar1[niva], nr = lopnr[niva];
  for (const q of blanda(nya)) { q.svarighet = svarighet(q); q.id = `ts6-${K[niva]}-${q.sort}-${String((nr[q.sort] = (nr[q.sort] || 0) + 1)).padStart(2, '0')}`; klara[niva].push(post(q, niva, Math.min(1, sv.filter((s) => s < q.svarighet).length / (sv.length - 1)))); }
}
for (const [niva, ut] of Object.entries(klara)) {
  fs.writeFileSync(`bank-${niva}.json`, '[\n' + ut.map((q) => JSON.stringify(q)).join(',\n') + '\n]\n');
  console.log(niva, ut.length, FORM.map((f) => f + ' ' + ut.filter((q) => q.form === f).length).join(', '));
}
const pens = allaGamla.filter((q) => !behallna.some((b) => b.id === q.id) && (!q.pensionerad_fran || q.pensionerad_fran > 5));
skal['talpar som färdiga alternativ: svarsformen byts till två tal av fem, ett i taget'] = pens.filter((q) => q.luckor === 2).map((q) => q.id);
fs.writeFileSync('gamla.json', JSON.stringify({ behallna: behallna.map((q) => q.id), pensionerade: skal }, null, 1));
console.log('behållna', behallna.length, tagna, 'pensionerade', pens.length, Object.entries(skal).map(([k, v]) => `${v.length} ${k}`)); console.log('BRIST', brist);
