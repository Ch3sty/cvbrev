/**
 * Bygger datan till artikeln /artiklar/sakra-yrken-ai: ett objekt per svenskt yrke (SSYK 2012,
 * fyrsiffrig nivå) med anställda och utveckling (SCB via Jobbkartan), AI-exponering enligt ILO 2025
 * (översatt från ISCO-08 med SCB:s nyckel) och som percentil, DAIOE (Örebro universitet, redan per
 * SSYK 2012) som jämförelse, AF:s automatiseringsgrad från 2020 och Arbetsförmedlingens yrkesbarometer. Ingen siffra gissas: när ett svenskt yrke motsvarar flera
 * ISCO-koder visas spannet, och när en källa saknar yrket blir fältet null.
 *
 *   node scripts/ai-jobben/bygg-exponering.mjs
 *
 * Läser   data/ai-jobben/kallor/*  (hämtas med hamta-kallor.mjs, se README.md där)
 *         public/jobbkartan/data/yrken.json och yrke/<ssyk>.json  (scripts/jobbkartan/hamta-data.mjs)
 * Skriver src/data/ai-exponering-yrken.json
 *         data/ai-jobben/SAMMANDRAG.md  (siffror till skribenten)
 * Metoden beskrivs i data/ai-jobben/METOD.md. Ändras en regel här ska den ändras där.
 */
import fs from 'node:fs'
import path from 'node:path'

const ROT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..', '..')
const K = path.join(ROT, 'data/ai-jobben/kallor')
const JK = path.join(ROT, 'public/jobbkartan/data')

// ---------- Regler (samma som i METOD.md) ----------
/** ILO:s sex nivåer, lägst först. */
const ILO_NIVAER = ['Not Exposed', 'Minimal Exposure', 'Gradient 1', 'Gradient 2', 'Gradient 3', 'Gradient 4']
const ILO_SV = ['ej exponerat', 'minimal exponering', 'gradient 1, låg', 'gradient 2, måttlig', 'gradient 3, betydande', 'gradient 4, högst']
/** Hög exponering = ILO gradient 2, 3 eller 4 (nivå 3 och uppåt). Gradient 1, minimal och ej exponerat = låg. */
const HOG_FRAN_NIVA = 3
/** Växande = minst +5 % 2020 till 2024, krympande = minst -5 %, däremellan stabil. */
const TROSKEL_PROCENT = 5
const AF_ORD = { lägre: 0, måttlig: 1, högre: 2 }
const JOBB_ORD = ['små', 'medelstora', 'stora']
const PROGNOS_ORD = ['minska', 'vara oförändrad', 'öka']

// ---------- Läs källor ----------
function lasCsv(fil) {
  const rader = []
  for (const l of fs.readFileSync(path.join(K, fil), 'utf8').trim().split(/\r?\n/)) {
    const c = []; let cur = '', q = false
    for (let i = 0; i < l.length; i++) {
      const ch = l[i]
      if (q) { if (ch === '"' && l[i + 1] === '"') { cur += '"'; i++ } else if (ch === '"') q = false; else cur += ch }
      else if (ch === '"') q = true
      else if (ch === ',') { c.push(cur); cur = '' }
      else cur += ch
    }
    c.push(cur); rader.push(c)
  }
  const [h, ...r] = rader
  return r.map((x) => Object.fromEntries(h.map((k, i) => [k, x[i]])))
}

