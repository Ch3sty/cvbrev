// scripts/yrkessida/exempelbilder.ts
// =============================================================================
// Exemplets bild på yrkessidorna (SEO-avstämningen 2026-12-14, 2.1 punkt 6 och
// 3.3): en webp per yrke och dokument, 800 × 1131 (A4), med alt-text på sidan
// och i bildsajtkartan. Första sidan av exemplet satt som mallen Linne: namn,
// titel och kontakt överst, sedan avsnitten med exemplets riktiga text.
//
// Ingen webbläsare (svepets regel): arket ritas som SVG och görs om till webp
// med sharp (librsvg), samma väg som yrkeskortens bilder
// (scripts/galleri/yrkeskort-bilder.ts). Radbrytningen räknas här med en
// uppskattad teckenbredd. Bilden ska därför bytas mot en bild ur PDF-motorn när
// den kan ritas med en webbläsare i slutkontrollen; adressen är densamma.
//
// Kör:
//   node node_modules/tsx/dist/cli.mjs scripts/yrkessida/exempelbilder.ts [slug ...]
//
// Ut: public/images/exempel/a4/cv/<slug>.webp och .../brev/<slug>.webp
// Kör om skriptet när exemplen skrivs om.
// =============================================================================

import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'
import { exampleData as BREV } from '../../src/app/(public)/personligt-brev-exempel/[yrke]/exempel-data'
import { brevStycken } from '../../src/components/publikt/innehall/exempel/exempel-data'

const UT = 'public/images/exempel/a4'
const B = 800
const H = 1131
const MARG = 64
const INNER = B - 2 * MARG
const FONT = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const SERIF = "Georgia, 'Times New Roman', serif"
const ACCENT = '#1F3A5F'
const INK = '#1C1917'
const INK2 = '#57534E'

/* eslint-disable @typescript-eslint/no-explicit-any */

