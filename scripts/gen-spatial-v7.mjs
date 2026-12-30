// scripts/gen-spatial-v7.mjs
// =============================================================================
// Bankversion 7: de platta figurerna på Avancerad och Expert. I de 80 gamla var
// alla tre fel svaren samma spegelbild, så rätt svar var figuren som skilde sig
// från de andra. Här behålls figuren, vridningen och rätt svar, men de fel
// svaren blir spegelbilden, figuren med en ruta flyttad, och den flyttade
// spegelvänd. Då finns två par av spegelbilder och ingen figur sticker ut.
//   node scripts/gen-spatial-v7.mjs
// =============================================================================
import { readFileSync, writeFileSync } from 'node:fs';
import { flyttaRuta, nyckel, friForm, overlapp, slumpaFigur, sparrarA, spegla, speglingar, vrid, vridningar } from './lib/spatial/brick.mjs';
import { hashString, mulberry32 } from './lib/serie/slump.mjs';

const DIR = 'src/lib/spatialV1/';
const T = {
  spegel: 'Spegelvänd. En spegelbild går aldrig att vrida tillbaka till den första figuren.',
  flyttad: 'En ruta sitter på fel ställe. Jämför rutorna en i taget, figuren har inte bara vridits.',
  flyttad_spegel: 'En ruta sitter på fel ställe, och figuren är dessutom spegelvänd.',
};
const fig = (o) => ({ cells: o.cells, ...(o.mark ? { mark: o.mark } : {}) });
const ut = [];
for (const [niva, fil, bok] of [['avancerad', 'bankAvancerad.json', 'a'], ['expert', 'bankExpert.json', 'e']]) {
  const gamla = JSON.parse(readFileSync(DIR + fil, 'utf8')).filter((q) => q.form === 'A' && !q.referens.axlar);
  const former0 = new Set(gamla.map((q) => friForm(fig(q.referens))));
  gamla.forEach((g, nr) => {
    const id = `sp-${bok}-a-platt-${String(nr + 1).padStart(2, '0')}`;
    const rng = mulberry32(hashString(id));
    let ref = fig(g.referens);
    let facit = fig(g.options[g.correctAnswer]);
    for (let f = 0; f < 40000; f++) {
      // några få figurer går inte att variera inom kraven: då byts figuren, vridningen är kvar
      if (f >= 2000 && f % 200 === 0) {
        const ny = slumpaFigur(rng, g.n, ref.cells.length, niva === 'expert');
        if (!ny || former0.has(friForm(ny))) continue;
        ref = ny;
        facit = vrid(ny, g.vridning);
      }
      const v = flyttaRuta(rng, ref, g.n);
      if (!v) continue;
      // den flyttade figuren får inte vara symmetrisk, inte vara den första och inte dess spegelbild
      const former = [...vridningar(v), ...speglingar(v)].map(nyckel);
      const utan = { cells: v.cells };
      if (new Set([...vridningar(utan), ...speglingar(utan)].map(nyckel)).size !== 8) continue;
      if ([...vridningar(ref), ...speglingar(ref)].some((x) => former.includes(nyckel(x)))) continue;
      const p = overlapp(ref, v, { vrid: true });
      if (p < 0.8 || p > 0.95) continue;
      const g4 = () => 90 * Math.floor(rng() * 4);
      const dist = [
        ['spegel', vrid(spegla(ref, 'lodrat'), g4())],
        ['flyttad', vrid(v, g4())],
        ['flyttad_spegel', vrid(spegla(v, 'lodrat'), g4())],
      ];
      for (let i = 2; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        [dist[i], dist[j]] = [dist[j], dist[i]];
      }
      const ratt = nr % 4;
      const alla = [...dist.slice(0, ratt), ['', facit], ...dist.slice(ratt)];
      const q = {
        ...g,
        id,
        referens: { kind: 'brick', n: g.n, ...ref },
        options: alla.map(([, x]) => ({ kind: 'brick', n: g.n, ...x })),
        correctAnswer: ratt,
        typer: alla.map(([t]) => t),
        misstag: alla.map(([t]) => (t ? T[t] : '')),
        fran_version: 7,
      };
      if (sparrarA(q).length) continue;
      if (f >= 2000) console.log(id, 'ny figur');
      former0.add(friForm(ref));
      ut.push(q);
      return;
    }
    throw new Error(`${g.id}: ingen figur klarade kraven`);
  });
}
writeFileSync(DIR + 'platta.json', JSON.stringify(ut, null, 1) + '\n');
console.log(ut.length, 'uppgifter');
