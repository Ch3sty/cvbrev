// Artiklarnas egna figurserier (src/lib/artikelfigurer/figurer6.json). De visas med
// facit och får därför aldrig finnas i banken, inte ens speglade eller från ett annat startläge.
//
//   node scripts/figurserier6/artiklar.cjs          kontrollerar filen
//   node scripts/figurserier6/artiklar.cjs skriv    skriver filen på nytt ur listan nedan och kontrollerar
const fs = require('fs'), F = require('./motor.cjs'), L = require('./losare.cjs'), LIKA = require('./lika.cjs');
const las = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const FIL = 'src/lib/artikelfigurer/figurer6.json';

const d = (k, r, s, s2) => ({ k, r, s, ...(s2 === undefined ? {} : { s2 }) });
const serie = (id, varld, val, delar, ratt, alt, o = {}) => ({ id, format: 'nast', varld, val, delar, n: 6, lucka: 5, svar: 'ABCDEF'.indexOf(ratt), alt, ...o });
const LISTA = [
  // logiskt-test-figurer
  serie('figurer-u1', 'vrid', { form: 'pil' }, [d('g', ['steg', -1], 0), d('f', ['fast'], 1)], 'B', [[5, 1], [3, 1], [2, 1], [4, 1], [3, 0], [5, 0]]),
  serie('figurer-u2', 'sol', { former: ['cirkel'] }, [d('n', ['steg', 1], 3), d('f', ['fast'], 0), d('l', ['fast'], 1)], 'D', [[7, 0, 1], [8, 1, 1], [6, 0, 1], [8, 0, 1], [8, 0, 0], [7, 0, 0]]),
  serie('figurer-u3', 'brade', { N: 4, former: ['cirkel'], mitt: 'kvadrat' }, [d('p0', ['vaxa', 1, 1], 0), d('m', ['fast'], 1)], 'A', [[3, 1], [2, 1], [11, 1], [4, 1], [3, 0], [2, 0]]),
  serie('figurer-u4', 'vrid', { form: 'pil' }, [d('g', ['steg', 3], 5), d('f', ['period', [1, 0]], 1)], 'E', [[2, 0], [4, 1], [1, 0], [2, 1], [4, 0], [1, 1]]),
  serie('figurer-u5', 'tarta', { N: 8 }, [d('a', ['tva', -3, 3], 1, 4), d('m', ['fast'], 1)], 'C', [[0, 1], [3, 1], [2, 1], [2, 0], [5, 1], [0, 0]], { format: 'saknas', n: 8 }),
  { id: 'figurer-u6', format: 'saknas', varld: 'trio', val: { former: ['triangel', 'cirkel', 'kvadrat'] }, delar: [d('o', ['byte', [[0, 1], [1, 2]]], 0), d('x', ['fast'], 0)], n: 7, lucka: 3, svar: 2, alt: [[1, 0], [4, 0], [5, 0], [2, 1], [3, 0], [0, 0]] },
  { id: 'figurer-u7', format: 'ihop', varld: 'rutor', val: {}, op: 'M', delar: [{ k: 'm', r: ['ihop'] }], n: 6, lucka: 5, svar: 1, mang: [151, 26, 133, 457, 152, 321], alt: [[337], [321], [473], [136], [320], [329]] },
  // logiktest-exempel-med-losningar
  serie('logik-u4', 'tarta', { N: 8 }, [d('n', ['steg', 1], 1), d('m', ['fast'], 1)], 'A', [[6, 1], [7, 1], [5, 1], [6, 0], [4, 1], [7, 0]]),
  serie('logik-u5', 'vrid', { form: 'pil' }, [d('g', ['steg', -1], 2), d('f', ['period', [0, 1]], 0)], 'C', [[4, 1], [5, 0], [5, 1], [6, 1], [4, 0], [6, 0]]),
  serie('logik-u6', 'brade', { N: 4, former: ['cirkel'], mitt: 'kvadrat' }, [d('p0', ['vaxa', 1, 1], 5), d('m', ['period', [1, 0]], 1)], 'D', [[4, 0], [8, 1], [2, 0], [8, 0], [7, 0], [4, 1]]),
  // provbilden på /verktyg/rekryteringstester
  serie('hubb-u1', 'vrid', { form: 'flagga' }, [d('g', ['steg', 1], 7), d('f', ['period', [0, 1]], 0)], 'B', [[4, 0], [4, 1], [5, 1], [5, 0], [3, 1], [3, 0]]),
  // aon-cut-e-test
  { id: 'aon-u1', format: 'klass', varld: 'antal', val: { delat: 1, former: ['cirkel', 'kvadrat', 'triangel'] }, rel: 'halften', c: 0, delar: [{ k: 'n', r: ['fri'] }, { k: 'b', r: ['fri'] }, { k: 'o', r: ['fri'] }], n: 9, rad: [[6, 3, 0], [2, 1, 1], [4, 2, 2], [8, 4, 1], [6, 3, 2], [6, 2, 0], [2, 1, 0], [4, 2, 1], [8, 4, 0]], svar: 5 },
  // deduktivt-induktivt-test
  serie('induktiv-u1', 'sicksack', { af: ['cirkel', 'kvadrat'], bf: ['triangel'] }, [d('n', ['steg', 1], 2), d('a', ['period', [0, 1]], 0), d('b', ['fast'], 0)], 'C', [[6, 1, 0], [7, 0, 0], [7, 1, 0], [6, 0, 0], [5, 1, 0], [5, 0, 0]]),
];

