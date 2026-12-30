import { describe, expect, it, vi } from 'vitest'
vi.mock('server-only', () => ({}))
import publika from '@/lib/artikelfigurer/ordforrad.json'
import { ALLA5, BANK5 } from '../v5/bank'
import { valjOrd5 } from '../v5/valj'
import { ORD_VERSION, ordMedId, valjOrd } from '../select'
import { genomgaOrd, ordInnehall, visaOrd } from '../fragor.server'
import type { OrdNiva } from '../types'

const NIVAER: OrdNiva[] = ['grund', 'avancerad', 'expert']
const idag = '2026-12-30' as never

describe('ordförrådets bank, version 5', () => {
  it('300 uppgifter per nivå, fem olika svar och ett rätt', () => {
    expect(ORD_VERSION).toBe(5)
    for (const n of NIVAER) expect(BANK5[n].length).toBe(300)
    for (const q of ALLA5) {
      expect(new Set(q.options).size, q.id).toBe(5)
      expect(q.options[q.correctAnswer], q.id).toBeTruthy()
      expect(q.misstag.filter(Boolean).length, q.id).toBe(4)
      expect(q.v5?.ordBetyder, q.id).toBeTruthy()
      if (q.typ === 'ordmening') expect(q.options[q.correctAnswer]).toBe(q.ord)
    }
  })

  it('inget ord har facit i en publik artikel', () => {
    const art = new Set(publika.map((x) => `${x.typ} ${x.ord.toLowerCase()}`))
    expect(ALLA5.filter((q) => art.has(`${q.typ} ${q.ord.toLowerCase()}`)).map((q) => q.id)).toEqual([])
  })

  it('testet: 8 synonymer, 6 motsatsord, 4 ord i mening, 2 ordpar och aldrig samma ord två gånger', () => {
    for (const niva of NIVAER)
      for (let s = 0; s < 40; s++) {
        const fr = valjOrd5({ niva, seed: `s${s}` }).ids.map((id) => ordMedId(id)!)
        const n = (t: string) => fr.filter((q) => q.typ === t).length
        expect([n('synonym'), n('antonym'), n('ordmening'), n('ordpar')]).toEqual([8, 6, 4, 2])
        expect(new Set(fr.map((q) => q.id)).size).toBe(20)
      }
  })

  it('osedda uppgifter först: tolv test i rad utan upprepning av synonymer', () => {
    const sedda = new Map()
    const syn = new Set<string>()
    for (let s = 0; s < 12; s++) {
      const { ids } = valjOrd5({ niva: 'grund', seed: `t${s}`, sedda, idag })
      for (const id of ids) {
        if (ordMedId(id)!.typ === 'synonym') {
          expect(syn.has(id), id).toBe(false)
          syn.add(id)
        }
        sedda.set(id, idag)
      }
    }
  })

  it('före svaret: inget facit, ingen betydelse, och i ord i mening inte ens ordet', () => {
    for (const q of ALLA5) {
      const v = visaOrd(q, 'x')
      expect(Object.keys(v).filter((k) => !['id', 'typ', 'ord', 'options', 'mening', 'par'].includes(k))).toEqual([])
      if (q.typ === 'ordmening') {
        expect(v.ord).toBe('')
        expect(v.mening).toContain('___')
      }
      if (q.typ === 'ordpar') expect(v.par).toHaveLength(3)
    }
  })

  it('efter svaret följer betydelserna svarens nya ordning', () => {
    for (const q of ALLA5.slice(0, 200)) {
      const g = genomgaOrd(q, 'x')
      expect(g.options[g.rattVisat]).toBe(q.options[q.correctAnswer])
      g.options.forEach((o, i) => expect(g.v5!.betyder[i]).toBe(q.v5!.betyder[q.options.indexOf(o)]))
    }
  })

  it('ett test som startade i version 4 behåller sina frågor', () => {
    const s = { id: 'gammal', test_type: 'ordforrad-grund', meta: { ord_version: 4, alternativ: 'blandade' } }
    expect(ordInnehall(s).fragor.map((q) => q.id)).toEqual(valjOrd('grund', 'gammal', 4).map((q) => q.id))
  })
})
