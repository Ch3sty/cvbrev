// Validerare 1, övningskortet 2026-12-29: K13, V10, V4, V6, V13, Googlebot.
// Läser html-fore (live) och html-efter (localhost:8300), html-gb (Googlebot mot localhost).
// node docs/qa/ovningskort/kontroll-struktur.mjs
import fs from 'node:fs'
import path from 'node:path'
import { JSDOM } from 'jsdom'

const dir = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1'))
const SIDOR = ['matrigma-test', 'alva-labs-logiktest', 'logiktest-exempel-med-losningar', 'matrislogik-test-guide', 'logiskt-test-figurer', 'rotation-test-guide', 'aon-cut-e-test', 'cubiks-logiks-test', 'deduktivt-induktivt-test', 'logiska-tester', 'numeriskt-test-guide', 'shl-test', 'verbalt-test-guide']
const STABILA = { 'matrigma-test': ['adaptive-matrigma', 'assessio-test', 'matrigma-exempel-med-facit'], 'logiska-tester': ['logiskt-tankande', 'logiktest-vid-rekrytering', 'infor-provet'], 'aon-cut-e-test': ['adept-15'], 'deduktivt-induktivt-test': ['testet-for-lokforare'] }
const las = (d, f) => { const p = path.join(dir, d, f); return fs.existsSync(p) ? new JSDOM(fs.readFileSync(p, 'utf8')).window.document : null }
const ut = []
const say = (s) => { ut.push(s); console.log(s) }

// 1. Id-krockar på alla sidor efter, jämfört med före där före finns.
say('## Id-krockar (alla sidor, efter)')
for (const f of fs.readdirSync(path.join(dir, 'html-efter'))) {
  const d = las('html-efter', f)
  const ids = {}
  d.querySelectorAll('[id]').forEach((e) => { ids[e.id] = (ids[e.id] ?? 0) + 1 })
  const dup = Object.entries(ids).filter(([, n]) => n > 1)
  if (!dup.length) continue
  const fd = las('html-fore', f)
  const fids = {}
  fd?.querySelectorAll('[id]').forEach((e) => { fids[e.id] = (fids[e.id] ?? 0) + 1 })
  say(`${f}: ${dup.map(([k, n]) => `${k}×${n} (före ${fd ? fids[k] ?? 0 : '?'})`).join(', ')}`)
}

say('\n## Per sida (13)')
for (const s of SIDOR) {
  const f = `_artiklar_${s}.html`
  const e = las('html-efter', f), fo = las('html-fore', f), gb = las('html-gb', f)
  const r = []
  const main = e.querySelector('main') ?? e.body
  // V10: h-element i kort
  r.push(`h i .ov: ${e.querySelectorAll('.ov h1,.ov h2,.ov h3,.ov h4,.ov h5,.ov h6').length}`)
  r.push(`kort .ov: ${e.querySelectorAll('figure.ov').length}`)
  // stabila id
  for (const id of STABILA[s] ?? []) r.push(`#${id}: ${e.querySelectorAll(`[id="${id}"]`).length}`)
  // gamla id från live som saknas eller dubblas
  if (fo) {
    const fids = new Set(Array.from(fo.querySelectorAll('main [id], article [id]')).map((x) => x.id))
    const saknas = [...fids].filter((id) => e.querySelectorAll(`[id="${id}"]`).length !== 1)
    r.push(`live-id som inte finns exakt en gång efter: ${saknas.length ? saknas.join(', ') : 'inga'}`)
    const rub = (d) => Array.from(d.querySelectorAll('h2[id],h3[id]')).map((h) => h.id).join('|')
    r.push(`h2/h3-id oförändrade mot live: ${rub(fo) === rub(e) ? 'ja' : 'NEJ'}`)
  }
  // V13
  const prova = e.querySelectorAll('[id="prova"]')
  r.push(`id=prova: ${prova.length} (${Array.from(prova).map((x) => x.tagName.toLowerCase()).join(',')})`)
  const bro = Array.from(e.querySelectorAll('a.ov-bro')).map((a) => a.getAttribute('href'))
  r.push(`bro: ${bro.length} ${[...new Set(bro)].join(',')}`)
  // V4
  const domar = Array.from(e.querySelectorAll('.ov-dom'))
  r.push(`domplats: ${domar.length}, tomma ${domar.filter((d) => d.textContent.trim() === '').length}`)
  const los = (d) => (d?.documentElement.outerHTML.match(/Lös först, öppna sedan/g) ?? []).length
  r.push(`"Lös först, öppna sedan": före ${fo ? los(fo) : '?'}, efter ${los(e)}`)
  // V6
  const sum = (d) => Array.from(d.querySelectorAll('main summary, article summary')).map((x) => x.textContent.trim())
  const se = sum(e), sf = fo ? sum(fo) : []
  const tally = (a) => Object.entries(a.reduce((m, t) => ((m[t] = (m[t] ?? 0) + 1), m), {})).map(([k, n]) => `${k}×${n}`).join('; ')
  r.push(`summary före: ${tally(sf)}`)
  r.push(`summary efter: ${tally(se)}`)
  const ovSum = Array.from(e.querySelectorAll('details[data-losning] > summary')).map((x) => x.textContent.trim())
  r.push(`lösningssummary ej exakt "Visa lösning": ${ovSum.filter((t) => t !== 'Visa lösning').length} av ${ovSum.length}`)
  r.push(`details före ${fo ? fo.querySelectorAll('details').length : '?'}, efter ${e.querySelectorAll('details').length}`)
  // Googlebot
  if (gb) {
    const norm = (d) => { const m = (d.querySelector('main') ?? d.body).cloneNode(true); m.querySelectorAll('script,style').forEach((x) => x.remove()); return m.outerHTML.replace(/nonce="[^"]*"/g, '').replace(/\s+/g, ' ') }
    const ok = norm(gb) === norm(e)
    r.push(`Googlebot main = vanlig main: ${ok ? 'ja' : 'NEJ'}`)
    const ovGb = gb.querySelectorAll('figure.ov').length
    const altGb = gb.querySelectorAll('figure.ov [data-ov-alt]').length
    const losGb = Array.from(gb.querySelectorAll('figure.ov details .ov-los-kropp')).filter((x) => x.textContent.trim().length > 20).length
    r.push(`Googlebot: kort ${ovGb}, alternativ ${altGb}, lösningar med text ${losGb}`)
  }
  // provrutans HTML
  if (fo) {
    const pr = (d) => { const a = d.querySelector('aside.art-prov'); if (!a) return null; const c = a.cloneNode(true); c.removeAttribute('id'); return c.outerHTML.replace(/\s+/g, ' ') }
    const a = pr(fo), b = pr(e)
    r.push(`provrutan utom id lika: ${a === null && b === null ? 'ingen provruta' : a === b ? 'ja' : 'NEJ'}`)
  }
  say(`\n### ${s}\n- ` + r.join('\n- '))
}
fs.writeFileSync(path.join(dir, 'kontroll-struktur.txt'), ut.join('\n'))
