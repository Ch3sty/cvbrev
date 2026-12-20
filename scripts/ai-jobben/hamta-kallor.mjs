/**
 * Hämtar källorna till artikeln om AI och säkra yrken och sparar dem i data/ai-jobben/kallor/
 * i en form som bygg-exponering.mjs läser utan fler beroenden. Körs för hand:
 *   node scripts/ai-jobben/hamta-kallor.mjs
 *
 *   ilo-wp140-tabell-a1.csv        ILO Working Paper 140 (2025), bilaga 1, tabell A1: exponering per
 *                                  fyrsiffrig ISCO-08-kod (gradient, medel, standardavvikelse).
 *                                  Läses ur HTML-versionen av rapporten. CC BY 4.0.
 *   scb-nyckel-ssyk2012-isco08.csv SCB:s översättningsnyckel SSYK 2012 till ISCO-08, fliken Nyckel
 *                                  (fyrsiffernivå), version 2016-09-05. Originalfilen sparas bredvid.
 *   af-yrkesbarometer-nationell.json Arbetsförmedlingens yrkesbarometer, senaste omgången, bara de
 *                                  nationella raderna (lan = "00"). CC0.
 *   daioe-v1.1.0-ssyk2012-2025.csv DAIOE v1.1.0 (AI-Econ Lab, Örebro universitet, Zenodo), vintage 2025,
 *                                  SSYK 2012, år 2025: generativ AI (daioe_g2gen) och dess percentil
 *                                  (pctl_rank_g2gen), samma kolumn som Stockholms Handelskammare använde. CC BY 4.0.
 *
 * Ett eller flera steg i taget: node scripts/ai-jobben/hamta-kallor.mjs daioe
 * (steg: ilo, scb, yb, daioe). Utan argument körs alla.
 *
 * AF Analys 2020:5 (bilaga 1, automatiseringsgrad per SSYK-2-grupp) finns bara som tabell i en pdf
 * och ligger handavskriven i af-2020-5-bilaga1-ssyk2.csv. Den hämtas inte här; se README.md.
 *
 * Excelfilen packas upp med fflate, som finns i node_modules via andra paket.
 */
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'

const ROT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..', '..')
const UT = path.join(ROT, 'data/ai-jobben/kallor')
const require = createRequire(import.meta.url)
const { unzipSync, strFromU8 } = require('fflate')
fs.mkdirSync(UT, { recursive: true })
const VALDA = process.argv.slice(2)
const kor = (steg) => VALDA.length === 0 || VALDA.includes(steg)

const ILO = 'https://webapps.ilo.org/static/english/intserv/working-papers/wp140/index.html'
const SCB = 'https://www.scb.se/contentassets/0c0089cc085a45d49c1dc83923ad933a/webb_nyckel_ssyk2012_isco-08_20160905.xlsx'
const YB = 'https://data.arbetsformedlingen.se/prognoser/yrkesbarometer.json'
/** DAIOE v1.1.0 på Zenodo, doi 10.5281/zenodo.22551410. Data CC BY 4.0, kod MIT. */
const DAIOE = 'https://zenodo.org/api/records/22551410/files/daioe-v1.1.0-scores.zip/content'
const DAIOE_FIL = 'daioe-v1.1.0-scores/vintage-2025/daioe_ssyk2012.tsv'
const DAIOE_AR = 2025

/** Zenodo svarar 403 på en webbläsarlik user-agent utan resten av webbläsarens huvuden, därför egen agent där. */
async function hamta(url, typ = 'text', agent = 'Mozilla/5.0') {
  const r = await fetch(url, { headers: { 'user-agent': agent } })
  if (!r.ok) throw new Error(`${url}: ${r.status}`)
  return typ === 'buf' ? Buffer.from(await r.arrayBuffer()) : typ === 'json' ? r.json() : r.text()
}
const csvCell = (v) => (/[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v))
const skrivCsv = (fil, rader) => fs.writeFileSync(path.join(UT, fil), rader.map((r) => r.map(csvCell).join(',')).join('\n') + '\n')
const avkoda = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&#160;/g, ' ').replace(/&amp;/g, '&')

