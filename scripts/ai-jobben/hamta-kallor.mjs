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

const ILO = 'https://webapps.ilo.org/static/english/intserv/working-papers/wp140/index.html'
const SCB = 'https://www.scb.se/contentassets/0c0089cc085a45d49c1dc83923ad933a/webb_nyckel_ssyk2012_isco-08_20160905.xlsx'
const YB = 'https://data.arbetsformedlingen.se/prognoser/yrkesbarometer.json'

async function hamta(url, typ = 'text') {
  const r = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0' } })
  if (!r.ok) throw new Error(`${url}: ${r.status}`)
  return typ === 'buf' ? Buffer.from(await r.arrayBuffer()) : typ === 'json' ? r.json() : r.text()
}
const csvCell = (v) => (/[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v))
const skrivCsv = (fil, rader) => fs.writeFileSync(path.join(UT, fil), rader.map((r) => r.map(csvCell).join(',')).join('\n') + '\n')
const avkoda = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&#160;/g, ' ').replace(/&amp;/g, '&')

// 1. ILO tabell A1
{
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
{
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
{
  const d = await hamta(YB, 'json')
  const nat = d.filter((r) => r.lan === '00').map((r) => ({
    yb_id: r.yb_id, yb_yrke: r.yb_yrke, ssyk: r.ssyk, antal_ssyk: r.antal_ssyk, del_av_ssyk: r.del_av_ssyk,
    jobbmojligheter: r.jobbmojligheter, rekryteringssituation: r.rekryteringssituation, prognos: r.prognos, omgang: r.omgang,
  }))
  const omg = [...new Set(nat.map((r) => r.omgang))]
  fs.writeFileSync(path.join(UT, 'af-yrkesbarometer-nationell.json'), JSON.stringify({ kalla: YB, hamtad: new Date().toISOString().slice(0, 10), omgang: omg, rader: nat }, null, 1))
  console.log(`Yrkesbarometern ${omg.join(', ')}: ${nat.length} YB-yrken, ${nat.filter((r) => r.jobbmojligheter).length} bedömda`)
}
