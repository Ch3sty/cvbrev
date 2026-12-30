// Artiklarnas egna talserier (src/lib/artikelfigurer/talserier.json): raden följer
// regeln, exakt ett svar går att försvara, varje fel svar har sin text, och ingen
// av dem finns i banken. Körs av scripts/artikel-steg2-check.mjs.
const fs = require('fs'), L = require('./losare.cjs'), T = require('./motor.cjs');
const las = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const steg = (x) => x.slice(1).map((v, i) => v - x[i]);
/** 2, 6, 12, 20, 30 har stått i artikeln sedan före banken. Banken har samma steg från ett annat starttal. */
const SAMMA_STEG = new Set(['logik-u2']);
const affin = (r, x) => x.every((v, i) => !i || v === x[i - 1] * r.k + r.c);

module.exports = function artikelFel(rot = '.') {
  const fel = [], bank = las(`${rot}/src/lib/talserierV1/bank6.json`);
  const gamla = ['Grund', 'Avancerad', 'Expert'].flatMap((n) => las(`${rot}/src/lib/talserierV1/bank${n}.json`));
  const rader = new Map(gamla.map((q) => [q.visade.join(), q.id])), fyra = new Map(), stegrad = new Map();
  for (const q of bank) {
    let k = 0; const x = q.rad.map((v) => v ?? q.facit[k++]);
    rader.set(q.rad.filter((v) => v !== null).join(), q.id); stegrad.set(steg(x).join(), q.id);
    for (let i = 0; i + 4 <= x.length; i++) fyra.set(x.slice(i, i + 4).join(), q.id);
  }
  for (const q of las(`${rot}/src/lib/artikelfigurer/talserier.json`)) {
    const F = (t) => fel.push(`${q.id}: ${t}`), syns = q.rad.filter((v) => v !== null); let k = 0;
    const x = q.rad.map((v) => v ?? q.facit[k++]);
    if (q.regel.t === 'affin' ? !affin(q.regel, x) : T.rad(q.regel, x.slice(0, 2), x.length).join() !== x.join()) F(`raden följer inte regeln: ${x}`);
    if (rader.has(syns.join())) F(`raden finns i banken (${rader.get(syns.join())})`);
    if (!SAMMA_STEG.has(q.id) && stegrad.has(steg(x).join())) F(`samma steg som ${stegrad.get(steg(x).join())}`);
    for (let i = 0; i + 4 <= x.length; i++) if (fyra.has(x.slice(i, i + 4).join())) F(`fyra tal i rad finns i ${fyra.get(x.slice(i, i + 4).join())}`);
    if (q.tabell) continue;
    for (const z of L.framat(syns, q.facit.length)) if (z.tal.every(Number.isInteger) && z.tal.join() !== q.facit.join()) F(`kan också läsas som ${z.namn}: ${z.tal}`);
    if (q.alternativ) {
      if (q.alternativ.length !== 5 || new Set(q.alternativ.map(String)).size !== 5) F('inte fem olika svar');
      if (String(q.alternativ[q.ratt]) !== String(q.facit)) F('facit pekar fel');
      q.fel.forEach((t, i) => { if (!t !== (i === q.ratt)) F(`svar ${i + 1} saknar eller har fel text`); });
    }
    if (q.val && (new Set(q.val).size !== 5 || !q.facit.every((v) => q.val.includes(v)) || q.val.some((v) => q.rad.includes(v)))) F('de fem talen stämmer inte');
  }
  return fel;
};
if (require.main === module) { const f = module.exports(process.argv[2]); console.log(f.join('\n') || '0 fel'); }