const ilo = Object.fromEntries(lasCsv('ilo-wp140-tabell-a1.csv').map((r) => {
  const niva = ILO_NIVAER.indexOf(r.gradient)
  if (niva < 0) throw new Error(`Okänd ILO-nivå ${r.gradient}`)
  return [r.isco08, { niva, medel: +r.medel, sd: +r.sd, namn: r.yrke_en }]
}))
const nyckel = Object.fromEntries(lasCsv('scb-nyckel-ssyk2012-isco08.csv').map((r) => [r.ssyk2012, r.isco08.split(' ').filter(Boolean)]))
const af2020 = Object.fromEntries(lasCsv('af-2020-5-bilaga1-ssyk2.csv').map((r) => [r.ssyk2, r.af2020_grad]))
const yb = JSON.parse(fs.readFileSync(path.join(K, 'af-yrkesbarometer-nationell.json'), 'utf8'))
/** DAIOE v1.1.0, vintage 2025, år 2025, generativ AI (g2gen): värdet och DAIOE:s egen percentil per SSYK 2012. */
const daioe = Object.fromEntries(lasCsv('daioe-v1.1.0-ssyk2012-2025.csv').map((r) => [r.ssyk2012, { varde: +r.daioe_g2gen, percentil: +r.pctl_rank_g2gen }]))
const ybPerSsyk = {}
for (const r of yb.rader) for (const s of String(r.ssyk).split(/,\s*/)) (ybPerSsyk[s] ??= []).push(r)
const iscoTillSsyk = {}
for (const [s, is] of Object.entries(nyckel)) for (const i of is) (iscoTillSsyk[i] ??= []).push(s)

const oversikt = JSON.parse(fs.readFileSync(path.join(ROT, 'src/lib/jobbkartan/data/oversikt.json'), 'utf8'))
const AR = oversikt.ar
/** SCB:s seriebrott: från 2023 räknas 16–69 år i stället för 16–64 och yrken modellimputeras. */
const BROTT = AR.indexOf('2023')
if (BROTT < 2 || BROTT > AR.length - 2) throw new Error(`Seriebrottet 2023 ligger inte inne i åren ${AR}, se över periodindelningen`)
const index = JSON.parse(fs.readFileSync(path.join(JK, 'yrken.json'), 'utf8'))

