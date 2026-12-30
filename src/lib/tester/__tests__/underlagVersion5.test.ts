// @vitest-environment node
/**
 * Underlagsversion 5: verbalt byter bank (src/lib/verbalV5). Vaktar bankens
 * form, att urvalet sparas och följs, att äldre sessioner är orörda och att
 * inget facit når webbläsaren före rättningen.
 */
import { describe, expect, it } from 'vitest'
import { AVANCERAD5, EXPERT5, GRUND5, UPPGIFTER_PER_TEST5 } from '@/lib/verbalV5/bank'
import { harFyraSvar, valjTexter5 } from '@/lib/verbalV5/urval'
import { vnSvarKropp } from '@/components/session/vn/api'
import { ARTIKELVERBAL, HUBBVERBAL } from '@/lib/artikelfigurer/verbala5.server'
import { selectPassagesForSession as grund } from '@/lib/verbalTestV1/selectPassages.v1'
import { calculateScore } from '@/lib/verbalTestV1/validator.v1'
import { selectPassagesForSession as expert } from '@/lib/verbalTestExpert/selectPassages'
import { getAllPassages, validateAnswer } from '@/lib/verbalTestExpert/validator'
import { totalForSession } from '@/app/dashboard/tester/testConfig'
import { underlagForSession } from '../sedda.server'
import { vnGenomgang, vnInnehall } from '../vn-nivatest.server'
import { VN_FAMILJER } from '../pass-typer'
import { sparadeDelar, UNDERLAG_VERSION, underlagsVersion } from '../underlagVersion'

const ALLA = [...GRUND5, ...AVANCERAD5]
const kallor = (p: { text?: string; contextText?: string; kallor?: { text: string }[] }) => p.kallor?.map((k) => k.text) ?? [p.text ?? p.contextText ?? '']

describe('banken i version 5', () => {
  it('nya sessioner får 5, och 900 uppgifter med egna id', () => {
    expect(UNDERLAG_VERSION).toBe(5)
    expect(underlagsVersion({ underlag_version: 5 })).toBe(5)
    expect(new Set([...ALLA, ...EXPERT5].map((p) => p.id)).size).toBe(225)
    expect(ALLA.flatMap((p) => p.statements).length + EXPERT5.flatMap((p) => p.questions).length).toBe(900)
    expect([...ALLA, ...EXPERT5].every((p) => p.id.startsWith('vb-'))).toBe(true)
  })

  it('varje text är styckeindelad och varje uppgift pekar ut meningen och orden som avgör', () => {
    for (const p of ALLA) {
      expect(p.text, p.id).toContain('\n\n')
      for (const s of p.statements) {
        expect(VN_FAMILJER.verbal).toContain(s.typ)
        expect(s.text).toContain(s.jamfor.nyckel)
        for (const x of s.jamfor.stallen) {
          expect(kallor(p)[x.kalla]).toContain(x.mening)
          expect(x.mening).toContain(x.nyckel)
        }
        expect(s.correctAnswer === 'cannot_say').toBe(Boolean(s.narmast))
      }
    }
    for (const p of EXPERT5) {
      for (const q of p.questions) {
        for (const x of q.jamfor.stallen) expect(kallor(p)[x.kalla]).toContain(x.mening)
        if (q.form === 'tre') expect(q.questionText).toContain(q.jamfor.nyckel)
        else for (const o of q.options) expect(q.jamfor.varfor?.[o.id], `${q.id} ${o.id}`).toBeTruthy()
        expect(q.options.filter((o) => o.isCorrect).map((o) => o.id)).toEqual([q.correctAnswerId])
      }
    }
  })

  it('artiklarnas uppgifter finns inte i testerna', () => {
    const bank = JSON.stringify([ALLA, EXPERT5])
    for (const v of Object.values(ARTIKELVERBAL)) {
      const text = v.stycken.join(' ')
      for (const m of text.split(/(?<=\.)\s/)) expect(bank).not.toContain(m)
      for (const p of v.pastaenden) {
        expect(text).toContain(p.mening)
        expect(p.mening).toContain(p.iTexten)
        expect(p.text.toLowerCase()).toContain(p.iPastaendet)
        expect(bank).not.toContain(p.text)
      }
    }
    expect(bank).not.toContain(HUBBVERBAL.pastaende)
  })
})

