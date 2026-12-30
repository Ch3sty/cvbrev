// Fristående kontroll av bankerna. node kontroll.cjs. Använder lösaren (losare.cjs), aldrig generatorn.
const fs = require('fs'), L = require('./losare.cjs'), T = require('./motor.cjs');
const N = ['grund', 'avancerad', 'expert'], b = N.flatMap((n) => JSON.parse(fs.readFileSync(`bank-${n}.json`, 'utf8')));
const fel = [], F = (q, t) => fel.push(`${q.id}: ${t}`), ut = {}; const m = T.m;
// 1. exakt ett försvarbart svar
let lasn = 0, par = 0;
for (const q of b) {
  const syns = q.rad.filter((v) => v !== null), k = q.rad.length - syns.length;
  if (q.form === 'mitt') { const s = L.inuti(q.rad); if (s.size !== 1 || !s.has(q.facit[0])) F(q, `luckan kan vara ${[...s.keys()]}`); lasn += [...s.values()].flat().length; if (q.val.filter((v) => s.has(v)).length !== 1) F(q, 'fel antal rätta alternativ'); }
  else {
    const l = L.framat(syns, k); lasn += l.length; if (!l.length) F(q, 'ingen regel passar'); for (const z of l) if (z.tal.join() !== q.facit.join()) F(q, `kan också läsas som ${z.namn}: ${z.tal}`);
    if (k === 2) for (const x of q.val) for (const y of q.val) if (x !== y) { par++; if (l.some((z) => z.tal[0] === x && z.tal[1] === y) !== (x === q.facit[0] && y === q.facit[1])) F(q, `talparet ${x}, ${y} passar en regel`); }
    if (k === 1 && q.val.filter((v) => l.some((z) => z.tal[0] === v)).length !== 1) F(q, 'fel antal rätta alternativ');
  }
}
ut['1 Exakt ett svar'] = `${b.length} frågor, ${lasn} läsningar prövade som passar, ${par} talpar, ${fel.length} fel`; let f0 = fel.length;
// 2. alternativen
for (const q of b) {
  if (q.val.length !== 5 || new Set(q.val).size !== 5) F(q, 'inte fem olika svar'); if ([...q.val].sort((x, y) => x - y).join() !== q.val.join()) F(q, 'svaren är inte sorterade');
  if (!q.facit.every((v) => q.val.includes(v))) F(q, 'facit saknas bland svaren'); if (q.val.some((v) => q.rad.includes(v))) F(q, 'ett svar står redan i raden');
  for (const v of q.val) if (!q.facit.includes(v) && !q.fel.some((e) => e.v === v)) F(q, `${v} saknar förklaring`);
  if ([...q.rad, ...q.val].some((v) => v !== null && (!Number.isInteger(v) || Math.abs(v) > 1400))) F(q, 'tal utanför gränsen');
}
ut['2 Svaren'] = `${b.length * 5} svar, ${fel.length - f0} fel`; f0 = fel.length;
// 3. förklaringarna: varje uträkning i texterna räknas om med en egen räknare
let utr = 0; const tal = (s) => +s.replace('−', '-').replace(/[()]/g, '');
const T1 = '\\(?−?\\d+\\)?', RX = new RegExp(`(${T1}(?: [+−×÷] ${T1})+) = (−?\\d+)`, 'g');
const rakna = (s) => { const d = s.split(' ').map((x, i) => (i % 2 ? x : tal(x))); for (let i = 1; i < d.length;) if (d[i] === '×' || d[i] === '÷') d.splice(i - 1, 3, d[i] === '×' ? d[i - 1] * d[i + 1] : d[i - 1] / d[i + 1]); else i += 2; let r = d[0]; for (let i = 1; i < d.length; i += 2) r += d[i] === '+' ? d[i + 1] : -d[i + 1]; return r; };
for (const q of b) {
  const texter = [...q.steg.flat(), ...q.fel.map((e) => e.text), q.regeltext, q.annat || ''];
  for (const t of texter) { for (const x of t.replace(/(\d+)²/g, '$1 × $1').replace(/(\d+)³/g, '$1 × $1 × $1').matchAll(RX)) { utr++; if (Math.abs(rakna(x[1]) - tal(x[2])) > 1e-9) F(q, `fel uträkning: ${x[0]}`); } if (/undefined|NaN|null|[—–]|--/.test(t)) F(q, `trasig text: ${t}`); }
  if (q.steg.length !== 3) F(q, 'inte tre steg'); for (const v of q.facit) if (!q.steg[2][1].includes(`= ${m(v)}`)) F(q, 'sista steget landar inte på facit');
  for (const e of q.fel) if (e.v === q.facit[e.plats]) F(q, 'ett fel har samma värde som facit');
}
ut['3 Förklaringarna'] = `${utr} uträkningar omräknade, ${fel.length - f0} fel`; f0 = fel.length;
// 4. dubbletter: samma rad, samma steg (även upp och ner och baklänges), fyra tal i rad gemensamma
const sedda = new Map(), hela = (q) => { let k = 0; return q.rad.map((v) => v ?? q.facit[k++]); };
for (const q of b) { const x = hela(q), d = x.slice(1).map((v, i) => v - x[i]); const nyck = [d, d.map((v) => -v), [...d].reverse(), [...d].reverse().map((v) => -v)].map((a) => a.join()).sort()[0]; if (sedda.has('s' + nyck)) F(q, `samma steg som ${sedda.get('s' + nyck)}`); sedda.set('s' + nyck, q.id); for (let i = 0; i + 4 <= x.length; i++) { const w = 'w' + x.slice(i, i + 4); if (sedda.has(w) && sedda.get(w) !== q.id) F(q, `delar fyra tal i rad med ${sedda.get(w)}`); sedda.set(w, q.id); } if (sedda.has('id' + q.id)) F(q, 'samma id'); sedda.set('id' + q.id, 1); }
const G = 'C:/Users/chris/cvbrev-vikning/src/lib/'; const gamla = new Map(['Grund', 'Avancerad', 'Expert'].flatMap((n) => JSON.parse(fs.readFileSync(G + `talserierV1/bank${n}.json`, 'utf8'))).map((q) => [q.visade.join(), q.id]));
for (const q of b) { const h = gamla.get(q.rad.filter((v) => v !== null).join()); if (h && h !== q.id) F(q, `samma rad som gamla ${h}`); }
ut['4 Dubbletter'] = `${b.length} rader mot varandra och mot 515 gamla, ${fel.length - f0} fel`; f0 = fel.length;
// 4b. nästan lika: samma regel med annat starttal, eller fem steg i rad gemensamma (upp, ner och baklänges räknas som samma)
const fem = new Map(), regler = new Map(); let jmf = 0; const forst = new Set((fs.existsSync('fore691/bank-grund.json') ? N.flatMap((n) => JSON.parse(fs.readFileSync('fore691/bank-' + n + '.json', 'utf8'))) : []).map((q) => q.id)), kanda = []; // två frågor från första omgången ändras inte: de listas, men fäller inte
const N4 = (q, a, t) => (forst.has(q.id) && forst.has(a) ? kanda.push(q.id + ' och ' + a + ': ' + t) : F(q, t + ' ' + a));
for (const q of b) {
  const x = hela(q), d = x.slice(1).map((v, i) => v - x[i]), n = Math.min(5, d.length);
  for (let i = 0; i + n <= d.length; i++) { const w = d.slice(i, i + n), k = [w, w.map((v) => -v), [...w].reverse(), [...w].reverse().map((v) => -v)].map((a) => a.join()).sort()[0]; jmf++; if (fem.has(k) && fem.get(k) !== q.id) N4(q, fem.get(k), 'nästan lika, fem steg i rad gemensamma med'); fem.set(k, q.id); }
  const r = q.regel, beror = r.t === 'summa' || r.t === 'skillnad' || r.t === 'potens' || r.t === 'ganger' || (r.t === 'serier' && r.a[0] !== '+' && r.b[0] !== '+'); // där är starttalet en del av regeln
  const k = JSON.stringify(r) + (beror ? JSON.stringify(q.start) : ''); if (regler.has(k)) N4(q, regler.get(k), 'samma regel med annat starttal som'); regler.set(k, q.id);
}
ut['4b Nästan lika'] = `${jmf} följder av fem steg och ${regler.size} regler jämförda, ${fel.length - f0} fel. ${kanda.length} följder delas mellan två frågor från första omgången, se nastanLika`; f0 = fel.length;
// 5. gissa utan att räkna
const andel = (l, f) => Math.round((l.reduce((s, q) => s + f(q), 0) / l.length) * 1000) / 10;
const val1 = (pick) => (q) => { const v = pick(q); return v.includes(q.facit[0]) ? 1 / v.length : 0; }, minst = (a, g) => { const w = Math.min(...a.map(g)); return a.filter((x) => g(x) === w); };
const sista = (q) => { const g = q.rad.indexOf(null); return q.rad[g - 1]; }, steg = (q) => { const g = q.rad.indexOf(null); return q.rad[g - 1] - (q.rad[g - 2] ?? q.rad[g - 1]); };
const S1 = { 'minsta talet': (q) => [q.val[0]], 'mittersta talet': (q) => [q.val[2]], 'största talet': (q) => [q.val[4]], 'närmast talet före': (q) => minst(q.val, (v) => Math.abs(v - sista(q))), 'längst från talet före': (q) => minst(q.val, (v) => -Math.abs(v - sista(q))), 'samma steg en gång till': (q) => minst(q.val, (v) => Math.abs(v - sista(q) - steg(q))), 'mest likt de andra': (q) => minst(q.val, (v) => q.val.reduce((s, w) => s + Math.abs(v - w), 0)), 'mest udda': (q) => minst(q.val, (v) => -q.val.reduce((s, w) => s + Math.abs(v - w), 0)), 'vanligaste slutsiffran': (q) => minst(q.val, (v) => -q.val.filter((w) => Math.abs(w) % 10 === Math.abs(v) % 10).length), 'mitt emellan grannarna': (q) => { const g = q.rad.indexOf(null); return q.rad[g + 1] == null ? q.val : minst(q.val, (v) => Math.abs(v - (q.rad[g - 1] + q.rad[g + 1]) / 2)); } };
const par2 = (q) => q.val.flatMap((x) => q.val.filter((y) => y !== x).map((y) => [x, y])), minP = (q, g) => { const p = par2(q), w = Math.min(...p.map(g)); return p.filter((x) => g(x) === w); };
const val2 = (pick) => (q) => { const v = pick(q); return v.some((p) => p[0] === q.facit[0] && p[1] === q.facit[1]) ? 1 / v.length : 0; };
const S2 = { 'två grannar stigande': (q) => [0, 1, 2, 3].map((i) => [q.val[i], q.val[i + 1]]), 'de två minsta': (q) => [[q.val[0], q.val[1]]], 'de två största': (q) => [[q.val[3], q.val[4]]], 'samma steg två gånger till': (q) => minP(q, (p) => Math.abs(p[0] - sista(q) - steg(q)) + Math.abs(p[1] - sista(q) - 2 * steg(q))), 'närmast talet före': (q) => minP(q, (p) => Math.abs(p[0] - sista(q)) + Math.abs(p[1] - p[0])), 'fortsätt samma håll': (q) => par2(q).filter((p) => Math.sign(p[0] - sista(q)) === Math.sign(steg(q)) && Math.sign(p[1] - p[0]) === Math.sign(steg(q))) };
const gissa = []; for (const n of N) for (const f of ['sist', 'mitt', 'par']) { const l = b.filter((q) => q.niva === n && q.form === f), S = f === 'par' ? S2 : S1, V = f === 'par' ? val2 : val1; gissa.push({ niva: n, form: f, slump: f === 'par' ? 5 : 20, regler: Object.entries(S).filter(([k]) => k !== 'mitt emellan grannarna' || f === 'mitt').map(([k, p]) => [k, andel(l, V(p))]) }); }
{ const G1 = Math.max(...gissa.filter((g) => g.slump === 20).flatMap((g) => g.regler.map((x) => x[1]))), G2 = Math.max(...gissa.filter((g) => g.slump === 5).flatMap((g) => g.regler.map((x) => x[1]))); if (G1 > 30) fel.push(`gissning ett tal ${G1}`); if (G2 > 20) fel.push(`gissning två tal ${G2}`); ut['5 Bästa gissningen'] = `ett tal ${G1} (slump 20, gräns 30), två tal ${G2} (slump 5, gräns 20)`; }
// 6. rätt svars plats
const plats = {}; for (const q of b) { const k = q.niva + ' ' + q.form; (plats[k] ??= [0, 0, 0, 0, 0]); q.facit.forEach((v) => plats[k][q.val.indexOf(v)]++); }
for (const [k, p] of Object.entries(plats)) { const s = p.reduce((x, y) => x + y); if (Math.max(...p) / s > 0.3) fel.push(`plats ${k}: ${p}`); }
ut['6 Rätt svars plats'] = Object.entries(plats).map(([k, p]) => `${k} ${p.join('/')}`).join('; ');
// 7. nivåerna
const med = (l) => [...l].sort((x, y) => x - y)[l.length >> 1]; ut['7 Svårighetsmått, median'] = N.map((n) => `${n} ${med(b.filter((q) => q.niva === n).map((q) => q.svarighet))}`).join(', ');
// 8. upprepningar: 15 frågor per test, utan att välja bort sedda
const antal = {}; for (const q of b) { const k = `${q.niva}`; antal[k] ??= { tot: 0, form: {}, sort: {} }; antal[k].tot++; antal[k].form[q.form] = (antal[k].form[q.form] || 0) + 1; antal[k].sort[q.sort] = (antal[k].sort[q.sort] || 0) + 1; }
// 9. alla texter användaren kan möta i frågan
const texter = { fragor: ['Vilket tal ska stå i den tomma rutan?', 'Vilka två tal ska stå i de tomma rutorna?'], under: ['Talen följer en regel. Hitta regeln och räkna ut nästa tal.', 'Talen följer en regel. Samma regel gäller före och efter den tomma rutan.', 'Talen följer en regel. Välj först talet till ruta 1 och sedan talet till ruta 2.'], regler: [...new Set(b.map((q) => q.regeltext.replace(/\d+/g, 'N')))], rubriker: [...new Set(b.flatMap((q) => q.steg.map((s) => s[0])))], feltyper: [...new Set(b.flatMap((q) => q.fel.map((e) => e.text.replace(/−?\d+/g, 'N'))))] };
{ const f = 'fore691/bank-'; if (fs.existsSync(f + 'grund.json')) { const g = N.flatMap((n) => JSON.parse(fs.readFileSync(f + n + '.json', 'utf8'))), M = new Map(b.map((q) => [q.id, JSON.stringify(q)])); const o = g.filter((q) => M.get(q.id) !== JSON.stringify(q)); o.forEach((q) => F(q, 'ändrad sedan första omgången')); ut['9 Första omgången orörd'] = `${g.length} frågor jämförda tecken för tecken, ${o.length} ändrade`; } }
fs.writeFileSync('rapport.json', JSON.stringify({ kontroller: ut, gissa, plats, antal, texter, nastanLika: kanda, fel }, null, 1));
console.log(ut); for (const g of gissa) console.log(g.niva, g.form, 'slump', g.slump, '|', g.regler.map(([k, v]) => `${k} ${v}`).join(', ')); console.log(JSON.stringify(antal)); console.log('FEL', fel.length, fel.slice(0, 30)); console.log(texter.regler.join('\n')); console.log('--\n' + texter.feltyper.join('\n'));
