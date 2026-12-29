// K15 och V14: facit i övningskorten och lösningarna på de 13 sidorna.
//
//   node scripts/ovningskort/facit.mjs
//
// För varje uppgift med lösning (Ovning, VisaLosning, rå <details> och
// UttagenUppgift) jämförs tre saker:
//   1. bokstaven i datan: correctAnswer i JSON för figur-, spatial-, tal- och
//      orduppgifter, MDX-attributet ratt för textuppgifterna (datan där),
//   2. bokstaven i lösningens rad "Rätt svar: X" (eller "Svar: X"),
//   3. alternativens ordning: står det "Rätt svar: B, 25 %" ska alternativ B
//      vara 25 %, i kortets alternativ eller i den statiska listan (- B. ...).
// Avvikelser skrivs ut. Slutkod 1 om någon finns.
import { SIDOR, lasMdx, attribut, data, BOKSTAV } from './gemensamt.mjs'

const DATA = data()
const LOSNING = /\*\*(?:Rätt svar|Svar): ([A-F])\b(?:,\s*([^*]+?))?\.?\*\*/
const forsta = (s) => (s ?? '').toLowerCase().replace(/[^a-z0-9åäöé%,\s]/g, '').trim().split(/\s+/)[0] ?? ''

/**
 * D4: uttagsdatan ur banken. Samma steg som uttagen() i
 * src/components/artiklar/MatrisUppgift.tsx: frågan ur ALLA_MATRISFRAGOR,
 * spärren mot aktuella bankversioner och den seedade ordningen
 * (mulberry32(hashString("artikel:" + id))). tsx läser TypeScript-filerna.
 */
async function uttagen(id) {
  try {
    const { require: tsRequire } = await import('tsx/cjs/api')
    const ut = async (p) => tsRequire(p, import.meta.url)
    const S = await ut('../../src/lib/logicTestV7/selectQuestions.v7.ts')
    const B = await ut('../../src/lib/logicTestV7/blanda.ts')
    const q = S.ALLA_MATRISFRAGOR.find((x) => x.id === id)
    if (!q) return { fel: 'finns inte i banken' }
    if (S.valbarI(q, S.BANK_VERSION) || S.valbarI(q, S.TRANINGSVERSION)) return { fel: 'ligger kvar i urvalet' }
    const ordning = q.options.map((_, i) => i)
    const rng = B.mulberry32(B.hashString(`artikel:${id}`))
    for (let i = ordning.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1))
      ;[ordning[i], ordning[j]] = [ordning[j], ordning[i]]
    }
    return { ratt: ordning.indexOf(q.correctAnswer), antal: q.options.length }
  } catch (e) {
    return { fel: String(e?.message ?? e).split('\n')[0] }
  }
}

let avvikelser = 0
let kontrollerade = 0
const rader = []

for (const slug of SIDOR) {
  const mdx = lasMdx(slug)
  // Block: kort, lösningar och D4, i ordning.
  const re = /<Ovning ([^>]*)>\n\n([\s\S]*?)<\/Ovning>|<VisaLosning>([\s\S]*?)<\/VisaLosning>|<details[^>]*>\s*<summary[^>]*>Visa lösning<\/summary>([\s\S]*?)<\/details>|<UttagenUppgift id="([^"]+)" \/>/g
  let forra = 0
  let nr = 0
  for (const m of mdx.matchAll(re)) {
    nr++
    const fore = mdx.slice(forra, m.index)
    forra = m.index + m[0].length
    let namn, dataRatt = null, alternativ = null, kropp = '', kalla
    if (m[1] != null) {
      const a = attribut(m[1])
      namn = `Ovning ${a.id}`
      kropp = m[2]
      const q = DATA.get(a.id)
      if (q) {
        dataRatt = q.correctAnswer
        kalla = q.fil
        if (a.ratt || a.alternativ) {
          avvikelser++
          rader.push(`  AVVIKELSE ${slug} ${namn}: figuruppgiften har både data (${q.fil}) och ratt/alternativ i MDX`)
        }
      } else {
        if (!a.ratt) {
          avvikelser++
          rader.push(`  AVVIKELSE ${slug} ${namn}: ingen data och inget ratt`)
          continue
        }
        dataRatt = a.ratt.charCodeAt(0) - 65
        alternativ = (a.alternativ ?? '').split('|').map((x) => x.trim())
        kalla = 'MDX ratt'
      }
    } else if (m[5] != null) {
      namn = `UttagenUppgift ${m[5]}`
      const u = await uttagen(m[5])
      if (!u || u.fel) {
        avvikelser++
        rader.push(`  AVVIKELSE ${slug} ${namn}: uttagsdatan gick inte att läsa (${u?.fel ?? 'saknas'})`)
        continue
      }
      // Lösningen ritas ur samma data (Rätt svar: X. regeln), så bokstaven är datans.
      kontrollerade++
      rader.push(`  ok  ${slug} ${namn}: ${BOKSTAV(u.ratt)} (uttagsdatan, lösningen ritas ur den)`)
      continue
    } else {
      kropp = m[3] ?? m[4]
      const komp = [...fore.matchAll(/<(MatrisUppgift|SpatialUppgift|TalserieUppgift|OrdUppgift) id="([^"]+)"/g)].pop()
      const lista = [...fore.matchAll(/^- ([A-F])\. (.+)$/gm)]
      if (komp && DATA.get(komp[2])) {
        const q = DATA.get(komp[2])
        namn = `VisaLosning ${komp[2]}`
        dataRatt = q.correctAnswer
        kalla = q.fil
      } else {
        namn = `VisaLosning ${nr}`
        if (lista.length) alternativ = lista.map((l) => l[2].trim())
        kalla = lista.length ? 'statisk lista' : 'ingen data'
      }
    }
    const l = kropp.match(LOSNING)
    if (!l) {
      rader.push(`  --  ${slug} ${namn}: ingen bokstav i lösningen (${kalla}), inget att jämföra`)
      continue
    }
    kontrollerade++
    const losRatt = l[1].charCodeAt(0) - 65
    const fel = []
    if (dataRatt != null && dataRatt !== losRatt) fel.push(`datan säger ${BOKSTAV(dataRatt)} (${kalla}), lösningen ${l[1]}`)
    if (alternativ) {
      if (losRatt >= alternativ.length) fel.push(`lösningens ${l[1]} finns inte bland ${alternativ.length} alternativ`)
      else if (l[2] && forsta(l[2]) !== forsta(alternativ[losRatt])) fel.push(`lösningen säger "${l[1]}, ${l[2]}" men alternativ ${l[1]} är "${alternativ[losRatt]}"`)
    }
    if (fel.length) {
      avvikelser++
      rader.push(`  AVVIKELSE ${slug} ${namn}: ${fel.join('; ')}`)
    } else {
      rader.push(`  ok  ${slug} ${namn}: ${l[1]} (${kalla}${alternativ ? `, ordningen stämmer` : ''})`)
    }
  }
}

console.log(rader.join('\n'))
console.log(`\nFacit: ${kontrollerade} uppgifter jämförda på ${SIDOR.length} sidor, ${avvikelser} avvikelser.`)
process.exit(avvikelser ? 1 : 0)
