/**
 * Omtaget v3: matrisexemplen i c1 (matrigma-x2 till x10) och c2 (alva-x1 till
 * x3) ur skissernas SVG, ordagrant, till src/lib/artikelfigurer/omtag-exempel.json.
 * Varje uppgift kontrolleras: regeln ger exakt ett rätt alternativ (facit
 * som skissen), bankregel 1 (ingen egenskap har samma sekvens i alla rader
 * eller alla kolumner) och bankregel 2 (facit är inte lika med rutan ovanför
 * eller till vänster, inga lika rader).
 *
 *   node scripts/omtag/exempel-ur-skiss.mjs          kontrollera och skriv
 *   node scripts/omtag/exempel-ur-skiss.mjs --kolla  bara kontrollera
 */
import fs from 'node:fs'

const SKISS = 'docs/design/skiss-omtag-tester-v3-2026-12-28'
const UT = 'src/lib/artikelfigurer/omtag-exempel.json'

/* -------------------------------------------------------------- tolkning */

function svgBlock(html) {
  const ut = []
  const delar = html.split(/(<div class="(?:mgrid|alt)">)/)
  for (let i = 0; i < delar.length; i++) {
    if (delar[i] === '<div class="mgrid">' || delar[i] === '<div class="alt">') {
      const typ = delar[i].includes('mgrid') ? 'grid' : 'alt'
      // Rutorna: varje <div> med en svg, i ordning, tills nästa block.
      const svgs = []
      const kropp = delar[i + 1]
      const re = /<div[^>]*>\s*(?:<b>[A-F]<\/b>|<span[^>]*>[A-F]<\/span>)?\s*(<svg[\s\S]*?<\/svg>)|<div[^>]*>\s*<span[^>]*>\?<\/span>|<div[^>]*>\?/g
      let m
      while ((m = re.exec(kropp))) svgs.push(m[1] ?? null)
      ut.push({ typ, svgs })
    }
  }
  return ut
}

const FARG = { '#fff': 'vit', '#ffffff': 'vit', '#A8A29E': 'grå', '#1C1917': 'svart' }
const LINJER = { '12,50,88,50': 'H', '50,12,50,88': 'V', '16,16,84,84': 'D1', '84,16,16,84': 'D2' }

