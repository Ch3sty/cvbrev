/**
 * Omtaget v3: skriver scripts/seo-baslinje/omtag-v3-2026-12-28-undantag.json
 * ur före- och efter-avtrycken. Undantag bara för planerade ändringar:
 * omtagets sidor (plan v3, avsnitt per sida), de sex 301:orna och shl-test
 * (avsnitt 4 och 5.14), länkbytena till 301-källorna (4.1 och 4.3), samt
 * de tekniska ändringarna (teknisk-seo-gemensam-2026-12-28, punkt 2 och 10).
 * Allt annat lämnas åt jämförelsen, så att oförklarade skillnader blir fel.
 *
 *   node scripts/omtag/undantag-omtag-v3.mjs docs/qa/seo-diff/omtag-v3-fore.json docs/qa/seo-diff/omtag-v3-efter.json
 */
import fs from 'node:fs'

const [foreFil, efterFil] = process.argv.slice(2)
const fore = JSON.parse(fs.readFileSync(foreFil, 'utf8'))
const efter = new Map(JSON.parse(fs.readFileSync(efterFil, 'utf8')).map((a) => [a.path, a]))
const DATUM = '2026-12-28'
const PLAN = 'docs/plan-omtag-tester-v3-2026-12-28.md'
const TEKNISK = 'docs/rapporter/teknisk-seo-gemensam-2026-12-28.md'

/** Omtagets sidor och planens avsnitt. */
const SIDOR = {
  '/artiklar/matrigma-test': '5.1, omskriven, tar emot tre 301',
  '/artiklar/logiska-tester': '5.2, omskriven, tar emot två 301',
  '/verktyg/personlighetstest': '5.3, title och H1 (ägarbeslut 4), två H3 och två FAQ-frågor som tillägg',
  '/artiklar/alva-labs-logiktest': '5.4, omskriven',
  '/artiklar/aon-cut-e-test': '5.5, omskriven, tar emot aon-personlighetstest',
  '/artiklar/i-prov': '5.6, omskriven',
  '/artiklar/arbetspsykologiska-tester': '5.7, omskriven utan prov',
  '/artiklar/deduktivt-induktivt-test': '5.8, omskriven',
  '/artiklar/rotation-test-guide': '5.9, omskriven, title och H1 enligt planen',
  '/artiklar/personlighetstest-jobb-guide': '5.10, omskriven och kortad, Big Five ut ur title',
  '/artiklar/cubiks-logiks-test': '5.11, leverantörsmallens struktur',
  '/artiklar/matrislogik-test-guide': '5.12, omskriven, datahem',
  '/artiklar/map-test-personlighetstest': '5.13, omtag-ram: säljytan före H2 och provblocket bort',
  '/artiklar/talserier': '5.13, varsam: provet och ramen',
  '/artiklar/ordforstaelse-test': '5.13, varsam: provet och ramen',
  '/artiklar/logiskt-test-figurer': '5.13, varsam: provet och ramen',
  '/artiklar/numeriskt-test-guide': '5.13, typsida',
  '/artiklar/verbalt-test-guide': '5.13, typsida',
  '/artiklar/logiktest-exempel-med-losningar': '5.13, övningsark',
  '/verktyg/rekryteringstester': '5.13, hubben: tabellerna Våra prov och Testföretagen, ProvUtfall bort',
  '/artiklar/alva-labs-personlighetstest': '5.13, omtag-ram, halv kontroll: pris före H2 bort, länkadressen enligt 4.3',
  '/artiklar/tester-hos-myndigheter': '5.13, ramen kortad (skiss a7)',
  '/artiklar/shl-test': '5.14, ny sida',
}
const KALLOR = ['adaptive-matrigma', 'matrigma-exempel-med-facit', 'assessio-test', 'logiktest-tips', 'logiktest-arbetsintervju', 'aon-personlighetstest']
const MAL = { 'adaptive-matrigma': 'matrigma-test', 'matrigma-exempel-med-facit': 'matrigma-test', 'assessio-test': 'matrigma-test', 'logiktest-tips': 'logiska-tester', 'logiktest-arbetsintervju': 'logiska-tester', 'aon-personlighetstest': 'aon-cut-e-test' }
const FAQ_RAM = 'FAQ-rubriken: en enda H2 Vanliga frågor på omtagets sidor (validering 1 och 3, FAQContainer utanRubrik/rubrik)'

const ut = { STATUS_BYTT: [], META_BYTT: [], H1_BYTT: [], OMSKRIVEN: [], LD_UNDANTAG: [], LD_TEKNISK: [], LANK_BORTA: [], LANK_BYTT: [], RUBRIK_BORTA: [] }

ut.LD_TEKNISK.push({
  monster: '^/artiklar/',
  andringar: ['wordCount', 'articleSection', 'organisation'],
  datum: DATUM,
  skal: `${TEKNISK} punkt 2 (en Organization-nod: author som ren referens, publisher med logo /icon.png och publishingPrinciples) och punkt 10 (articleSection som klustrets svenska etikett, wordCount bort). Gäller alla artiklar, också kontrollsidorna, eftersom schemat byggs i samma mall.`,
})

