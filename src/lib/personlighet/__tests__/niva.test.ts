import { describe, expect, it } from 'vitest'
import { niva3, niva5, nivaForStanine, nivaProv, stanine } from '../niva'
import { BAND, bandUrAlfa, matarPunkt } from '../band'

describe('lägena ur z (spec 3.2)', () => {
  it('gränserna exakt vid −1,25, −0,25, 0,25 och 1,25', () => {
    expect(niva5(-1.2500001)).toBe('tydligtMindre')
    expect(niva5(-1.25)).toBe('nagotMindre')
    expect(niva5(-0.2500001)).toBe('nagotMindre')
    expect(niva5(-0.25)).toBe('somDeFlesta')
    expect(niva5(0.25)).toBe('somDeFlesta')
    expect(niva5(0.2500001)).toBe('nagotMer')
    expect(niva5(1.25)).toBe('nagotMer')
    expect(niva5(1.2500001)).toBe('tydligtMer')
  })

  it('stanine och lägen kan aldrig skilja sig', () => {
    for (let z = -3; z <= 3; z += 0.0025) {
      const zz = Math.round(z * 10000) / 10000
      expect(nivaForStanine(stanine(zz))).toBe(niva5(zz))
    }
    for (const g of [-1.25, -0.25, 0.25, 1.25]) expect(nivaForStanine(stanine(g))).toBe(niva5(g))
    expect(stanine(-9)).toBe(1)
    expect(stanine(9)).toBe(9)
    expect(stanine(0)).toBe(5)
  })

  it('snabbtestets mitt är ±0,5', () => {
    expect(nivaProv(-0.5)).toBe('troligenSomDeFlesta')
    expect(nivaProv(0.5)).toBe('troligenSomDeFlesta')
    expect(nivaProv(-0.5001)).toBe('troligenMindre')
    expect(nivaProv(0.5001)).toBe('troligenMer')
  })

  it('delarnas tre lägen vid ±0,74', () => {
    expect(niva3(-0.74)).toBe('somDeFlesta')
    expect(niva3(0.74)).toBe('somDeFlesta')
    expect(niva3(-0.7401)).toBe('mindre')
    expect(niva3(0.7401)).toBe('mer')
  })
})

describe('banden (spec 3.3)', () => {
  it('konstanterna följer 1,645 × √(1 − α)', () => {
    expect(Math.abs(bandUrAlfa(0.6) - BAND.prov)).toBeLessThan(0.015)
    expect(bandUrAlfa(0.8)).toBeCloseTo(BAND.grund, 2)
    expect(bandUrAlfa(0.9)).toBeCloseTo(0.52, 2)
    expect(bandUrAlfa(0.75)).toBeCloseTo(BAND.del, 2)
  })
  it('punkten kläms till ±2,5', () => {
    expect(matarPunkt(4)).toBe(2.5)
    expect(matarPunkt(-4)).toBe(-2.5)
    expect(matarPunkt(1.1)).toBe(1.1)
  })
})
