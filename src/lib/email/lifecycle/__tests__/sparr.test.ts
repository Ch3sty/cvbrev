import { describe, expect, it } from 'vitest'
import { sparrBesked, type SkickatMejl } from '../sparr'

const NU = new Date('2027-01-12T06:00:00Z')
const sedan = (d: number) => new Date(NU.getTime() - d * 86400000).toISOString()
const m = (typ: string, d: number, klickat = false): SkickatMejl => ({ typ, sentAt: sedan(d), klickat })
const V = 'veckans_uppgift_2027-01-12'

describe('spärren', () => {
  it('släpper fram det första mejlet', () => expect(sparrBesked(V, [], null, NU)).toBe('ok'))
  it('håller sju dygn mellan mejlen, oavsett sort', () => {
    expect(sparrBesked(V, [m('campaign:x', 6, true)], sedan(0), NU)).toBe('for_tatt')
    expect(sparrBesked(V, [m('veckans_jobb_x', 7)], sedan(1), NU)).toBe('ok')
  })
  it('tystnar efter två mejl utan svar', () => {
    expect(sparrBesked(V, [m(V, 7), m(V, 14)], sedan(20), NU)).toBe('tyst')
    expect(sparrBesked(V, [m(V, 7), m(V, 14)], sedan(10), NU)).toBe('ok')
    expect(sparrBesked(V, [m(V, 7), m(V, 14, true)], sedan(20), NU)).toBe('ok')
  })
  it('kvitton stoppas aldrig och räknas inte', () => {
    expect(sparrBesked('receipt_evt_1', [m(V, 0)], null, NU)).toBe('ok')
    expect(sparrBesked(V, [m('receipt_evt_1', 1)], null, NU)).toBe('ok')
  })
  it('genomgången och dagen före provet går alltid fram', () => {
    expect(sparrBesked('pass_dag2_x', [m(V, 1)], null, NU)).toBe('ok')
    expect(sparrBesked('dagen_fore_provet_x', [m(V, 1)], null, NU)).toBe('ok')
  })
  it('sista frågan får ställas trots tystnad, men sedan är det slut', () => {
    expect(sparrBesked('winback_30', [m(V, 23), m(V, 16)], sedan(30), NU)).toBe('ok')
    expect(sparrBesked('campaign', [m('winback_30', 40)], sedan(70), NU)).toBe('tyst')
    expect(sparrBesked(V, [m('winback_30', 40, true)], sedan(70), NU)).toBe('tyst')
    expect(sparrBesked(V, [m('winback_30', 40)], sedan(3), NU)).toBe('ok')
  })
})
