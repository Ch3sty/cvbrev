// Skriver bankfilerna till src. Körs efter kontroll.cjs och vägrar om den har fel. Id:t följer resten av spatial förmåga: sp-<nivå>-<form>-<sort>-<nr>.
const fs = require('fs'), path = require('path')
const R = JSON.parse(fs.readFileSync('rapport.json')), ut = path.join(__dirname, '../../src/lib/spatialV1/kropp8')
let n = 0
for (const niva of ['grund', 'avancerad', 'expert']) {
  const b = JSON.parse(fs.readFileSync(`ny-${niva}.json`)).map(({ id, niva: _, ...q }) => ({ id: id.replace(/^kr-(\w)-/, (_, v) => `sp-${v}-${['platt', 'ihop'].includes(q.sort) ? 'a' : 'c'}-`), ...q }))
  n += b.length
  fs.writeFileSync(path.join(ut, `bank-${niva}.json`), '[\n' + b.map((q) => JSON.stringify(q)).join(',\n') + '\n]\n')
}
if (R.fel || R.unika !== n) throw Error('kontrollen är inte ren')
console.log(n)
