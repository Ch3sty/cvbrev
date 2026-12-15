// scripts/yrkessida/exempelbilder.ts
// =============================================================================
// Exemplets bild på yrkessidorna (SEO-avstämningen 2026-12-14, 2.1 punkt 6 och
// 3.3): en webp per yrke och dokument, 800 × 1131 (A4), med alt-text på sidan
// och i bildsajtkartan (src/components/publikt/yrkessida/bild.ts).
//
// Bilden är första sidan av exemplet i mallen Linne, ritad av mallmotorn i en
// webbläsare: samma ritaCv och ritaBrev som yrkessidan använder när någon byter
// mall (src/components/publikt/yrkessida/rita.ts, renderMallHtml och
// renderBrevHtml, samma renderare som PDF:en). Skriptet fotograferar arket i
// Chrome med dubbel upplösning och skalar ned till 800 × 1131.
//
// Typsnitten (/fonts/cv/...) serveras ur public/ i webbläsaren, så ingen server
// behöver köras. Rader som inte ryms ovanför sidans nedre marginal döljs, som
// vid en sidbrytning, så att ingen rad klipps mitt itu.
//
// Brevet bär dagens datum, som i mallvisaren. Kör om skriptet när exemplen
// skrivs om.
//
// Kör:
//   node node_modules/tsx/dist/cli.mjs scripts/yrkessida/exempelbilder.ts [slug ...]
//   CHROME_PATH=... om Chrome ligger någon annanstans.
//
// Ut: public/images/exempel/a4/cv/<slug>.webp och .../brev/<slug>.webp
// =============================================================================

import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'
import puppeteer from 'puppeteer'
import { exampleData as BREV } from '../../src/app/(public)/personligt-brev-exempel/[yrke]/exempel-data'
import { ritaBrev, ritaCv } from '../../src/components/publikt/yrkessida/rita'
import { BILD_BREDD, BILD_HOJD } from '../../src/components/publikt/yrkessida/bild'

const UT = 'public/images/exempel/a4'
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe'
/** A4 i CSS-pixlar (96 dpi), som mallmotorns ark. */
const A4_B = 794
const A4_H = 1123
/** Rader vars nederkant ligger under detta döljs (sidans nedre marginal). */
const NEDRE_MARGINAL = 56
const LOKAL = 'http://exempel.lokal/'

/* eslint-disable @typescript-eslint/no-explicit-any */

/** CV-datan står i sidans page.tsx; objektet är ren data och läses därifrån. */
function cvData(): Record<string, any> {
  const kalla = fs.readFileSync('src/app/(public)/cv-exempel/[yrke]/page.tsx', 'utf8')
  const start = kalla.indexOf('const exampleData')
  const slut = kalla.indexOf('\n// Metadata ur samma')
  const kropp = kalla.slice(start, slut).replace(/^const exampleData: Record<string, any> =/, 'return ')
  return new Function(kropp)() as Record<string, any>
}

const TYP: Record<string, string> = {
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
}

async function main() {
  const valda = new Set(process.argv.slice(2))
  const CV = cvData()
  for (const t of ['cv', 'brev']) fs.mkdirSync(path.join(UT, t), { recursive: true })

  const jobb: { ut: string; html: string }[] = []
  for (const [slug, d] of Object.entries(CV))
    if (!valda.size || valda.has(slug)) jobb.push({ ut: path.join(UT, 'cv', `${slug}.webp`), html: ritaCv(d.exempelCV, 'linne') })
  for (const [slug, d] of Object.entries(BREV as Record<string, any>))
    if (!valda.size || valda.has(slug)) jobb.push({ ut: path.join(UT, 'brev', `${slug}.webp`), html: ritaBrev(d.exempelBrev, 'linne') })

  const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage'] })
  try {
    const page = await browser.newPage()
    await page.setViewport({ width: A4_B, height: A4_H, deviceScaleFactor: 2 })
    await page.setRequestInterception(true)
    page.on('request', (req) => {
      const url = req.url()
      if (!url.startsWith(LOKAL)) return void req.continue()
      if (url === LOKAL) return void req.respond({ status: 200, contentType: 'text/html', body: '<!doctype html><title>ark</title>' })
      const fil = path.join('public', decodeURIComponent(new URL(url).pathname))
      if (!fs.existsSync(fil) || !fs.statSync(fil).isFile()) return void req.respond({ status: 404, body: '' })
      void req.respond({ status: 200, contentType: TYP[path.extname(fil)] ?? 'application/octet-stream', body: fs.readFileSync(fil) })
    })

    // Arket får den lokala adressens ursprung, så att typsnitten hämtas därifrån.
    await page.goto(LOKAL, { waitUntil: 'load' })

    let n = 0
    for (const { ut, html } of jobb) {
      await page.setContent(html.replace('<head>', `<head><base href="${LOKAL}">`), { waitUntil: 'load' })
      await page.evaluate(async () => {
        await document.fonts.ready
        await Promise.all([...document.images].map((i) => (i.complete ? null : new Promise((r) => (i.onload = i.onerror = r)))))
      })
      // Sidbrytning: dölj rader och block som inte ryms på första sidan, och en
      // rubrik som blir stående sist utan text under sig.
      await page.evaluate((grans: number) => {
        const blad = [...document.body.querySelectorAll<HTMLElement>('li, p, h1, h2, h3, h4, dt, dd, tr, div, span')].filter(
          (e) => e.innerText.trim() && ![...e.children].some((c) => getComputedStyle(c).display !== 'inline'),
        )
        for (const e of blad) if (e.getBoundingClientRect().bottom > grans) e.style.visibility = 'hidden'
        const synliga = blad.filter((e) => e.style.visibility !== 'hidden')
        for (const h of document.body.querySelectorAll<HTMLElement>('h2, h3')) {
          const r = h.getBoundingClientRect()
          if (r.bottom > grans) continue
          if (!synliga.some((e) => e !== h && !h.contains(e) && e.getBoundingClientRect().top >= r.bottom - 1)) h.style.visibility = 'hidden'
        }
      }, A4_H - NEDRE_MARGINAL)
      const png = await page.screenshot({ clip: { x: 0, y: 0, width: A4_B, height: A4_H }, type: 'png' })
      await sharp(png).resize(BILD_BREDD, BILD_HOJD, { fit: 'fill' }).webp({ quality: 82 }).toFile(ut)
      n++
    }
    console.log(`${n} bilder i ${UT}`)
  } finally {
    await browser.close()
  }
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