// ---------- Bygg per yrke ----------
const yrken = []
for (const [ssyk] of index) {
  const f = JSON.parse(fs.readFileSync(path.join(JK, 'yrke', `${ssyk}.json`), 'utf8'))
  const nLan = f.lan.length / AR.length
  const perAr = AR.map((_, j) => { let s = 0; for (let i = 0; i < nLan; i++) s += f.lan[i * AR.length + j]; return s })
  const sist = perAr.at(-1)
  // Två jämförbara perioder på var sin sida om seriebrottet, länkade ihop (se METOD.md).
  const andring = (a, b) => (perAr[a] > 0 ? perAr[b] / perAr[a] - 1 : null)
  const p1 = andring(0, BROTT - 1), p2 = andring(BROTT, AR.length - 1)
  const avr = (x) => (x == null ? null : Math.round(x * 1000) / 10)
  const procent = p1 == null || p2 == null ? null : avr((1 + p1) * (1 + p2) - 1)
  const utveckling = procent == null ? null : procent >= TROSKEL_PROCENT ? 'växande' : procent <= -TROSKEL_PROCENT ? 'krympande' : 'stabil'

  // ILO via nyckeln
  const isco = nyckel[ssyk] ?? []
  const medVarde = isco.filter((i) => ilo[i])
  const utanVarde = isco.filter((i) => !ilo[i])
  const mappning = isco.length === 0 ? 'saknas' : isco.length > 1 ? '1:n' : iscoTillSsyk[isco[0]].length > 1 ? 'n:1' : '1:1'
  let iloUt = null
  if (medVarde.length) {
    const v = medVarde.map((i) => ilo[i])
    const nivMin = Math.min(...v.map((x) => x.niva)), nivMax = Math.max(...v.map((x) => x.niva))
    const mMin = Math.min(...v.map((x) => x.medel)), mMax = Math.max(...v.map((x) => x.medel))
    const klass = nivMin >= HOG_FRAN_NIVA ? 'hög' : nivMax < HOG_FRAN_NIVA ? 'låg' : 'blandad'
    iloUt = {
      isco: medVarde.map((i) => ({ kod: i, namn: ilo[i].namn, niva: ilo[i].niva, gradient: ILO_SV[ilo[i].niva], medel: ilo[i].medel, sd: ilo[i].sd })),
      medel: mMin === mMax ? mMin : null,
      medelSpann: [mMin, mMax],
      niva: nivMin === nivMax ? nivMin : null,
      nivaSpann: [nivMin, nivMax],
      gradient: nivMin === nivMax ? ILO_SV[nivMin] : `${ILO_SV[nivMin]} till ${ILO_SV[nivMax]}`,
      exponering: klass,
      ofullstandig: utanVarde.length > 0,
    }
  }
  const delarIscoMed = mappning === 'n:1' ? iscoTillSsyk[isco[0]].filter((s) => s !== ssyk) : []

  // AF 2020 via SSYK-2
  const afGrad = af2020[ssyk.slice(0, 2)] ?? null

  // Yrkesbarometern
  const ybAlla = ybPerSsyk[ssyk] ?? []
  const ybBedomda = ybAlla.filter((r) => r.jobbmojligheter)
  let ybUt = null
  if (ybBedomda.length) {
    const unika = (k, ord) => [...new Set(ybBedomda.map((r) => r[k]).filter(Boolean))].sort((a, b) => ord.indexOf(a) - ord.indexOf(b))
    const typ = ybBedomda.some((r) => r.antal_ssyk > 1) && ybAlla.length === 1 ? 'sammanslagen'
      : ybAlla.length === 1 && !ybAlla[0].del_av_ssyk ? 'hela'
      : ybBedomda.length === ybAlla.length ? 'delar, alla bedömda' : 'delar, några bedömda'
    ybUt = {
      typ,
      yrken: ybBedomda.map((r) => ({ namn: r.yb_yrke, jobbmojligheter: r.jobbmojligheter, prognos: r.prognos, rekrytering: r.rekryteringssituation, ssyk: String(r.ssyk) })),
      ejBedomda: ybAlla.filter((r) => !r.jobbmojligheter).map((r) => r.yb_yrke),
      jobbmojligheter: unika('jobbmojligheter', JOBB_ORD),
      prognos: unika('prognos', PROGNOS_ORD),
    }
  }

  // Oense: AF 2020 och ILO 2025 pekar åt motsatta håll
  let oense = null
  if (afGrad && iloUt) {
    if (afGrad === 'högre' && iloUt.exponering === 'låg') oense = 'AF högre, ILO låg'
    else if (afGrad === 'lägre' && iloUt.exponering === 'hög') oense = 'AF lägre, ILO hög'
  }

  yrken.push({
    ssyk, namn: f.namn,
    anstallda: {
      ar: AR, perAr, senaste: sist,
      period1: { fran: AR[0], till: AR[BROTT - 1], procent: avr(p1) },
      period2: { fran: AR[BROTT], till: AR.at(-1), procent: avr(p2) },
      forandringProcent: procent, utveckling,
    },
    ilo: iloUt,
    mappning, iscoKoder: isco, iscoUtanIloVarde: utanVarde, delarIscoMed,
    daioe: daioe[ssyk] ?? null,
    af2020: afGrad,
    yrkesbarometer: ybUt,
    oense,
  })
}

// ---------- Percentiler ----------
/**
 * ILO som percentil, så att värdet går att jämföra med index som rangordnar yrken (DAIOE, LO, Örebro).
 * Samma recept som DAIOE:s pctl_mid: 100 * rang / antal, där lika värden får medelrangen och varje
 * yrke räknas en gång (ingen viktning med anställda). Yrken med spann rangordnas på mitten av spannet.
 * Rangordningen görs över de yrken som har ILO-värde.
 */
function percentiler(lista, varde) {
  const med = lista.filter((y) => varde(y) != null).sort((a, b) => varde(a) - varde(b))
  const ut = new Map()
  for (let i = 0; i < med.length; ) {
    let j = i
    while (j + 1 < med.length && varde(med[j + 1]) === varde(med[i])) j++
    const rang = (i + 1 + j + 1) / 2
    for (let k = i; k <= j; k++) ut.set(med[k], Math.round((1000 * rang) / med.length) / 10)
    i = j + 1
  }
  return ut
}
const iloMitt = (y) => (y.ilo ? Math.round(((y.ilo.medelSpann[0] + y.ilo.medelSpann[1]) / 2) * 10000) / 10000 : null)
const iloPct = percentiler(yrken, iloMitt)
for (const y of yrken) if (y.ilo) y.ilo.percentil = iloPct.get(y)

