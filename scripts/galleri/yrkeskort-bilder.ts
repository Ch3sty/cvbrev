// scripts/galleri/yrkeskort-bilder.ts
// =============================================================================
// Yrkeskortens bilder i gallerisystemet (skissen
// docs/design/skiss-gallerisystem-2026-12-14.html, del A och D, och
// SEO-avstämningen 2026-12-14 avsnitt 2.2 punkt 8): en statisk webp per yrke
// och dokument, 800 × 500, med yrkets illustration på vit skiva och en riktig
// bit av exemplet på en lapp, en mening inringad i orange.
//
// Ingen webbläsare: scenen ritas som SVG och görs om till webp med sharp
// (librsvg). Radbrytningen räknas här, med en uppskattad teckenbredd.
//
// Kör:
//   node node_modules/tsx/dist/cli.mjs scripts/galleri/yrkeskort-bilder.ts
//   ... --torr   skriver bara datafilen, inga bilder
//
// Ut:
//   public/images/exempel/kort/cv/<slug>.webp och .../brev/<slug>.webp
//   src/components/galleri/yrkeskort-data.json  (namn, titel, mening, sökvolym per yrke)
//
// Texten läses ur exempeldatan (CV: src/app/(public)/cv-exempel/[yrke]/page.tsx,
// brev: src/app/(public)/personligt-brev-exempel/[yrke]/exempel-data.ts).
// Kör om skriptet när exemplen skrivs om, så att lappen följer texten.
// =============================================================================

import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'
import { exampleData as BREV } from '../../src/app/(public)/personligt-brev-exempel/[yrke]/exempel-data'
import { CV_GALLERI, BREV_GALLERI } from '../../src/app/(public)/exempel/components/galleri-data'
import { BRANSCH_IKONER, YRKES_IKONER, type BranschIkon } from '../../src/components/galleri/ikon-data'

const TORR = process.argv.includes('--torr')
const UT = 'public/images/exempel/kort'
const DATA = 'src/components/galleri/yrkeskort-data.json'
const CV_KALLA = 'src/app/(public)/cv-exempel/[yrke]/page.tsx'

const B = 800
const H = 500

const FARG = {
  cv: { ton: '#D7ECEA', vagg: '#113538', ljus: '#7FCFCA' },
  brev: { ton: '#F0DCE8', vagg: '#3A1930', ljus: '#E29DCB' },
} as const

const KAT_IKON: Record<string, BranschIkon> = {
  vard: 'vard',
  tech: 'tech',
  teknik: 'tech',
  industri: 'industri',
  ekonomi: 'ekonomi',
  service: 'service',
  logistik: 'logistik',
  utbildning: 'utbildning',
  'offentlig-sektor': 'offentlig',
  hantverk: 'hantverk',
  student: 'student',
}
/** Samma regel som yrkesIkon() i src/components/galleri/data.ts. */
const YRKE_IKON_ALIAS: Record<string, string> = {
  'servitris-restaurangbitrade': 'servitris',
  kundtjanstmedarbetare: 'kundtjanst',
}

