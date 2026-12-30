// scripts/tarningar-konvertera.mjs
// Gör om skissens frågor (docs/design/skiss-tarningar-2026-12-30/bank-*.json,
// skapade och kontrollerade av gen.cjs där) till bankversion 6:s filer
// src/lib/spatialV1/tarningar-<niva>.json. En vy skrivs "topp höger vänster"
// med riktningen sist i varje symbol, en utvikt tärning som sex "x,y,symbol".
// Kör: node scripts/tarningar-konvertera.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const NAMN = { ram: 'kvadrat', kvadrat: 'fkvadrat' }; // skissens namn till bankens
const SORT = { A: 'par', B: 'tre', C: 'fyra', D: 'nat' };
const sym = ([s, r]) => `${NAMN[s] ?? s}${r}`;
const vy = (v) => [v.t, v.r, v.l].map(sym).join(' ');

for (const niva of ['grund', 'avancerad', 'expert']) {
  const nr = {};
  const rader = JSON.parse(readFileSync(`docs/design/skiss-tarningar-2026-12-30/bank-${niva}.json`, 'utf8')).map((q) => {
    const sort = SORT[q.format];
    nr[sort] = (nr[sort] ?? 0) + 1;
    return {
      id: `sp-${niva[0]}-c-${sort}-${String(nr[sort]).padStart(2, '0')}`,
      sort,
      ...(q.ref ? { ref: vy(q.ref) } : {}),
      ...(q.nat ? { nat: q.nat.map(([x, y, s, r]) => `${x},${y},${sym([s, r])}`).join(' ') } : {}),
      v: q.v.map(vy),
      svar: q.svar,
    };
  });
  writeFileSync(`src/lib/spatialV1/tarningar-${niva}.json`, `[\n${rader.map((r) => JSON.stringify(r)).join(',\n')}\n]\n`);
  console.log(niva, rader.length, nr);
}
