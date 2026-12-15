/**
 * Importerar personlighetsresultatets innehåll
 * (docs/plan-personlighet-resultat-2026-12.md avsnitt 5).
 *
 * Läser docs/design/personlighet-resultat-2026-12-15/innehall-*.md och
 * skriver src/lib/personlighet/innehall/*.data.ts. De genererade filerna
 * redigeras aldrig för hand: ändra innehållsfilen och kör om.
 *
 *   npx tsx scripts/personlighet/importera-innehall.ts
 *
 * Formatet i innehållsfilerna: en rubrik med en punktad nyckel
 * (`#### agreeableness.tydligtMer`, `### farg.gron`) följd av rader
 * `- fält: värde`, eller markdowntabeller med nyckeln i första kolumnen.
 * Text under "Anteckning" tas aldrig med. Saknas en nyckel eller ett fält
 * avbryts importen med ett fel, så att inget halvt innehåll genereras.
 */

import fs from 'node:fs'
import path from 'node:path'

const ROT = path.resolve(__dirname, '..', '..')
const KALLA = path.join(ROT, 'docs', 'design', 'personlighet-resultat-2026-12-15')
const MAL = path.join(ROT, 'src', 'lib', 'personlighet', 'innehall')

/* ------------------------------------------------------------ parsern */

interface Avsnitt {
  rubrik: string
  /** Första ordet i rubriken om det är en punktad nyckel. */
  nyckel: string | null
  falt: Record<string, string>
  tabeller: string[][][]
}

function lasFil(namn: string): string {
  const fil = path.join(KALLA, namn)
  if (!fs.existsSync(fil)) throw new Error(`Innehållsfilen saknas: ${namn}`)
  return fs.readFileSync(fil, 'utf8').replace(/\r\n/g, '\n')
}

function cell(s: string): string {
  return s.trim().replace(/^`|`$/g, '').trim()
}

function parsa(md: string): Avsnitt[] {
  const ut: Avsnitt[] = []
  let akt: Avsnitt = { rubrik: '', nyckel: null, falt: {}, tabeller: [] }
  let tabell: string[][] | null = null
  for (const rad of md.split('\n')) {
    const h = /^#{1,6}\s+(.*)$/.exec(rad)
    if (h) {
      ut.push(akt)
      const forsta = h[1].trim().split(/\s+/)[0]
      const nyckel = /^[A-Za-z0-9_]+(\.[A-Za-z0-9_]+)+$/.test(forsta) ? forsta : null
      akt = { rubrik: h[1].trim(), nyckel, falt: {}, tabeller: [] }
      tabell = null
      continue
    }
    if (rad.startsWith('|')) {
      const celler = rad.trim().replace(/^\||\|$/g, '').split('|').map(cell)
      if (celler.every((c) => /^:?-+:?$/.test(c))) continue
      if (!tabell) {
        tabell = []
        akt.tabeller.push(tabell)
      }
      tabell.push(celler)
      continue
    }
    tabell = null
    const f = /^- ([A-Za-z][A-Za-z0-9_]*): (.*)$/.exec(rad)
    if (f) akt.falt[f[1]] = f[2].trim()
  }
  ut.push(akt)
  return ut
}

function avsnittMedNyckel(avs: Avsnitt[], nyckel: string): Avsnitt {
  const a = avs.find((x) => x.nyckel === nyckel)
  if (!a) throw new Error(`Nyckeln saknas i innehållet: ${nyckel}`)
  return a
}

function falt(a: Avsnitt, namn: string): string {
  const v = a.falt[namn]
  if (v === undefined || v === '') throw new Error(`Fältet ${namn} saknas under ${a.nyckel ?? a.rubrik}`)
  return v
}

function faltEllerNull(a: Avsnitt, namn: string): string | null {
  const v = falt(a, namn)
  return v === 'null' ? null : v
}

/** Tabellen under det avsnitt vars rubrik börjar med `start`. */
function tabellUnder(avs: Avsnitt[], start: string, index = 0): string[][] {
  const a = avs.find((x) => x.rubrik.startsWith(start))
  const t = a?.tabeller[index]
  if (!t) throw new Error(`Tabellen saknas under "${start}"`)
  return t
}

/** Tar bort källhänvisningar i parentes sist, som "(skissen G4)". */
function utanKallhanvisning(s: string): string {
  return s.replace(/\s*\((skissen|textfacit)[^)]*\)\s*$/, '').trim()
}

/* ------------------------------------------------------- nycklarna */

const FAKTORER = ['agreeableness', 'extraversion', 'conscientiousness', 'openness', 'stability'] as const
const NIVAER = ['tydligtMindre', 'nagotMindre', 'somDeFlesta', 'nagotMer', 'tydligtMer'] as const
const SIDOR = ['mindre', 'somDeFlesta', 'mer'] as const
const FARGER = ['rod', 'gul', 'gron', 'bla'] as const

