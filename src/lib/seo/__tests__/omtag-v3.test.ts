/**
 * Omtaget av testklustret v3 (docs/plan-omtag-tester-v3-2026-12-28.md, avsnitt
 * 4): sex 301:or direkt till slutadressen, MDX-filerna borta, inga interna
 * länkar kvar till källorna, och den tillfälliga sajtkartan listar dem.
 */
import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import nextConfig from '../../../../next.config'
import { OMDIRIGERINGAR_OMTAG_V3 } from '../redirects-omtag-v3'
import { OMDIRIGERADE_KALLOR, omdirigeringarXml } from '../sajtkarta-omdirigeringar'

type Omdirigering = { source: string; destination: string; permanent?: boolean; statusCode?: number; has?: unknown }

const SEX: [string, string][] = [
  ['adaptive-matrigma', 'matrigma-test'],
  ['matrigma-exempel-med-facit', 'matrigma-test'],
  ['assessio-test', 'matrigma-test'],
  ['logiktest-tips', 'logiska-tester'],
  ['logiktest-arbetsintervju', 'logiska-tester'],
  ['aon-personlighetstest', 'aon-cut-e-test'],
]

function filerUnder(dir: string, ut: string[] = []): string[] {
  for (const namn of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, namn.name)
    if (namn.isDirectory()) filerUnder(p, ut)
    else if (/\.(mdx?|tsx?|json)$/.test(namn.name)) ut.push(p)
  }
  return ut
}

describe('omtaget v3: sammanslagningarna', () => {
  it.each(SEX)('%s går med 301 till %s, ett hopp, och filen är borta', async (fran, till) => {
    const lista = ((await nextConfig.redirects!()) as Omdirigering[]).filter((r) => !r.has)
    const kalla = `/artiklar/${fran}`
    const mal = `/artiklar/${till}`
    const traffar = lista.filter((r) => r.source === kalla)
    expect(traffar).toHaveLength(1)
    expect(traffar[0].destination).toBe(mal)
    expect(traffar[0].statusCode).toBe(301)
    expect(lista.some((r) => r.source === mal)).toBe(false)
    expect(lista.some((r) => r.destination === kalla)).toBe(false)
    expect(fs.existsSync(path.join(process.cwd(), 'content/artiklar', `${fran}.mdx`))).toBe(false)
    expect(fs.existsSync(path.join(process.cwd(), 'content/artiklar', `${till}.mdx`))).toBe(true)
  })

  it('ingen artikel eller sida länkar till källorna', () => {
    const filer = [...filerUnder(path.join(process.cwd(), 'content/artiklar')), ...filerUnder(path.join(process.cwd(), 'src'))].filter(
      (f) => !f.includes('__tests__') && !f.endsWith('redirects-omtag-v3.ts') && !f.endsWith('sajtkarta-omdirigeringar.ts'),
    )
    const monster = new RegExp(`/artiklar/(${SEX.map(([fran]) => fran).join('|')})(?![a-z0-9-])`, 'g')
    const traffar: string[] = []
    for (const f of filer) {
      for (const m of fs.readFileSync(f, 'utf8').matchAll(monster)) traffar.push(`${path.relative(process.cwd(), f)}: ${m[1]}`)
    }
    expect(traffar).toEqual([])
  })

  it('den tillfälliga sajtkartan listar de sex och inga parametrar', () => {
    for (const r of OMDIRIGERINGAR_OMTAG_V3) expect(OMDIRIGERADE_KALLOR).toContain(r.source)
    expect(OMDIRIGERADE_KALLOR.every((s) => s.startsWith('/') && !/[:*(]/.test(s))).toBe(true)
    expect(omdirigeringarXml('https://www.jobbcoach.ai')).toContain('<loc>https://www.jobbcoach.ai/artiklar/adaptive-matrigma</loc>')
  })
})
