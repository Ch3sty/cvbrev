// @vitest-environment node
/**
 * Underlagsversion 6: numeriskt byter bank (src/lib/numeriskV6). Vaktar bankens
 * form, att urvalet sparas och följs, att varje fråga går att svara rätt och
 * fel på, att äldre sessioner är orörda och att inget facit når webbläsaren
 * före rättningen.
 */
import { describe, expect, it } from 'vitest'
import { ALLA6, AVANCERAD6, DEMO6, EXPERT6, familj6, FRAGOR_PER_TEST6, giltigt6, GRUND6, plats6, underlag6 } from '@/lib/numeriskV6/bank'
import { kodOrdning, kodTal, ordningUrKod } from '@/lib/numeriskV6/kod'
import { plan } from '@/lib/numeriskV6/rita'
import { valjUnderlag6 } from '@/lib/numeriskV6/urval'
import { ARTIKELNUMERISK, HUBBNUMERISK } from '@/lib/artikelfigurer/numeriska6.server'
import { vnSvarKropp } from '@/components/session/vn/api'
import { selectPassagesForSession as grund } from '@/lib/numericalTest/selectPassages'
import { validateAnswer as rattaGrund } from '@/lib/numericalTest/validator'
import { validateAnswer as rattaAvancerad } from '@/lib/numericalTestV2/validator'
import { validateAnswer as rattaExpert } from '@/lib/numericalTestExpert/validator'
import { totalForSession } from '@/app/dashboard/tester/testConfig'
import { underlagForSession } from '../sedda.server'
import { VN_FAMILJER } from '../pass-typer'
import { UNDERLAG_VERSION, underlagsVersion } from '../underlagVersion'
import { vnGenomgang, vnInnehall } from '../vn-nivatest.server'
import { vnIndex, vnVarde } from '../vn-nivatest'

const FRAGOR = ALLA6.flatMap((p) => p.questions.map((q) => ({ p, q })))
const NIVAER = [
  ['numeriskt-test', 'grund', GRUND6, rattaGrund],
  ['numeriskt-test-v2', 'avancerad', AVANCERAD6, rattaAvancerad],
  ['numeriskt-test-expert', 'expert', EXPERT6, rattaExpert],
] as const
const fri = (f: string) => !['v', 'w'].includes(f)

describe('banken i version 6', () => {
  it('nya sessioner får 6, och 900 frågor med egna id', () => {
    expect(UNDERLAG_VERSION).toBe(6)
    expect(underlagsVersion({ underlag_version: 6 })).toBe(6)
    expect(ALLA6.map((p) => p.questions.length)).toEqual(Array(180).fill(5))
    expect(new Set(FRAGOR.map(({ q }) => q.id)).size).toBe(900)
  })

  it('varje fråga har facit, uträkning och ett svarssätt som tar emot rätt svar', () => {
    for (const { q } of FRAGOR) {
      const f = q.fraga6.form
      expect(giltigt6(q, q.correctAnswerId), q.id).toBe(true)
      expect(fri(f) ? q.options.length : q.options.filter((o) => o.isCorrect).length, q.id).toBe(fri(f) ? 0 : 1)
      if (f === 'r') expect(ordningUrKod(Number(q.correctAnswerId)), q.id).toEqual(q.facit6.ordning)
      if (f === 't') {
        const { max, hopp } = q.fraga6.stall!
        expect(q.facit6.facit <= max, q.id).toBe(true)
        expect(Math.abs(q.facit6.facit / hopp - Math.round(q.facit6.facit / hopp)), q.id).toBeLessThan(1e-6)
      }
      expect(plan(q.facit6).rader.length, q.id).toBeGreaterThan(0)
      expect(q.explanation, q.id).not.toMatch(/undefined|NaN/)
      expect(plats6(q, q.correctAnswerId)).toBe(fri(f) ? 0 : q.options.findIndex((o) => o.isCorrect))
      for (const o of q.options) if (!o.isCorrect && f === 'v') expect(q.facit6.fel[q.options.indexOf(o)]?.text, q.id).toBeTruthy()
      for (const x of q.facit6.fel) if (x?.v !== undefined && fri(f)) expect([null, ...VN_FAMILJER.numerisk]).toContain(familj6(q, String(kodTal(x.v))))
    }
  })

  it('svarets kod går fram och tillbaka mellan vyn och servern', () => {
    for (const { q } of FRAGOR.filter(({ q }) => fri(q.fraga6.form))) {
      const u = { alternativ: [], fraga6: q.fraga6 }
      expect(vnVarde(u as never, vnIndex(u as never, q.correctAnswerId)!), q.id).toBe(q.correctAnswerId)
    }
    const r = FRAGOR.find(({ q }) => q.fraga6.form === 'r')!.q
    const n = r.fraga6.namn!.length
    expect(giltigt6(r, String(kodOrdning(Array(n).fill(0))))).toBe(false)
    expect(giltigt6(r, 'a')).toBe(false)
  })

  it('artiklarnas uppgifter finns inte i testerna', () => {
    const bank = JSON.stringify(ALLA6)
    for (const u of Object.values(ARTIKELNUMERISK)) {
      expect(bank).not.toContain(u.fraga)
      expect(bank).not.toContain(`"${u.titel}"`)
      expect(u.fel.filter(Boolean)).toHaveLength(u.svar.length - 1)
      expect(u.fel[u.ratt]).toBe('')
    }
    expect(bank).not.toContain(HUBBNUMERISK.fraga)
    for (const p of DEMO6) for (const q of p.questions) expect(bank).not.toContain(q.questionText)
  })
})

