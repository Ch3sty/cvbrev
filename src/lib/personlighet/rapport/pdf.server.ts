/**
 * Rapportens html till PDF (docs/plan-personlighet-resultat-2026-12.md P5).
 *
 * Samma kedja som CV:t: i lambdan puppeteer-core med @sparticuz/chromium,
 * lokalt puppeteer med sin egen Chromium. Typsnitten är redan inbäddade som
 * data-url, så sidan hämtar ingenting över nätet. En webbläsare per anrop,
 * stängs alltid.
 */
import 'server-only'

interface Sida {
  setContent(html: string, opts: { waitUntil: 'load'; timeout: number }): Promise<unknown>
  evaluate<T>(fn: () => T): Promise<T>
  pdf(opts: Record<string, unknown>): Promise<Uint8Array>
}
interface Webblasare {
  newPage(): Promise<Sida>
  close(): Promise<void>
}

async function startaWebblasare(): Promise<Webblasare> {
  const serverless = Boolean(process.env.AWS_LAMBDA_FUNCTION_NAME || process.env.VERCEL)
  if (serverless) {
    const chromiumModul = await import('@sparticuz/chromium')
    const chromium = (chromiumModul.default ?? chromiumModul) as unknown as { executablePath(): Promise<string>; args: string[] }
    const pc = await import('puppeteer-core')
    const puppeteer = (pc.default ?? pc) as unknown as { launch(o: Record<string, unknown>): Promise<Webblasare> }
    return puppeteer.launch({ executablePath: await chromium.executablePath(), args: chromium.args, headless: 'shell' })
  }
  const p = await import('puppeteer')
  const puppeteer = (p.default ?? p) as unknown as { launch(o: Record<string, unknown>): Promise<Webblasare> }
  return puppeteer.launch({ headless: true, args: ['--no-sandbox', '--disable-setuid-sandbox', '--font-render-hinting=none'] })
}

export async function rapportPdf(html: string): Promise<Buffer> {
  const browser = await startaWebblasare()
  try {
    const page = await browser.newPage()
    await page.setContent(html, { waitUntil: 'load', timeout: 30000 })
    await page.evaluate(() => document.fonts.ready.then(() => true))
    const pdf = await page.pdf({
      format: 'A4',
      printBackground: true,
      preferCSSPageSize: true,
      margin: { top: '0', right: '0', bottom: '0', left: '0' },
    })
    return Buffer.from(pdf)
  } finally {
    await browser.close()
  }
}
