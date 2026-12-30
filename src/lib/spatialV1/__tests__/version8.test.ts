// @vitest-environment node
/** Bankversion 8: 900 kroppar och platta figurer i nio sorter ersätter de 212 gamla. */
import { createHash } from 'node:crypto'
import { describe, expect, it } from 'vitest'
import { hittaMissad } from '@/lib/email/lifecycle/missad.server'
import { steg2Motor } from '@/lib/tester/steg2/motor.server'
import { bedomSpatialSvar, genomgaSpatial, hittaSpatial, spatialInnehall, visaSpatial } from '../fragor.server'
import { KROPP8_BANK } from '../kropp8/bank'
import { HJALP, altBild, brade, steg } from '../kropp8/motor'
import { poolFor, SPATIAL_VERSION, valjSpatial } from '../select'

const NIVAER = ['grund', 'avancerad', 'expert'] as const
const alla = NIVAER.flatMap((n) => KROPP8_BANK[n])

describe('bankversion 8', () => {
  it('är aktiv med 300 per nivå, och de gamla kropparna och platta figurerna vilar', () => {
    expect(SPATIAL_VERSION).toBe(8)
    expect(new Set(alla.map((q) => q.id)).size).toBe(900)
    for (const n of NIVAER) {
      expect(KROPP8_BANK[n].length).toBe(300)
      const pool = poolFor(n)
      expect(pool.filter((q) => (q.form === 'A' || q.referens?.kind === 'kropp') && !q.kropp8)).toEqual([])
      expect(poolFor(n, 7).some((q) => q.kropp8)).toBe(false)
    }
  })
  it('påbörjade test från version 1 till 7 har kvar exakt samma uppgifter', () => {
    const h = createHash('sha256')
    for (let v = 1; v <= 7; v++) for (const n of NIVAER) for (let s = 0; s < 12; s++) h.update(valjSpatial(n, `gammal-${s}`, v).map((q) => q.id).join())
    expect(h.digest('hex').slice(0, 16)).toBe('e87628c205edc765')
  })
  it('före svaret följer inget facit med till klienten', () => {
    for (const q of alla) {
      const v = visaSpatial(q, 'x')
      expect(Object.keys(v).sort()).toEqual(['difficulty', 'form', 'fraga', 'id', 'kropp8', 'options'])
      // Frågan ritas av det klienten har före svaret, inget mer.
      expect(brade(v.kropp8!), q.id).toMatch(/^<svg /)
      expect(brade(v.kropp8!), q.id).toBe(brade(genomgaSpatial(q, 'x').kropp8!))
      expect(HJALP[v.kropp8!.sort](v.kropp8!), q.id).not.toMatch(/undefined|NaN/)
      v.kropp8!.alt.forEach((_, i) => altBild(v.kropp8!, i))
      for (const f of ['svar', 'fel', 'sp', 'in', 'lagg']) expect(v.kropp8, `${q.id} ${f}`).not.toHaveProperty(f)
    }
  })
  it('visat svar, genomgång och rättning säger samma sak, och feltexten nämner den visade bokstaven', () => {
    for (const q of alla) {
      const g = genomgaSpatial(q, 'y')
      g.options.forEach((_, i) => {
        expect(bedomSpatialSvar(q, 'y', true, i)?.correct, `${q.id} ${i}`).toBe(i === g.rattVisat)
        const b = g.misstag[i].match(/^(?:I figur|Kropp|Bit|Figur|Svar) ([A-D])\b/)?.[1]
        if (b) expect(b, q.id).toBe('ABCD'[i])
        expect(!!g.misstag[i], q.id).toBe(i !== g.rattVisat)
      })
      expect(JSON.stringify([g.misstag, g.forklaring]), q.id).not.toMatch(/§|undefined|NaN|[–—]/)
      const S = steg(g.kropp8!)
      S.forEach((_, i) => expect(brade(g.kropp8!, i, 1, null), q.id).toMatch(/^<svg /))
      if (!['antal', 'udda'].includes(g.kropp8!.sort)) expect(altBild(visaSpatial(q, 'y').kropp8!, 0)).toMatch(/^<svg /)
    }
  })
  it('nivåtestet: fem olika kroppar, två platta, två tärningar, sex vikningar, osedda först', () => {
    const m = steg2Motor('spatial')!
    for (const niva of NIVAER) {
      const sedda = new Map<string, never>()
      const forra = new Set<string>()
      for (let t = 0; t < 4; t++) {
        const { ids } = m.valj!({ niva, sedda, idag: '2026-12-30' as never, seed: `t${t}` })
        const u = ids.map((id) => hittaSpatial(id)!)
        expect(new Set(ids).size).toBe(15)
        expect(new Set(u.filter((q) => q.form === 'C' && q.kropp8).map((q) => q.kropp8!.sort)).size).toBe(5)
        expect(u.filter((q) => q.form === 'A').length).toBe(2)
        expect(u.filter((q) => q.tarning).length).toBe(2)
        expect(u.filter((q) => q.form === 'B' || q.form === 'D').length).toBe(6)
        for (const id of ids.filter((x) => hittaSpatial(x)!.kropp8)) expect(forra.has(id)).toBe(false)
        ids.forEach((id) => (forra.add(id), sedda.set(id, '2026-12-30' as never)))
        // Testet visar det sparade urvalet i ordning.
        expect(spatialInnehall({ id: 's', test_type: `spatial-${niva}`, meta: { spatial_version: 8, fragor: ids } }).fragor.map((q) => q.id)).toEqual(ids)
      }
    }
  })
  it('mejlet visar bara sorter som går att förstå med en stillbild, utan svarsbokstäver', () => {
    for (const q of alla) {
      const fel = (q.correctAnswer + 1) % 4
      const { missad } = hittaMissad('spatial', [{ q_id: q.id, selected: fel, correct: false }])
      if (!['vrid', 'antal', 'fattas', 'platt'].includes(q.kropp8!.sort)) {
        expect(missad, q.id).toBeNull()
        continue
      }
      expect(`${missad!.regel} ${missad!.misstag}`, q.id).not.toMatch(/\b(svar|bit|kropp|figur) [A-D]\b/i)
    }
  })
})