describe('urvalet i version 5', () => {
  it('sex texter; expert med fyra textpar och två med fyra svar', () => {
    for (const n of ['grund', 'avancerad', 'expert'] as const) {
      const v = valjTexter5(n, 'a')
      expect(new Set(v).size).toBe(6)
      expect(valjTexter5(n, 'a')).toEqual(v)
    }
    const per = new Map(EXPERT5.map((p) => [p.id, p]))
    expect(valjTexter5('expert', 'b').filter((id) => harFyraSvar(per.get(id)!)).length).toBe(2)
  })

  it('olästa först, sedan de som det gått längst tid sedan', () => {
    const kvar = GRUND5.slice(0, 6).map((p) => p.id)
    const sedda = new Map(GRUND5.slice(6).map((p) => [p.id, '2026-12-01']))
    expect(valjTexter5('grund', 'x', sedda).sort()).toEqual([...kvar].sort())
    const alla = new Map(GRUND5.map((p, i) => [p.id, i < 6 ? '2026-10-01' : '2026-12-01']))
    expect(valjTexter5('grund', 'x', alla).sort()).toEqual([...kvar].sort())
  })

  it('de sparade texterna visas, i sin ordning, och räknas som lästa', () => {
    const delar = valjTexter5('avancerad', 'z')
    const meta = { antal: 24, underlag_version: 5, delar }
    expect(sparadeDelar(meta)).toEqual(delar)
    const i = vnInnehall('verbal-resonemang-v2', 'vilket-id-som-helst', meta)!
    expect([...new Set(i.uppgifter.map((u) => u.del))]).toEqual(delar)
    expect(i.uppgifter.length).toBe(UPPGIFTER_PER_TEST5)
    expect(underlagForSession('verbal', { id: 's', test_type: 'verbal-resonemang-v2', meta, created_at: '2026-12-30' })).toEqual(delar)
  })

  it('inget facit i startsvaret, förklaringen finns efteråt', () => {
    for (const [slug, n] of [['verbal-resonemang', 'grund'], ['verbal-resonemang-expert', 'expert']] as const) {
      const meta = { antal: 24, underlag_version: 5, delar: valjTexter5(n, 'q') }
      expect(JSON.stringify(vnInnehall(slug, 's', meta))).not.toMatch(/jamfor|nyckel":"(?!vb-)|stod|narmast|varfor|correct|forklaring|explanation|isCorrect|"typ":"(direkt|kvantor|utanfor|slutledning)/)
      const g = vnGenomgang(slug, 's', meta, [])!
      expect(g.punkter.every((p) => p.vnFacit?.jamfor?.stallen.length)).toBe(true)
    }
  })
})

describe('äldre sessioner', () => {
  it('version 1 till 4 har kvar tio texter ur de gamla bankerna', () => {
    for (const v of [1, 2, 3, 4] as const) {
      const p = grund('s1', undefined, v)
      expect(p.length).toBe(10)
      expect(p.some((x) => x.id.startsWith('vb-'))).toBe(false)
      expect(expert('s1', undefined, v).length).toBe(8)
      expect(getAllPassages(v).some((x) => x.id.startsWith('vb-'))).toBe(false)
    }
  })

  it('poängen räknas mot sessionens eget antal', () => {
    const svar = [{ passageId: GRUND5[0].id, statementIndex: 0, answer: 'true', isCorrect: true, timeSpent: 1 }] as never
    expect(calculateScore(svar, totalForSession('verbal-resonemang', { antal: 40 })).maxScore).toBe(40)
    expect(calculateScore(svar, totalForSession('verbal-resonemang', { antal: 24 })).maxScore).toBe(24)
    expect(totalForSession('verbal-resonemang-expert', {})).toBe(32)
  })

  it('svaret som skickas når rätt fråga på alla tre nivåerna', () => {
    for (const [slug, antal] of [['verbal-resonemang', 6], ['verbal-resonemang-v2', 6], ['verbal-resonemang-expert', 6]] as const) {
      for (let n = 0; n < 40; n++) {
        const pool = slug === 'verbal-resonemang-expert' ? EXPERT5 : slug === 'verbal-resonemang-v2' ? AVANCERAD5 : GRUND5
        const delar = Array.from({ length: antal }, (_, i) => pool[(n * antal + i) % pool.length].id)
        const meta = { underlag_version: 5, antal: 24, delar }
        const innehall = vnInnehall(slug, 's', meta)!
        expect(innehall.uppgifter).toHaveLength(24)
        const svar = innehall.uppgifter.map((u) => vnSvarKropp('s', u, u.alternativ[0].id, 5))
        for (const p of vnGenomgang(slug, 's', meta, svar)!.punkter) expect(p.valt, p.nyckel).not.toBeNull()
        if (slug === 'verbal-resonemang-expert') for (const k of svar) expect(k).toHaveProperty('questionId')
      }
    }
  })

  it('expertens nya frågor rättas', () => {
    const p = EXPERT5[0]
    const q = p.questions[0]
    expect(validateAnswer(p.id, q.id, q.correctAnswerId)).toBe(true)
  })
})