/** Spearmans rangkorrelation mellan ILO:s och DAIOE:s percentiler, över yrken med båda. */
function spearman(par) {
  const n = par.length
  const rang = (v) => {
    const s = v.map((x, i) => [x, i]).sort((a, b) => a[0] - b[0])
    const r = new Array(n)
    for (let i = 0; i < n; ) {
      let j = i
      while (j + 1 < n && s[j + 1][0] === s[i][0]) j++
      for (let k = i; k <= j; k++) r[s[k][1]] = (i + j) / 2 + 1
      i = j + 1
    }
    return r
  }
  const a = rang(par.map((p) => p[0])), b = rang(par.map((p) => p[1]))
  const m = (n + 1) / 2
  let sab = 0, saa = 0, sbb = 0
  for (let i = 0; i < n; i++) { sab += (a[i] - m) * (b[i] - m); saa += (a[i] - m) ** 2; sbb += (b[i] - m) ** 2 }
  return sab / Math.sqrt(saa * sbb)
}
const bada = yrken.filter((y) => y.ilo && y.daioe)
const rho = Math.round(spearman(bada.map((y) => [y.ilo.percentil, y.daioe.percentil])) * 100) / 100

// ---------- Skriv JSON ----------
const ut = {
  meta: {
    byggd: new Date().toISOString().slice(0, 10),
    kallor: {
      scb: { tabell: 'TAB4428', beskrivning: 'Anställda med arbetsplats i regionen (dagbef) efter län, yrke (SSYK 2012) och kön, baserat på BAS', ar: AR, hamtad: oversikt.hamtad },
      ilo: { titel: 'Generative AI and Jobs: A Refined Global Index of Occupational Exposure', serie: 'ILO Working Paper 140', publicerad: '2025-05-20', doi: '10.54394/HETP0387', tabell: 'Bilaga, tabell A1', licens: 'CC BY 4.0' },
      daioe: { titel: 'DAIOE: Dynamic AI Occupational Exposure', utgivare: 'AI-Econ Lab, Örebro universitet (Engberg m.fl.)', version: '1.1.0', publicerad: '2026-10-08', doi: '10.5281/zenodo.22551410', urval: 'vintage 2025, år 2025, daioe_g2gen och pctl_rank_g2gen', licens: 'CC BY 4.0' },
      nyckel: { titel: 'Nyckel SSYK 2012 - ISCO-08 (fyrsiffernivå)', utgivare: 'SCB', version: '2016-09-05' },
      af2020: { titel: 'Automatiseringen på den svenska arbetsmarknaden', serie: 'Arbetsförmedlingen analys 2020:5', publicerad: '2020-06-22', tabell: 'Bilaga 1, per SSYK-2-grupp' },
      yrkesbarometer: { omgang: yb.omgang.join(', '), hamtad: yb.hamtad, url: yb.kalla, licens: 'CC0' },
    },
    regler: {
      hogExponering: 'ILO gradient 2, 3 eller 4 för alla ISCO-koder yrket motsvarar',
      lagExponering: 'ILO gradient 1, minimal exponering eller ej exponerat för alla ISCO-koder yrket motsvarar',
      blandad: 'ISCO-koderna hamnar på båda sidor om gränsen',
      vaxande: `anställda ökade med minst ${TROSKEL_PROCENT} % räknat som ${AR[0]} till ${AR[BROTT - 1]} länkat med ${AR[BROTT]} till ${AR.at(-1)}`,
      krympande: `anställda minskade med minst ${TROSKEL_PROCENT} % räknat på samma sätt`,
      oense: 'AF 2020 säger högre grad men ILO låg exponering, eller AF 2020 säger lägre grad men ILO hög exponering',
      iloPercentil: '100 * medelrang / antal yrken med ILO-värde, rangordnat på mitten av spannet, varje yrke en gång',
      daioePercentil: 'DAIOE:s egen pctl_rank_g2gen för 2025, oförändrad',
    },
    iloNivaer: ILO_SV,
  },
  yrken,
}
fs.writeFileSync(path.join(ROT, 'src/data/ai-exponering-yrken.json'), JSON.stringify(ut))

