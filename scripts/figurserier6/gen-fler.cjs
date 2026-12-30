/* Fyller på banken: node gen-fler.cjs <niva> [frö]. De gamla raderna skrivs tillbaka tecken för tecken, de nya läggs efter dem.
   Kör i ordningen grund, avancerad, expert. Varje ny fråga ska ha en ny figursort eller en ny regel, och ingen annan fråga i banken får ha samma figursort och samma regler. */
const fs = require('fs'), F = require('./motor.cjs'), L = require('./losare.cjs'), LIKA = require('./lika.cjs'), { mod } = F;
const NIVA = process.argv[2], SEED = +(process.argv[3] || 11), NIV = ['grund', 'avancerad', 'expert'];
let sd = [...NIVA].reduce((a, c) => a * 31 + c.charCodeAt(0), SEED) >>> 0; const rnd = () => { sd = (sd + 0x6d2b79f5) | 0; let t = Math.imul(sd ^ (sd >>> 15), 1 | sd); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const ri = (a, b) => a + Math.floor(rnd() * (b - a + 1)), val = (a) => a[Math.floor(rnd() * a.length)], bl = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = ri(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; }, sg = () => (rnd() < 0.5 ? 1 : -1), id = (a) => JSON.stringify(a);
const gamlaId = new Set(JSON.parse(fs.readFileSync('gamla-id.json'))), las = (n) => fs.readFileSync(`bank-${n}.json`, 'utf8').split('\n').filter((x) => x[0] === '{').map((x) => x.replace(/,$/, ''));
const gamlaRader = las(NIVA).filter((r) => gamlaId.has(JSON.parse(r).id)), andra = NIV.filter((n) => n !== NIVA).flatMap((n) => las(n).map(JSON.parse)).filter((q) => gamlaId.has(q.id) || NIV.indexOf(q.niva) < NIV.indexOf(NIVA));
const bank = gamlaRader.map(JSON.parse), alla = [...bank, ...andra], finns = new Set(alla.flatMap(LIKA.nyckel)), nya = [];
const GRUNDFORM = ['cirkel', 'kvadrat', 'triangel', 'romb'], SMA = [...GRUNDFORM, 'plus'];
// ------------------------------------------------------------------ regler per sort av del
const vila = (m, k = 1) => bl([0, val(Array.isArray(k) ? k : [k]) * sg()]), pendla = (k) => { const x = val(k) * sg(); return [x, -x]; }, par = (m) => { const N = m.perm[0].length, u = []; for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) u.push([i, j]); return bl(u); };
const tre = (k) => ['tre', bl(k).map(((s) => (x) => x * s)(sg()))];
const talrad = (m, n) => { const a = m.min, b = m.max, u = []; while (u.length < n) { const x = ri(a, b); if (!u.includes(x)) u.push(x); } return ['period', u]; };
const R = {
  latt: (m) => m.slag === 'byte' ? ['byte', par(m).slice(0, 1)] : m.typ === 'cyk' ? (m.n <= 4 ? val([['steg', sg()], ['vaxla', ...vila(m)]]) : val([['steg', val(m.n <= 6 ? [1, 2] : [1, 2, 3]) * sg()], ['vaxla', ...vila(m, [1, 2])], ['vaxla', ...pendla(m.n <= 6 ? [1, 2] : [1, 2, 3])]])) : m.typ === 'lin' ? val([['steg', sg()], ['steg', sg()], ...(m.max - m.min <= 4 ? [['studs', sg()]] : []), ['vaxla', ...vila(m)], ...(m.dir ? [] : [talrad(m, 2), talrad(m, 3)])]) : ['period', bl([...Array(m.n).keys()]).slice(0, 2)],
  mellan: (m) => m.slag === 'byte' ? ['byte', par(m).slice(0, 2)] : m.typ === 'cyk' ? (m.n >= 8 ? val([['vaxla', ...val([[1, 2], [2, 1], [1, 3], [3, 1], [2, 3], [3, 2]]).map(((s) => (x) => x * s)(sg()))], ['vaxa', ...((s) => [val([1, 2]) * s, s])(sg())], ['vaxla', ...vila(m, [2, 3])], ['vaxla', ...pendla([3])]]) : m.n >= 5 ? ['vaxla', ...val([[1, 2], [2, 1]]).map(((s) => (x) => x * s)(sg()))] : ['vaxla', ...val([[1, 2], [2, 1]])]) : m.typ === 'lin' ? val([...(m.max - m.min <= 4 ? [['studs', sg()]] : []), ['vaxla', 2 * sg(), -1 * sg()], ['vaxla', 1, 2], ['vaxla', -1, -2], ['vaxla', 2, -1], ['vaxla', 3, -1], ['vaxla', -2, 1], ['vaxla', 3, -2], ...(m.dir ? [] : [talrad(m, 3)]), ['steg', 2 * sg()]]) : ['period', m.n >= 3 ? bl([...Array(m.n).keys()]).slice(0, 3) : val([[0, 0, 1], [0, 1, 1], [1, 0, 0], [1, 1, 0]])],
  svar: (m) => m.slag === 'byte' ? ['byte', par(m).slice(0, m.perm[0].length === 3 ? 2 : val([2, 3]))] : m.typ === 'cyk' ? (m.n >= 6 ? val([['tva', val([1, 2, 3]) * sg(), val([1, 2, 3]) * sg()], ['vaxa', ...((s) => [val([2, 3]) * s, s])(sg())], ['vaxla', ...val([[1, -2], [3, -1], [-1, 3], [2, -3]]).map(((s) => (x) => x * s)(sg()))], tre([1, 2, 3]), tre([1, 1, 2]), tre([2, 2, 1]), tre([1, 1, 0]), tre([1, 2, 0])]) : val([tre([1, 1, 2]), tre([1, 1, 0]), tre([1, 2, 0]), ['tva', sg(), sg()]])) : m.typ === 'lin' ? val([['tva', sg(), sg()], ['vaxla', 3, -1], ['vaxla', -3, 1], ['vaxla', -1, 3], ['vaxla', 3, -2], ['vaxla', -3, 2], ['vaxla', 4, -3], ['vaxla', -2, 3], ['tre', bl([2, 1, -2])], ['tre', bl([2, 2, -3])], ['tre', bl([1, 1, -1])], ['tre', bl([-1, -1, 2])]]) : ['period', m.n >= 3 ? bl([...Array(m.n).keys()]).slice(0, 3) : val([[0, 0, 1], [0, 1, 1]])],
};
const nyRegel = (m, d) => ['tre', 'fibo', 'folj', 'byte'].includes(d.r[0]) || (d.r[0] === 'vaxla' && (d.r[1] === 0 || d.r[2] === 0 || (m.typ === 'cyk' && d.r[1] === -d.r[2]))) || (d.r[0] === 'period' && m.typ === 'lin');
const kan = (k, p) => (rnd() < p ? [k] : []);
const NYV = {
  tarta: () => rnd() < 0.72 ? { val: { N: val([6, 8]) }, k: ['a', 'b', ...kan('m', 0.35)] } : { val: { N: 8 }, k: ['n', 'm'] },
  reglage: () => ({ val: { N: val([5, 7]), former: bl(SMA).slice(0, 3) }, k: ['r0', 'r1', 'r2'] }),
  sol: () => rnd() < 0.5 ? { val: { former: bl(SMA).slice(0, 3) }, k: ['n', 'o', ...kan('l', 0.5)] } : { val: { former: [val(GRUNDFORM)] }, k: ['n', 'f', ...kan('l', 0.6)] },
  trio: () => ({ val: { former: bl(SMA).slice(0, NIVA === 'grund' ? val([3, 4]) : val([3, 4, 4])) }, k: ['o', 'x'] }),
  torn: () => ({ val: { former: bl(['cirkel', 'kvadrat', 'triangel', 'romb']).slice(0, 3) }, k: ['n', 'x', ...kan('o', 0.6)] }),
  pilar: () => ({ val: {}, k: ['a', 'b', ...kan('f', 0.6)] }),
  hornet: () => ({ val: { mitt: val(GRUNDFORM) }, k: ['g', 'p', 'm'] }),
  bagar: () => ({ val: {}, k: ['n', 'g', 'f'] }),
  sicksack: () => ({ val: { af: bl(SMA).slice(0, 3), bf: bl(SMA).slice(0, 3) }, k: ['n', 'a', 'b'] }),
  kvist: () => ({ val: { topp: val(GRUNDFORM) }, k: ['v', 'h', 't'] }),
};
// de tidigare figurerna, bara med nya regler
const GAMV = {
  brade: () => { const N = val([3, 4]), k = val([1, 2]), fo = bl(SMA), mi = ['kvadrat', 'triangel', 'romb', 'cirkel'].find((x) => !fo.slice(0, k).includes(x)); return { val: { N, former: fo.slice(0, k), mitt: mi }, k: [...fo.slice(0, k).map((_, i) => 'p' + i), 'm'] }; },
  vrid: () => { const f = val(['flagga', 'vinkel', 'nyckel', 'halvskiva', 'pil', 'glas']); return { val: { form: f }, k: ['g', val(['f', 'f', 'z'])] }; },
  antal: () => rnd() < 0.5 ? { val: { former: bl(GRUNDFORM).slice(0, 3) }, k: ['n', 'o'] } : { val: { form: val(GRUNDFORM) }, k: ['n', 'f'] },
  domino: () => ({ val: {}, k: ['a', 'b'] }),
  horn: () => val([{ val: { mitt: val(['cirkel', 'kvadrat', 'triangel']) }, k: ['h', 'f'] }, { val: {}, k: ['h', 'p'] }, { val: { fast: val([5, 6]) }, k: ['o', 'p'] }]),
  ringar: () => ({ val: {}, k: ['y', 'i', ...kan('m', 0.6)] }), klocka: () => ({ val: {}, k: ['v', 'w', ...kan('m', 0.6)] }), slack: () => ({ val: {}, k: ['k', 'r', ...kan('m', 0.5)] }),
  orm: () => ({ val: { langd: 4, mitt: val(['cirkel', 'kvadrat', 'romb']) }, k: ['p', 'l', 'm'] }),
  rander: () => ({ val: { ram: bl(['cirkel', 'kvadrat', 'romb', 'sexhorn']).slice(0, 3), n: 4 }, k: ['n', 'g', 'o'] }),
  staplar: () => ({ val: { antal: 3 }, k: ['h0', 'h1', 'h2', ...kan('x', 0.5)] }),
  fyra: () => { const fo = bl(SMA); return { val: { former: fo.slice(0, 4), mitt: bl(SMA).slice(0, 3) }, k: ['r', 'x', 'm'] }; },
};
const KALLA = { brade: 'p0', vrid: 'g', horn: 'h', ringar: 'y', klocka: 'v', sol: 'n', kvist: 'v', antal: 'n', bagar: 'g' }, FOLJARE = { brade: 'm', vrid: 'f', horn: 'f', ringar: 'm', klocka: 'm', sol: 'f', kvist: 't', antal: 'f', bagar: 'f' };
const PLAN = { grund: [['latt'], ['mellan'], ['latt', 'latt'], ['latt', 'latt']], avancerad: [['latt', 'mellan'], ['mellan', 'latt'], ['mellan', 'mellan'], ['latt', 'latt', 'latt'], ['svar'], ['latt', 'folj'], ['mellan', 'folj']], expert: [['mellan', 'svar'], ['svar', 'mellan'], ['svar', 'svar'], ['mellan', 'mellan', 'latt'], ['svar', 'latt', 'mellan'], ['svar', 'folj'], ['mellan', 'folj', 'mellan']] };
const PRIOR = { grund: 0.72, avancerad: 0.52, expert: 0.34 }, GRANS = { grund: [0.8, 2.1], avancerad: [2.2, 3.7], expert: [3.8, 7] };
const HARD = (d) => { const [t, a, b] = d.r; return t === 'byte' ? [0, 1, 2.2, 3.2][a.length] : t === 'vaxla' && (a === 0 || b === 0) ? 1.1 : t === 'vaxla' && a === -b ? 1 : ({ fast: 0, steg: Math.abs(a) > 2 ? 1.3 : 1, period: a?.length > 2 ? 1.6 : 0.8, studs: 1.3, vaxla: 2, vaxa: 2.2, tva: 3, tre: 2.6, fibo: 2.2, folj: 1.8 })[t]; };
const startvarde = (m) => m.typ === 'lin' ? ri(m.min, m.max) : ri(0, m.n - 1); let fibo = 0;
function stomme(n) {
  const nyF = rnd() < 0.7, vn = val(Object.keys(nyF ? NYV : GAMV)), W = (nyF ? NYV : GAMV)[vn](), q = { varld: vn, val: W.val, delar: [] };
  const plan = val(PLAN[NIVA]); if (plan.length > W.k.length) return null; let ror = bl(W.k).slice(0, plan.length); const fi = plan.indexOf('folj');
  if (fi >= 0) { const s = KALLA[vn], f = FOLJARE[vn]; if (!s || !W.k.includes(s) || !W.k.includes(f) || W.k.indexOf(s) < 0 || (vn === 'brade' && W.val.N !== 3)) return null; const rest = bl(W.k.filter((k) => k !== s && k !== f)); ror = plan.map((p, i) => i === fi ? f : i === 0 ? s : rest.shift()); if (ror.includes(undefined)) return null; }
  if (vn === 'tarta' && W.k.includes('n') && plan.length > 2) return null;
  q.delar = W.k.map((k) => ({ k }));
  for (const d of q.delar) { const m = F.V[vn].del(d.k, q.val), j = ror.indexOf(d.k);
    if (j === fi && fi >= 0) { d.r = ['folj', ror[0], bl([0, 1])]; d.s = 0; continue; }
    d.r = j < 0 ? ['fast'] : vn === 'antal' && d.k === 'n' && NIVA !== 'grund' && rnd() < 0.3 && fibo < 2 ? ['fibo'] : R[plan[j]](m); d.s = startvarde(m); if (d.r[0] === 'fibo') { d.s = 1; d.s2 = 1; if (n !== 6) return null; } if (d.r[0] === 'tva') { d.s2 = startvarde(m); if (n < 8 || d.r[1] === d.r[2]) return null; } if ((d.r[0] === 'tre' || d.r[1]?.length === 3 && d.r[0] === 'byte') && n < 8) return null; if (d.r[0] === 'period') d.s = d.r[1][0];
    if (d.r[0] === 'period' && m.typ === 'lin' && d.r[1].length === 3 && (Math.abs(d.r[1][0] - d.r[1][1]) === Math.abs(d.r[1][1] - d.r[1][2]) && d.r[1][0] !== d.r[1][2])) return null; }
  for (const d of q.delar) { if (d.r[0] === 'folj') continue; const m = F.meta(q, d); if (m.typ === 'lin') { const v = Array.from({ length: n }, (_, i) => F.varde(m, d, i)); if (Math.min(...v) < m.min || Math.max(...v) > m.max) return null; } if (m.slag === 'langd' && !['fast', 'steg', 'studs', 'vaxla'].includes(d.r[0])) return null; }
  if (!nyF && !q.delar.some((d) => nyRegel(F.meta(q, d), d))) return null;
  for (let i = 0; i < n; i++) if (!F.giltig(q, F.lage(q, i))) return null;
  if (!latträknad(q, n)) return null;
  const h = q.delar.reduce((s, d) => s + HARD(d), 0); if (h < GRANS[NIVA][0] || h > GRANS[NIVA][1]) return null; q.h = +h.toFixed(1);
  const ta = q.delar.filter((d) => d.r[0] !== 'fast'); for (let i = 0; i < ta.length; i++) for (let j = i + 1; j < ta.length; j++) if (F.meta(q, ta[i]).typ === F.meta(q, ta[j]).typ && F.meta(q, ta[i]).typ !== 'kat' && id(ta[i].r) === id(ta[j].r)) return null;
  const st = (d) => id(Array.from({ length: n }, (_, i) => F.varde(F.meta(q, d), d, i))); for (let i = 0; i < ta.length; i++) for (let j = i + 1; j < ta.length; j++) if (st(ta[i]) === st(ta[j])) return null; // två delar som visar samma värden är en regel
  return q;
}
/** Fel värden för en del: bara sådana som svarar mot ett vanligt tankefel. */
function felvarden(q, j, i) {
  const d = q.delar[j], m = F.meta(q, d), r = F.varde(m, d, i);
  if (m.slag === 'byte') { const P = m.perm, byt = (v, [a, b]) => { const p = [...P[v]]; [p[a], p[b]] = [p[b], p[a]]; return P.findIndex((x) => x.join() === p.join()); }; const N = P[0].length, u = [], fore = i > 0 ? F.varde(m, d, i - 1) : r; u.push(fore, F.varde(m, d, i + 1)); for (let a = 0; a < N; a++) for (let b = a + 1; b < N; b++) u.push(byt(fore, [a, b]), byt(r, [a, b])); return bl([...new Set(u)].filter((v) => v !== r)); }
  const allaV = m.typ === 'lin' ? Array.from({ length: m.max - m.min + 1 }, (_, x) => m.min + x) : Array.from({ length: m.n }, (_, x) => x), p = { steget: 3, stannat: 2.4, hall: 2.4, andra: 3, langt: 2.2, nara: 2, vaxling: 2.5, andrat: 2, annat: m.typ === 'cyk' ? 0.25 : 0.4 };
  return bl(allaV.filter((v) => v !== r)).map((v) => [v, p[F.felslag(q, j, v, i)] * (0.4 + rnd())]).sort((a, b) => b[1] - a[1]).filter(([v]) => m.typ !== 'lin' || Math.abs(v - r) < 4).map((x) => x[0]);
}
/** Sex alternativ i ett rutnät där varje värde förekommer lika ofta för rätt och fel, så att det inte går att räkna sig till svaret. */
function alternativ(q, i) {
  const fac = F.lage(q, i), nd = q.delar.map((_, j) => j), ro = bl(nd.filter((j) => q.delar[j].r[0] !== 'fast')), fa = bl(nd.filter((j) => q.delar[j].r[0] === 'fast')), fv = nd.map((j) => felvarden(q, j, i));
  let ax = ro.length >= 3 ? ro.slice(0, 3) : ro.length === 2 ? (fa.length && rnd() < 0.35 ? [...ro, fa[0]] : ro) : fa.length ? [ro[0], fa[0]] : null; if (!ax) return null;
  let rad = []; const sett = (j, v) => { const s = [...fac]; j.forEach((x, y) => (s[x] = v[y])); return s; };
  if (ax.length === 3) { const [a, b, c] = ax.map((j) => [fac[j], fv[j][0]]); if ([a, b, c].some((x) => x[1] === undefined)) return null; const kub = []; for (const x of [0, 1]) for (const y of [0, 1]) for (const z of [0, 1]) kub.push([x, y, z]); const bort = val(kub.filter((k) => k.some(Boolean) && k.some((x) => !x))); rad = kub.filter((k) => id(k) !== id(bort) && id(k) !== id(bort.map((x) => 1 - x))).map((k) => sett(ax, [a[k[0]], b[k[1]], c[k[2]]])); }
  else { if (!(ro.length === 1 || (fv[ax[1]].length >= 2 && rnd() < 0.5))) ax = [ax[1], ax[0]]; if (fv[ax[0]].length < 2) ax = [ax[1], ax[0]]; const A = [fac[ax[0]], ...fv[ax[0]].slice(0, 2)], B = [fac[ax[1]], fv[ax[1]][0]]; if (A.length < 3 || B[1] === undefined) return null; rad = A.flatMap((a) => B.map((b) => sett(ax, [a, b]))); }
  return rad.some((s) => !F.giltig(q, s)) ? null : rad;
}
const plats = Array(9).fill(0); alla.concat().forEach((q) => q.rad && plats[q.svar]++); const minstPlats = () => { const m = Math.min(...plats); return val(plats.map((x, i) => x === m ? i : -1).filter((i) => i >= 0)); };
const lik = (q, A, p) => { const s = A.map((a) => A.reduce((t, b) => t + a.reduce((u, v, j) => { const m = F.meta(q, q.delar[j]); return u + (m.typ === 'cyk' ? Math.abs(F.kort(m, v - b[j])) / (m.n / 2) : m.typ === 'lin' ? Math.min(1, Math.abs(v - b[j]) / 3) : v === b[j] ? 0 : 1); }, 0), 0)); return s[p] <= Math.min(...s) || s[p] >= Math.max(...s); };
/** Kan den brutna delen läsas som en upprepning som pekar ut en annan figur? Då är frågan otydlig. */
function rival(q) { const v = q.rad.map((r) => r[q.fel[0]]), n = 9; if (new Set(v).size < 2) return false; for (let p = 2; p <= 6; p++) { const pr = []; for (let a = 0; a < n; a++) for (let b = a + p; b < n; b += p) pr.push([a, b]); if (pr.every(([a, b]) => v[a] === v[b])) return true; for (let i = 0; i < n; i++) { if (i === q.svar) continue; const k = pr.filter((x) => !x.includes(i)), br = pr.filter((x) => x.includes(i) && v[x[0]] !== v[x[1]]); if (k.length >= 3 && br.length && k.every(([a, b]) => v[a] === v[b])) return true; } } return false; }
const cv = { nast: 'n', saknas: 's', bygg: 'b', bryter: 'x', klass: 'k', ihop: 'i' }, ANT = {}; bank.forEach((q) => (ANT[q.format] = Math.max(ANT[q.format] || 0, +q.id.slice(-3))));
function spara(q) { const k = LIKA.nyckel(q), led = LEDIGA[q.format]?.shift(); q.ny = 1; k.forEach((x) => finns.add(x)); q.key = k.join(' + '); q.niva = NIVA; q.id = led || `fs6-${NIVA[0]}-${cv[q.format]}-${String((ANT[q.format] = (ANT[q.format] || 0) + 1)).padStart(3, '0')}`; if (q.rad) plats[q.svar]++; if (q.delar.some((d) => d.r[0] === 'fibo')) fibo++; nya.push(q); }
fibo = alla.filter((q) => q.delar.some((d) => d.r[0] === 'fibo')).length;
// samma enkla regel får inte bära för många av de nya frågorna
const VILA = { grund: 48, avancerad: 18, expert: 14 }[NIVA], harVila = (q) => q.delar.some((d) => d.r[0] === 'vaxla' && (d.r[1] === 0 || d.r[2] === 0));
const perV = {}, T0 = Date.now();
/** Antal som är svåra att räkna i telefonstorlek får inte förekomma: högst fem ränder och högst sex streck i sicksacklinjen. */
function latträknad(q, n) { const tak = { rander: 5, sicksack: 6 }[q.varld], j = q.delar.findIndex((d) => d.k === 'n'); if (!tak || j < 0) return true; const S = q.rad || [...Array.from({ length: n }, (_, i) => F.lage(q, i)), ...(q.alt || [])]; return S.every((s) => s[j] <= tak); }
// Behåll det som redan är godkänt: node gen-fler.cjs <niva> <frö> byt. Bara frågor som inte klarar kraven byts, på samma id.
const LEDIGA = {}; let behallna = 0;
if (process.argv[4] === 'byt') for (const r of las(NIVA)) { const q = JSON.parse(r); if (gamlaId.has(q.id)) continue; const typ = q.op || q.format === 'klass' ? [] : q.delar.map((d) => F.meta(q, d)); q.delar.forEach((d, j) => { if (typ[j]?.typ === 'cyk') { const fix = (x) => (typeof x === 'number' && x < 0 && -2 * x === typ[j].n ? -x : x); d.r = d.r.map((x) => (Array.isArray(x) ? x.map(fix) : fix(x))); } });
  if (q.varld === 'kvist' || !latträknad(q, q.n)) { (LEDIGA[q.format] ??= []).push(q.id); console.log('byts', q.id, q.varld); continue; } nya.push(q); LIKA.nyckel(q).forEach((k) => finns.add(k)); behallna++; perV[q.format + q.varld] = (perV[q.format + q.varld] || 0) + 1; ANT[q.format] = Math.max(ANT[q.format] || 0, +q.id.slice(-3)); if (q.rad) plats[q.svar]++; }
