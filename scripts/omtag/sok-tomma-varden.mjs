/**
 * Omtaget v3: söker i den renderade texten (body utan script och style)
 * efter "undefined", "null" och "NaN" som ord.
 *   node scripts/omtag/sok-tomma-varden.mjs http://localhost:3100 docs/qa/seo-diff/omtag-v3-omtagssidor.txt
 */
import fs from 'node:fs'
import { JSDOM } from 'jsdom'
const [bas, fil] = process.argv.slice(2)
const sidor = fs.readFileSync(fil, 'utf8').split(/\r?\n/).filter(Boolean)
let fynd = 0
for (const s of sidor) {
  const html = await (await fetch(bas + s)).text()
  const doc = new JSDOM(html).window.document
  doc.querySelectorAll('script, style, noscript, template').forEach((e) => e.remove())
  const text = (doc.body?.textContent ?? '').replace(/\s+/g, ' ')
  const attr = [...doc.querySelectorAll('[alt],[aria-label],[title]')].map((e) => [e.getAttribute('alt'), e.getAttribute('aria-label'), e.getAttribute('title')].join(' ')).join(' ')
  for (const [namn, t] of [['text', text], ['attribut', attr]]) {
    for (const m of t.matchAll(/.{0,40}\b(undefined|null|NaN)\b.{0,40}/g)) {
      fynd++
      console.log(`${s} (${namn}): ...${m[0]}...`)
    }
  }
}
console.log(`${sidor.length} sidor, ${fynd} fynd`)
process.exit(fynd ? 1 : 0)
