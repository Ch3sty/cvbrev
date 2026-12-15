import { describe, expect, it } from 'vitest'
import { arNara, naraGrans } from '../nara'
import { stickerUt } from '../sticker-ut'
import type { Faktor } from '../typer'

const z = (v: Partial<Record<Faktor, number>>): Record<Faktor, number> => ({
  conscientiousness: 0, extraversion: 0, stability: 0, agreeableness: 0, openness: 0, ...v,
})

describe('nära gräns (spec 3.4)', () => {
  it('under 0,25 från någon lägesgräns', () => {
    expect(arNara(0.15)).toBe(true)
    expect(arNara(-0.2)).toBe(true)
    expect(arNara(0.7)).toBe(false)
    expect(arNara(-0.9)).toBe(false)
    expect(arNara(0.99)).toBe(false)
    expect(arNara(1.01)).toBe(true)
  })
  it('högst två, kortast avstånd först', () => {
    expect(naraGrans(z({ openness: 0.15, stability: -0.2, agreeableness: 0.7, extraversion: -0.9, conscientiousness: 1.4 }))).toEqual([
      'stability',
      'openness',
    ])
    expect(naraGrans(z({ openness: 0.6, stability: -0.6, agreeableness: 0.7, extraversion: -0.7, conscientiousness: 0.75 }))).toEqual([])
  })
})

describe('de som sticker ut (spec 3.5)', () => {
  it('inget, ett och tre', () => {
    expect(stickerUt(z({ agreeableness: 0.2, openness: -0.25 }))).toEqual([])
    expect(stickerUt(z({ openness: -0.3 }))).toEqual(['openness'])
    expect(stickerUt(z({ agreeableness: 1.3, extraversion: -0.9, conscientiousness: 0.7, openness: 0.15, stability: -0.4 }))).toEqual([
      'agreeableness',
      'extraversion',
      'conscientiousness',
    ])
  })
  it('lika |z| i fast ordning: Vänlighet, Utåtriktning, Samvetsgrannhet, Öppenhet, Stabilitet', () => {
    expect(stickerUt(z({ stability: 1, openness: -1, conscientiousness: 1, extraversion: -1, agreeableness: 1 }))).toEqual([
      'agreeableness',
      'extraversion',
      'conscientiousness',
    ])
    expect(stickerUt(z({ stability: 1, openness: -1 }))).toEqual(['openness', 'stability'])
  })
  it('snabbtestet kräver |z| > 0,5', () => {
    expect(stickerUt(z({ agreeableness: 0.5, openness: 0.51 }), 0.5)).toEqual(['openness'])
  })
})
