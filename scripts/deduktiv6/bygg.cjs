// Gör bankversion 6 av det gen.cjs och valj-behallna.cjs skrev.
//   node bygg.cjs            läser kalla/, skriver src/lib/deduktivV1/bank6.json
// En fråga per rad. Formen beskrivs i src/lib/deduktivV1/d6/typer.ts.
const fs = require('fs'), path = require('path');
const S = require('./src/scener.cjs');
const LIB = path.join(__dirname, '../../src/lib/deduktivV1/');
const las = (f) => JSON.parse(fs.readFileSync(path.join(path.join(__dirname, 'kalla'), f), 'utf8'));
const NIV = ['grund', 'avancerad', 'expert'], BRADE = ['ordna', 'schema', 'placera', 'para', 'tid'];
const BAS_P = { grund: 0.68, avancerad: 0.52, expert: 0.38 }, SORT_P = { ordna: 0.04, tid: 0.04, sortera: 0.02, para: -0.02, schema: -0.05, mojligt: -0.04 };
const stor = (s) => s[0].toUpperCase() + s.slice(1);

const ut = [];
const tillFil = (q) => {
  const n = q.niva;
  const d = { ...q.data }; delete d.full;
  if (q.sort === 'ordna' || q.sort === 'mojligt') { const s = S.ORDNA.find((x) => x.id === q.scen); d.kl = s.kl; if (s.plan) d.ob = s.plan[1]; }
  if (q.sort === 'placera') d.over = stor(S.PLACERA.find((x) => x.id === q.scen).over);
  const f = { id: q.id, niva: q.niva, sort: q.sort, scen: q.scen, p: +(BAS_P[n] + (SORT_P[q.sort] || 0)).toFixed(2), intro: q.intro, villkor: q.villkor, fraga: q.fraga, hjalp: q.hjalp };
  if (q.tydning) f.tydning = q.tydning;
  if (q.slutsats) f.slutsats = q.slutsats;
  f.data = d;
  if (q.bricka) f.bricka = q.bricka;
  if (q.alternativ) { f.alternativ = q.alternativ; f.fel = q.fel.map((x) => x && { rubrik: x.monster, text: x.text, ...(x.varld ? { varld: x.varld } : {}) }); }
  f.ratt = q.ratt;
  if (BRADE.includes(q.sort)) f.formell = q.formell;
  f.steg = q.steg.map(({ nr, text, dom, celler, rader, starter, fall, prov }) => JSON.parse(JSON.stringify({ nr, text, dom, celler, rader, starter, fall, prov })));
  return f;
};
for (const n of NIV) ut.push(...las(`bank-${n}.json`).nya.map(tillFil));
fs.writeFileSync(path.join(LIB, '../artikelfigurer/deduktiv6.json'), '[\n' + las('artiklar.json').map((q) => JSON.stringify(tillFil(q))).join(',\n') + '\n]\n');

/* De behållna ur tidigare versioner: samma innehåll och facit, tydligare fråga och svar. */
const beh = las('behallna.json'), T = beh.textbyte;
const ord = (s) => s.replace(/\bPremisserna\b/g, 'Villkoren').replace(/\bpremisserna\b/g, 'villkoren').replace(/\bpremissen\b/g, 'villkoret').replace(/\bPremiss\b/g, 'Villkor').replace(/\bpremiss\b/g, 'villkor').replace(/\bpremisser\b/g, 'villkor');
for (const n of NIV) {
  const bank = Object.values(JSON.parse(fs.readFileSync(LIB + `bank${stor(n)}.json`, 'utf8')));
  for (const id of beh[n].behallna) {
    const q = bank.find((x) => x.id === id), fraga = T.fraga[q.fraga] || q.fraga, vilka = /lögnare\?$/.test(fraga);
    if (!T.hjalp[fraga]) throw new Error(`${id}: ingen hjälprad till ”${fraga}”`);
    const svar = (o) => T.svar[o] || (vilka && /^\p{Lu}\p{Ll}+$/u.test(o) ? `Bara ${o}` : o);
    ut.push({
      id: id.replace('dd-', 'd6-').replace(/-d(\d)-/, '-b$1-'), niva: n, sort: 'behallen', familj: q.family, ersatter: id, p: { grund: 0.7, avancerad: 0.54, expert: 0.4 }[n],
      intro: q.intro || 'Utgå bara från villkoren.', villkor: q.villkor.map(ord), fraga, hjalp: T.hjalp[fraga], data: { form: 'text' },
      alternativ: q.options.map(svar), fel: q.misstag.map((m, i) => (i === q.correctAnswer ? null : { rubrik: '', text: ord(m) })), ratt: q.correctAnswer,
      steg: q.losning.steg.map((s) => ({ nr: s.markor.filter((m) => typeof m === 'number'), text: ord([...s.villkor, s.foljd].join(' ')) })),
    });
  }
}
fs.writeFileSync(LIB + 'bank6.json', '[\n' + ut.map((q) => JSON.stringify(q)).join(',\n') + '\n]\n');
console.log(ut.length, 'frågor', NIV.map((n) => `${n} ${ut.filter((q) => q.niva === n).length}`).join(', '));
if (new Set(ut.map((q) => q.id)).size !== ut.length) throw new Error('dubbla id');
if (/[—–]|premiss (en|er|\d)/i.test(JSON.stringify(ut))) console.log('VARNING: tankstreck eller premiss', JSON.stringify(ut).match(/.{40}([—–]|premiss).{20}/i)[0]);
