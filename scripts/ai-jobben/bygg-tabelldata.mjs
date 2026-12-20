/**
 * Bantad tabelldata till den sökbara tabellen i /artiklar/sakra-yrken-ai
 * (src/components/artiklar/AiExponeringTabell.tsx).
 *
 *   node scripts/ai-jobben/bygg-tabelldata.mjs
 *
 * Läser   src/data/ai-exponering-yrken.json  (bygg-exponering.mjs, 388 kB)
 * Skriver public/ai-jobben/yrken.json        (bara fälten tabellen visar, korta nycklar)
 *
 * Filen läses på två ställen: servern importerar den och ritar de största yrkena i HTML,
 * webbläsaren hämtar den som statisk fil först när läsaren närmar sig tabellen eller rör den.
 * Den stora JSON-filen följer alltså aldrig med i klientens JavaScript.
 *
 * Nycklar per yrke (utelämnas när de saknas):
 *   k   SSYK 2012, fyra siffror
 *   n   yrkesnamn enligt SCB
 *   a   anställda 2024
 *   f   länkad förändring i procent (2020 till 2022 och 2023 till 2024, se METOD.md)
 *   t   fält: hv, hk, lv, lk (hög/låg exponering, växande/krympande), b blandad, s stabil, x utan ILO-data
 *   e   exponering enligt regeln i METOD.md: h, l, b (saknas = ingen ILO-data)
 *   lo, hi  ILO:s medelvärde gånger 100, lägsta och högsta (lika när yrket har ett värde)
 *   gl, gh  ILO:s nivå 0 till 5 (0 ej exponerat, 1 minimal, 2 till 5 = gradient 1 till 4), lägsta och högsta
 *   u   1 = någon ISCO-kod saknar värde hos ILO (ofullständigt)
 *   ip  ILO som percentil 0 till 100 bland yrkena med ILO-värde, mitten av spannet (se METOD.md)
 *   dp  DAIOE 2025, generativ AI, DAIOE:s egen percentil 0 till 100 (pctl_rank_g2gen, avrundad)
 *   af  AF 2020 för yrkesgruppen: l lägre, m måttlig, h högre
 *   jm  yrkesbarometerns möjligheter till arbete nu, t.ex. "medelstora till stora"
 *   p   yrkesbarometerns efterfrågan på fem års sikt, t.ex. "öka"
 *   d   1 = bara delar av yrket är bedömda i yrkesbarometern
 *   o   oense: 1 = AF högre, ILO låg; 2 = AF lägre, ILO hög
 *   cv  slug för CV-exemplet på /cv-exempel/<cv>, bara handverifierade 1:1-par (CV_EXEMPEL nedan)
 */
import fs from 'node:fs'
import path from 'node:path'

const ROT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..', '..')
const IN = path.join(ROT, 'src/data/ai-exponering-yrken.json')
const UT = path.join(ROT, 'public/ai-jobben/yrken.json')
const CV_SIDAN = path.join(ROT, 'src/app/(public)/cv-exempel/[yrke]/page.tsx')

/**
 * SSYK till CV-exempel. Bara där exemplet uppenbart är just det yrket (kontrollerat mot exemplets
 * rubrik 2026-12-10). Utelämnade med flit: undersköterska (5321, 5323, 5324 och 5322), läkare
 * (2211 till 2219), receptionist (kontor eller hotell), chaufför (buss, taxi eller lastbil),
 * servitris-restaurangbitrade (två yrken), ingenjor och handlaggare (många koder).
 * Butikssäljare är dagligvaror och fackhandel, samma tolkning som Jobbkartans yrkesKoppling.ts.
 * Säljare är företagssäljare enligt samma fil.
 */
