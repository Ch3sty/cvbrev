/**
 * Renderar personlighetsrapporten och kontrollerar varje sida
 * (docs/plan-personlighet-resultat-2026-12.md P5).
 *
 *   npx tsx scripts/personlighet/rapport-sidor.ts [utmapp]
 *
 * För Saras exempelrapport och några påhittade profiler som drar i
 * kanterna (flest frågor, mittemellan, långt namn): PDF med samma kedja som
 * rutten (puppeteer, typsnitten inbäddade), en PNG per sida och en kontroll
 * per sida av att inget klipps (innehållet ryms ovanför sidfoten, inget
 * sticker ut åt sidan), att inga sidor är tomma, att typsnitten är laddade
 * och att PDF:en har lika många sidor som mallen. En webbläsare åt gången,
 * stängs efteråt. Utmappen ligger utanför git (standard: os.tmpdir()).
 */
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import puppeteer from 'puppeteer'
import { rapportHtml, rapportSidorHtml } from '@/lib/personlighet/rapport/mall'
import { saraRapportIndata, saraResultat } from '@/lib/personlighet/rapport/exempel'
import { rapportFontFaceInbaddad } from '@/lib/personlighet/rapport/typsnitt.server'
import type { RapportIndata } from '@/lib/personlighet/rapport/data'
import { raknaFarg } from '@/lib/personlighet/farg'
import { arNara } from '@/lib/personlighet/nara'
import { niva3, niva5 } from '@/lib/personlighet/niva'
import { skiljer } from '@/lib/personlighet/skiljer'
import { stickerUt } from '@/lib/personlighet/sticker-ut'
import { ALLA_DELAR } from '@/lib/personlighet/norm'
import { ALLA_FAKTORER, type Faktor, type PersonlighetResultat } from '@/lib/personlighet/typer'
import type { Facet } from '@/lib/personalityTest/types'

function profil(z: Record<Faktor, number>, delZ: Record<Facet, number>): PersonlighetResultat {
  return {
    ...saraResultat(),
    drag: Object.fromEntries(ALLA_FAKTORER.map((f) => [f, { z: z[f], niva: niva5(z[f]), nara: arNara(z[f]) }])) as PersonlighetResultat['drag'],
    stickerUt: stickerUt(z),
    farg: raknaFarg(z.extraversion, z.agreeableness),
    delar: Object.fromEntries(ALLA_DELAR.map((d) => [d, { z: delZ[d], niva: niva3(delZ[d]) }])),
    skiljer: skiljer(z, delZ),
  }
}

/** Delar för en rak, utåtriktad och flexibel profil med tre delar som drar emot. */
function delarRak(d: Facet): number {
  if (d.startsWith('a')) return d === 'a3_altruism' ? 0.6 : -1.4
  if (d.startsWith('e')) return d === 'e2_gregariousness' ? -0.5 : 1.6
  if (d.startsWith('c')) return d === 'c2_orderliness' ? 0.4 : -1.3
  return 0.9
}

const sara = saraRapportIndata()
const FALL: Array<{ namn: string; inn: RapportIndata }> = [
  { namn: 'sara-exempel', inn: { ...sara, exempel: true } },
  { namn: 'sara-riktig', inn: { ...sara, exempel: false } },
  {
    namn: 'rak-utatriktad-langt-namn',
    inn: {
      resultat: profil(
        { agreeableness: -1.6, extraversion: 1.8, conscientiousness: -1.4, openness: 1.3, stability: 1.5 },
        Object.fromEntries(ALLA_DELAR.map((d) => [d, delarRak(d)])) as Record<Facet, number>
      ),
      profil: { namn: 'Maria-Josefina Åkerström Öhlén Lindqvist', datum: '2026-12-15T08:00:00.000Z' },
      arbetsstil: sara.arbetsstil,
    },
  },
  {
    // Ägarens fall 2026-12-15: tre drag tätt ihop längst till vänster i jämförelsekurvan.
    namn: 'tre-tatt-till-vanster',
    inn: {
      resultat: profil(
        { agreeableness: -2.3, extraversion: 0.2, conscientiousness: -1.9, openness: -2.1, stability: 0.3 },
        Object.fromEntries(ALLA_DELAR.map((d) => [d, 0])) as Record<Facet, number>
      ),
      profil: { namn: 'Kim Testsson', datum: '2026-12-15T08:00:00.000Z' },
      arbetsstil: null,
    },
  },
  {
    namn: 'tre-tatt-till-hoger',
    inn: {
      resultat: profil(
        { agreeableness: 2.4, extraversion: -0.1, conscientiousness: 2.6, openness: 0.2, stability: 2.5 },
        Object.fromEntries(ALLA_DELAR.map((d) => [d, 0])) as Record<Facet, number>
      ),
      profil: { namn: 'Kim Testsson', datum: '2026-12-15T08:00:00.000Z' },
      arbetsstil: null,
    },
  },
  {
    namn: 'mittemellan-utan-namn',
    inn: {
      resultat: profil(
        { agreeableness: 0.1, extraversion: -0.2, conscientiousness: 0.2, openness: -0.1, stability: 0.05 },
        Object.fromEntries(ALLA_DELAR.map((d) => [d, 0])) as Record<Facet, number>
      ),
      profil: { namn: null, datum: null },
      arbetsstil: null,
    },
  },
]

