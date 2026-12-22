// scripts/gen-artikel-stodartiklar-2026-12.mjs
// =============================================================================
// Matriserna till stödartiklarna 2026-12-22 (docs/rapporter/plan-stodartiklar-
// tester-2026-12-22.md): adaptiv-e1, assessio-e1 och matrigma-f1 till f10.
//
// Byggs med generatorns kedja (byggV3: spärrarna, en nära miss per regel,
// misstagstexterna). Inget rutnät får finnas i någon bank, någon kandidatfil
// eller bland artiklarnas befintliga uppgifter (facit får inte läcka).
// Skriptet skriver kandidaterna till stdout som JSON; beskrivningen för
// skärmläsare skrivs för hand innan de läggs i matriser.json.
//
// Rutnäten byggs mot de andra artikeluppgifterna: körs skriptet när de nya
// redan ligger i matriser.json räknas deras egna rutnät som upptagna, så
// jämför med --utan-egna. matrigma-f9: alternativ E (index 4) saknar
// generatorns misstagstext och står i misstagGranskas; f4 har d 2, k 5
// eftersom andra steg gav spetsen som funktion av vinkeln (oberoende).
//
//   node scripts/gen-artikel-stodartiklar-2026-12.mjs > /tmp/nya.json
// =============================================================================

import { readFileSync, readdirSync, existsSync } from 'node:fs';
import path from 'node:path';
import { byggV3, key } from './lib/matris/generera.mjs';

const RECEPT = [
  { id: 'adaptiv-e1', familj: 'overlagring', byggare: 'overlagring', p: { format: 'sektor', op: 'union', axel: 'kolumn' }, difficulty: 2, recept: 'overlagring' },
  { id: 'assessio-e1', familj: 'latin-flera', byggare: 'latinFlera', p: { format: 'stack', symboler: ['plus', 'ring', 'dot'] }, difficulty: 2, recept: 'latin-flera' },
  { id: 'matrigma-f1', familj: 'latin-antal', byggare: 'latinAntal', p: { format: 'tally', antal: [1, 2, 3], riktning: 'vertical', diag: 'olika', family: 'latin-antal' }, difficulty: 1, recept: 'latin-antal' },
  { id: 'matrigma-f2', familj: 'latin-form', byggare: 'latinForm', p: { format: 'poly-sidor', fyll: 'gray', diag: 'konstant', family: 'latin-form' }, difficulty: 1, recept: 'latin-form' },
  { id: 'matrigma-f3', familj: 'latin-form', byggare: 'latinForm', p: { format: 'stack-symbol', bas: 'circle', symboler: ['plus', 'minus', 'dot'], diag: 'olika', family: 'latin-form' }, difficulty: 1, recept: 'latin-form' },
  { id: 'matrigma-f4', familj: 'rotation-med-byte', byggare: 'radvisRotation', p: { prim: 'pil', mall: 'linjar', d: 2, k: 5, andra: [{ dim: 'spets', regel: 'schack' }], langd: 'long', spets: 'filled', family: 'rotation-med-byte' }, difficulty: 2, recept: 'M2-pil-schack' },
  { id: 'matrigma-f5', familj: 'antal-andras', byggare: 'antalEgenRiktning', p: { vaxlar: true, d: 1, riktning: 'diagonal' }, difficulty: 3, recept: 'antal-egen-riktning' },
  { id: 'matrigma-f6', familj: 'spegling', byggare: 'spegling', p: { format: 'sektor', m1: 'V', m2: 'H', axel: 'kolumn' }, difficulty: 2, recept: 'spegling' },
  { id: 'matrigma-f7', familj: 'latin-flera', byggare: 'latinFlera', p: { format: 'stack-fyll' }, difficulty: 3, recept: 'latin-flera' },
  { id: 'matrigma-f8', familj: 'overlagring', byggare: 'overlagring', p: { format: 'tile', op: 'xor', axel: 'kolumn' }, difficulty: 3, recept: 'overlagring' },
  { id: 'matrigma-f9', familj: 'rotation-med-byte', byggare: 'radvisRotation', p: { prim: 'pil', mall: 'linjar', d: 7, k: 6, andra: [{ dim: 'langd', regel: 'schack' }, { dim: 'spets', regel: 'diagonal' }], family: 'rotation-med-byte' }, difficulty: 4, recept: 'M2-pil-tre', sammansattning: { olikaFel: ['vinkel'] } },
  { id: 'matrigma-f10', familj: 'overlagring', byggare: 'overlagring', p: { format: 'sektor', op: 'diff-ab', axel: 'rad' }, difficulty: 4, recept: 'overlagring' },
];

const las = (f) => (existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : []);
const upptagna = new Set();
const V7 = 'src/lib/logicTestV7';
const filer = [
  ...readdirSync(V7).filter((f) => /^questionBank.*\.json$/.test(f)).map((f) => path.posix.join(V7, f)),
  ...readdirSync(`${V7}/kandidater`).filter((f) => f.endsWith('.json')).map((f) => path.posix.join(V7, 'kandidater', f)),
  'src/lib/artikelfigurer/matriser.json',
];
const UTAN_EGNA = process.argv.includes('--utan-egna');
const EGNA = new Set(['adaptiv-e1', 'assessio-e1', ...Array.from({ length: 10 }, (_, i) => `matrigma-f${i + 1}`)]);
for (const f of filer) for (const q of las(f)) if (q.grid && !(UTAN_EGNA && EGNA.has(q.id))) upptagna.add(key(q.grid));
console.error(`upptagna rutnät: ${upptagna.size} ur ${filer.length} filer`);

const ut = [];
for (const rc of RECEPT) {
  try {
    const q = byggV3(rc, upptagna);
    const { p_prior, fran_version, ...rest } = q;
    ut.push(rest);
    console.error(`✓ ${rc.id} (${q.family}, försök ${q.forsok}): ${q.rule}`);
  } catch (e) {
    console.error(`✗ ${e.message}`);
    process.exitCode = 1;
  }
}
process.stdout.write(JSON.stringify(ut, null, 2) + '\n');