// ---------- Statistik och sammandrag ----------
const räkna = (fn) => yrken.reduce((c, y) => { const k = fn(y); c[k] = (c[k] || 0) + 1; return c }, {})
const fmt = (n) => n.toLocaleString('sv-SE')
const pct = (p) => (p == null ? '–' : `${p > 0 ? '+' : ''}${String(p).replace('.', ',')} %`)
const iloTxt = (y) => !y.ilo ? 'ingen data' : y.ilo.medel != null ? `${String(y.ilo.medel).replace('.', ',')}, ${y.ilo.gradient}` : `${String(y.ilo.medelSpann[0]).replace('.', ',')}–${String(y.ilo.medelSpann[1]).replace('.', ',')}, ${y.ilo.gradient}`

const stat = {
  mappning: räkna((y) => y.mappning),
  ilo: räkna((y) => (y.ilo ? (y.ilo.ofullstandig ? 'värde, ofullständigt' : 'värde') : 'saknas')),
  enVarde: yrken.filter((y) => y.ilo && y.ilo.medel != null && !y.ilo.ofullstandig).length,
  sammaNiva: yrken.filter((y) => y.ilo && y.ilo.niva != null).length,
  exponering: räkna((y) => y.ilo?.exponering ?? 'saknas'),
  af2020: räkna((y) => y.af2020 ?? 'saknas'),
  yb: räkna((y) => y.yrkesbarometer?.typ ?? 'saknas'),
  utveckling: räkna((y) => y.anstallda.utveckling ?? 'saknas'),
  oense: räkna((y) => y.oense ?? 'nej'),
  full: yrken.filter((y) => y.ilo && y.af2020 && y.yrkesbarometer && y.anstallda.utveckling).length,
  daioe: yrken.filter((y) => y.daioe).length,
  daioeUtan: yrken.filter((y) => !y.daioe).map((y) => y.ssyk).join(' '),
  rhoIloDaioe: rho,
}
console.log(JSON.stringify(stat, null, 1))

const fält = [['hög', 'växande'], ['hög', 'krympande'], ['låg', 'växande'], ['låg', 'krympande']]
const iFält = (e, u) => yrken.filter((y) => y.ilo?.exponering === e && y.anstallda.utveckling === u)
const summa = (l) => l.reduce((s, y) => s + y.anstallda.senaste, 0)
const totalt = summa(yrken)
const fotnot = `*Utvecklingen är ${AR[0]} till ${AR[BROTT - 1]} länkad med ${AR[BROTT]} till ${AR.at(-1)}, se reglerna.`
const tabell = (l) => ['| SSYK | Yrke | Anställda ' + AR.at(-1) + ' | Utveckling* | ILO 2025 | AF 2020 |', '|---|---|---:|---:|---|---|',
  ...l.map((y) => `| ${y.ssyk} | ${y.namn} | ${fmt(y.anstallda.senaste)} | ${pct(y.anstallda.forandringProcent)} | ${iloTxt(y)} | ${y.af2020 ?? '–'} |`)].join('\n')

const oense = yrken.filter((y) => y.oense)
/** Avstånd i ILO:s nivåer från gränsen hög/låg: hela spannet räknas, så ett spann över två nivåer räknas på den närmaste. */
const avstand = (y) => y.oense === 'AF högre, ILO låg' ? HOG_FRAN_NIVA - y.ilo.nivaSpann[1] : y.ilo.nivaSpann[0] - HOG_FRAN_NIVA + 1
const topp = (riktning) => oense.filter((y) => y.oense === riktning && y.anstallda.senaste >= 1000).sort((a, b) => avstand(b) - avstand(a) || b.anstallda.senaste - a.anstallda.senaste).slice(0, 5)
const tydligast = [...topp('AF lägre, ILO hög'), ...topp('AF högre, ILO låg')]