const FAKTOR_FOR_NAMN: Record<string, (typeof FAKTORER)[number]> = {
  Vänlighet: 'agreeableness',
  Utåtriktning: 'extraversion',
  Samvetsgrannhet: 'conscientiousness',
  Öppenhet: 'openness',
  Stabilitet: 'stability',
}

const FAKTOR_FOR_KORT: Record<string, (typeof FAKTORER)[number]> = {
  A: 'agreeableness',
  U: 'extraversion',
  S: 'conscientiousness',
  Ö: 'openness',
  St: 'stability',
}

/* ------------------------------------------------------- nivåtexter */

function nivaer() {
  const avs = parsa(lasFil('innehall-niva-texter.md'))
  const pol = tabellUnder(avs, '1. Personlighetsdragen')
  const huvud = pol[0]
  const kol = (n: string) => {
    const i = huvud.indexOf(n)
    if (i < 0) throw new Error(`Kolumnen ${n} saknas i polordstabellen`)
    return i
  }
  const betyder = tabellUnder(avs, '1.1')
  const andra = tabellUnder(avs, '1.2')
  const snabb = tabellUnder(avs, '4. Snabbtestet')

  const ordRad = (ord: string) => {
    const r = betyder.find((x) => x[0] === ord)
    if (!r) throw new Error(`"Vad orden betyder" saknar ${ord}`)
    return utanKallhanvisning(r[1])
  }

  const ut: Record<string, unknown> = {}
  for (const f of FAKTORER) {
    const r = pol.find((x) => x[0] === f)
    if (!r) throw new Error(`Polordet saknas för ${f}`)
    const namn = r[kol('Namn')]
    const lag = r[kol('lagPol')]
    const hog = r[kol('hogPol')]
    const a = andra.find((x) => x[0] === namn)
    if (!a) throw new Error(`"Den andra sidan" saknas för ${namn}`)
    const nivaTexter: Record<string, unknown> = {}
    for (const n of NIVAER) {
      const s = avsnittMedNyckel(avs, `${f}.${n}`)
      nivaTexter[n] = {
        rubrik: falt(s, 'rubrik'),
        iJobbet: falt(s, 'iJobbet'),
        iJobbetRapport: falt(s, 'iJobbetRapport'),
        styrkan: falt(s, 'styrkan'),
        baksidan: falt(s, 'baksidan'),
        kanLasasSom: falt(s, 'kanLasasSom'),
        fragaOm: faltEllerNull(s, 'fragaOm'),
      }
    }
    const troligen: Record<string, unknown> = {}
    for (const sida of SIDOR) {
      const t = snabb.find((x) => x[0] === `${f}.${sida}`)
      if (!t) throw new Error(`Snabbtestets rad saknas för ${f}.${sida}`)
      troligen[sida] = { rubrik: t[1], rad: t[2] }
    }
    ut[f] = {
      namn,
      undertext: r[kol('Undertext (B1, C1)')],
      polord: { mindre: lag, mer: hog },
      delningsord: { mindre: r[kol('Delningsform lagPol')], mer: r[kol('Delningsform hogPol')] },
      vadOrdenBetyder: { mindre: ordRad(lag), mer: ordRad(hog) },
      andraSidan: { mer: utanKallhanvisning(a[1]), mindre: utanKallhanvisning(a[2]) },
      nivaer: nivaTexter,
      troligen,
    }
  }

  const md = lasFil('innehall-niva-texter.md')
  const somDeFlesta = /För `somDeFlesta`: "([^"]+)"/.exec(md)?.[1]
  if (!somDeFlesta) throw new Error('Raden för somDeFlesta under "Den andra sidan" saknas')

  return { NIVAER: ut, ANDRA_SIDAN_SOM_DE_FLESTA: somDeFlesta }
}

/* ------------------------------------------------------- frågebanken */

const DEL_RIKTNING: Record<string, 'mer' | 'mindre'> = { hogre: 'mer', lagre: 'mindre' }

function fragor() {
  const avs = parsa(lasFil('innehall-fragebank.md'))
  const fraga = (a: Avsnitt) => ({
    text: falt(a, 'fraga'),
    varfor: falt(a, 'varfor'),
    lyssnarEfter: falt(a, 'lyssnarEfter'),
    exempelRedo: falt(a, 'exempelRedo'),
  })
  const drag: Record<string, unknown> = {}
  for (const f of FAKTORER) {
    const sidor: Record<string, unknown> = {}
    for (const s of SIDOR) sidor[s] = [1, 2].map((nr) => fraga(avsnittMedNyckel(avs, `${f}.${s}.${nr}`)))
    drag[f] = sidor
  }
  const delar: Record<string, Record<string, unknown>> = {}
  for (const a of avs) {
    const m = a.nyckel && /^([a-z]+)\.([a-z][0-9]_[a-z_]+)\.(hogre|lagre)$/.exec(a.nyckel)
    if (!m) continue
    ;(delar[m[2]] ??= {})[DEL_RIKTNING[m[3]]] = fraga(a)
  }
  return { FRAGOR: { drag, delar } }
}