for (const f of fore) {
  const e = efter.get(f.path)
  if (!e) continue
  const slug = f.path.replace('/artiklar/', '')
  if (KALLOR.includes(slug)) {
    ut.STATUS_BYTT.push({ path: f.path, fore: f.status, efter: e.status, mal: `/artiklar/${MAL[slug]}`, datum: DATUM, skal: `${PLAN} avsnitt 4: sammanslagen med 301 direkt till slutadressen, MDX-filen borttagen.` })
    continue
  }
  if (f.path === '/artiklar/shl-test') {
    ut.STATUS_BYTT.push({ path: f.path, fore: f.status, efter: e.status, mal: f.path, datum: DATUM, skal: `${PLAN} avsnitt 5.14 och ägarbeslut 6: ny sida i släppet, fanns inte live (404).` })
    continue
  }
  const avsnitt = SIDOR[f.path]
  if (f.path === '/' && f.title !== e.title) {
    ut.META_BYTT.push({ path: '/', falt: 'title', fore: f.title, efter: e.title, datum: DATUM, skal: `${TEKNISK} punkt 10: startsidans title högst 60 tecken med samma budskap.` })
  }
  if (!avsnitt) continue
  const skal = `${PLAN} avsnitt ${avsnitt}.`
  for (const falt of ['title', 'description']) {
    if (f[falt] !== e[falt]) ut.META_BYTT.push({ path: f.path, falt, fore: f[falt], efter: e[falt], datum: DATUM, skal })
  }
  if (JSON.stringify(f.h1) !== JSON.stringify(e.h1) && f.h1.length === 1 && e.h1.length === 1) {
    ut.H1_BYTT.push({ path: f.path, fore: f.h1[0], efter: e.h1[0], datum: DATUM, skal })
  }
  if (f.path.startsWith('/artiklar/')) {
    ut.OMSKRIVEN.push({ path: f.path, falt: ['rubriker', 'lankar', 'faq', 'forstaBild', 'ord'], datum: DATUM, skal: `${skal} ${FAQ_RAM}. Hjältens knapp leder till #provet och inget inline-kort före första H2 (avsnitt 3.2).` })
    const typ = (b) => { try { return JSON.parse(b)['@type'] } catch { return '' } }
    const bort = [...new Set(f.jsonLd.map(typ))].filter((t) => !e.jsonLd.some((b) => typ(b) === t))
    ut.LD_UNDANTAG.push({ path: f.path, datum: DATUM, skal: `${skal} BlogPosting (rubrik, beskrivning, hasPart, citation), FAQPage och BreadcrumbList följer den nya texten.${bort.length ? ` ${bort.join(', ')} struket (avsnitt 3.1: inga nya schematyper, ${TEKNISK} avsnitt 3: omtaget stryker HowTo på testsidorna).` : ''}`, andrade: ['BlogPosting', 'FAQPage', 'BreadcrumbList'], ...(bort.length ? { bort } : {}) })
  }
}

// Länkar till de sex källorna på sidor utanför omtaget (kontrollsidor m.fl.): adressen byts, 4.1 och 4.3.
for (const f of fore) {
  const e = efter.get(f.path)
  if (!e || SIDOR[f.path] || KALLOR.includes(f.path.replace('/artiklar/', ''))) continue
  for (const l of f.lankar) {
    const k = KALLOR.find((s) => l === `/artiklar/${s}` || l.startsWith(`/artiklar/${s}#`))
    if (k && !e.lankar.includes(l)) {
      const ny = e.lankar.find((x) => x.startsWith(`/artiklar/${MAL[k]}`))
      if (f.path.startsWith('/artiklar/')) ut.LANK_BORTA.push({ path: f.path, lank: l, datum: DATUM, skal: `${PLAN} avsnitt 4.1 och 4.3: länken till 301-källan byts till slutadressen ${ny ?? '/artiklar/' + MAL[k]} med ankar-id.` })
    }
  }
}
// Hubben: kortets slug och ProvUtfall-blocket (4.1 och 5.13).
ut.LANK_BYTT.push({ path: '/verktyg/rekryteringstester', fore: '/artiklar/logiktest-tips', efter: '/artiklar/logiska-tester', datum: DATUM, skal: `${PLAN} avsnitt 4.1: kortet INFOR_TESTET byter slug till logiska-tester.` })
ut.RUBRIK_BORTA.push({ path: '/verktyg/rekryteringstester', rubrik: 'h2 Så gick det på provet', datum: DATUM, skal: `${PLAN} avsnitt 5.13 och skiss a1: ProvUtfall-blocket bort, matrisprovets siffror står som rad i tabellen Våra prov.` })

const fil = 'scripts/seo-baslinje/omtag-v3-2026-12-28-undantag.json'
fs.writeFileSync(fil, JSON.stringify(ut, null, 1) + '\n')
console.log(fil, Object.fromEntries(Object.entries(ut).map(([k, v]) => [k, v.length])))