const daioeAvsnitt = (() => {
  const rad = (y) => `| ${y.ssyk} | ${y.namn} | ${fmt(y.anstallda.senaste)} | ${Math.round(y.ilo.percentil)} | ${Math.round(y.daioe.percentil)} | ${iloTxt(y)} |`
  const huvud = ['| SSYK | Yrke | Anställda ' + AR.at(-1) + ' | ILO-percentil | DAIOE-percentil | ILO 2025 |', '|---|---|---:|---:|---:|---|']
  const stora = bada.filter((y) => y.anstallda.senaste >= 5000)
  const skillnad = (y) => y.daioe.percentil - y.ilo.percentil
  const dHogre = [...stora].sort((a, b) => skillnad(b) - skillnad(a)).slice(0, 10)
  const iHogre = [...stora].sort((a, b) => skillnad(a) - skillnad(b)).slice(0, 10)
  return [
    '## ILO och DAIOE som percentiler',
    '',
    `ILO-percentilen är vår (se METOD.md), DAIOE-percentilen är DAIOE:s egen (pctl_rank_g2gen, 2025). ${bada.length} yrken har båda. Spearmans rangkorrelation: ${String(rho).replace('.', ',')}.`,
    '',
    '### DAIOE högre än ILO, de tio största skillnaderna (minst 5 000 anställda)',
    '',
    ...huvud, ...dHogre.map(rad),
    '',
    '### ILO högre än DAIOE, de tio största skillnaderna (minst 5 000 anställda)',
    '',
    ...huvud, ...iHogre.map(rad),
  ].join('\n')
})()