/** CV-datan står i sidans page.tsx; objektet är ren data och läses därifrån. */
function cvData(): Record<string, any> {
  const kalla = fs.readFileSync('src/app/(public)/cv-exempel/[yrke]/page.tsx', 'utf8')
  const start = kalla.indexOf('const exampleData')
  const slut = kalla.indexOf('\n// Metadata ur samma')
  const kropp = kalla.slice(start, slut).replace(/^const exampleData: Record<string, any> =/, 'return ')
  return new Function(kropp)() as Record<string, any>
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

function bryt(text: string, px: number, bredd: number, em = 0.5): string[] {
  const perRad = Math.max(8, Math.floor(bredd / (px * em)))
  const rader: string[] = []
  let rad = ''
  for (const o of String(text).replace(/\s+/g, ' ').trim().split(' ')) {
    if (!rad) rad = o
    else if ((rad + ' ' + o).length <= perRad) rad += ' ' + o
    else {
      rader.push(rad)
      rad = o
    }
  }
  if (rad) rader.push(rad)
  return rader
}

/** Ett ark som fylls uppifrån och slutar när sidan är full. */
class Ark {
  y = MARG
  delar: string[] = []
  full = false
  plats(h: number) {
    if (this.y + h > H - MARG) this.full = true
    return !this.full
  }
  text(s: string, px: number, opt: { fet?: boolean; farg?: string; x?: number; font?: string; luft?: number; spar?: number } = {}) {
    const rh = Math.round(px * 1.4)
    if (!this.plats(rh)) return
    this.delar.push(
      `<text x="${opt.x ?? MARG}" y="${this.y + px}" font-family="${opt.font ?? FONT}" font-size="${px}" ${opt.fet ? 'font-weight="700"' : ''} ${
        opt.spar ? `letter-spacing="${opt.spar}"` : ''
      } fill="${opt.farg ?? INK}">${esc(s)}</text>`,
    )
    this.y += rh + (opt.luft ?? 0)
  }
  stycke(s: string, px: number, opt: { x?: number; farg?: string; luft?: number; punkt?: boolean } = {}) {
    const x = opt.x ?? MARG
    const rader = bryt(s, px, INNER - (x - MARG) - (opt.punkt ? 16 : 0))
    rader.forEach((r, i) => {
      if (opt.punkt && i === 0 && this.plats(px * 1.4)) this.delar.push(`<circle cx="${x + 4}" cy="${this.y + px * 0.62}" r="2.6" fill="${INK2}"/>`)
      this.text(r, px, { x: x + (opt.punkt ? 16 : 0), farg: opt.farg })
    })
    this.y += opt.luft ?? 0
  }
  rubrik(s: string) {
    this.y += 10
    if (!this.plats(40)) return
    this.text(s.toUpperCase(), 14, { fet: true, farg: ACCENT, spar: 1.5 })
    this.delar.push(`<rect x="${MARG}" y="${this.y - 4}" width="${INNER}" height="1.5" fill="${ACCENT}" opacity=".35"/>`)
    this.y += 8
  }
  svg() {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${B}" height="${H}" viewBox="0 0 ${B} ${H}"><rect width="${B}" height="${H}" fill="#fff"/>${this.delar.join('')}</svg>`
  }
}

function cvArk(cv: any): string {
  const a = new Ark()
  a.text(cv.namn, 34, { fet: true, font: SERIF })
  if (cv.titel) a.stycke(cv.titel, 17, { farg: INK2 })
  const k = cv.kontakt ?? {}
  a.text([k.telefon, k.epost, k.plats].filter(Boolean).join('  ·  '), 13, { farg: INK2, luft: 6 })
  if (cv.profil) {
    a.rubrik('Profil')
    a.stycke(cv.profil, 14, { luft: 4 })
  }
  if (Array.isArray(cv.erfarenhet) && cv.erfarenhet.length) {
    a.rubrik('Arbetslivserfarenhet')
    for (const e of cv.erfarenhet) {
      a.text(`${e.titel}${e.period ? `   ${e.period}` : ''}`, 15, { fet: true })
      if (e.arbetsgivare) a.text(e.arbetsgivare, 13.5, { farg: INK2 })
      for (const b of (e.beskrivning ?? []) as string[]) a.stycke(b, 13.5, { punkt: true })
      a.y += 6
    }
  }
  if (Array.isArray(cv.utbildning) && cv.utbildning.length) {
    a.rubrik('Utbildning')
    for (const u of cv.utbildning) {
      a.text(`${u.titel}${u.period ? `   ${u.period}` : ''}`, 15, { fet: true })
      if (u.skola) a.text(u.skola, 13.5, { farg: INK2, luft: 4 })
    }
  }
  const komp = [...(cv.kompetenser?.tekniska ?? []), ...(cv.kompetenser?.personliga ?? [])] as string[]
  if (komp.length) {
    a.rubrik('Kompetenser')
    a.stycke(komp.join('  ·  '), 13.5)
  }
  return a.svg()
}

function brevArk(b: any): string {
  const a = new Ark()
  a.text(b.namn, 30, { fet: true, font: SERIF })
  a.text([b.adress ?? b.stad, b.telefon, b.epost].filter(Boolean).join('  ·  '), 13, { farg: INK2, luft: 18 })
  if (b.arbetsgivare) a.text(b.arbetsgivare, 15, { fet: true })
  if (b.roll) a.stycke(b.roll, 14.5, { farg: INK2, luft: 14 })
  const { halsning, stycken, avslut } = brevStycken(b.brevText ?? '')
  if (halsning) a.text(halsning, 15, { luft: 6 })
  for (const s of stycken) a.stycke(s, 15, { luft: 10 })
  if (avslut) for (const r of String(avslut).split('\n')) a.text(r, 15)
  return a.svg()
}

async function main() {
  const valda = new Set(process.argv.slice(2))
  const CV = cvData()
  for (const t of ['cv', 'brev']) fs.mkdirSync(path.join(UT, t), { recursive: true })
  const jobb: [string, string][] = []
  for (const [slug, d] of Object.entries(CV)) if (!valda.size || valda.has(slug)) jobb.push([path.join(UT, 'cv', `${slug}.webp`), cvArk(d.exempelCV)])
  for (const [slug, d] of Object.entries(BREV as Record<string, any>))
    if (!valda.size || valda.has(slug)) jobb.push([path.join(UT, 'brev', `${slug}.webp`), brevArk(d.exempelBrev)])
  for (const [ut, svg] of jobb) {
    await sharp(Buffer.from(svg)).webp({ quality: 80 }).toFile(ut)
  }
  console.log(`${jobb.length} bilder i ${UT}`)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