describe('urvalet i version 6', () => {
  it('två tabeller och två diagram, osedda först', () => {
    for (const [, n, pool] of NIVAER) {
      const v = valjUnderlag6(n, 'a')
      expect(new Set(v).size).toBe(4)
      expect(v.map((id) => underlag6(id)!.type)).toEqual(['table', 'graph', 'table', 'graph'])
      const sedda = new Map(pool.filter((p) => !v.includes(p.id)).map((p) => [p.id, '2026-12-01']))
      expect(valjUnderlag6(n, 'x', sedda).sort()).toEqual([...v].sort())
    }
  })

  it('alla 900 frågor: rätt svar rättas som rätt, visas i genomgången och räknas som sett', () => {
    for (const [slug, , pool, ratta] of NIVAER) {
      for (let i = 0; i < pool.length; i += 4) {
        const delar = pool.slice(i, i + 4).map((p) => p.id)
        const meta = { antal: FRAGOR_PER_TEST6, underlag_version: 6, delar }
        const inne = vnInnehall(slug, 's', meta)!
        expect(inne.uppgifter).toHaveLength(20)
        expect(JSON.stringify(inne)).not.toMatch(/facit|"(fel|steg|genvag|ordning|lista|correctAnswerId|isCorrect|explanation|misstag|varfor|tok|res)":/)
        const svar = inne.uppgifter.map((u) => {
          const q = underlag6(u.del)!.questions.find((x) => x.id === u.punkt)!
          const k = vnSvarKropp('s', u, q.correctAnswerId, 5) as { passageId: string; questionId: string; selectedAnswerId: string }
          expect(ratta(k.passageId, k.questionId, k.selectedAnswerId), q.id).toBe(true)
          return { ...k, isCorrect: true }
        })
        const g = vnGenomgang(slug, 's', meta, svar)!
        for (const p of g.punkter) {
          expect(p.valt, p.nyckel).toBe(p.ratt)
          expect(p.vnFacit?.num6?.facittext, p.nyckel).toBeTruthy()
        }
        expect(underlagForSession('numerisk', { id: 's', test_type: 'numerical-reasoning', meta, created_at: '2026-12-30' })).toEqual(delar)
      }
    }
  })
})

describe('äldre sessioner', () => {
  it('version 1 till 5 har kvar fem underlag ur de gamla bankerna', () => {
    for (const v of [1, 2, 3, 4, 5] as const) {
      const p = grund('s1', undefined, v)
      expect(p).toHaveLength(5)
      expect(p.some((x) => x.id.startsWith('nm-'))).toBe(false)
    }
    expect(totalForSession('numeriskt-test-prov', {})).toBe(36)
    expect(totalForSession('numeriskt-test-prov', { antal: 30 })).toBe(30)
  })
})