// 1. ILO tabell A1
if (kor('ilo')) {
  const t = await hamta(ILO)
  const i = t.indexOf('Table A1. ISCO-08 occupations by exposure gradient')
  if (i < 0) throw new Error('ILO: hittar inte tabell A1')
  const tab = t.slice(i, t.indexOf('</table>', i))
  const rader = [...tab.matchAll(/<tr[\s\S]*?<\/tr>/g)]
    .map((m) => [...m[0].matchAll(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/g)].map((c) => avkoda(c[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim())))
    .filter((r) => /^\d{4}$/.test(r[1]))
  if (rader.length < 400) throw new Error(`ILO: bara ${rader.length} rader`)
  skrivCsv('ilo-wp140-tabell-a1.csv', [['isco08', 'yrke_en', 'gradient', 'medel', 'sd'], ...rader.map((r) => [r[1], r[2], r[0], r[3], r[4]])])
  console.log(`ILO tabell A1: ${rader.length} ISCO-koder`)
}

// 2. SCB:s nyckel SSYK 2012 - ISCO-08
if (kor('scb')) {
  const buf = await hamta(SCB, 'buf')
  fs.writeFileSync(path.join(UT, 'scb-nyckel-ssyk2012-isco08-20160905.xlsx'), buf)
  const z = unzipSync(new Uint8Array(buf))
  const ss = [...strFromU8(z['xl/sharedStrings.xml']).matchAll(/<si>([\s\S]*?)<\/si>/g)].map((m) => avkoda([...m[1].matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map((x) => x[1]).join('')))
  const wb = strFromU8(z['xl/workbook.xml'])
  const blad = [...wb.matchAll(/<sheet [^>]*name="([^"]+)"/g)].map((m) => m[1])
  const nr = blad.indexOf('Nyckel') + 1
  if (!nr) throw new Error('SCB: fliken Nyckel saknas')
  const x = strFromU8(z[`xl/worksheets/sheet${nr}.xml`])
  const ut = []
  for (const r of x.matchAll(/<row[^>]*>([\s\S]*?)<\/row>/g)) {
    const cell = {}
    for (const c of r[1].matchAll(/<c r="([A-Z]+)\d+"([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
      let v = c[3] ? (c[3].match(/<v>([\s\S]*?)<\/v>/) || [])[1] : undefined
      if (v != null && /t="s"/.test(c[2])) v = ss[+v]
      cell[c[1]] = v
    }
    const s = String(cell.A ?? '').trim()
    if (!/^\d{3,4}$/.test(s)) continue
    const isco = String(cell.C ?? '').split(/[,;]\s*/).map((k) => k.trim()).filter(Boolean).map((k) => k.padStart(4, '0'))
    ut.push([s.padStart(4, '0'), isco.join(' ')])
  }
  if (ut.length !== 429) throw new Error(`SCB: väntade 429 SSYK-koder, fick ${ut.length}`)
  skrivCsv('scb-nyckel-ssyk2012-isco08.csv', [['ssyk2012', 'isco08'], ...ut])
  console.log(`SCB-nyckeln: ${ut.length} SSYK-koder`)
}

// 3. Yrkesbarometern, nationella rader
if (kor('yb')) {
  const d = await hamta(YB, 'json')
  const nat = d.filter((r) => r.lan === '00').map((r) => ({
    yb_id: r.yb_id, yb_yrke: r.yb_yrke, ssyk: r.ssyk, antal_ssyk: r.antal_ssyk, del_av_ssyk: r.del_av_ssyk,
    jobbmojligheter: r.jobbmojligheter, rekryteringssituation: r.rekryteringssituation, prognos: r.prognos, omgang: r.omgang,
  }))
  const omg = [...new Set(nat.map((r) => r.omgang))]
  fs.writeFileSync(path.join(UT, 'af-yrkesbarometer-nationell.json'), JSON.stringify({ kalla: YB, hamtad: new Date().toISOString().slice(0, 10), omgang: omg, rader: nat }, null, 1))
  console.log(`Yrkesbarometern ${omg.join(', ')}: ${nat.length} YB-yrken, ${nat.filter((r) => r.jobbmojligheter).length} bedömda`)
}

// 4. DAIOE, generativ AI per SSYK 2012, senaste året i vintage 2025
if (kor('daioe')) {
  const buf = await hamta(DAIOE, 'buf', 'node-fetch kallhamtning')
  const z = unzipSync(new Uint8Array(buf), { filter: (f) => f.name === DAIOE_FIL })
  if (!z[DAIOE_FIL]) throw new Error(`DAIOE: ${DAIOE_FIL} saknas i arkivet`)
  const [huvud, ...rader] = strFromU8(z[DAIOE_FIL]).trim().split(/\r?\n/).map((l) => l.split('\t'))
  const ix = (n) => {
    const i = huvud.indexOf(n)
    if (i < 0) throw new Error(`DAIOE: kolumnen ${n} saknas`)
    return i
  }
  const [iK, iAr, iV, iP] = [ix('ssyk2012_4'), ix('year'), ix('daioe_g2gen'), ix('pctl_rank_g2gen')]
  const ut = rader
    .filter((r) => Math.round(+r[iAr]) === DAIOE_AR && r[iV] !== '' && r[iP] !== '')
    .map((r) => [String(Math.round(+r[iK])).padStart(4, '0'), (+r[iV]).toFixed(4), (+r[iP]).toFixed(2)])
    .sort((a, b) => a[0].localeCompare(b[0]))
  if (ut.length < 400) throw new Error(`DAIOE: bara ${ut.length} SSYK-koder för ${DAIOE_AR}`)
  skrivCsv('daioe-v1.1.0-ssyk2012-2025.csv', [['ssyk2012', 'daioe_g2gen', 'pctl_rank_g2gen'], ...ut])
  console.log(`DAIOE ${DAIOE_AR}: ${ut.length} SSYK-koder`)
}