/** Fel i artiklarnas uppgifter, tom lista när allt stämmer. */
function artikelFel(rot = '.') {
  const fel = [], bank = las(`${rot}/src/lib/figurserierV1/bank6.json`), lista = las(`${rot}/${FIL}`), id = JSON.stringify;
  const varlden = (q) => id([q.varld, q.val]), iBanken = new Map(bank.flatMap((q) => LIKA.nyckel(q).map((k) => [k + varlden(q), q.id])));
  for (const q of lista) {
    const S = (t) => fel.push(`${q.id}: ${t}`);
    for (const k of LIKA.nyckel(q)) if (iBanken.has(k + varlden(q))) S(`samma uppgift som ${iBanken.get(k + varlden(q))} i banken`);
    const rad = q.rad ?? (q.op ? q.mang.map((m) => [m]) : Array.from({ length: q.n }, (_, i) => F.lage(q, i)));
    for (const s of [...rad, ...(q.alt ?? [])]) if (!q.op && !F.giltig(q, s)) S(`ogiltig figur ${s}`);
    if (q.format === 'klass') {
      const u = [...L.losKlass(q).keys()];
      if (u.join() !== String(q.svar)) S(`figurer som går att försvara: ${u.map((i) => i + 1)}`);
      rad.forEach((s, i) => { if (F.REL[q.rel].test(q, s) === (i === q.svar)) S(`figur ${i + 1} följer inte sambandet som den ska`); });
      if (new Set(rad.map(id)).size !== rad.length) S('två figurer är lika');
    } else {
      const visade = q.op ? null : rad.map((s, i) => [i, s]).filter(([i]) => i !== q.lucka);
      const r = L.los({ ...q, visade }).ratt;
      if (r.join() !== String(q.svar)) S(`svar som går att försvara: ${r.map((i) => 'ABCDEF'[i])}`);
      if (id(q.alt[q.svar]) !== id(rad[q.lucka])) S('facit är inte figuren i luckan');
      if (new Set(q.alt.map(id)).size !== 6) S('två svar är lika');
      q.alt.forEach((a, i) => { if (i !== q.svar && !/[a-zåäö]{3}.*\.$/.test(F.varfor(q, q.op ? a[0] : a))) S(`${'ABCDEF'[i]} saknar skäl`); });
    }
    const text = JSON.stringify(F.forklara(q).steg);
    if (/undefined|NaN|null|[\u2013\u2014]/.test(text)) S('trasig text ' + text);
  }
  return fel;
}
module.exports = { artikelFel };

if (require.main === module) {
  if (process.argv[2] === 'skriv') fs.writeFileSync(FIL, '[\n' + LISTA.map((q) => JSON.stringify(q)).join(',\n') + '\n]\n');
  const fel = artikelFel();
  console.log(fel.length ? fel.join('\n') : `${LISTA.length} uppgifter, inga fel`);
  if (process.argv[2] === 'visa') for (const q of LISTA) { console.log('\n' + q.id, F.fraga(q)[0]); F.forklara(q).steg.forEach((s) => console.log('  ', s.rubrik, '|', s.text)); (q.alt || []).forEach((a, i) => i !== q.svar && console.log('    ', 'ABCDEF'[i], F.varfor(q, q.op ? a[0] : a))); }
  process.exitCode = fel.length ? 1 : 0;
}
