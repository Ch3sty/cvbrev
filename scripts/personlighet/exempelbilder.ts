/**
 * Exempelrapportens fyra uppslag som webp för publika sidan
 * (docs/plan-personlighet-resultat-2026-12.md P5, skissen I3).
 *
 *   npx tsx scripts/personlighet/exempelbilder.ts
 *
 * Ur samma mall som PDF:en och visningen: omslaget, sammanfattningen, första
 * sidan med frågor och första sidan med yrkesområden, med bandet "Exempel.
 * Sara är påhittad.". Skrivs till public/personlighet/ och committas. Kör om
 * när rapportmallen ändras. En webbläsare, stängs efteråt.
 */
import fs from 'node:fs'
import path from 'node:path'
import puppeteer from 'puppeteer'
import { rapportHtml, rapportSidorHtml } from '@/lib/personlighet/rapport/mall'
import { saraRapportIndata } from '@/lib/personlighet/rapport/exempel'
import { rapportFontFaceInbaddad } from '@/lib/personlighet/rapport/typsnitt.server'
import { EXEMPEL_BILDER } from '@/lib/personlighet/rapport/exempelbilder'

async function main() {
  const inn = { ...saraRapportIndata(), exempel: true }
  const { sidor } = rapportSidorHtml(inn)
  const html = rapportHtml(inn, { fontFace: rapportFontFaceInbaddad() })
  const ut = path.join(process.cwd(), 'public', 'personlighet')
  fs.mkdirSync(ut, { recursive: true })
  const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox', '--font-render-hinting=none'] })
  try {
    const page = await browser.newPage()
    // 560 px bred sida, dubbel täthet: skarp på mobil och i fyra spalter på desktop.
    await page.setViewport({ width: 560, height: 800, deviceScaleFactor: 2 })
    await page.setContent(html.replace('.rpt .rp{width:210mm;height:297mm;aspect-ratio:auto;', '.rpt .rp{width:560px;height:auto;aspect-ratio:210/297;'), { waitUntil: 'load' })
    await page.evaluate(() => document.fonts.ready.then(() => true))
    const sektioner = await page.$$('section.rp')
    for (const b of EXEMPEL_BILDER) {
      const i = sidor.findIndex((s) => s.typ === b.typ)
      if (i < 0) throw new Error(`Sidan ${b.typ} saknas`)
      const fil = path.join(ut, b.fil)
      await sektioner[i].screenshot({ path: fil as `${string}.webp`, type: 'webp', quality: 82 })
      console.log('Skrev', fil, fs.statSync(fil).size, 'byte')
    }
  } finally {
    await browser.close()
  }
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
