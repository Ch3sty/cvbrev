/**
 * Tabellerna i artiklarna fyller sin ram (2026-12-21).
 *
 * Renderar artiklar med tabeller i Chrome, desktop 1280 och Pixel 7, och mäter
 * för varje tabell i .artikel-prose: ramens bredd mot rubrikradens bredd, om
 * tabellen går att skrolla i sidled när den är bredare än ramen, och sidans
 * CLS. Skärmdump av varje tabell i ut-mappen.
 *
 *   npx tsx scripts/klicktest-artikeltabeller.ts --bas http://localhost:8310 --ut <mapp> [--sidor /artiklar/a,/artiklar/b] [--alla]
 *
 * --alla tar alla artiklar med <table> i källan (insikterna har inte artikel-prose) (utan skärmdumpar
 * utom för fel). Exit 1 om någon tabell slutar före sin ram.
 */
import puppeteer from 'puppeteer-core'
import fs from 'node:fs'
import path from 'node:path'

const CHROME = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe'].find((p) => fs.existsSync(p))!
const arg = (n: string, f?: string) => {
  const i = process.argv.indexOf('--' + n)
  return i >= 0 ? process.argv[i + 1] : f
}
const BAS = arg('bas', 'http://localhost:8310')!
const UT = arg('ut', 'docs/qa/artikeltabeller')!
const ALLA = process.argv.includes('--alla')

const STANDARD = [
  '/artiklar/matrigma-test',
  '/artiklar/alva-labs-logiktest',
  '/artiklar/aon-cut-e-test',
  '/artiklar/map-test-personlighetstest',
  '/artiklar/logiska-tester',
]

function allaMedTabell(): string[] {
  const ut: string[] = []
  for (const [mapp, prefix] of [['content/artiklar', '/artiklar/']] as const) {
    for (const f of fs.readdirSync(mapp)) {
      if (!f.endsWith('.mdx')) continue
      const t = fs.readFileSync(path.join(mapp, f), 'utf8')
      if (/<table|^\|.*\|\s*$/m.test(t)) ut.push(prefix + f.replace(/\.mdx$/, ''))
    }
  }
  return ut
}

const SIDOR = arg('sidor')?.split(',') ?? (ALLA ? allaMedTabell() : STANDARD)

