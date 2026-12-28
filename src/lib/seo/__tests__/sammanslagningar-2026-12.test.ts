/**
 * Sammanslagningarna december 2026 (docs/plan-301-paket-2026-12-03.md):
 * källartiklarna omdirigeras permanent (308) till målsidan i ett hopp, deras
 * MDX-filer är borttagna och ingen artikel eller sida länkar till dem längre.
 */
import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import nextConfig from '../../../../next.config'

type Omdirigering = { source: string; destination: string; permanent?: boolean; has?: unknown }

/** Del 1: tre brevguider in i skriva-personligt-brev-guide. */
const DEL_1: [string, string][] = [
  ['hur-skriver-man-ett-personligt-brev', 'skriva-personligt-brev-guide'],
  ['tips-pa-personligt-brev', 'skriva-personligt-brev-guide'],
  ['bra-personligt-brev', 'skriva-personligt-brev-guide'],
]

/** Del 2: kompetensklustret, tre källor in i två mål. */
const DEL_2: [string, string][] = [
  ['olika-kompetenser-typer', 'vad-ar-kompetenser-guide'],
  ['kompetenser-cv-guide', 'fardigheter-kompetenser-cv'],
  ['fardigheter-cv-exempel', 'fardigheter-kompetenser-cv'],
]

const ALLA = [...DEL_1, ...DEL_2]

function filerUnder(dir: string, ut: string[] = []): string[] {
  for (const namn of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, namn.name)
    if (namn.isDirectory()) filerUnder(p, ut)
    else if (/\.(mdx?|tsx?)$/.test(namn.name)) ut.push(p)
  }
  return ut
}

describe('sammanslagningarna december 2026', () => {
  it.each(ALLA)('%s omdirigeras permanent till %s, ett hopp', async (fran, till) => {
    const lista = ((await nextConfig.redirects!()) as Omdirigering[]).filter((r) => !r.has)
    const kalla = `/artiklar/${fran}`
    const mal = `/artiklar/${till}`
    const traffar = lista.filter((r) => r.source === kalla)
    expect(traffar, kalla).toHaveLength(1)
    expect(traffar[0].destination).toBe(mal)
    expect(traffar[0].permanent).toBe(true)
    // Ingen kedja: målet är inte självt en källa, och ingen annan omdirigering pekar på källan.
    expect(lista.some((r) => r.source === mal), mal).toBe(false)
    expect(lista.some((r) => r.destination === kalla), kalla).toBe(false)
  })

  it.each(ALLA)('%s har ingen MDX-fil kvar', (fran) => {
    expect(fs.existsSync(path.join(process.cwd(), 'content/artiklar', `${fran}.mdx`))).toBe(false)
  })

  it('ingen artikel eller sida länkar till källorna', () => {
    const filer = [...filerUnder(path.join(process.cwd(), 'content/artiklar')), ...filerUnder(path.join(process.cwd(), 'src'))].filter(
      // Den tillfälliga sajtkartan med omdirigerade adresser listar källorna med avsikt.
      (f) => !f.includes('__tests__') && !f.endsWith('sajtkarta-omdirigeringar.ts'),
    )
    const monster = new RegExp(`/artiklar/(${ALLA.map(([fran]) => fran).join('|')})(?![a-z0-9-])`, 'g')
    const traffar: string[] = []
    for (const f of filer) {
      const text = fs.readFileSync(f, 'utf8')
      for (const m of text.matchAll(monster)) traffar.push(`${path.relative(process.cwd(), f)}: ${m[1]}`)
    }
    expect(traffar).toEqual([])
  })
})
