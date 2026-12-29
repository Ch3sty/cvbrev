// K16, V2 och V18: texten i serverns HTML efter övningskortet.
//
//   node scripts/ovningskort/text.mjs --bas http://localhost:8300 [--sidor matrigma-test,shl-test] [--ut fil.json]
//
// Hämtar /artiklar/<slug> från basadressen (en sida i taget, med paus) och
// tar bort script, style, noscript, template, [hidden] och allt under
// aria-hidden="true". Sedan per sida:
//
//   Meningar (V2)   varje mening i MDX (brödtext, lösningar, kortens fråga,
//                   talserie och påstående) ska stå ordagrant lika många gånger
//                   som i MDX. Saknas den är det en avvikelse. Står den fler
//                   gånger och extra förekomsten ligger i ett kort är det en
//                   avvikelse (kortet har dubblerat texten); annars en varning
//                   (sidan upprepade meningen redan före kortet, till exempel i
//                   hjälten). Rubriker prövas inte här, de prövas av SEO-diffen.
//   Alternativ (V2) varje alternativtext i <Ovning alternativ="..."> står som
//                   knapptext i kortet, i samma ordning, utanför aria-hidden.
//   Talserien (V3)  serie="4, 9, 14, 19, ?" står ordagrant med kommatecken.
//   Fraskvoten (V18) kortens fraser räknas i korten och jämförs med sidans
//                   huvudord i hela texten. Kvoten får inte vara över 1.
//   Övrigt          summary-texterna, "Lös först, öppna sedan.", rubriker i
//                   korten och domplatsen (ska vara tom), skrivs ut.
//
// Slutkod 1 om någon avvikelse finns.
import fs from 'node:fs'
import { JSDOM } from 'jsdom'
import { SIDOR, HUVUDORD, lasMdx, attribut } from './gemensamt.mjs'

const arg = (n) => {
  const i = process.argv.indexOf(`--${n}`)
  return i > 0 ? process.argv[i + 1] : undefined
}
const BAS = (arg('bas') ?? '').replace(/\/$/, '')
if (!BAS) {
  console.error('Ange --bas, till exempel --bas http://localhost:8300')
  process.exit(2)
}
const VALDA = arg('sidor') ? arg('sidor').split(',').map((s) => s.trim()) : SIDOR
const PAUS = Number(arg('paus') ?? 400)

/** Samma normalisering på båda sidor: blanksteg, citattecken, ellips, mjukt bindestreck. */
const norm = (s) =>
  s
    .replace(/\u00ad/g, '')
    .replace(/&nbsp;|&#160;|&#xa0;/gi, ' ')
    .replace(/[\u00a0\u202f\u2009]/g, ' ')
    .replace(/[\u201c\u201d\u201e\u00ab\u00bb]/g, '"')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/\u2026/g, '...')
    .replace(/\s+/g, ' ')
    .trim()

const rakna = (hay, nal) => {
  if (!nal) return 0
  let n = 0
  for (let i = hay.indexOf(nal); i >= 0; i = hay.indexOf(nal, i + nal.length)) n++
  return n
}