/* ------------------------------------------------------------ CV-texten */
function cvText(slug: string, kalla: string) {
  const start = kalla.indexOf(`\n  '${slug}': {`)
  if (start < 0) return null
  const nasta = kalla.slice(start + 5).search(/\n {2}'[a-z0-9-]+': \{/)
  const block = nasta < 0 ? kalla.slice(start) : kalla.slice(start, start + 5 + nasta)
  const str = (falt: string, i = 0) => {
    const re = new RegExp(`${falt}:\\s*(['"\`])((?:\\\\.|(?!\\1)[\\s\\S])*)\\1`)
    const m = block.slice(i).match(re)
    return m ? m[2].replace(/\\'/g, "'").replace(/\\"/g, '"') : ''
  }
  const sok = block.match(/sokvolym:\s*(\d+)/)
  const cvStart = block.indexOf('exempelCV')
  if (cvStart < 0) return null
  return {
    namn: str('namn', cvStart),
    titel: str('titel', cvStart),
    profil: str('profil', cvStart),
    sokvolym: sok ? Number(sok[1]) : 0,
  }
}

function meningar(text: string): string[] {
  return (text.replace(/\s+/g, ' ').match(/[^.!?]+[.!?]+/g) ?? [text]).map((s) => s.trim()).filter(Boolean)
}

/** Första meningen i profilen, högst 150 tecken. */
function cvMening(profil: string): string {
  const m = meningar(profil)[0] ?? profil
  return m.length <= 150 ? m : m.slice(0, 147).replace(/\s+\S*$/, '') + ' …'
}

/** En konkret mening ur brevets brödtext: helst med ett tal, 50 till 140 tecken. */
function brevMening(brevText: string): string {
  const stycken = brevText
    .split(/\n\s*\n/)
    .map((s) => s.trim())
    .filter((s) => s && !/^(hej|bästa|till)\b/i.test(s) && !/^(med vänlig|varma|vänliga|bästa) hälsning/i.test(s))
  const kropp = stycken.slice(0, -1)
  const alla = kropp.flatMap(meningar)
  const lagom = alla.filter((s) => s.length >= 50 && s.length <= 140)
  return lagom.find((s) => /\d/.test(s)) ?? lagom[1] ?? lagom[0] ?? alla[0] ?? ''
}

/* --------------------------------------------------------------- SVG */
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** Radbrytning med uppskattad teckenbredd (Segoe UI/Arial, ungefär 0,5 em). */
function brytRader(text: string, fontPx: number, bredd: number, maxRader: number, em = 0.5): string[] {
  const perRad = Math.max(8, Math.floor(bredd / (fontPx * em)))
  const ord = text.split(/\s+/)
  const rader: string[] = []
  let rad = ''
  for (const o of ord) {
    if (!rad) rad = o
    else if ((rad + ' ' + o).length <= perRad) rad += ' ' + o
    else {
      rader.push(rad)
      rad = o
    }
  }
  if (rad) rader.push(rad)
  if (rader.length > maxRader) {
    const kvar = rader.slice(0, maxRader)
    kvar[maxRader - 1] = kvar[maxRader - 1].replace(/[\s,.;:]*\S*$/, '') + ' …'
    return kvar
  }
  return rader
}

const FONT = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

function scen(typ: 'cv' | 'brev', ikonKey: string, arBransch: boolean, lapp: { ovan: string; namn: string; etikett?: string; mening: string }) {
  const f = FARG[typ]
  const ikonSvg = (YRKES_IKONER[ikonKey] ?? BRANSCH_IKONER[ikonKey as BranschIkon] ?? '')
    .replace(/class="f"/g, `fill="${f.ljus}"`)
    .replace(/class="v"/g, 'fill="#fff"')
  // Skivan: 34cqw (272 px) för yrkets bild, 26cqw (208 px) och blekare för branschens.
  const d = arBransch ? 208 : 272
  const cx = arBransch ? 72 + d / 2 : 56 + d / 2
  const cy = arBransch ? 104 + d / 2 : 72 + d / 2
  const ik = d * 0.64
  const skala = ik / 48

  // Lappen: 464 px bred, vriden 3 grader, innehållet 384 px.
  const lx = 368
  const ly = 72
  const inner = 384
  const pad = 40
  let y = pad
  const delar: string[] = []
  if (typ === 'cv') {
    delar.push(`<text x="${pad}" y="${y + 32}" font-family="${FONT}" font-size="36" font-weight="800" fill="#1C1917">${esc(lapp.namn)}</text>`)
    y += 32 + 16
    for (const r of brytRader(lapp.ovan, 25, inner, 2)) {
      delar.push(`<text x="${pad}" y="${y + 22}" font-family="${FONT}" font-size="25" fill="#57534E">${esc(r)}</text>`)
      y += 31
    }
    y += 12
    delar.push(`<text x="${pad}" y="${y + 18}" font-family="${FONT}" font-size="20" font-weight="700" letter-spacing="2" fill="#6B645E">${esc(lapp.etikett ?? 'PROFIL')}</text>`)
    y += 18 + 16
  } else {
    for (const r of brytRader(lapp.ovan, 25, inner, 2)) {
      delar.push(`<text x="${pad}" y="${y + 22}" font-family="${FONT}" font-size="25" fill="#57534E">${esc(r)}</text>`)
      y += 31
    }
    y += 10
    delar.push(`<text x="${pad}" y="${y + 32}" font-family="${FONT}" font-size="36" font-weight="800" fill="#1C1917">${esc(lapp.namn)}</text>`)
    y += 32 + 18
  }
  // Den inringade meningen.
  const rader = brytRader(lapp.mening, 27, inner - 8, 4)
  const rh = 37
  const boxH = rader.length * rh + 26
  delar.push(`<rect x="${pad - 18}" y="${y}" width="${inner + 36}" height="${boxH}" rx="13" fill="#FBE3D0" stroke="#E07A2F" stroke-width="5"/>`)
  rader.forEach((r, i) => {
    delar.push(`<text x="${pad}" y="${y + 13 + 27 + i * rh}" font-family="${FONT}" font-size="27" fill="#1C1917">${esc(r)}</text>`)
  })
  y += boxH + 18
  for (const w of [1, 0.8, 1, 0.9, 0.7, 1]) {
    delar.push(`<rect x="${pad}" y="${y}" width="${inner * w}" height="10" rx="5" fill="#E3E1DC"/>`)
    y += 24
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${B}" height="${H}" viewBox="0 0 ${B} ${H}">
  <defs><clipPath id="r"><rect width="${B}" height="${H}"/></clipPath></defs>
  <g clip-path="url(#r)">
    <rect width="${B}" height="${H}" fill="${f.ton}"/>
    <circle cx="600" cy="136" r="360" fill="#fff" fill-opacity=".35"/>
    <g transform="translate(${lx} ${ly}) rotate(3 232 320)">
      <rect x="0" y="13" width="464" height="640" rx="16" fill="#000" fill-opacity=".1"/>
      <rect x="0" y="0" width="464" height="640" rx="16" fill="#fff"/>
      ${delar.join('\n      ')}
    </g>
    <circle cx="${cx}" cy="${cy + 13}" r="${d / 2}" fill="#000" fill-opacity=".09"/>
    <circle cx="${cx}" cy="${cy}" r="${d / 2}" fill="#fff" fill-opacity="${arBransch ? 0.85 : 1}"/>
    <g transform="translate(${cx - ik / 2} ${cy - ik / 2}) scale(${skala})" fill="none" stroke="${f.vagg}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" opacity="${arBransch ? 0.8 : 1}">
      ${ikonSvg}
    </g>
  </g>
</svg>`
}

/* -------------------------------------------------------------- körning */
type Rad = {
  slug: string
  kategori: string
  cv?: { namn: string; titel: string; mening: string; sokvolym: number }
  brev?: { namn: string; roll: string; mening: string; sokvolym: number }
}

async function main() {
  const kalla = fs.readFileSync(CV_KALLA, 'utf8')
  const rader: Rad[] = []
  const slugs = Array.from(new Set([...CV_GALLERI, ...BREV_GALLERI].map((y) => y.slug)))
  const fel: string[] = []
  for (const slug of slugs) {
    const g = CV_GALLERI.find((y) => y.slug === slug) ?? BREV_GALLERI.find((y) => y.slug === slug)!
    const rad: Rad = { slug, kategori: g.kategori }
    const cv = cvText(slug, kalla)
    if (cv && cv.namn && cv.profil) rad.cv = { namn: cv.namn, titel: cv.titel, mening: cvMening(cv.profil), sokvolym: cv.sokvolym }
    else fel.push(`cv:${slug}`)
    const b = BREV[slug]
    if (b?.exempelBrev?.brevText) {
      rad.brev = {
        namn: b.exempelBrev.namn,
        roll: b.exempelBrev.roll ?? g.namn,
        mening: brevMening(b.exempelBrev.brevText),
        sokvolym: Number(b.sokvolym) || 0,
      }
    } else fel.push(`brev:${slug}`)
    rader.push(rad)
  }

  const data: Record<string, Omit<Rad, 'slug'>> = {}
  for (const r of rader) data[r.slug] = { kategori: r.kategori, cv: r.cv, brev: r.brev }
  fs.writeFileSync(DATA, JSON.stringify(data, null, 1) + '\n')
  console.log(`Data: ${rader.length} yrken till ${DATA}`)
  if (fel.length) console.log(`Saknar text: ${fel.join(', ')}`)
  if (TORR) return

  for (const typ of ['cv', 'brev'] as const) fs.mkdirSync(path.join(UT, typ), { recursive: true })
  let n = 0
  for (const r of rader) {
    const egen = YRKE_IKON_ALIAS[r.slug] ?? r.slug
    const harEgen = Boolean(YRKES_IKONER[egen])
    const ikonKey = harEgen ? egen : KAT_IKON[r.kategori] ?? 'vard'
    if (r.cv) {
      const svg = scen('cv', ikonKey, !harEgen, { namn: r.cv.namn, ovan: r.cv.titel, mening: r.cv.mening })
      await sharp(Buffer.from(svg)).webp({ quality: 82 }).toFile(path.join(UT, 'cv', `${r.slug}.webp`))
      n++
    }
    if (r.brev) {
      const svg = scen('brev', ikonKey, !harEgen, { namn: 'Hej,', ovan: `Ansökan: ${r.brev.roll}`, mening: r.brev.mening })
      await sharp(Buffer.from(svg)).webp({ quality: 82 }).toFile(path.join(UT, 'brev', `${r.slug}.webp`))
      n++
    }
  }
  console.log(`Bilder: ${n} webp i ${UT}`)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
