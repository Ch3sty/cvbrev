// @vitest-environment node
/** Bankversion 7: de platta figurerna på Avancerad och Expert, där rätt svar förut syntes utan att lösa. */
import { describe, expect, it } from 'vitest'
// @ts-ignore ren JavaScript
import * as A from '../../../../scripts/lib/spatial/brick.mjs'
import platta from '../platta.json'
import { matSpatialBank } from '../svgMatt'
import { poolFor, SPATIAL_VERSION, valjSpatial } from '../select'
import type { SpatialFraga } from '../types'

const alla = platta as unknown as SpatialFraga[]
const fria = (o: unknown) => A.friForm(o) as string
const platt = (q: SpatialFraga) => q.form === 'A' && q.referens?.kind === 'brick' && !q.referens.axlar

describe('bankversion 7', () => {
  it('är aktiv, 40 per nivå, och klarar spärrar och mått', () => {
    expect(SPATIAL_VERSION).toBeGreaterThanOrEqual(7)
    expect(alla.length).toBe(80)
    expect(new Set(alla.map((q) => q.id)).size).toBe(80)
    for (const q of alla) expect(A.sparrarA(q), q.id).toEqual([])
    expect(matSpatialBank(alla).fel).toEqual([])
  })
  it('ingen figur sticker ut: två former, var och en åt båda hållen', () => {
    for (const q of alla) {
      const f = q.options.map(fria)
      expect(new Set(f).size, q.id).toBe(2)
      for (const x of f) expect(f.filter((y) => y === x).length, q.id).toBe(2)
      // exakt ett svar är en ren vridning av den första
      const vr = A.vridningar(q.referens).map(A.nyckel)
      expect(q.options.map((o, i) => (vr.includes(A.nyckel(o)) ? i : -1)).filter((i) => i >= 0)).toEqual([q.correctAnswer])
    }
  })
  it('de gamla finns i version 6 men inte i 7, lika många åt gången', () => {
    for (const n of ['avancerad', 'expert'] as const) {
      const v6 = poolFor(n, 6).filter(platt)
      const v7 = poolFor(n, 7).filter(platt)
      expect(v6.length).toBe(40)
      expect(v7.length).toBe(40)
      expect(v7.every((q) => q.fran_version === 7)).toBe(true)
      expect(valjSpatial(n, 'x', 6).some((q) => q.fran_version === 7)).toBe(false)
    }
    expect(poolFor('grund', 7)).toEqual(poolFor('grund', 6))
  })
})
