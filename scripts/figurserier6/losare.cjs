/* Lösaren. Skriven för sig: den känner inte till frågans regler, bara figurerna som syns.
   För varje del prövas alla enkla regler (även periodiska och två serier om varandra) mot det som visas,
   och varje regel som stämmer får säga vad som ska stå i luckan. Ett alternativ är försvarbart om varje del
   av det förutsägs av någon regel som stämmer. */
const mod = (a, n) => ((a % n) + n) % n;
// egen tabell över hur delarna läses: c = går runt (antal lägen), l = tal, k = sorter utan ordning
const LAS = {
  brade: (k, v) => k[0] === 'p' ? ['c', v.N === 4 ? 12 : 8] : ['k'], vrid: (k) => k === 'g' ? ['c', 8] : k === 'z' ? ['l', 1, 3] : ['k'], lager: () => ['k'],
  antal: (k) => k === 'n' ? ['l', 0, 9] : k === 'b' ? ['l', 0, 9] : ['k'], domino: (k) => k === 'l' ? ['k'] : ['l', 0, 6], horn: (k, v) => k === 'h' ? ['l', 3, 8] : k === 'p' ? ['l', 0, 6] : k === 'o' ? ['c', v.fast] : ['k'],
  staplar: (k, v) => k === 'x' ? ['c', v.antal] : ['l', 1, 5], ringar: (k) => k === 'm' ? ['k'] : ['c', 8], klocka: (k) => k === 'm' ? ['k'] : ['c', 8], fyra: (k) => k === 'm' ? ['k'] : ['c', 4], orm: (k) => k === 'p' ? ['c', 12] : k === 'l' ? ['l', 1, 9] : ['k'],
  rander: (k) => k === 'n' ? ['l', 1, 7] : k === 'g' ? ['c', 4] : ['k'], slack: (k) => k === 'm' ? ['k'] : ['c', 5],
  tarta: (k, v) => k === 'm' ? ['k'] : k === 'n' ? ['l', 1, v.N - 1] : ['c', v.N], reglage: (k, v) => ['l', 1, v.N], sol: (k) => k === 'n' ? ['l', 3, 8] : ['k'], trio: (k, v) => k === 'x' ? ['c', v.former.length] : ['s', v.former.length],
  torn: (k) => k === 'o' ? ['k'] : ['l', 1, 6], pilar: (k) => k === 'f' ? ['k'] : ['c', 4], hornet: (k) => k === 'm' ? ['k'] : ['c', 4], bagar: (k) => k === 'n' ? ['l', 1, 5] : k === 'g' ? ['c', 8] : ['k'], sicksack: (k) => k === 'n' ? ['l', 2, 7] : ['k'], kvist: (k) => k === 't' ? ['k'] : ['l', 0, 4],
};
/** Alla värden i läge t som någon enkel regel ger. känd: [[läge, värde]]. */
// alla ordningar av tre eller fyra former, i samma följd som figurerna numreras
const ORD = Object.fromEntries([3, 4].map((n) => { const u = [], ga = (s) => { if (s.length === n) u.push(s); else for (let i = 0; i < n; i++) if (!s.includes(i)) ga(s + i); }; ga(''); return [n, u]; }));
const minne = new Map();
function forutsag(typ, kand, t) { const k = JSON.stringify([typ, kand, t]); let u = minne.get(k); if (!u) { u = rakna(typ, kand, t); if (minne.size > 3e5) minne.clear(); minne.set(k, u); } return new Map([...u].map(([a, b]) => [a, new Set(b)])); }
function rakna(typ, kand, t) {
  const [T, a, b] = typ, ut = new Map(), lagg = (v, namn) => { if (T === 'l' && (v < a || v > b)) return; if (T !== 'k' && T !== 's') v = T === 'c' ? mod(v, a) : v; (ut.get(v) || ut.set(v, new Set()).get(v)).add(namn); };
  const lika = (f) => kand.every(([i, v]) => { const x = f(i); return (T === 'c' ? mod(x, a) : x) === v; });
  // samma mönster om och om igen, period 1 till 4. Varje plats i mönstret som används ska vara sedd, och minst en gång ska upprepningen ha setts.
  for (let p = 1; p <= 4; p++) { const m = {}; let ok = true, rep = 0; for (const [i, v] of kand) { const r = i % p; if (r in m) { rep++; if (m[r] !== v) ok = false; } else m[r] = v; } if (ok && rep >= 1 && t % p in m) lagg(m[t % p], 'period ' + p); }
  if (T === 's') { // former som byter plats: ett, två eller tre byten i tur och ordning, eller hela raden ett steg åt sidan
    const N = a, O = ORD[N], par = []; for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) par.push([i, j]);
    const drag = [...par.map(([i, j]) => (s) => { const x = [...s]; [x[i], x[j]] = [x[j], x[i]]; return x.join(''); }), ...[...Array(N - 1).keys()].map((k) => (s) => s.slice(k + 1) + s.slice(0, k + 1))];
    const prova = (f) => { for (let s = 0; s < O.length; s++) { let x = O[s], ok = true, svar; const m = new Map(kand); for (let i = 0; ok && i <= Math.max(t, kand[kand.length - 1][0]); i++) { if (i) x = f[(i - 1) % f.length](x); if (i === t) svar = x; if (m.has(i) && O[m.get(i)] !== x) ok = false; } if (ok) lagg(O.indexOf(svar), f.length + ' byten'); } };
    for (const x of drag) { prova([x]); for (const y of drag) { prova([x, y]); if (kand.length >= 7) for (const z of drag) prova([x, y, z]); } }
  }
  if (T !== 'k' && T !== 's') {
    const n = T === 'c' ? a : 0, S = T === 'c' ? [...Array(a).keys()] : [...Array(b - a + 1).keys()].map((x) => x + a), K = T === 'c' ? [...Array(a).keys()] : [-4, -3, -2, -1, 0, 1, 2, 3, 4], half = (k) => T === 'c' && k > n / 2 ? k - n : k;
    const [i0, v0] = kand[0];
    for (const k of K) { const s = v0 - k * i0; if (lika((i) => s + k * i)) lagg(s + k * t, 'jämnt steg'); }
    for (const x of K) for (const y of K) if (x !== y) { const f = (i) => x * Math.ceil(i / 2) + y * Math.floor(i / 2), s = v0 - f(i0); if (lika((i) => s + f(i))) lagg(s + f(t), 'två steg växlar'); }
    for (const x of K) for (const d of [-2, -1, 1, 2]) { const h = half(x); const f = (i) => h * i + (d * i * (i - 1)) / 2, s = v0 - f(i0); if (lika((i) => s + f(i))) lagg(s + f(t), 'steget växer'); }
    // tre steg i tur och ordning, bara om det syns ett helt varv till
    if (kand.length >= 7) for (const x of K) for (const y of K) for (const z of K) if (!(x === y && y === z)) { const c = [x, y, z], f = (i) => { let s = 0; for (let j = 0; j < i; j++) s += c[j % 3]; return s; }, s = v0 - f(i0); if (lika((i) => s + f(i))) lagg(s + f(t), 'tre steg växlar'); }
  }
  if (T === 'l') { // vänder: vändningen ska ha synts, eller ligga vid skalans verkliga ändar
    const val = kand.map(([, v]) => v), vandSedd = kand.some(([i, v], x) => x > 0 && x < kand.length - 1 && Math.sign(v - val[x - 1]) * Math.sign(val[x + 1] - v) < 0);
    for (let lo = a; lo < b; lo++) for (let hi = lo + 1; hi <= b; hi++) for (let q = 0; q < 2 * (hi - lo); q++) { if (!vandSedd && !(lo === a && hi === b)) continue; const h = hi - lo, f = (i) => { const p = mod(q + i, 2 * h); return lo + (p <= h ? p : 2 * h - p); }; if (lika(f)) lagg(f(t), 'vänder'); }
    const m = new Map(kand); if (m.has(t - 1) && m.has(t - 2) && kand.filter(([i]) => i >= 2 && m.has(i - 1) && m.has(i - 2)).length >= 2 && kand.every(([i, v]) => i < 2 || !m.has(i - 1) || !m.has(i - 2) || v === m.get(i - 1) + m.get(i - 2))) lagg(m.get(t - 1) + m.get(t - 2), 'summan av de två förra');
  }
  // varannan figur hör ihop: varje halva följer jämnt steg eller upprepning
  const saker = ut.size > 0, halv = [0, 1].map((r) => kand.filter(([i]) => i % 2 === r).map(([i, v]) => [(i - r) / 2, v])), tt = (t - (t % 2)) / 2;
  const egen = (h, x) => { const u = new Set(); if (h.length < 2) return u; const [i0, v0] = h[0], ok = (f) => h.every(([i, v]) => { const z = f(i); return (T === 'c' ? mod(z, a) : z) === v; }); if (T !== 'k' && T !== 's') for (const k of T === 'c' ? [...Array(a).keys()] : [-4, -3, -2, -1, 0, 1, 2, 3, 4]) if (ok((i) => v0 + k * (i - i0))) u.add(T === 'c' ? mod(v0 + k * (x - i0), a) : v0 + k * (x - i0)); else; if (h.every(([, v]) => v === v0)) u.add(v0); if (h.length >= 3) { const m = {}; let g = true, r = 0; for (const [i, v] of h) { if (i % 2 in m) { r++; if (m[i % 2] !== v) g = false; } else m[i % 2] = v; } if (g && r && x % 2 in m) u.add(m[x % 2]); } else if (!saker && h.length === 2 && h[1][0] - h[0][0] === 1) { // pendlar den? Bara två sedda, så läsningen räknas bara när ingen regel har bekräftats
    u.add(h[mod(x - h[0][0], 2)][1]); } return u; };
  const andra = egen(halv[1 - (t % 2)], 0); if (andra.size) for (const v of egen(halv[t % 2], tt)) lagg(v, 'två serier om varandra');
  return ut;
}
const KANT = (N) => { const u = []; for (let c = 0; c < N; c++) u.push([0, c]); for (let r = 1; r < N; r++) u.push([r, N - 1]); for (let c = N - 2; c >= 0; c--) u.push([N - 1, c]); for (let r = N - 2; r > 0; r--) u.push([r, 0]); return u; };
/** Vad varje del kan bli i läge t. */
function delar(q, visade, t) {
  const per = q.delar.map((d, j) => {
    const typ = LAS[q.varld](d.k, q.val), kand = visade.map(([i, s]) => [i, s[j]]), u = forutsag(typ, kand, t);
    if (q.varld === 'brade' && d.k[0] === 'p') { // läs även rad och kolumn var för sig
      const N = q.val.N === 4 ? 4 : 3, K = KANT(N), r = forutsag(['l', 0, N - 1], kand.map(([i, v]) => [i, K[v][0]]), t), c = forutsag(['l', 0, N - 1], kand.map(([i, v]) => [i, K[v][1]]), t);
      for (const x of r.keys()) for (const y of c.keys()) { const p = K.findIndex((z) => z[0] === x && z[1] === y); if (p >= 0) (u.get(p) || u.set(p, new Set()).get(p)).add('rad och kolumn'); }
    }
    return u;
  });
  // en del kan styra en annan: samma värde, jämnt eller udda, rakt eller snett, hörn eller sida. Varje läge ska ha synts minst två gånger.
  const typ = q.delar.map((d) => LAS[q.varld](d.k, q.val)), egna = per.map((m) => [...m.keys()]), nytt = [];
  typ.forEach((A, x) => typ.forEach((B, y) => { if (x === y || B[0] !== 'k' || A[0] === 'k' || A[0] === 's') return; if (new Set(egna[x]).size === 0) return;
    const klasser = [...(A[0] === 'l' || A[1] === 8 ? [(v) => mod(v, 2)] : []), ...(A[1] === 12 ? [(v) => (v % 3 === 0 ? 1 : 0)] : [])];
    for (const f of klasser) { const m = new Map(), an = new Map(); let ok = true; for (const [, s] of visade) { const k = f(s[x]); if (m.has(k) && m.get(k) !== s[y]) ok = false; m.set(k, s[y]); an.set(k, (an.get(k) || 0) + 1); } if (!ok || m.size < 2 || new Set(m.values()).size < 2 || [...an.values()].some((n) => n < 2)) continue; for (const v of egna[x]) nytt.push([y, m.get(f(v)), 'del ' + x + ' styr']); }
    { const m = new Map(), an = new Map(); let ok = true; for (const [, s] of visade) { if (m.has(s[x]) && m.get(s[x]) !== s[y]) ok = false; m.set(s[x], s[y]); an.set(s[x], (an.get(s[x]) || 0) + 1); } if (ok && new Set(m.values()).size > 1 && [...an.values()].filter((n) => n > 1).length === an.size) for (const v of egna[x]) if (m.has(v)) nytt.push([y, m.get(v), 'värdet i del ' + x + ' styr']); } }));
  for (const [y, v, namn] of nytt) (per[y].get(v) || per[y].set(v, new Set()).get(v)).add(namn);
  return per;
}
const OP = { ihop: (a, b) => a | b, 'utan gemensamma': (a, b) => a ^ b, gemensamma: (a, b) => a & b, 'första minus andra': (a, b) => a & ~b, 'andra minus första': (a, b) => b & ~a };
/** Härnäst och saknas: index på alternativen som går att försvara, och delarnas möjliga värden. */
function los(q) {
  if (q.op) { const [a, b, c, d, e] = q.mang, s = new Set(Object.values(OP).filter((f) => f(a, b) === c).map((f) => f(d, e))); return { ratt: q.alt.map((x, i) => s.has(x[0]) ? i : -1).filter((i) => i >= 0), per: [s] }; }
  const per = delar(q, q.visade, q.lucka); return { ratt: q.alt ? q.alt.map((s, i) => s.every((v, j) => per[j].has(v)) ? i : -1).filter((i) => i >= 0) : null, per };
}
/** Bryter en serie: vilka figurer kan tas bort så att resten följer regler som också säger emot den borttagna? */
function losBryter(q) {
  const ut = []; for (let j = 0; j < q.rad.length; j++) { const vis = q.rad.map((s, i) => [i, s]).filter(([i]) => i !== j), per = delar(q, vis, j); if (per.every((m) => m.size > 0)) ut.push([j, q.rad[j].map((v, d) => per[d].has(v) ? -1 : d).filter((d) => d >= 0)]); } return ut;
}
/** Bryter en gemensam egenskap: alla enkla egenskaper prövas. Svaret är de figurer som är ensamma om att sakna en. */
function losKlass(q) {
  const typ = q.varld === 'streck' ? [['m']] : q.delar.map((d) => LAS[q.varld](d.k, q.val)), R = q.rad, ut = new Map(), prova = (namn, f) => { const v = R.map(f), c = new Map(); v.forEach((x) => c.set(x, (c.get(x) || 0) + 1)); if (c.size === 2) for (const [x, n] of c) if (n === 1) { const i = v.indexOf(x); (ut.get(i) || ut.set(i, []).get(i)).push(namn); } };
  if (q.varld === 'streck') {
    const an = (m) => m.toString(2).replace(/0/g, '').length, RAT = 4095, DIA = 61440; prova('antal streck', (s) => an(s[0])); prova('raka', (s) => an(s[0] & RAT)); prova('sneda', (s) => an(s[0] & DIA)); prova('har sneda', (s) => (s[0] & DIA) > 0); for (let b = 0; b < 16; b++) prova('streck ' + b, (s) => (s[0] >> b) & 1);
    const L = require('./motor.cjs').STR, sam = (m) => { const l = L.filter((_, i) => (m >> i) & 1); const g = [new Set([l[0].slice(0, 2).join()])]; let an = 1; const kvar = l.slice(); while (kvar.length) { const i = kvar.findIndex((x) => g[0].has(x[0] + ',' + x[1]) || g[0].has(x[2] + ',' + x[3])); if (i < 0) { an++; break; } const x = kvar.splice(i, 1)[0]; g[0].add(x[0] + ',' + x[1]).add(x[2] + ',' + x[3]); } return an; }; prova('hänger ihop', (s) => sam(s[0]));
    const ut2 = (m) => { const c = {}; L.forEach((l, i) => { if ((m >> i) & 1) for (const p of [l[0] + ',' + l[1], l[2] + ',' + l[3]]) c[p] = (c[p] || 0) + 1; }); return Object.values(c).filter((x) => x === 1).length; }; prova('lösa ändar', (s) => ut2(s[0]));
    return ut;
  }
  typ.forEach((t, i) => { prova('värde ' + i, (s) => s[i]); if (t[0] === 'l') prova('jämnt ' + i, (s) => s[i] % 2); if (t[0] === 'c' && t[1] === 8) prova('rakt eller snett ' + i, (s) => s[i] % 2); if (t[0] === 'c' && q.varld === 'brade') prova('hörn ' + i, (s) => s[i] % (q.val.N === 4 ? 3 : 2) === 0);
    const n = new Set(R.map((s) => s[i])); for (const v of n) prova('är ' + v + ' ' + i, (s) => s[i] === v); if (t[0] === 'l') for (const v of n) prova('minst ' + v + ' ' + i, (s) => s[i] >= v); });
  for (let i = 0; i < typ.length; i++) for (let j = i + 1; j < typ.length; j++) { const A = typ[i], B = typ[j];
    if (A[0] === 'c' && B[0] === 'c') { prova(`avstånd ${i} ${j}`, (s) => mod(s[j] - s[i], A[1])); prova(`avstånd utan håll ${i} ${j}`, (s) => Math.min(mod(s[j] - s[i], A[1]), mod(s[i] - s[j], A[1]))); prova(`summa runt ${i} ${j}`, (s) => mod(s[j] + s[i], A[1])); }
    if (A[0] === 's' || B[0] === 's') continue;
    if (A[0] === 'l' && B[0] === 'l') { prova(`skillnad ${i} ${j}`, (s) => s[j] - s[i]); prova(`skillnad utan tecken ${i} ${j}`, (s) => Math.abs(s[j] - s[i])); prova(`summa ${i} ${j}`, (s) => s[j] + s[i]); prova(`störst ${i} ${j}`, (s) => Math.sign(s[j] - s[i])); prova(`dubbelt ${i} ${j}`, (s) => 2 * s[j] - s[i]); prova(`jämn summa ${i} ${j}`, (s) => (s[j] + s[i]) % 2); }
    else for (const [x, y] of [[i, j], [j, i]]) { // delen x bestämmer delen y: åtta stämmer med samma tabell
      for (let u = 0; u < R.length; u++) { const rest = R.filter((_, z) => z !== u), m = new Map(); let ok = true; for (const s of rest) { if (m.has(s[x]) && m.get(s[x]) !== s[y]) { ok = false; break; } m.set(s[x], s[y]); } if (ok && m.size < 5 && rest.length > m.size + 2 && new Set(m.values()).size > 1 && m.has(R[u][x]) && m.get(R[u][x]) !== R[u][y]) (ut.get(u) || ut.set(u, []).get(u)).push(`${x} bestämmer ${y}`); } } }
  if (q.varld === 'staplar') { prova('summa alla', (s) => s[0] + s[1] + s[2]); prova('mitten är summan', (s) => s[1] === s[0] + s[2]); prova('vänster är summan', (s) => s[0] === s[1] + s[2]); prova('höger är summan', (s) => s[2] === s[1] + s[0]); prova('mitten högst', (s) => s[1] > Math.max(s[0], s[2])); prova('vänster högst', (s) => s[0] > Math.max(s[1], s[2])); prova('höger högst', (s) => s[2] > Math.max(s[0], s[1])); prova('olika höga', (s) => new Set(s.slice(0, 3)).size); prova('stiger', (s) => s[0] < s[1] && s[1] < s[2]); if (typ.length > 3) prova('svart är högst', (s) => s[s[3]] === Math.max(s[0], s[1], s[2])); }
  if (q.varld === 'lager') prova('samma form', (s) => q.val.yf[s[q.delar.findIndex((d) => d.k === 'y')]] === q.val.inf[s[q.delar.findIndex((d) => d.k === 'i')]]);
  if (q.varld === 'fyra') { const I = (k) => q.delar.findIndex((d) => d.k === k), sv = (s) => q.val.former[mod(s[I('x')] - s[I('r')], 4)]; prova('svart form', sv); if (I('m') >= 0) prova('mitten som svart', (s) => q.val.mitt[s[I('m')]] === sv(s)); }
  // de nya figurerna: samband som syns men inte täcks av de allmänna
  const I = (k) => q.delar.findIndex((d) => d.k === k);
  typ.forEach((A, x) => typ.forEach((B, y) => { if (x === y || B[0] !== 'k' || !(A[0] === 'l' || A[1] === 8)) return; for (const v of new Set(R.map((s) => s[y]))) prova(`jämnt ${x} styr ${v} i ${y}`, (s) => (s[x] % 2 === 0) === (s[y] === v)); }));
  if (q.varld === 'reglage') { prova('mellersta mitt emellan', (s) => 2 * s[1] === s[0] + s[2]); prova('översta mitt emellan', (s) => 2 * s[0] === s[1] + s[2]); prova('nedersta mitt emellan', (s) => 2 * s[2] === s[1] + s[0]); prova('alla i rad', (s) => new Set(s).size); prova('summan', (s) => s[0] + s[1] + s[2]); prova('lika steg', (s) => (s[1] - s[0]) - (s[2] - s[1])); }
  if (q.varld === 'torn') { prova('skivan i mitten', (s) => 2 * s[I('x')] === s[I('n')] + 1); prova('svart överst', (s) => s[I('n')] === s[I('x')]); prova('svart underst', (s) => s[I('x')] === 1); }
  if (q.varld === 'sicksack') { const lika = (s) => q.val.af[s[I('a')]] === q.val.bf[s[I('b')]]; prova('lika ändar', lika); prova('jämnt ger lika ändar', (s) => lika(s) === (s[I('n')] % 2 === 0)); for (const f of q.val.af) { prova('har ' + f, (s) => q.val.af[s[I('a')]] === f || q.val.bf[s[I('b')]] === f); } }
  if (q.varld === 'trio') { const N = q.val.former.length, o = (s) => ORD[N][s[I('o')]], x = (s) => s[I('x')]; prova('svart form', (s) => o(s)[x(s)]); prova('till höger om svart', (s) => o(s)[x(s) + 1] ?? '-'); prova('till vänster om svart', (s) => o(s)[x(s) - 1] ?? '-'); for (let f = 0; f < N; f++) { prova('plats för form ' + f, (s) => o(s).indexOf(f)); prova('form ' + f + ' ytterst', (s) => [0, N - 1].includes(o(s).indexOf(f))); prova('svart bredvid form ' + f, (s) => Math.abs(o(s).indexOf(f) - x(s)) === 1); prova('svart avstånd form ' + f, (s) => o(s).indexOf(f) - x(s)); for (let h = f + 1; h < N; h++) { prova('form ' + f + ' före ' + h, (s) => o(s).indexOf(f) < o(s).indexOf(h)); prova(`form ${f} och ${h} bredvid varandra`, (s) => Math.abs(o(s).indexOf(f) - o(s).indexOf(h)) === 1); } } prova('svart ytterst', (s) => x(s) === 0 || x(s) === N - 1); }
  if (q.varld === 'kvist') { prova('dubbelt', (s) => s[I('v')] === 2 * s[I('h')] || s[I('h')] === 2 * s[I('v')]); prova('flest åt vänster', (s) => s[I('v')] > s[I('h')]); }
  return ut;
}
module.exports = { forutsag, los, losBryter, losKlass, LAS };