function tolka(svg) {
  const attr = (a, k) => (a.match(new RegExp(` ${k}="([^"]*)"`)) || [])[1]
  const el = [...svg.matchAll(/<(circle|polygon|line|rect)\b([^>]*)>/g)].map((m) => ({ t: m[1], a: m[2] }))
  const rot = Number((svg.match(/rotate\((-?\d+)/) || [])[1] ?? NaN)
  // Ram med linjer
  if (el.some((e) => e.t === 'rect' && attr(e.a, 'width') === '80')) {
    const linjer = el.filter((e) => e.t === 'line').map((e) => LINJER[[attr(e.a, 'x1'), attr(e.a, 'y1'), attr(e.a, 'x2'), attr(e.a, 'y2')].join(',')])
    if (linjer.some((l) => !l)) throw new Error('okänd linje ' + svg)
    return { linjer: [...linjer].sort().join('+') || '-' }
  }
  // Pil
  if (!Number.isNaN(rot) && el.some((e) => e.t === 'line')) {
    const spets = el.find((e) => e.t === 'polygon')
    const prickar = el.filter((e) => e.t === 'circle' && attr(e.a, 'r') === '6').length
    return { riktning: ((rot % 360) + 360) % 360, fyllning: FARG[attr(spets.a, 'fill')], ...(prickar ? { prickar } : {}) }
  }
  // Figurer
  const form = (e) => (e.t === 'circle' ? 'cirkel' : e.t === 'rect' ? 'kvadrat' : { 3: 'triangel', 4: 'romb', 5: 'femhörning', 6: 'sexhörning', 7: 'sjuhörning' }[attr(e.a, 'points').trim().split(/\s+/).length])
  const former = [...new Set(el.map(form))]
  if (former.some((x) => !x)) throw new Error('form utan namn ' + svg)
  const fyllningar = [...new Set(el.map((e) => FARG[attr(e.a, 'fill')]))]
  if (former.length !== 1 || fyllningar.length !== 1) throw new Error('blandade figurer ' + svg)
  return { form: former[0], antal: el.length, fyllning: fyllningar[0] }
}

/* ----------------------------------------------------------------- regler */

const nyckel = (o) => JSON.stringify(o)
const latin = (g, f) => {
  const alla = new Set(g.flat().map((c) => c[f]))
  if (alla.size !== 3) return false
  for (let i = 0; i < 3; i++) {
    if (new Set(g[i].map((c) => c[f])).size !== 3) return false
    if (new Set(g.map((r) => r[i][f])).size !== 3) return false
  }
  return true
}
const mangd = (s) => new Set(s === '-' ? [] : s.split('+'))
const slaIhop = (op) => (g) =>
  g.every((r) => {
    const a = mangd(r[0].linjer), b = mangd(r[1].linjer)
    const ut = op === 'union' ? new Set([...a, ...b]) : op === 'xor' ? new Set([...a, ...b].filter((x) => !(a.has(x) && b.has(x)))) : new Set([...a].filter((x) => b.has(x)))
    return [...ut].sort().join('+') === ([...mangd(r[2].linjer)].sort().join('+'))
  })

const REGLER = {
  'matrigma-x2': (g) => g.every((r, i) => r.every((c, j) => c.riktning === (g[0][0].riktning + 90 * (i + j)) % 360)),
  'matrigma-x3': (g) => latin(g, 'antal'),
  'matrigma-x4': (g) => latin(g, 'antal') && latin(g, 'form'),
  'matrigma-x5': (g) => latin(g, 'form') && latin(g, 'fyllning'),
  'matrigma-x6': (g) => latin(g, 'riktning') && latin(g, 'fyllning'),
  'matrigma-x7': (g) => g.every((r, i) => r.every((c, j) => c.antal === 1 + i + j)) && latin(g, 'fyllning') && g.flat().every((c) => c.form === 'kvadrat'),
  'matrigma-x8': slaIhop('union'),
  'matrigma-x9': slaIhop('xor'),
  'matrigma-x10': slaIhop('snitt'),
  'alva-x1': (g) => latin(g, 'form'),
  'alva-x2': (g) => latin(g, 'riktning') && latin(g, 'prickar'),
  'alva-x3': slaIhop('xor'),
}
/** Facit enligt skissen och MDX-lösningen (A = 0). */
const FACIT = { 'matrigma-x2': 1, 'matrigma-x3': 2, 'matrigma-x4': 1, 'matrigma-x5': 1, 'matrigma-x6': 4, 'matrigma-x7': 4, 'matrigma-x8': 1, 'matrigma-x9': 1, 'matrigma-x10': 0, 'alva-x1': 1, 'alva-x2': 1, 'alva-x3': 3 }

/** Bankregel 1: ingen egenskap med samma sekvens i alla rader eller alla kolumner. */
function regel1(g) {
  const fel = []
  for (const f of Object.keys(g[0][0])) {
    const rader = g.map((r) => r.map((c) => c[f]).join('|'))
    const kol = [0, 1, 2].map((j) => g.map((r) => r[j][f]).join('|'))
    const varierar = new Set(g.flat().map((c) => c[f])).size > 1
    if (varierar && new Set(rader).size === 1) fel.push(`${f}: samma i alla rader`)
    if (varierar && new Set(kol).size === 1) fel.push(`${f}: samma i alla kolumner`)
  }
  return fel
}
/** Bankregel 2: facit inte lika med rutan ovanför eller till vänster, inga lika rader. */
function regel2(g) {
  const fel = []
  const f = nyckel(g[2][2])
  if (f === nyckel(g[1][2])) fel.push('facit = rutan ovanför')
  if (f === nyckel(g[2][1])) fel.push('facit = rutan till vänster')
  const rader = g.map((r) => r.map(nyckel).join('|'))
  if (new Set(rader).size < 3) fel.push('två lika rader')
  return fel
}

/* -------------------------------------------------------------- beskrivning */

function ord(c) {
  if (c.linjer !== undefined) {
    const n = { H: 'vågrät', V: 'lodrät', D1: 'diagonal från övre vänstra hörnet', D2: 'diagonal från övre högra hörnet' }
    return c.linjer === '-' ? 'tom ruta' : 'ruta med ' + [...mangd(c.linjer)].map((x) => n[x] + (x.startsWith('D') ? '' : ' linje')).join(' och ')
  }
  if (c.riktning !== undefined) {
    const r = { 0: 'uppåt', 45: 'snett uppåt höger', 90: 'åt höger', 135: 'snett nedåt höger', 180: 'nedåt', 225: 'snett nedåt vänster', 270: 'åt vänster', 315: 'snett uppåt vänster' }[c.riktning]
    return `pil ${r} med ${c.fyllning} spets` + (c.prickar ? `, ${c.prickar} ${c.prickar === 1 ? 'prick' : 'prickar'}` : '')
  }
  const tal = ['', 'en', 'två', 'tre', 'fyra', 'fem', 'sex'][c.antal]
  const plural = { cirkel: 'cirklar', kvadrat: 'kvadrater', triangel: 'trianglar', romb: 'romber', femhörning: 'femhörningar', sexhörning: 'sexhörningar', sjuhörning: 'sjuhörningar' }
  const fyll = { vit: 'ofylld', grå: 'grå', svart: 'svart' }[c.fyllning]
  if (c.antal === 1) return `${fyll === 'ofylld' ? 'en ofylld' : 'en ' + fyll} ${c.form}`
  return `${tal} ${fyll === 'ofylld' ? 'ofyllda' : fyll === 'svart' ? 'svarta' : 'grå'} ${plural[c.form]}`
}
function beskrivning(g, alt) {
  const rad = (r, i) => `Rad ${['ett', 'två', 'tre'][i]}: ${r.map((c) => (c ? ord(c) : 'den tomma rutan')).join('; ')}.`
  return `Matris med tre rader och tre kolumner, den nedre högra rutan är tom. ${g.map(rad).join(' ')} ${alt.map((c, i) => `${'ABCDEF'[i]}: ${ord(c)}.`).join(' ')}`.replace(' A:', ' Alternativ A:')
}

/* ------------------------------------------------------------------- körning */

const inre = (svg) => svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')
const uppgifter = []
const brister = []
for (const [fil, ider] of [
  ['c1-matrigma-test.html', ['matrigma-x2', 'matrigma-x3', 'matrigma-x4', 'matrigma-x5', 'matrigma-x6', 'matrigma-x7', 'matrigma-x8', 'matrigma-x9', 'matrigma-x10']],
  ['c2-alva-labs-logiktest.html', ['alva-x1', 'alva-x2', 'alva-x3']],
]) {
  const block = svgBlock(fs.readFileSync(`${SKISS}/${fil}`, 'utf8'))
  // Paren rutnät och alternativ; de sista n paren är exemplen (provrutan och exempel 1 före).
  const par = []
  for (let i = 0; i < block.length - 1; i++) if (block[i].typ === 'grid' && block[i + 1].typ === 'alt') par.push([block[i], block[i + 1]])
  const exempel = par.slice(par.length - ider.length)
  ider.forEach((id, k) => {
    const [grid, alt] = exempel[k]
    const celler = grid.svgs.slice(0, 9)
    while (celler.length < 9) celler.push(null)
    const optSvg = alt.svgs.filter(Boolean).slice(0, 6)
    if (celler.slice(0, 8).some((c) => !c) || optSvg.length !== 6) brister.push(`${id}: ${celler.filter(Boolean).length} rutor, ${optSvg.length} alternativ`)
    const g = [0, 1, 2].map((i) => celler.slice(i * 3, i * 3 + 3).map((c) => (c ? tolka(c) : null)))
    const alts = optSvg.map(tolka)
    const ratta = alts.map((a, i) => i).filter((i) => {
      const prov = g.map((r) => [...r])
      prov[2][2] = alts[i]
      return REGLER[id](prov)
    })
    if (ratta.length !== 1 || ratta[0] !== FACIT[id]) brister.push(`${id}: alternativ som stämmer med regeln ${ratta.map((i) => 'ABCDEF'[i]).join(',') || 'inget'}, facit ${'ABCDEF'[FACIT[id]]}`)
    const full = g.map((r) => [...r])
    full[2][2] = alts[FACIT[id]]
    for (const f of regel1(full)) brister.push(`${id}: bankregel 1, ${f}`)
    for (const f of regel2(full)) brister.push(`${id}: bankregel 2, ${f}`)
    uppgifter.push({
      id,
      grid: [0, 1, 2].map((i) => celler.slice(i * 3, i * 3 + 3).map((c) => (c ? inre(c) : null))),
      options: optSvg.map(inre),
      correctAnswer: FACIT[id],
      beskrivning: beskrivning(g, alts),
    })
  })
}

for (const u of uppgifter) console.log(`${u.id}: facit ${'ABCDEF'[u.correctAnswer]}, ${brister.some((b) => b.startsWith(u.id + ':')) ? 'BRIST' : 'ok'}`)
if (brister.length) {
  console.error('\nBrister:\n' + brister.join('\n'))
  process.exit(1)
}
if (!process.argv.includes('--kolla')) {
  fs.writeFileSync(UT, JSON.stringify(uppgifter, null, 1) + '\n')
  console.log(`\nSkrev ${uppgifter.length} uppgifter till ${UT}`)
}
