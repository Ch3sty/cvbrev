import { describe, expect, it } from 'vitest'
import { createRequire } from 'node:module'
import path from 'node:path'
import bank from '../bank6.json'
import { cell, facit6, figurer, rattFigur, regel6, varforFel, visad6, type Fraga6 } from '../f6/genomgang'
import { kodaBygg, lasBygg, ritaFs6, ritaFs6Fast, vridBygg } from '../f6/rita'

// scripts/figurserier6/motor.cjs är källan. Den här kontrollen håller ihop källan och sajtens kod.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const F: any = createRequire(import.meta.url)(path.resolve('scripts/figurserier6/motor.cjs'))
const B = bank as unknown as Fraga6[]

describe('figurserier version 6, banken', () => {
  it('har 300 frågor per nivå och unika id', () => {
    for (const n of ['grund', 'avancerad', 'expert']) expect(B.filter((q) => q.niva === n)).toHaveLength(300)
    expect(new Set(B.map((q) => q.id)).size).toBe(900)
  })

  it('ritar och förklarar exakt som källan', () => {
    for (const q of B) {
      for (const s of [...figurer(q), ...(q.alt ?? [])]) {
        const kalla = F.rita(q, s).replace(/^<svg[^>]*>|<\/svg>$/g, '')
        expect(ritaFs6(cell(q, s)), q.id).toBe(kalla)
      }
      expect(regel6(q), q.id).toBe(F.forklara(q).steg.map((s: { text: string }) => s.text).join(' '))
    }
  })

  it('har ett rätt svar som är ensamt om att vara rätt', () => {
    for (const q of B) {
      if (q.alt) {
        const r = JSON.stringify(rattFigur(q))
        expect(q.alt.map((a) => JSON.stringify(a)).filter((a) => a === r), q.id).toHaveLength(1)
        expect(JSON.stringify(q.alt[q.svar!])).toBe(r)
        const bilder = q.alt.map((a) => ritaFs6(cell(q, a)))
        expect(new Set(bilder).size, q.id).toBe(6)
      } else if (q.rad) expect(q.rad, q.id).toHaveLength(9)
    }
  })

  it('säger varför varje fel svar är fel, i hela meningar', () => {
    for (const q of B) {
      if (!q.alt) continue
      q.alt.forEach((a, i) => {
        const t = varforFel(q, a)
        if (i === q.svar) return
        expect(t, `${q.id} ${i}`).toMatch(/^[A-ZÅÄÖ].*\.$/)
        expect(t, `${q.id} ${i}`).not.toMatch(/undefined|NaN|null|—|–/)
      })
    }
  })

  it('visar aldrig regeln eller svaret före svaret', () => {
    for (const q of B) {
      const v = JSON.stringify(visad6(q))
      expect(v, q.id).not.toMatch(/"(r|svar|fel|rel|op|c|alt|p|g)":/)
    }
  })

  it('går att bygga rätt figur från startläget', () => {
    for (const q of B.filter((x) => x.format === 'bygg')) {
      const b = visad6(q).bygg!
      const c = cell(q, b.start)
      const ratt = rattFigur(q)
      expect(b.start, q.id).not.toEqual(ratt)
      expect(lasBygg(kodaBygg(ratt), ratt.length), q.id).toEqual(ratt)
      // Sök igenom alla lägen som går att nå med knapparna.
      const ko = [b.start]
      const sett = new Set([JSON.stringify(b.start)])
      while (ko.length && !sett.has(JSON.stringify(ratt))) {
        const s = ko.shift()!
        for (let j = 0; j < s.length; j++) for (const d of [1, -1] as const) {
          const t = vridBygg(c, b, s, j, d)
          const nk = JSON.stringify(t)
          if (!sett.has(nk)) { sett.add(nk); ko.push(t) }
        }
      }
      expect(sett.has(JSON.stringify(ratt)), q.id).toBe(true)
      for (const d of b.delar) expect(d.namn + d.knappar.join() + (d.varden ?? []).join(), q.id).not.toMatch(/undefined|NaN/)
    }
  })

  it('har fasta färger i bilder utan css', () => {
    for (const q of B) expect(ritaFs6Fast(cell(q, figurer(q)[0])), q.id).not.toMatch(/class="f/)
  })

  it('ger lösningen steg i båda formerna', () => {
    for (const q of B) {
      const f = facit6(q, q.alt ? 2 : null)
      expect(f.steg.length, q.id).toBeGreaterThan(0)
      expect(f.smal.length, q.id).toBeGreaterThan(q.op || q.rad || f.steg.length ? 0 : 1)
      expect(f.smal.map((s) => s.rubrik + s.text).join(), q.id).not.toMatch(/undefined|NaN|&nbsp;/)
      if (q.alt) expect(f.smal.at(-1)!.text, q.id).toContain('Rätt svar är C.')
    }
  })
})