let md = `# Sammandrag för skribenten: säkra yrken och AI

Genererat av \`scripts/ai-jobben/bygg-exponering.mjs\` ${ut.meta.byggd}. Ändra inte för hand, kör skriptet igen.
Metoden står i METOD.md. Alla tal gäller ${yrken.length} yrken (SSYK 2012, fyrsiffrig nivå) och ${fmt(totalt)} anställda ${AR.at(-1)}.

## Reglerna

- **Hög exponering**: varje ISCO-kod som yrket motsvarar ligger i ILO:s gradient 2, 3 eller 4 (måttlig till högst). **Låg**: varje kod ligger i gradient 1, minimal exponering eller ej exponerat. Yrken där koderna hamnar på båda sidor kallas **blandade** och ligger utanför de fyra fälten.
- **Växande**: anställda ökade med minst ${TROSKEL_PROCENT} %. **Krympande**: minskade med minst ${TROSKEL_PROCENT} %. Däremellan **stabil**, utanför de fyra fälten. Utvecklingen är perioderna ${AR[0]} till ${AR[BROTT - 1]} och ${AR[BROTT]} till ${AR.at(-1)} länkade ihop, eftersom SCB bytte åldersgräns och började imputera yrken ${AR[BROTT]}. Steget från ${AR[BROTT - 1]} till ${AR[BROTT]} går inte att mäta och ingår inte. Skriv därför aldrig "sedan ${AR[0]}" om de här procenten.
- **Oense**: AF 2020 placerar yrkesgruppen i "högre grad" av automatisering men ILO ger låg exponering, eller AF säger "lägre grad" men ILO ger hög exponering. Tänk på att AF bedömde på tvåsiffrig nivå och räknade med all automatisering (robotar och maskiner också), medan ILO bara mäter generativ AI.
- Obs: ${AR[0]} var ett pandemiår. Den första perioden påverkas av det i bland annat restaurang, resor och vård.

## Fyra fält

| Fält | Yrken | Anställda ${AR.at(-1)} | Andel av alla anställda |
|---|---:|---:|---:|
${fält.map(([e, u]) => { const l = iFält(e, u); return `| ${e} exponering, ${u} | ${l.length} | ${fmt(summa(l))} | ${String(Math.round((summa(l) / totalt) * 1000) / 10).replace('.', ',')} % |` }).join('\n')}

Utanför fälten: ${yrken.filter((y) => y.ilo?.exponering === 'blandad').length} blandade yrken, ${yrken.filter((y) => y.ilo && y.ilo.exponering !== 'blandad' && y.anstallda.utveckling === 'stabil').length} stabila (inom ±${TROSKEL_PROCENT} %), ${yrken.filter((y) => !y.ilo).length} utan ILO-data${yrken.some((y) => y.ilo && !y.anstallda.utveckling) ? `, ${yrken.filter((y) => y.ilo && !y.anstallda.utveckling).length} utan jämförbar utveckling (noll anställda ett basår)` : ''}.

`
for (const [e, u] of fält) {
  const l = iFält(e, u).sort((a, b) => b.anstallda.senaste - a.anstallda.senaste).slice(0, 10)
  md += `### ${e[0].toUpperCase() + e.slice(1)} exponering, ${u}: de tio största\n\n${tabell(l)}\n\n`
}
md += `## AF 2020 och ILO 2025 oense

${oense.length} yrken är oense enligt regeln: ${oense.filter((y) => y.oense === 'AF högre, ILO låg').length} där AF sa högre grad och ILO ger låg exponering, ${oense.filter((y) => y.oense === 'AF lägre, ILO hög').length} där AF sa lägre grad och ILO ger hög exponering.

### De tio tydligaste: fem åt varje håll (minst 1 000 anställda, längst från gränsen räknat i ILO:s nivåer, sedan flest anställda)

${['| SSYK | Yrke | Anställda ' + AR.at(-1) + ' | AF 2020 | ILO 2025 | Riktning |', '|---|---|---:|---|---|---|', ...tydligast.map((y) => `| ${y.ssyk} | ${y.namn} | ${fmt(y.anstallda.senaste)} | ${y.af2020} | ${iloTxt(y)} | ${y.oense} |`)].join('\n')}

### Alla oense, efter riktning och storlek

${['| SSYK | Yrke | Anställda ' + AR.at(-1) + ' | AF 2020 | ILO 2025 |', '|---|---|---:|---|---|', ...oense.sort((a, b) => a.oense.localeCompare(b.oense) || b.anstallda.senaste - a.anstallda.senaste).map((y) => `| ${y.ssyk} | ${y.namn} | ${fmt(y.anstallda.senaste)} | ${y.af2020} | ${iloTxt(y)} |`)].join('\n')}

${daioeAvsnitt}

## Täckning

| Fält | Antal yrken |
|---|---:|
| Anställda ${AR.at(-1)} och länkad utveckling | ${yrken.filter((y) => y.anstallda.utveckling).length} av ${yrken.length} |
| ILO, ett exakt värde | ${stat.enVarde} |
| ILO, spann över flera ISCO-koder | ${yrken.filter((y) => y.ilo && y.ilo.medel == null).length} |
| ILO, värde men någon ISCO-kod saknas hos ILO | ${yrken.filter((y) => y.ilo?.ofullstandig).length} |
| ILO saknas helt | ${yrken.filter((y) => !y.ilo).length} |
| DAIOE 2025 | ${yrken.filter((y) => y.daioe).length} |
| AF 2020 (via yrkesgruppen) | ${yrken.filter((y) => y.af2020).length} |
| Yrkesbarometern ${yb.omgang.join(', ')}, bedömd | ${yrken.filter((y) => y.yrkesbarometer).length} |
| Alla fyra källorna | ${stat.full} |
`
fs.writeFileSync(path.join(ROT, 'data/ai-jobben/SAMMANDRAG.md'), md)
console.log(`Skrev src/data/ai-exponering-yrken.json (${Math.round(fs.statSync(path.join(ROT, 'src/data/ai-exponering-yrken.json')).size / 1024)} kB) och data/ai-jobben/SAMMANDRAG.md`)
