import { describe, expect, it } from 'vitest'
import { hallIhop } from '../m6/hall-ihop'

describe('hallIhop', () => {
  it('binder ihop uträkningen men inte texten före', () => {
    expect(hallIhop('Så här räknar du: 83 − 36 = 47.')).toBe('Så här räknar du: 83\u00a0−\u00a036\u00a0=\u00a047.')
    expect(hallIhop('(4 + 2) × 3 = 18')).toBe('(4\u00a0+\u00a02)\u00a0×\u00a03\u00a0=\u00a018')
    expect(hallIhop('Steget är +2 varje gång.')).toBe('Steget är +2 varje gång.')
  })
})