const CV_EXEMPEL = {
  '2221': 'sjukskoterska',
  '2222': 'barnmorska',
  '2241': 'psykolog',
  '2341': 'grundskollarare',
  '2342': 'fritidspedagog',
  '2343': 'forskollarare',
  '2351': 'specialpedagog',
  '2412': 'controller',
  '2423': 'hr-specialist',
  '2512': 'systemutvecklare',
  '2661': 'socialsekreterare',
  '2662': 'kurator',
  '3313': 'redovisningsekonom',
  '3322': 'saljare',
  '3423': 'fritidsledare',
  '4111': 'ekonomiassistent',
  '4112': 'loneadministrator',
  '4117': 'vardadministrator',
  '4119': 'kontorsassistent',
  '4222': 'kundtjanstmedarbetare',
  '4322': 'lagerarbetare',
  '5120': 'kock',
  '5152': 'fastighetsskotare',
  '5222': 'butikssaljare',
  '5223': 'butikssaljare',
  '5230': 'kassorska',
  '5242': 'telefonforsaljare',
  '5311': 'barnskotare',
  '5312': 'elevassistent',
  '5330': 'vardbitrade',
  '5342': 'boendestod',
  '5343': 'personlig-assistent',
  '5413': 'vaktare',
  '7111': 'snickare',
  '7411': 'elektriker',
  '7612': 'konditor',
  '8344': 'truckforare',
  '9111': 'lokalvardare',
  '9412': 'koksbitrade',
  '9413': 'barista',
  '9622': 'vaktmastare',
}

const d = JSON.parse(fs.readFileSync(IN, 'utf8'))

// Varje CV-slug måste finnas som exempel, annars blir länken en 404.
const cvKalla = fs.readFileSync(CV_SIDAN, 'utf8')
for (const slug of new Set(Object.values(CV_EXEMPEL))) {
  if (!new RegExp(`^  '?${slug}'?: \\{$`, 'm').test(cvKalla)) throw new Error(`CV-exemplet ${slug} finns inte i ${CV_SIDAN}`)
}

const EXP = { hög: 'h', låg: 'l', blandad: 'b' }
const UTV = { växande: 'v', krympande: 'k', stabil: 's' }
const AF = { lägre: 'l', måttlig: 'm', högre: 'h' }
const OENSE = { 'AF högre, ILO låg': 1, 'AF lägre, ILO hög': 2 }
const r100 = (v) => Math.round(v * 100)

const yrken = d.yrken.map((y) => {
  const r = { k: y.ssyk, n: y.namn, a: y.anstallda.senaste, f: y.anstallda.forandringProcent }
  const utv = UTV[y.anstallda.utveckling]
  if (!utv) throw new Error(`Okänd utveckling för ${y.ssyk}`)
  const ilo = y.ilo
  if (!ilo || !ilo.exponering) {
    r.t = 'x'
  } else {
    r.e = EXP[ilo.exponering]
    if (!r.e) throw new Error(`Okänd exponering för ${y.ssyk}`)
    r.t = r.e === 'b' ? 'b' : utv === 's' ? 's' : r.e + utv
    const [lo, hi] = ilo.medelSpann ?? [ilo.medel, ilo.medel]
    const [gl, gh] = ilo.nivaSpann ?? [ilo.niva, ilo.niva]
    if (lo == null || hi == null || gl == null || gh == null) throw new Error(`ILO-värde saknas för ${y.ssyk}`)
    Object.assign(r, { lo: r100(lo), hi: r100(hi), gl, gh })
    if (ilo.percentil == null) throw new Error(`ILO-percentil saknas för ${y.ssyk}, kör bygg-exponering.mjs`)
    r.ip = Math.round(ilo.percentil)
    if (ilo.ofullstandig) r.u = 1
  }
  if (y.daioe) r.dp = Math.round(y.daioe.percentil)
  if (y.af2020) r.af = AF[y.af2020]
  const yb = y.yrkesbarometer
  if (yb && yb.jobbmojligheter?.length) {
    r.jm = yb.jobbmojligheter.join(' till ')
    if (yb.prognos?.length) r.p = yb.prognos.join(' eller ')
    if (yb.typ === 'delar, några bedömda') r.d = 1
  }
  if (y.oense) r.o = OENSE[y.oense]
  if (CV_EXEMPEL[y.ssyk]) r.cv = CV_EXEMPEL[y.ssyk]
  return r
})

yrken.sort((a, b) => b.a - a.a)

const rakna = {}
for (const y of yrken) rakna[y.t] = (rakna[y.t] || 0) + 1

const ut = {
  byggd: d.meta.byggd,
  ar: '2024',
  barometer: d.meta.kallor.yrkesbarometer?.omgang ?? '2026-2',
  antal: yrken.length,
  falt: rakna,
  yrken,
}
fs.mkdirSync(path.dirname(UT), { recursive: true })
const json = JSON.stringify(ut)
fs.writeFileSync(UT, json)
console.log(`Skrev ${path.relative(ROT, UT)}: ${yrken.length} yrken, ${json.length} byte`)
console.log('Fält:', rakna)
console.log('CV-exempel kopplade:', yrken.filter((y) => y.cv).length)
