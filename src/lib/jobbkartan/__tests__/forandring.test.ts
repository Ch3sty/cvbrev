import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import ai from '../../../../public/ai-jobben/yrken.json'
import index from '../../../../public/jobbkartan/data/yrken.json'
import oversikt from '../data/oversikt.json'
import { forandringOverBrott } from '../forandring'
import { matcharSok } from '@/lib/yrkesSok'

const AR = (oversikt as { ar: string[] }).ar
const yrkeFil = (kod: string) =>
  JSON.parse(fs.readFileSync(path.join(process.cwd(), 'public/jobbkartan/data/yrke', `${kod}.json`), 'utf8')) as { lan: number[] }
/** Som yrkeFakta i app.ts: summan över alla län per år. */
const riket = (kod: string) => {
  const lan = yrkeFil(kod).lan
  const n = lan.length / AR.length
  return AR.map((_, j) => {
    let s = 0
    for (let i = 0; i < n; i++) s += lan[i * AR.length + j] || 0
    return s
  })
}
/** Samma avrundning som bygg-exponering.mjs (andel × 1000 / 10), -0 blir 0. */
const avr = (p: number) => Math.round((p / 100) * 1000) / 10 + 0
const artikelRad = (kod: string) => (ai as { yrken: { k: string; f: number | null }[] }).yrken.find((y) => y.k === kod)!

describe('förändringen över SCB:s seriebrott 2023', () => {
  it('länkar ihop perioderna före och efter brottet', () => {
    const f = forandringOverBrott([100, 105, 110, 130, 143], ['2020', '2021', '2022', '2023', '2024'])!
    expect(f.lankad).toBe(true)
    expect(f.fran).toBe('2020')
    expect(f.till).toBe('2024')
    // 110/100 * 143/130 = 1,21; hoppet 110 till 130 räknas inte.
    expect(f.procent).toBeCloseTo(21, 6)
  })

  it('räknar rakt när brottet inte ligger i fönstret', () => {
    const f = forandringOverBrott([100, 120], ['2023', '2024'])!
    expect(f.lankad).toBe(false)
    expect(f.procent).toBeCloseTo(20, 6)
  })

  it('kräver minsta antal i varje år som räkningen bygger på', () => {
    expect(forandringOverBrott([90, 105, 110, 130, 143], ['2020', '2021', '2022', '2023', '2024'], 100)).toBeNull()
    expect(forandringOverBrott([0, 5, 6, 7, 8], ['2020', '2021', '2022', '2023', '2024'])).toBeNull()
  })

  it.each(['2512', '2221', '4111', '5321', '2341'])('Jobbkartan säger samma sak som artikeltabellen för SSYK %s', (kod) => {
    const f = forandringOverBrott(riket(kod), AR)!
    expect(avr(f.procent)).toBe(artikelRad(kod).f)
  })

  it('stämmer för alla yrken i artikeltabellen', () => {
    const fel: string[] = []
    for (const y of (ai as { yrken: { k: string; f: number | null }[] }).yrken) {
      const f = forandringOverBrott(riket(y.k), AR)
      const v = f == null ? null : avr(f.procent)
      if (v !== (y.f ?? null)) fel.push(`${y.k}: ${v} mot ${y.f}`)
    }
    expect(fel).toEqual([])
  })
})

describe('Jobbkartans yrkessök', () => {
  const poster = (index as [string, string, number][]).map(([k, n]) => ({ k, n }))
  const traffar = (q: string) => poster.filter((p) => matcharSok(p, q)).map((p) => p.n)

  it.each(['sjuksköterska', 'controller', 'lärare', 'undersköterska', 'elektriker', 'kock'])('hittar %s', (q) => {
    expect(traffar(q).length).toBeGreaterThan(0)
  })

  it('hittar grundutbildade sjuksköterskor i singular och yrket på SSYK-kod', () => {
    expect(traffar('sjuksköterska')).toContain('Grundutbildade sjuksköterskor')
    expect(traffar('2221')).toEqual(['Grundutbildade sjuksköterskor'])
  })
})
