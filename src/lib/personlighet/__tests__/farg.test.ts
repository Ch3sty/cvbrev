import { describe, expect, it } from 'vitest'
import { raknaFarg } from '../farg'

describe('färgen (spec 3.6)', () => {
  it('alla fyra kvadranter', () => {
    expect(raknaFarg(1, -1).farg).toBe('rod')
    expect(raknaFarg(1, 1).farg).toBe('gul')
    expect(raknaFarg(-1, 1).farg).toBe('gron')
    expect(raknaFarg(-1, -1).farg).toBe('bla')
    for (const [e, a] of [[1, -1], [1, 1], [-1, 1], [-1, -1]]) expect(raknaFarg(e, a).typ).toBe('ren')
  })

  it('mittemellan vid r 0,49 men inte 0,51, provet 0,59 och 0,61', () => {
    expect(raknaFarg(0.49, 0).typ).toBe('mittemellan')
    expect(raknaFarg(0.49, 0).farg).toBeNull()
    expect(raknaFarg(0.51, 0).typ).not.toBe('mittemellan')
    expect(raknaFarg(0, 0.59, { prov: true }).typ).toBe('mittemellan')
    expect(raknaFarg(0, 0.61, { prov: true }).typ).not.toBe('mittemellan')
  })

  it('två färger vid |zE| 0,34, med grannen på andra sidan om närmaste axeln', () => {
    const g = raknaFarg(0.34, 1)
    expect(g).toMatchObject({ typ: 'tva', farg: 'gul', inslag: 'gron', nara: true })
    expect(raknaFarg(-0.34, -1)).toMatchObject({ typ: 'tva', farg: 'bla', inslag: 'rod' })
    expect(raknaFarg(1, 0.2)).toMatchObject({ typ: 'tva', farg: 'gul', inslag: 'rod' })
    expect(raknaFarg(-1, -0.2)).toMatchObject({ typ: 'tva', farg: 'bla', inslag: 'gron' })
    expect(raknaFarg(0.36, 1).typ).toBe('ren')
  })

  it('skissens exempel: Sara grön, Amir gul med inslag av röd, Elin mittemellan', () => {
    expect(raknaFarg(-0.9, 1.3)).toMatchObject({ typ: 'ren', farg: 'gron', inslag: null })
    expect(raknaFarg(0.95, 0.18)).toMatchObject({ typ: 'tva', farg: 'gul', inslag: 'rod' })
    expect(raknaFarg(0.2, -0.28)).toMatchObject({ typ: 'mittemellan', farg: null })
  })
})