/* ------------------------------------------------- färger och delar */

function fargerOchDelar() {
  const avs = parsa(lasFil('innehall-farg-och-delar.md'))
  const farger: Record<string, unknown> = {}
  for (const f of FARGER) {
    const a = avsnittMedNyckel(avs, `farg.${f}`)
    farger[f] = Object.fromEntries(
      ['namn', 'typnamn', 'djur', 'djurObestamd', 'kort', 'beskrivning', 'iJobbet', 'baksidan'].map((k) => [k, falt(a, k)])
    )
  }
  const m = avsnittMedNyckel(avs, 'farg.mittemellan')
  const mittemellan = Object.fromEntries(
    ['namn', 'typnamn', 'djur', 'beskrivning', 'iJobbet', 'baksidan', 'avslut', 'toppen'].map((k) => [k, falt(m, k)])
  )
  const tva: Record<string, Record<string, unknown>> = {}
  for (const a of avs) {
    const t = a.nyckel && /^tvaFarger\.([a-z]+)\.([a-z]+)$/.exec(a.nyckel)
    if (!t) continue
    ;(tva[t[1]] ??= {})[t[2]] = { forsta: falt(a, 'forsta'), inslag: falt(a, 'inslag') }
  }

  const delar: Record<string, unknown> = {}
  for (const start of ['3.1', '3.2', '3.3', '3.4', '3.5']) {
    const t = tabellUnder(avs, start)
    const huvud = t[0]
    const kol = (n: string) => {
      const i = huvud.indexOf(n)
      if (i < 0) throw new Error(`Kolumnen ${n} saknas i deltabellen ${start}`)
      return i
    }
    for (const r of t.slice(1)) {
      const anvands = (v: string) => (v.startsWith('(används inte)') ? null : v)
      delar[r[0]] = {
        namn: r[kol('namn')],
        undertext: r[kol('undertext')],
        hogFras: anvands(r[kol('hogFras')]),
        lagFras: anvands(r[kol('lagFras')]),
        situation: anvands(r[kol('situation')]),
      }
    }
  }

  const skiljer: Record<string, Record<string, unknown>> = {}
  for (const a of avs) {
    const s = a.nyckel && /^([a-z]+)\.([a-z][0-9]_[a-z_]+)\.(hogre|lagre)$/.exec(a.nyckel)
    if (!s) continue
    ;(skiljer[s[2]] ??= {})[DEL_RIKTNING[s[3]]] = { rubrik: falt(a, 'rubrik'), forklaring: falt(a, 'forklaring') }
  }

  return { FARGER: farger, MITTEMELLAN: mittemellan, TVA_FARGER: tva, DELAR: delar, SKILJER_KORT: skiljer }
}

/* ------------------------------------------------------ yrkesområdena */

function yrkesomraden() {
  const md = lasFil('innehall-yrkesomraden.md')
  const avs = parsa(md)
  const omraden: unknown[] = []
  const namnTillId = new Map<string, string>()
  for (const a of avs) {
    const h = /^2\.\d+\s+(.+)$/.exec(a.rubrik)
    if (!h) continue
    const namn = h[1].trim()
    const id = falt(a, 'id')
    const krav = falt(a, 'krav')
      .split(',')
      .map((k) => k.trim())
      .map((k) => {
        const [kort, niva] = k.split(/\s+/)
        const faktor = FAKTOR_FOR_KORT[kort]
        if (!faktor || (niva !== 'hog' && niva !== 'mittPlus')) throw new Error(`Okänt krav "${k}" i ${namn}`)
        return { faktor, niva }
      })
    const delkravText = falt(a, 'delkrav')
    const delkrav =
      delkravText === 'inget'
        ? []
        : delkravText.split(';').map((d) => {
            const mm = /^\s*([a-z][0-9]_[a-z_]+)\s*(?:\([^)]*\))?\s*(hog|mittPlus)\s*$/.exec(d)
            if (!mm) throw new Error(`Okänt delkrav "${d}" i ${namn}`)
            return { del: mm[1], niva: mm[2] }
          })
    const styrka = falt(a, 'styrka')
    if (styrka !== 'A' && styrka !== 'B') throw new Error(`Okänd styrka i ${namn}`)
    omraden.push({ id, namn, krav, delkrav, bruka: falt(a, 'bruka'), kalla: falt(a, 'grupp'), styrka })
    namnTillId.set(namn, id)
  }
  if (omraden.length === 0) throw new Error('Inga yrkesområden hittades')

  const fraser = tabellUnder(avs, '3.3 Fraserna', 0)
  const dragFraser: Record<string, unknown> = {}
  for (const r of fraser.slice(1)) {
    const f = FAKTOR_FOR_NAMN[r[0]]
    if (!f) throw new Error(`Okänt personlighetsdrag i frastabellen: ${r[0]}`)
    dragFraser[f] = { krav: r[1], svarRedoFras: r[2], skalFras: r[3] }
  }
  const delFraser: Record<string, string> = {}
  for (const r of tabellUnder(avs, '3.3 Fraserna', 1).slice(1)) {
    const del = /^([a-z][0-9]_[a-z_]+)/.exec(r[0])?.[1]
    if (!del) throw new Error(`Okänd del i delfrastabellen: ${r[0]}`)
    delFraser[del] = r[1]
  }

  const gratis = tabellUnder(avs, '4.1 Regel')
    .slice(1)
    .map((r) => {
      const id = namnTillId.get(r[1])
      if (!id) throw new Error(`Gratiskontots område finns inte bland de 21: ${r[1]}`)
      return { kravprofil: r[0], omradeId: id }
    })

  return { YRKESOMRADEN: omraden, DRAG_FRASER: dragFraser, DEL_SVARREDO_FRASER: delFraser, GRATIS_MAPPNING: gratis }
}

