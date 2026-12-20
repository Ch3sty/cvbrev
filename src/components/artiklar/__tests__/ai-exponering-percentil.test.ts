import { describe, expect, it } from 'vitest'
import data from '../../../../public/ai-jobben/yrken.json'
import { STOR_SKILLNAD, percentilText, skillnadIloDaioe, skillnadText, type AiData, type AiYrke } from '../ai-exponering'

const yrken = (data as unknown as AiData).yrken
const yrke = (k: string) => {
  const y = yrken.find((x) => x.k === k)
  if (!y) throw new Error(`saknar ${k}`)
  return y
}

describe('percentilerna i tabellen över AI-exponering', () => {
  it('DAIOE-percentilen är densamma som Stockholms Handelskammare redovisar (pctl_rank_g2gen 2025)', () => {
    // Rapporten Vår intelligenta huvudstad, december 2026; se docs/research/ai-jobben-handelskammaren-jamforelse-2026-12-20.md
    expect(yrke('2512').dp).toBe(99)
    expect(yrke('2341').dp).toBe(78)
    expect(yrke('2614').dp).toBe(82)
    expect(yrke('5222').dp).toBe(43)
    expect(yrke('9111').dp).toBe(13)
  })

  it('ILO-percentilen stämmer med jämförelsen 2026-12-20', () => {
    expect(yrke('2341').ip).toBe(43)
    expect(yrke('2614').ip).toBe(70)
    expect(yrke('5222').ip).toBe(74)
    expect(yrke('2512').ip).toBe(95)
  })

  it('varje yrke med ILO-värde har en ILO-percentil mellan 0 och 100, och yrken utan har ingen', () => {
    for (const y of yrken) {
      if (y.lo == null) expect(y.ip).toBeUndefined()
      else {
        expect(y.ip).toBeGreaterThanOrEqual(0)
        expect(y.ip).toBeLessThanOrEqual(100)
      }
    }
  })

  it('DAIOE täcker 423 av 429 yrken och saknar bara de militära, politiker, pastorer och skorstensfejare', () => {
    const utan = yrken.filter((y) => y.dp == null).map((y) => y.k).sort()
    expect(utan).toEqual(['0110', '0210', '0310', '1111', '3412', '7133'])
  })

  it('ILO-percentilen följer ILO-värdet: högre mitt i spannet ger aldrig lägre percentil', () => {
    const med = yrken.filter((y) => y.lo != null && y.hi != null).sort((a, b) => (a.lo! + a.hi!) - (b.lo! + b.hi!))
    for (let i = 1; i < med.length; i++) expect(med[i].ip!).toBeGreaterThanOrEqual(med[i - 1].ip!)
  })
})

describe('texterna för percentil och skillnad', () => {
  const y = (ip?: number, dp?: number) => ({ k: '0000', n: 'x', a: 1, f: 0, t: 's', ip, dp }) as AiYrke

  it('skriver percentilen eller null', () => {
    expect(percentilText(78)).toBe('Percentil 78')
    expect(percentilText(0)).toBe('Percentil 0')
    expect(percentilText(undefined)).toBeNull()
  })

  it('markerar bara skillnader från STOR_SKILLNAD och anger riktningen', () => {
    expect(skillnadIloDaioe(y(43, 78))).toBe(35)
    expect(skillnadIloDaioe(y(43))).toBeNull()
    expect(skillnadText(y(50, 50 + STOR_SKILLNAD - 1))).toBeNull()
    expect(skillnadText(y(43, 78))).toBe('Stor skillnad: DAIOE rangordnar högre')
    expect(skillnadText(y(74, 43))).toBe('Stor skillnad: ILO rangordnar högre')
  })

  it('grundskollärare markeras, utvecklare inte', () => {
    expect(skillnadText(yrke('2341'))).not.toBeNull()
    expect(skillnadText(yrke('2512'))).toBeNull()
  })
})
