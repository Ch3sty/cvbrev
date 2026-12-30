// scripts/gen-artikel-steg2.mjs
// =============================================================================
// Bygger artiklarnas egna uppgifter i talserier och spatial förmåga (SEO-planen
// för de nya testerna 2026-11-10, krav 3 i avsnitt 4.2): samma generatorer och
// spärrar som testernas banker, men ett eget frö, och varje uppgift kontrolleras
// mot bankerna så att ingen artikeluppgift finns i ett test. Facit i artikeln
// får aldrig vara facit i provet.
//
// Kör: node scripts/gen-artikel-steg2.mjs          (skriver filerna)
//      node scripts/gen-artikel-steg2.mjs --torr   (skriver inget)
//
// Ut: src/lib/artikelfigurer/talserier.json och spatial.json. Kontrollen körs
// igen av scripts/artikel-steg2-check.mjs.
// =============================================================================

import { readFileSync, writeFileSync } from 'node:fs';
import { FORMER, laddaFormer } from './gen-spatial.mjs';

const torr = process.argv.includes('--torr');
const FRO = 'artikel-steg2-2026-11-10';
const NIV = ['Grund', 'Avancerad', 'Expert'];

// Talserierna står för hand i talserier.json sedan bankversion 6 och prövas av
// scripts/talserier6/artiklar.cjs.

// ------------------------------------------------------------- spatial

await laddaFormer();
const spBank = NIV.flatMap((n) => JSON.parse(readFileSync(`src/lib/spatialV1/bank${n}.json`, 'utf8')));
const spNycklar = new Set(spBank.map((q) => FORMER[q.form].nyckel(q)));

/** U1 och N1: id, form, nivå, klipp. */
const SPATIAL = [
  ['sp-art-u1-vik', 'B', 'grund'],
  ['sp-art-u1-kub', 'C', 'grund'],
  ['sp-art-iprov-klipp', 'B', 'expert'],
  ['sp-art-iprov-kub', 'C', 'avancerad'],
  // Pappersvikning i I-provets riktning (form D, 2026-11-10): deltest 2 i i-prov och rotationsguiden
  ['sp-art-iprov-ihop', 'D', 'avancerad'],
  ['sp-art-u1-ihop', 'D', 'grund'],
];

function byggSpatial(id, form, niva, egna) {
  const F = FORMER[form];
  for (let i = 0; i < 20000; i++) {
    const q = F.bygg({ niva, id, fro: `${FRO}:${id}:${i}` });
    if (!q) continue;
    if (F.sparrar(q).length) continue;
    const k = F.nyckel(q);
    if (spNycklar.has(k) || egna.has(k)) continue;
    egna.add(k);
    return q;
  }
  throw new Error(`${id}: ingen uppgift`);
}

const egnaSp = new Set();
const spatial = SPATIAL.map(([id, form, niva]) => byggSpatial(id, form, niva, egnaSp));

for (const q of spatial) console.log(q.id, q.form, q.klipp ? 'klipp' : '', q.forklaring);

if (!torr) {
  writeFileSync('src/lib/artikelfigurer/spatial.json', JSON.stringify(spatial, null, 1) + '\n');
}