/* ---------------------------------------------------------- skrivning */

function skriv(fil: string, kalla: string, typimport: string, data: Record<string, { typ: string; varde: unknown }>) {
  const rader = [
    '// GENERERAD FIL, redigeras aldrig för hand.',
    `// Källa: docs/design/personlighet-resultat-2026-12-15/${kalla}`,
    '// Kör om: npx tsx scripts/personlighet/importera-innehall.ts',
    '',
    typimport,
    '',
  ]
  for (const [namn, { typ, varde }] of Object.entries(data)) {
    rader.push(`export const ${namn}: ${typ} = ${JSON.stringify(varde, null, 2)}`, '')
  }
  fs.writeFileSync(path.join(MAL, fil), rader.join('\n'), 'utf8')
  console.log(`skrev ${fil}`)
}

function main() {
  fs.mkdirSync(MAL, { recursive: true })

  const n = nivaer()
  skriv('nivaer.data.ts', 'innehall-niva-texter.md', "import type { Faktor } from '../typer'\nimport type { DragInnehall } from './typer'", {
    NIVAER: { typ: 'Record<Faktor, DragInnehall>', varde: n.NIVAER },
    ANDRA_SIDAN_SOM_DE_FLESTA: { typ: 'string', varde: n.ANDRA_SIDAN_SOM_DE_FLESTA },
  })

  const f = fragor()
  skriv('fragor.data.ts', 'innehall-fragebank.md', "import type { Fragebank } from './typer'", {
    FRAGOR: { typ: 'Fragebank', varde: f.FRAGOR },
  })

  const fd = fargerOchDelar()
  skriv(
    'farger.data.ts',
    'innehall-farg-och-delar.md',
    "import type { Facet } from '@/lib/personalityTest/types'\nimport type { Farg, Riktning } from '../typer'\nimport type { DelInnehall, FargInnehall, MittemellanInnehall, SkiljerKort, TvaFargerText } from './typer'",
    {
      FARGER: { typ: 'Record<Farg, FargInnehall>', varde: fd.FARGER },
      MITTEMELLAN: { typ: 'MittemellanInnehall', varde: fd.MITTEMELLAN },
      TVA_FARGER: { typ: 'Record<Farg, Partial<Record<Farg, TvaFargerText>>>', varde: fd.TVA_FARGER },
      DELAR: { typ: 'Record<Facet, DelInnehall>', varde: fd.DELAR },
      SKILJER_KORT: { typ: 'Partial<Record<Facet, Partial<Record<Riktning, SkiljerKort>>>>', varde: fd.SKILJER_KORT },
    }
  )

  const y = yrkesomraden()
  skriv(
    'yrkesomraden.data.ts',
    'innehall-yrkesomraden.md',
    "import type { Facet } from '@/lib/personalityTest/types'\nimport type { Faktor } from '../typer'\nimport type { DragFraser, GratisMappning, Yrkesomrade } from './typer'",
    {
      YRKESOMRADEN: { typ: 'Yrkesomrade[]', varde: y.YRKESOMRADEN },
      DRAG_FRASER: { typ: 'Record<Faktor, DragFraser>', varde: y.DRAG_FRASER },
      DEL_SVARREDO_FRASER: { typ: 'Partial<Record<Facet, string>>', varde: y.DEL_SVARREDO_FRASER },
      GRATIS_MAPPNING: { typ: 'GratisMappning[]', varde: y.GRATIS_MAPPNING },
    }
  )
}

main()
