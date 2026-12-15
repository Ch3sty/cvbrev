import { describe, expect, it } from 'vitest'
import { avgorStartlage } from '../startlage'

const NU = new Date('2026-12-15T12:00:00Z').getTime()
const dagarSedan = (d: number) => new Date(NU - d * 86400000).toISOString()

describe('startskärmens läge (spec 4.3 punkt 2)', () => {
  it('ny, klar och pågående', () => {
    expect(avgorStartlage({ prov: null, sessioner: [], pagaende: false, nu: NU })).toBe('ny')
    expect(avgorStartlage({ prov: null, sessioner: [{ created_at: dagarSedan(3), completed_at: dagarSedan(3) }], pagaende: false, nu: NU })).toBe('klar')
    expect(avgorStartlage({ prov: { created_at: dagarSedan(1) }, sessioner: [], pagaende: true, nu: NU })).toBe('pagaende')
  })
  it('från snabbtest vid 89 dagar, gammalt vid 91', () => {
    expect(avgorStartlage({ prov: { created_at: dagarSedan(89) }, sessioner: [], pagaende: false, nu: NU })).toBe('fran_snabbtest')
    expect(avgorStartlage({ prov: { created_at: dagarSedan(91) }, sessioner: [], pagaende: false, nu: NU })).toBe('snabbtest_gammal')
  })
  it('ett test påbörjat efter provet tar över', () => {
    const s = [{ created_at: dagarSedan(2), completed_at: dagarSedan(2) }]
    expect(avgorStartlage({ prov: { created_at: dagarSedan(5) }, sessioner: s, pagaende: false, nu: NU })).toBe('klar')
    expect(avgorStartlage({ prov: { created_at: dagarSedan(1) }, sessioner: s, pagaende: false, nu: NU })).toBe('fran_snabbtest')
  })
})