const har = (f) => nya.filter((q) => q.format === f).length;
function serie(format, mal, tak, takGammal) {
  let n0 = har(format), forsok = 0; const slut = 60000;
  while (n0 < mal && forsok < slut) { forsok++;
    const lang = format !== 'bryter' && NIVA !== 'grund' && rnd() < (NIVA === 'expert' ? 0.6 : 0.3), n = format === 'bryter' ? 9 : lang ? 8 : 6, q = stomme(n); if (!q) continue; q.format = format; if (harVila(q) && nya.filter(harVila).length >= VILA * { bryter: 0.25, saknas: 0.45, bygg: 0.5, nast: 1 }[format]) continue;
    if ((perV[format + q.varld] || 0) >= (NYV[q.varld] ? tak : takGammal)) continue;
    if (n === 9 && q.delar.some((d) => d.r[0] === 'tva')) continue; if (n === 8 && !q.delar.some((d) => ['tva', 'tre', 'folj'].includes(d.r[0]) || d.r[1]?.length > 2) && rnd() < 0.7) continue;
    if (format === 'bygg' && q.delar.some((d) => F.meta(q, d).slag === 'byte')) continue;
    if (LIKA.nyckel(q).some((k) => finns.has(k))) continue;
    const allaS = Array.from({ length: n }, (_, i) => F.lage(q, i));
    if (format === 'bryter') {
      q.svar = minstPlats(); const j = val(q.delar.map((d, i) => d.r[0] !== 'fast' ? i : -1).filter((i) => i >= 0)), v = felvarden(q, j, q.svar)[0]; if (v === undefined) continue; q.fel = [j, v]; q.rad = allaS.map((s) => [...s]); q.rad[q.svar][j] = v; if (!F.giltig(q, q.rad[q.svar])) continue;
      if (!latträknad(q, 9)) continue; if (new Set(allaS.map(id)).size < (NIVA === 'grund' ? 4 : 6)) continue; const l = L.losBryter(q); if (l.length !== 1 || l[0][0] !== q.svar || l[0][1].length !== 1) continue;
      if ([q.svar - 1, q.svar + 1].some((i) => q.rad[i] && id(q.rad[i]) === id(q.rad[q.svar]))) continue; if (rival(q)) continue;
      if (lik(q, q.rad, q.svar) && rnd() < 0.6) continue; if (NIVA !== 'grund' && q.rad.filter((s) => s[j] === v).length < 2) continue;
    } else {
      q.lucka = format === 'saknas' ? ri(1, n - 2) : n - 1; const visade = allaS.map((s, i) => [i, s]).filter(([i]) => i !== q.lucka), fac = id(allaS[q.lucka]);
      if (visade.some(([, s]) => id(s) === fac)) continue; if (new Set(visade.map((x) => id(x[1]))).size < visade.length - 1) continue;
      if (format === 'bygg') { q.alt = null; const l = L.los({ ...q, visade }); if (l.per.some((m) => m.size !== 1) || q.delar.length < 2) continue; }
      else { let a; for (let t = 0; t < 12; t++) { a = alternativ(q, q.lucka); if (a && a.every((s) => id(s) === fac || !visade.some(([, x]) => id(x) === id(s)))) break; a = null; } if (!a) continue; q.svar = 0; q.alt = [allaS[q.lucka], ...bl(a.filter((s) => id(s) !== fac))]; if (!latträknad(q, n)) continue; const l = L.los({ ...q, visade }); if (l.ratt.length !== 1 || l.ratt[0] !== 0) continue; if (NIVA === 'grund' && l.per.some((m) => m.size > 1)) continue; }
      q.n = n;
    }
    perV[format + q.varld] = (perV[format + q.varld] || 0) + 1; spara(q); n0++;
  }
  console.log(NIVA, format, n0, 'av', mal, 'försök', forsok);
}
// ------------------------------------------------------------------ lägg ihop: streck och svarta rutor
const bitar = (m) => m.toString(2).replace(/0/g, '').length;
const hel = (m) => { const l = F.STR.filter((_, i) => (m >> i) & 1); if (!l.length) return false; const g = new Set([l[0][0] + ',' + l[0][1]]), kv = [...l]; for (;;) { const i = kv.findIndex((x) => g.has(x[0] + ',' + x[1]) || g.has(x[2] + ',' + x[3])); if (i < 0) break; const x = kv.splice(i, 1)[0]; g.add(x[0] + ',' + x[1]); g.add(x[2] + ',' + x[3]); } return !kv.length; };
function ihop(lista) {
  let tot = 0; for (const [varld, o, antal] of lista) { let n0 = nya.filter((q) => q.op === o && q.varld === varld).length, f = 0; const NB = varld === 'rutor' ? 9 : 16, MASK = (1 << NB) - 1, rm = (k) => { let m = 0; while (bitar(m) < k) m |= 1 << ri(0, NB - 1); return m; }, delm = (m, k) => bl([...Array(NB).keys()].filter((i) => (m >> i) & 1)).slice(0, k).reduce((s, i) => s | (1 << i), 0), G = NIVA === 'grund';
    const ett = () => { const st = varld === 'rutor' ? { grund: [2, 3], avancerad: [3, 5], expert: [4, 6] }[NIVA] : { grund: [2, 3], avancerad: [3, 5], expert: [4, 6] }[NIVA]; if ('MN'.includes(o)) { const x = rm(G ? ri(4, 6) : ri(4, 6)), y = G ? delm(x, ri(1, 3)) : delm(x, 2) | delm(MASK & ~x, G ? 0 : ri(1, 2)); return o === 'M' ? [x, y] : [y, x]; } return [rm(ri(...st)), rm(ri(...st))]; };
    while (n0 < antal && f++ < 300000) {
      const [a, b] = ett(), [d, e] = ett(); if (varld === 'streck' && ![a, b, d, e].every(hel)) continue; const c = F.OPT[o][1](a, b) & MASK, g = F.OPT[o][1](d, e) & MASK, gem = bitar(a & b), gem2 = bitar(d & e);
      if (o === 'U' && (G ? gem || gem2 : gem < 1 || gem2 < 1)) continue; if (o === 'X' && (gem < 1 || gem2 < 1)) continue; if (o === 'I' && (gem < 2 || gem2 < 2)) continue; if (bitar(g) < 2 || bitar(c) < (o === 'I' ? 2 : 2) || bitar(g) > (varld === 'rutor' ? 7 : 10) || new Set([a, b, c, d, e, g]).size < 6) continue; if (varld === 'streck' && !hel(g) && (o !== 'X' || rnd() < 0.5)) continue; if (varld === 'streck' && 'MN'.includes(o) && !hel(c)) continue;
      const D = [...Array(NB).keys()].map((i) => 1 << i), del = (m) => bl(D.filter((x) => x & m)), G2 = d & e, bd = d & ~e, be = e & ~d, UT = del(~(d | e) & MASK)[0];
      const t3 = o === 'X' ? [G2, del(bd)[0], del(be)[0]] : o === 'U' ? (G2 ? [G2, del(bd)[0], del(be)[0]] : [del(bd)[0], del(be)[0], UT]) : o === 'I' ? [del(bd)[0], del(be)[0], rnd() < 0.5 ? del(G2)[0] : del(bd)[1]] : ((H, T) => [bitar(G2) > 1 && rnd() < 0.5 ? G2 : del(G2)[0], del(H & ~T)[0], T & ~H ? del(T & ~H)[0] : del(H & ~T)[1]])(...(o === 'M' ? [d, e] : [e, d])); if (t3.some((x) => !x)) continue;
      const bort = 1 + ri(0, 5), s = new Set([...Array(8).keys()].filter((k) => k !== bort && k !== 7 - bort).map((k) => t3.reduce((m, t, i) => (k >> i) & 1 ? m ^ t : m, g))); if (s.size < 6 || [...s].some((x) => !x || [a, b, c, d, e].includes(x))) continue;
      const q = { format: 'ihop', varld, val: {}, op: o, delar: [{ k: 'm', r: ['ihop'] }], mang: [a, b, c, d, e, g], n: 6, lucka: 5, svar: 0, h: { U: 1.5, M: G ? 1.5 : 3, X: 3, I: 4, N: 4 }[o] }; q.alt = [g, ...bl([...s].filter((x) => x !== g))].map((x) => [x]); const l = L.los(q); if (l.ratt.length !== 1 || l.ratt[0] !== 0 || l.per[0].size !== 1) continue; const k = LIKA.nyckel(q); if (k[0] === k[1] || k.some((x) => finns.has(x))) continue; spara(q); n0++; tot++;
    } if (n0 < antal) console.log('  saknas', varld, o, n0, 'av', antal); } console.log(NIVA, 'ihop', tot);
}
// ------------------------------------------------------------------ hör inte ihop
const RELN = {
  grund: [['kvistskillnad', 0], ['pilhall', 0], ['pilhall', 2], ['ringhorn', 0], ['ringhorn', 2], ['andlika'], ['skivplats', 0], ['bagantal', 3], ['triosvart', 0, 3], ['faltavstand', 3, 6], ['knapplika', 0, 7]],
  avancerad: [['kvistskillnad', 1], ['kvistsumma', 5], ['pilhall', 1], ['pilhall', 3], ['ringhorn', 1], ['skivplats', 1], ['faltavstand', 1, 6], ['knappsteg', 1, 7], ['triosvart', 0, 4]],
  expert: [['kvistskillnad', 2], ['kvistsumma', 4], ['skivplats', 2], ['skivmitt'], ['faltavstand', 2, 8], ['faltavstand', 5, 8], ['knappmitt', null, 7], ['knappsteg', -2, 7], ['solfyll'], ['bagfyll'], ['andudda'], ['triobredvid', 0, 4]],
};
function klass(mal) {
  let n0 = 0; for (const [rel, c, N] of RELN[NIVA]) { if (har('klass') >= mal) break; if (finns.has(LIKA.nyckel({ format: 'klass', varld: F.REL[rel].varld, rel, c: c ?? null, val: { N } })[0])) continue; for (let f = 0; f < 6000; f++) {
    const T = F.REL[rel], q = { format: 'klass', varld: T.varld, rel, c: c ?? null, delar: [] }, fo = bl(SMA);
    const [va, k] = { kvist: [{ topp: val(GRUNDFORM) }, ['v', 'h', 't']], pilar: [{}, ['a', 'b', 'f']], hornet: [{ mitt: val(GRUNDFORM) }, ['g', 'p', 'm']], sicksack: [{ af: fo.slice(0, 4), bf: bl(fo.slice(0, 4)) }, ['n', 'a', 'b']], torn: [{ former: bl(GRUNDFORM).slice(0, 3) }, ['n', 'x', 'o']], bagar: [{}, ['n', 'g', 'f']], trio: [{ former: fo.slice(0, N || 3) }, ['o', 'x']], tarta: [{ N }, ['a', 'b', 'm']], reglage: [{ N, former: fo.slice(0, 3) }, ['r0', 'r1', 'r2']], sol: [{ former: [val(GRUNDFORM)] }, ['n', 'f', 'l']] }[T.varld];
    q.val = va; q.delar = k.map((x) => ({ k: x, r: ['fri'] })); const slump = () => k.map((x) => startvarde(F.V[T.varld].del(x, q.val)));
    const s8 = [], set = new Set(); let sp = 0; while (s8.length < 8 && sp++ < 3000) { const s = slump(); if (rel === 'bagantal') s[0] = c; if (F.giltig(q, s) && T.test(q, s) && !set.has(id(s))) { set.add(id(s)); s8.push(s); } } if (s8.length < 8) continue;
    // de åtta ska vara varierade: samma par av de två styrande delarna högst två gånger
    let ut = null; for (let t = 0; t < 400 && !ut; t++) { const s = slump(); if (rel === 'bagantal') s[0] = c + sg(); if (F.giltig(q, s) && !T.test(q, s) && !set.has(id(s)) && (rel === 'bagantal' ? s.slice(1) : s).every((v, j) => s8.some((x) => x[rel === 'bagantal' ? j + 1 : j] === v))) ut = s; } if (!ut) continue;
    q.svar = minstPlats(); q.rad = [...s8]; q.rad.splice(q.svar, 0, ut); const l = L.losKlass(q); if (l.size !== 1 || !l.has(q.svar)) continue; if (lik(q, q.rad, q.svar) && rnd() < 0.75) continue; if (LIKA.nyckel(q).some((x) => finns.has(x))) break;
    q.n = 9; q.h = { grund: 1.5, avancerad: 3, expert: 4.5 }[NIVA]; spara(q); n0++; break; } } console.log(NIVA, 'klass', n0, 'av', RELN[NIVA].length);
}
const M = { grund: { nast: 60, saknas: 16, bygg: 5, bryter: 24, klass: 10, ihop: [['rutor', 'U', 6], ['rutor', 'M', 6], ['streck', 'M', 6]] }, avancerad: { nast: 32, saknas: 6, bygg: 4, bryter: 20, klass: 8, ihop: [['rutor', 'X', 4], ['rutor', 'U', 2], ['rutor', 'M', 3], ['streck', 'M', 4]] }, expert: { nast: 32, saknas: 6, bygg: 4, bryter: 20, klass: 11, ihop: [['rutor', 'X', 3], ['rutor', 'I', 4], ['rutor', 'N', 3], ['streck', 'N', 4]] } }[NIVA];
if (require.main === module) {
  klass(M.klass); ihop(M.ihop); serie('bryter', M.bryter, 3, 2); serie('saknas', M.saknas, 3, 1); serie('bygg', M.bygg, 1, 1); serie('nast', M.nast, NIVA === 'grund' ? 8 : 4, NIVA === 'grund' ? 5 : 2);
  // svarens plats: varje plats lika ofta inom formen, aldrig tre i rad
  const g = {}; for (const q of nya) if (q.alt) (g[q.format] ??= []).push(q); const tot = Array(6).fill(0); alla.forEach((q) => q.alt && tot[q.svar]++);
  if (behallna) for (const q of nya.filter((x) => x.ny && x.alt)) { nya.forEach((x) => x.alt && !x.ny && tot[x.svar]++); const v = tot.indexOf(Math.min(...tot)); tot.fill(0); alla.forEach((x) => x.alt && tot[x.svar]++); const f = q.alt[q.svar], o = q.alt.filter((_, j) => j !== q.svar); o.splice(v, 0, f); q.alt = o; q.svar = v; delete q.ny; }
  else for (const k in g) { let p; do { p = bl(g[k].map((_, i) => i % 6)); } while (p.some((v, i) => i > 1 && v === p[i - 1] && v === p[i - 2])); g[k].forEach((q, i) => { const f = q.alt[q.svar], o = q.alt.filter((_, j) => j !== q.svar); o.splice(p[i], 0, f); q.alt = o; q.svar = p[i]; }); }
  nya.sort((a, b) => [...'xkisbn'].indexOf(a.id[6]) - [...'xkisbn'].indexOf(b.id[6]) || +a.id.slice(-3) - +b.id.slice(-3));
  for (const q of nya) delete q.ny, q.p = +Math.max(0.12, Math.min(0.9, PRIOR[NIVA] + (GRANS[NIVA][0] + (GRANS[NIVA][1] - GRANS[NIVA][0]) / 2 - q.h) * 0.05 - (q.format === 'bygg' ? 0.06 : 0))).toFixed(2);
  fs.writeFileSync(`bank-${NIVA}.json`, '[\n' + [...gamlaRader, ...nya.map((q) => JSON.stringify({ id: q.id, niva: q.niva, format: q.format, ...q }))].join(',\n') + '\n]\n');
  const c = {}; nya.forEach((q) => (c[q.varld] = (c[q.varld] || 0) + 1)); console.log(NIVA, 'nya', nya.length, 'totalt', bank.length + nya.length, id(c), Math.round((Date.now() - T0) / 1000) + ' s');
}
