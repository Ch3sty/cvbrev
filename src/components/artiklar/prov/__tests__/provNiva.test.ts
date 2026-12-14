import { describe, expect, it } from 'vitest'
import { provAndel, provNiva, rattForHog } from '../provNiva'

describe('provets nivå (hubben, väg a)', () => {
  it('andel rätt i hela procent', () => {
    expect(provAndel(3, 5)).toBe(60)
    expect(provAndel(0, 5)).toBe(0)
    expect(provAndel(5, 5)).toBe(100)
    expect(provAndel(1, 0)).toBe(0)
  })
  it('nivån följer bandgränserna 40 och 70 procent', () => {
    expect([0, 1, 2, 3, 4, 5].map((r) => provNiva(r, 5))).toEqual(['Låg', 'Låg', 'Mitt emellan', 'Mitt emellan', 'Hög', 'Hög'])
    expect(rattForHog(5)).toBe(4)
    expect(provNiva(4, 6)).toBe('Mitt emellan')
    expect(provNiva(5, 6)).toBe('Hög')
  })
})