/** Markdown till löptext, rad för rad. Rubriker, JSX-rader och kommentarer bort. */
function mdTillText(md) {
  return md
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    // Flerradiga JSX-taggar (Fordelning): bara attributen som komponenten ritar som synlig text blir löptext.
    .replace(/^<([A-Z][A-Za-z]*)\s*\n([\s\S]*?)^\/>\s*$/gm, (_, _namn, attr) =>
      [...attr.matchAll(/\b(mening|metod|text)="([^"]*)"/g)].map((m) => `\n\n${m[2]}\n\n`).join('')
    )
    .split('\n')
    .filter((r) => !/^\s*#{1,6}\s/.test(r))
    .filter((r) => !/^\s*<\/?[A-Za-z][^\n]*>\s*$/.test(r))
    .map((r) =>
      r
        .replace(/^\s*>\s?/, '')
        .replace(/^\s*(?:[-*+]|\d+\.)\s+/, '')
        .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
        .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
        .replace(/`([^`]*)`/g, '$1')
        .replace(/\*\*([^*]+)\*\*/g, '$1')
        .replace(/(^|[^*\w])\*([^*\n]+)\*(?!\*)/g, '$1$2')
        .replace(/(^|\W)_([^_\n]+)_(?=\W|$)/g, '$1$2')
        .replace(/<[^>]+>/g, '')
    )
    .join('\n')
}

/** Meningar ur ett stycke text. */
function meningar(text) {
  const ut = []
  for (const stycke of text.split(/\n\s*\n/)) {
    const s = norm(stycke)
    if (!s) continue
    for (const m of s.split(/(?<=[.!?:])\s+(?=[A-ZÅÄÖ0-9"])/)) {
      const t = m.trim()
      if (t.split(' ').length >= 2) ut.push(t)
    }
  }
  return ut
}

/** MDX-sidans meningar, med flagga för de som hör till ett kort, och kortens alternativ. */
function mdxDelar(slug) {
  const mdx = lasMdx(slug)
  const kort = []
  const iKort = []
  const utanKort = mdx.replace(/<Ovning ([^>]*)>\n\n([\s\S]*?)<\/Ovning>/g, (_, a, kropp) => {
    const at = attribut(a)
    kort.push(at)
    const delar = [at.fraga, at.serie, at.pastaende ? `Påstående: ${at.pastaende}` : undefined, mdTillText(kropp)].filter(Boolean)
    iKort.push(...meningar(delar.join('\n\n')))
    return '\n\n'
  })
  return { kort, iKort, utanforKort: meningar(mdTillText(utanKort)) }
}

function stada(rot) {
  rot.querySelectorAll('script, style, noscript, template, [hidden], [aria-hidden="true"]').forEach((n) => n.remove())
  return rot
}

const FRASER = [
  ['Vilken figur passar i den tomma rutan?', /Vilken figur passar i den tomma rutan\?/g],
  ['Uppgift N av M', /Uppgift \d+ av \d+/g],
  ['Regeln', /\bRegeln\b/g],
  ['Påstående', /\bPåstående\b/g],
  ['Dölj lösning', /Dölj lösning/g],
  ['bron', /Gör \S+ nya på tid i provet ovanför/g],
  ['Lätt/Medel/Svår', /\b(?:Lätt|Medel|Svår)\b/g],
]

const vanta = (ms) => new Promise((r) => setTimeout(r, ms))
let totalt = 0
const rapport = {}

for (const slug of VALDA) {
  const url = `${BAS}/artiklar/${slug}`
  const svar = await fetch(url, { headers: { 'user-agent': 'ovningskort-textkontroll' } })
  if (!svar.ok) {
    console.log(`\n${slug}: HTTP ${svar.status}, hoppar över`)
    totalt++
    continue
  }
  const html = await svar.text()
  const doc = new JSDOM(html).window.document
  const huvud = doc.querySelector('main') ?? doc.body
  const avv = []
  const varn = []

  // Rå kontroller före städning.
  const summary = [...huvud.querySelectorAll('summary')].map((s) => norm(s.textContent))
  const rubrikerIKort = huvud.querySelectorAll('.ov h1, .ov h2, .ov h3, .ov h4, .ov h5, .ov h6').length
  const domText = [...huvud.querySelectorAll('.ov-dom')].map((d) => norm(d.textContent)).filter(Boolean)
  if (rubrikerIKort) avv.push(`${rubrikerIKort} rubriker inne i korten (V10)`)
  if (domText.length) avv.push(`domplatsen har text i serverns HTML (V4): ${domText[0]}`)
  const felSummary = summary.filter((s) => s !== 'Visa lösning' && s !== 'Visa förklaringen')
  if (summary.some((s) => s === 'Dölj lösning')) avv.push('"Dölj lösning" står i serverns HTML (V6)')

  stada(huvud)
  const text = norm(huvud.textContent)
  const kortNoder = [...huvud.querySelectorAll('figure.ov')]
  const kortText = norm(kortNoder.map((k) => k.textContent).join(' \n '))
  const { kort, iKort, utanforKort } = mdxDelar(slug)

  // Meningarna (V2).
  const forvantat = new Map()
  const forvantatKort = new Map()
  for (const m of utanforKort) forvantat.set(m, (forvantat.get(m) ?? 0) + 1)
  for (const m of iKort) {
    forvantat.set(m, (forvantat.get(m) ?? 0) + 1)
    forvantatKort.set(m, (forvantatKort.get(m) ?? 0) + 1)
  }
  let saknas = 0
  for (const [m, n] of forvantat) {
    const hittat = rakna(text, m)
    if (hittat < n) {
      saknas++
      avv.push(`mening saknas (${hittat} av ${n}): ${m.slice(0, 110)}`)
    } else if (hittat > n) {
      const iKortHittat = rakna(kortText, m)
      if (iKortHittat > (forvantatKort.get(m) ?? 0)) avv.push(`mening dubblerad i kort (${hittat} mot ${n}): ${m.slice(0, 110)}`)
      else varn.push(`mening ${hittat} gånger mot ${n} i MDX, utanför korten: ${m.slice(0, 90)}`)
    }
  }

  // Alternativen och talserien (V2, V3).
  for (const a of kort) {
    const nod = huvud.ownerDocument.querySelector(`figure.ov[data-ovning="${a.id}"]`)
    if (!nod) {
      avv.push(`kortet ${a.id} finns inte i HTML`)
      continue
    }
    if (a.alternativ) {
      const lista = a.alternativ.split('|').map((x) => norm(x))
      const knappar = [...nod.querySelectorAll('button[data-ov-alt] .ov-text')].map((b) => norm(b.textContent))
      if (JSON.stringify(lista) !== JSON.stringify(knappar)) avv.push(`${a.id}: alternativen ${JSON.stringify(knappar)} mot MDX ${JSON.stringify(lista)}`)
    }
    if (a.serie && !text.includes(norm(a.serie))) avv.push(`${a.id}: talserien "${a.serie}" saknas med kommatecken (V3)`)
  }

  // Fraskvoten (V18).
  const huvudord = HUVUDORD[slug]
  const huvudN = huvudord ? (text.toLowerCase().match(new RegExp(huvudord, 'g')) ?? []).length : 0
  const fraser = Object.fromEntries(FRASER.map(([namn, re]) => [namn, (kortText.match(re) ?? []).length]))
  const storst = Math.max(0, ...Object.values(fraser))
  const kvot = huvudN ? storst / huvudN : storst ? Infinity : 0
  if (kvot > 1) avv.push(`fraskvoten ${kvot.toFixed(2)} (största kortfras ${storst} mot "${huvudord}" ${huvudN}) (V18)`)

  const losForst = rakna(text, 'Lös först, öppna sedan')
  rapport[slug] = { kort: kortNoder.length, meningar: forvantat.size, saknas, avvikelser: avv, varningar: varn, summary: summary.length, fraser, huvudord, huvudN, kvot, losForst }
  totalt += avv.length

  console.log(`\n${slug}: ${kortNoder.length} kort, ${forvantat.size} meningar prövade, ${avv.length} avvikelser, ${varn.length} varningar`)
  console.log(`  summary: ${summary.length} st${felSummary.length ? `, andra texter: ${[...new Set(felSummary)].join(' | ')}` : ', alla "Visa lösning"'}; "Lös först, öppna sedan": ${losForst}`)
  console.log(`  fraser i korten: ${Object.entries(fraser).filter(([, n]) => n).map(([k, n]) => `${k} ${n}`).join(', ') || 'inga'}; "${huvudord}" ${huvudN} gånger; kvot ${Number.isFinite(kvot) ? kvot.toFixed(2) : kvot}`)
  for (const a of avv) console.log(`  AVVIKELSE ${a}`)
  for (const v of varn) console.log(`  varning ${v}`)
  await vanta(PAUS)
}

if (arg('ut')) fs.writeFileSync(arg('ut'), JSON.stringify(rapport, null, 2))
console.log(`\nText: ${VALDA.length} sidor, ${totalt} avvikelser.`)
process.exit(totalt ? 1 : 0)
