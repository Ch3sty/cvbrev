import { describe, expect, it } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import { ITEMS_GRUND_V2, blandaOrdningV2, ordningForSession } from '../itemsGrundV2'
import { SMAKPROV_ITEMS } from '@/lib/personlighet/smakprov-facit'
import { blandaOrdning } from '@/lib/personlighet/smakprov-pastaenden'

describe('grund-v2 (spec 4.1)', () => {
  it('50 unika id, 5 raka och 5 omvända per drag', () => {
    expect(ITEMS_GRUND_V2).toHaveLength(50)
    expect(new Set(ITEMS_GRUND_V2.map((i) => i.id)).size).toBe(50)
    const per = new Map<string, { raka: number; omv: number }>()
    for (const i of ITEMS_GRUND_V2) {
      const p = per.get(i.dimension) ?? { raka: 0, omv: 0 }
      if (i.reverse) p.omv++
      else p.raka++
      per.set(i.dimension, p)
    }
    expect([...per.values()]).toEqual(Array(5).fill({ raka: 5, omv: 5 }))
  })

  it('provets 20 med facitets faktor och omvändning', () => {
    for (const s of SMAKPROV_ITEMS) {
      const v2 = ITEMS_GRUND_V2.find((i) => i.id === s.id)!
      expect(v2).toEqual(s)
    }
  })

  it('de fem exemplen på publika sidan finns med', () => {
    for (const id of ['g-21', 'g-01', 'g-31', 'g-11', 'g-41']) expect(ITEMS_GRUND_V2.some((i) => i.id === id)).toBe(true)
  })
})

describe('ordningen (spec 4.2)', () => {
  it('deterministisk per seed, aldrig två ur samma drag intill varandra', () => {
    for (let n = 0; n < 40; n++) {
      const seed = `session-${n}`
      const a = blandaOrdningV2(seed)
      expect(a.map((i) => i.id)).toEqual(blandaOrdningV2(seed).map((i) => i.id))
      expect(new Set(a.map((i) => i.id)).size).toBe(50)
      for (let i = 1; i < a.length; i++) expect(a[i].dimension).not.toBe(a[i - 1].dimension)
    }
    expect(blandaOrdningV2('a').map((i) => i.id)).not.toEqual(blandaOrdningV2('b').map((i) => i.id))
  })

  it('utan hämtat prov: snabbtestets 20 först i en ordning seedad på sessionen (P6)', () => {
    for (let n = 0; n < 20; n++) {
      const id = `a1b2c3d4-0000-4000-8000-00000000${String(1000 + n)}`
      const ordning = ordningForSession(id, null)
      expect(ordning.slice(0, 20).map((i) => i.id)).toEqual(blandaOrdning(id))
      expect(ordning.slice(20).every((i) => i.id.startsWith('g-'))).toBe(true)
      expect(ordning.map((i) => i.id)).toEqual(ordningForSession(id, null).map((i) => i.id))
      for (let i = 1; i < ordning.length; i++) expect(ordning[i].dimension).not.toBe(ordning[i - 1].dimension)
    }
  })

  it('från snabbtestet: provets 20 först i provets ordning, fortsättningen på index 20', () => {
    for (let n = 0; n < 20; n++) {
      const token = `f5ae063c-b3f4-4e16-b441-eed30f9a${String(1000 + n)}`
      const ordning = ordningForSession(`s-${n}`, token)
      expect(ordning.slice(0, 20).map((i) => i.id)).toEqual(blandaOrdning(token))
      expect(ordning.slice(20).every((i) => i.id.startsWith('g-'))).toBe(true)
      for (let i = 1; i < ordning.length; i++) expect(ordning[i].dimension).not.toBe(ordning[i - 1].dimension)
    }
  })
})

describe('facit når aldrig klientkod', () => {
  it('ingen fil med use client importerar itemsGrundV2 eller bank', () => {
    const rot = path.resolve(__dirname, '..', '..', '..')
    const traffar: string[] = []
    const gå = (dir: string) => {
      for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
        const p = path.join(dir, e.name)
        if (e.isDirectory()) {
          if (e.name !== 'node_modules' && !e.name.startsWith('.')) gå(p)
        } else if (/\.(tsx?|jsx?)$/.test(e.name)) {
          const t = fs.readFileSync(p, 'utf8')
          if (/^\s*['"]use client['"]/m.test(t) && /itemsGrundV2|personalityTest\/bank'/.test(t)) traffar.push(p)
        }
      }
    }
    gå(rot)
    expect(traffar).toEqual([])
  })
})