const ENHETER = [
  { namn: 'pixel7', viewport: { width: 412, height: 915, deviceScaleFactor: 2, isMobile: true, hasTouch: true }, ua: 'Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Mobile Safari/537.36' },
  { namn: 'desktop', viewport: { width: 1280, height: 800 }, ua: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36' },
]

type Matt = { ram: number; rad: number; tabell: number; scrollW: number; clientW: number; ramOverflow: string; dubbelRam: boolean; fullBredd: boolean }

async function main() {
  fs.mkdirSync(UT, { recursive: true })
  const b = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--no-sandbox', '--disable-blink-features=AutomationControlled'] })
  const fel: string[] = []
  const rader: string[] = []
  try {
    for (const e of ENHETER) {
      for (const sida of SIDOR) {
        const p = await b.newPage()
        await p.setUserAgent(e.ua)
        await p.setViewport(e.viewport)
        await p.evaluateOnNewDocument(() => {
          const w = window as unknown as { __cls: number; __kallor: string[] }
          w.__cls = 0
          w.__kallor = []
          new PerformanceObserver((l) => {
            for (const x of l.getEntries() as unknown as Array<{ value: number; hadRecentInput: boolean; sources?: Array<{ node?: Node | null }> }>) {
              if (x.hadRecentInput) continue
              w.__cls += x.value
              for (const s of x.sources ?? []) {
                const n = s.node as Element | null | undefined
                if (n && n.nodeType === 1) w.__kallor.push(`${n.tagName.toLowerCase()}.${(n.getAttribute('class') ?? '').split(/\s+/).slice(0, 3).join('.')}`)
              }
            }
          }).observe({ type: 'layout-shift', buffered: true })
        })
        const svar = await p.goto(BAS + sida, { waitUntil: 'networkidle2', timeout: 120000 })
        if (!svar || svar.status() >= 400) {
          fel.push(`${e.namn} ${sida}: status ${svar?.status()}`)
          await p.close()
          continue
        }
        // CLS vid laddningen, före cookie-klicket och skärmdumparnas skrollning.
        const { cls, kallor } = await p.evaluate(() => {
          const w = window as unknown as { __cls: number; __kallor: string[] }
          return { cls: w.__cls, kallor: Array.from(new Set(w.__kallor)) }
        })
        // Avvisa cookie-raden om den finns, så att den inte ligger över tabellen.
        await p.evaluate(() => {
          const k = Array.from(document.querySelectorAll('button')).find((x) => /^avvisa/i.test(x.textContent?.trim() ?? ''))
          ;(k as HTMLButtonElement | undefined)?.click()
        })
        const matt: Matt[] = await p.evaluate(() => {
          return Array.from(document.querySelectorAll('.artikel-prose table'))
            .filter((t) => !t.closest('.not-prose'))
            .map((t, i) => {
              t.setAttribute('data-qa-tabell', String(i))
              const wrap = t.parentElement?.matches('div.overflow-x-auto') ? (t.parentElement as HTMLElement) : null
              const ram = (wrap ?? (t as HTMLElement))
              const forsta = t.querySelector('tr') as HTMLElement | null
              const yttre = wrap?.parentElement?.closest('div.overflow-x-auto')
              return {
                ram: Math.round(ram.getBoundingClientRect().width),
                rad: Math.round(forsta?.getBoundingClientRect().width ?? 0),
                tabell: Math.round(t.getBoundingClientRect().width),
                scrollW: ram.scrollWidth,
                clientW: ram.clientWidth,
                ramOverflow: getComputedStyle(ram).overflowX,
                dubbelRam: !!yttre && getComputedStyle(yttre).borderTopWidth !== '0px' && getComputedStyle(wrap!).borderTopWidth !== '0px',
                // Små rutnät i uppgifterna (utan w-full) ska behålla sin egen bredd.
                fullBredd: /(^|\s)(min-)?w-full(\s|$)/.test(t.getAttribute('class') ?? ''),
              }
            })
        })
        const slug = sida.split('/').filter(Boolean).pop()
        for (let i = 0; i < matt.length; i++) {
          const m = matt[i]
          // Raden ska fylla ramen (minus 2 px kant). Bredare än ramen är ok om ramen skrollar.
          // Gäller båda slagen: full bredd fyller spalten, rutnäten får en ram som följer innehållet.
          const fyller = m.rad >= m.clientW - 2
          const skrollbar = m.scrollW <= m.clientW + 1 || m.ramOverflow === 'auto' || m.ramOverflow === 'scroll'
          const ok = fyller && skrollbar && !m.dubbelRam
          rader.push(`${ok ? 'ok ' : 'FEL'} ${e.namn.padEnd(7)} ${sida.padEnd(52)} #${i + 1} ram ${m.clientW} rad ${m.rad} scroll ${m.scrollW}${m.dubbelRam ? ' DUBBEL RAM' : ''}`)
          if (!ok) fel.push(`${e.namn} ${sida} tabell ${i + 1}: ram ${m.clientW}, rad ${m.rad}, scroll ${m.scrollW}, overflow ${m.ramOverflow}${m.dubbelRam ? ', dubbel ram' : ''}`)
          if (!ALLA || !ok) {
            const h = (await p.$(`table[data-qa-tabell="${i}"]`))!
            const ramH = (await h.evaluateHandle((t) => (t.parentElement?.matches('div.overflow-x-auto') ? t.parentElement : t))) as unknown as typeof h
            await ramH.evaluate((x) => x.scrollIntoView({ block: 'center' }))
            await new Promise((r) => setTimeout(r, 150))
            await ramH.screenshot({ path: path.join(UT, `${slug}-${e.namn}-tabell${i + 1}.png`) as `${string}.png` })
          }
        }
        rader.push(`    ${e.namn.padEnd(7)} ${sida.padEnd(52)} CLS ${cls.toFixed(4)}${kallor.length ? `  (${kallor.join(", ")})` : ""}`)
        if (cls > 0) fel.push(`${e.namn} ${sida}: CLS ${cls.toFixed(4)}`)
        await p.close()
      }
    }
  } finally {
    await b.close()
  }
  const text = rader.join('\n') + `\n\nFel: ${fel.length}\n` + fel.join('\n') + '\n'
  fs.writeFileSync(path.join(UT, 'resultat.txt'), text)
  console.log(text)
  process.exit(fel.length ? 1 : 0)
}

main()