async function main() {
  const ut = process.argv[2] ?? path.join(os.tmpdir(), 'personlighetsrapport')
  fs.mkdirSync(ut, { recursive: true })
  const fontFace = rapportFontFaceInbaddad()
  const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox', '--font-render-hinting=none'] })
  let fel = 0
  try {
    for (const fall of FALL) {
      const { sidor } = rapportSidorHtml(fall.inn)
      const html = rapportHtml(fall.inn, { fontFace })
      const page = await browser.newPage()
      await page.setViewport({ width: 794, height: 1123, deviceScaleFactor: 1.5 })
      await page.emulateMediaType('print')
      const t0 = Date.now()
      await page.setContent(html, { waitUntil: 'load' })
      await page.evaluate(() => document.fonts.ready)
      const kontroll = await page.evaluate(() => {
        const ut: string[] = []
        const familjer = ["600 12px 'Rapport Serif'", "400 12px 'Rapport Sans'", "600 12px 'Rapport Sans'"]
        for (const f of familjer) if (!document.fonts.check(f)) ut.push(`typsnitt saknas: ${f}`)
        const laddade = [...document.fonts].filter((f) => f.status === 'loaded').map((f) => `${f.family} ${f.weight} ${f.style}`)
        document.querySelectorAll<HTMLElement>('section.rp').forEach((s) => {
          const nr = s.dataset.sida
          const inre = s.querySelector<HTMLElement>('.rp-inre')!
          const fot = s.querySelector<HTMLElement>('.rp-fot')!
          const sr = s.getBoundingClientRect()
          if (inre.scrollHeight > inre.clientHeight + 1) ut.push(`sida ${nr}: innehållet är ${inre.scrollHeight - inre.clientHeight}px för högt`)
          const ft = fot.getBoundingClientRect().top
          const barn = [...inre.children].filter((c) => c !== fot) as HTMLElement[]
          const sista = barn[barn.length - 1]
          if (sista && sista.getBoundingClientRect().bottom > ft + 1) ut.push(`sida ${nr}: innehållet går in i sidfoten`)
          s.querySelectorAll<HTMLElement>('*').forEach((el) => {
            const r = el.getBoundingClientRect()
            if (r.width && (r.right > sr.right + 0.5 || r.left < sr.left - 0.5)) ut.push(`sida ${nr}: <${el.tagName.toLowerCase()} class="${el.getAttribute('class') ?? ''}"> sticker ut åt sidan`)
          })
          const text = (inre.innerText || '').replace(/\s+/g, ' ').trim()
          if (text.length < 200 && !s.classList.contains('omslag')) ut.push(`sida ${nr}: nästan tom (${text.length} tecken)`)
          if (sista) s.dataset.ledigt = String(Math.round(ft - sista.getBoundingClientRect().bottom))
        })
        const ledigt = [...document.querySelectorAll<HTMLElement>('section.rp')].map((s) => `${s.dataset.sida}:${s.dataset.ledigt}`)
        // Verkliga höjder i cqw för frågorna och yrkesområdena, för att kalibrera sidindelningen (sidor.ts).
        const matt: Record<string, string> = {}
        for (const [namn, sel] of [['fragor', '.rp-fraga'], ['grupper', '.rp-grupp'], ['yrken', '.rp-yrke'], ['huvud', '.ry-huvud']]) {
          matt[namn] = [...document.querySelectorAll(sel)]
            .map((e) => ((e.getBoundingClientRect().height / (e.closest('section.rp') as HTMLElement).getBoundingClientRect().width) * 100).toFixed(1))
            .join(' ')
        }
        const allText = document.body.innerText
        if (/av 100|\d+\s?%|—|–/.test(allText)) ut.push('förbjudet: "av 100", procent eller tankstreck i texten')
        if (!/[åäöÅÄÖ]/.test(allText)) ut.push('inga svenska tecken hittades')
        return { ut, laddade, ledigt, matt }
      })
      const pdf = await page.pdf({ format: 'A4', printBackground: true, preferCSSPageSize: true, margin: { top: '0', right: '0', bottom: '0', left: '0' } })
      const ms = Date.now() - t0
      fs.writeFileSync(path.join(ut, `${fall.namn}.pdf`), pdf)
      const pdfText = Buffer.from(pdf).toString('latin1')
      const pdfSidor = (pdfText.match(/\/Type\s*\/Page[^s]/g) ?? []).length
      if (pdfSidor !== sidor.length) kontroll.ut.push(`PDF:en har ${pdfSidor} sidor, mallen ${sidor.length}`)
      const inbaddade = [...new Set(pdfText.match(/\/FontName\s*\/[A-Z]{6}\+[A-Za-z0-9-]+/g) ?? [])]
      if (!inbaddade.length) kontroll.ut.push('inga inbäddade typsnitt i PDF:en')
      const sektioner = await page.$$('section.rp')
      for (let i = 0; i < sektioner.length; i++) {
        await sektioner[i].screenshot({ path: path.join(ut, `${fall.namn}-${String(i + 1).padStart(2, '0')}.png`) as `${string}.png` })
      }
      await page.close()
      console.log(`\n${fall.namn}: ${sidor.length} sidor (${sidor.map((s) => s.typ).join(', ')}), ${pdf.length} byte, ${ms} ms`)
      console.log(`  typsnitt laddade: ${[...new Set(kontroll.laddade)].join(', ')}`)
      console.log(`  inbäddade i PDF:en: ${inbaddade.map((f) => f.replace(/\/FontName\s*\//, '')).join(', ')}`)
      console.log(`  ledigt ovanför sidfoten (px): ${kontroll.ledigt.join(' ')}`)
      if (process.env.MATT) console.log('  matt', JSON.stringify(kontroll.matt))
      if (kontroll.ut.length) {
        fel += kontroll.ut.length
        for (const f of kontroll.ut) console.log(`  FEL ${f}`)
      } else console.log('  inga fel')
    }
  } finally {
    await browser.close()
  }
  console.log(`\nBilder och PDF:er i ${ut}`)
  if (fel) process.exit(1)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
