/**
 * Bankversion 6, de 900 nya tärningarna (docs/plan-tarningar-2026-12-30.md).
 * Facit prövas med en egen lösare här i filen: alla tänkbara tärningar byggs
 * runt den första vyn och vrids, och den utvikta tärningen rullas ihop.
 * Ingenting av det använder lösaren i tarning.ts.
 */

import { describe, expect, it } from 'vitest'
import { TARNING_BANK } from '../bankTarning'
import { cDel, poolFor, valjForm, valjSpatial } from '../select'
import { bedomSpatialSvar, genomgaSpatial, visaSpatial } from '../fragor.server'
import { berakna, startPar, tarningPar } from '../TarningVy'
import { PAR_SVAR, TRE_PAR, TRE_SVAR, beskrivTarning, delvis, gemensamma, ritaKropp, ritaVikning, type Vy } from '../tarning'
import { matFigur } from '../svgMatt'
import type { KubNatCell, SpatialFraga } from '../types'

const NIVAER = ['grund', 'avancerad', 'expert'] as const
const alla = NIVAER.flatMap((n) => TARNING_BANK[n])
const RIKTADE = new Set(['pil', 'triangel', 'halvcirkel', 'hjarta'])
const RIKTNINGAR = ['T', 'E', 'S', 'B', 'W', 'N'] as const // topp, höger, mot oss, botten, vänster, bakom
type R = (typeof RIKTNINGAR)[number]
/** Sidan: symbolen och åt vilket håll dess topp pekar. */
type Tarning = Partial<Record<R, { s: string; upp: R }>>

// Två vridningar räcker för att nå alla 24 lägen: runt lodrät axel och framåt.
const VARV: Record<R, R> = { T: 'T', B: 'B', S: 'W', W: 'N', N: 'E', E: 'S' }
const FRAM: Record<R, R> = { E: 'E', W: 'W', T: 'S', S: 'B', B: 'N', N: 'T' }
const vrid = (d: Tarning, m: Record<R, R>): Tarning => Object.fromEntries(Object.entries(d).map(([r, x]) => [m[r as R], { s: x!.s, upp: m[x!.upp] }]))
const nyckel = (d: Tarning) => RIKTNINGAR.map((r) => (d[r] ? `${d[r]!.s}${RIKTADE.has(d[r]!.s) ? d[r]!.upp : ''}` : '-')).join('|')
const lagen = (d: Tarning): Tarning[] => {
  const ut = new Map([[nyckel(d), d]])
  const ko = [d]
  while (ko.length) {
    const x = ko.pop()!
    for (const m of [VARV, FRAM]) {
      const y = vrid(x, m)
      if (!ut.has(nyckel(y))) ut.set(nyckel(y), y), ko.push(y)
    }
  }
  return [...ut.values()]
}
/** Bankens vy: toppen t, vänster sida l (väster) och höger sida r (mot oss). Riktningen är kvarts varv medurs från sidans upp. */
const UPP: Record<'t' | 'l' | 'r', R[]> = { t: ['E', 'S', 'W', 'N'], l: ['T', 'S', 'B', 'N'], r: ['T', 'E', 'B', 'W'] }
const PLATS = { t: 'T', l: 'W', r: 'S' } as const
const lasVy = (v: Vy): Tarning => Object.fromEntries((['t', 'l', 'r'] as const).map((p) => [PLATS[p], { s: v[p].symbol, upp: UPP[p][v[p].riktning] }]))
const passar = (a: Tarning, b: Tarning): Tarning | null => {
  const ut: Tarning = { ...a }
  for (const r of RIKTNINGAR) {
    const [x, y] = [a[r], b[r]]
    if (!y) continue
    if (x && (x.s !== y.s || (RIKTADE.has(x.s) && x.upp !== y.upp))) return null
    ut[r] = y
  }
  const s = Object.values(ut).map((x) => x!.s)
  return new Set(s).size === s.length ? ut : null
}
/** Alla sätt att slå ihop vyerna till en tärning. */
const ihop = (vyer: Vy[]): Tarning[] =>
  vyer.slice(1).reduce<Tarning[]>((ds, v) => ds.flatMap((d) => lagen(lasVy(v)).map((x) => passar(d, x)).filter((x): x is Tarning => !!x)), [lasVy(vyer[0])])
const kan = (...v: Vy[]) => ihop(v).length > 0

/** Rullar ihop nätet: tärningen står på första rutan och välter över kanterna. */
const rulla = (nat: KubNatCell[]): Tarning => {
  const ut: Tarning = {}
  const sedda = new Set<KubNatCell>()
  type O = Record<R, R>
  const ga = (c: KubNatCell, o: O) => {
    sedda.add(c)
    ut[o.T] = { s: c.symbol, upp: [o.N, o.E, o.S, o.W][c.riktning] }
    const till: [number, number, O][] = [
      [1, 0, { ...o, T: o.E, E: o.B, B: o.W, W: o.T }],
      [-1, 0, { ...o, T: o.W, W: o.B, B: o.E, E: o.T }],
      [0, -1, { ...o, T: o.N, N: o.B, B: o.S, S: o.T }],
      [0, 1, { ...o, T: o.S, S: o.B, B: o.N, N: o.T }],
    ]
    for (const [dx, dy, n] of till) {
      const g = nat.find((q) => q.x === c.x + dx && q.y === c.y + dy)
      if (g && !sedda.has(g)) ga(g, n)
    }
  }
  ga(nat[0], { T: 'T', E: 'E', S: 'S', B: 'B', W: 'W', N: 'N' })
  return ut
}

/** Facit enligt den egna lösaren, -1 när frågan inte har exakt ett svar. */
function facit(q: SpatialFraga): number {
  const r = q.referens!
  if (r.kind === 'kub-rad') {
    if (r.vyer.length === 2) return kan(...r.vyer) ? 0 : 1
    const par = TRE_PAR.map(([i, j]) => kan(r.vyer[i], r.vyer[j]))
    const n = par.filter(Boolean).length
    return n === 3 ? (kan(...r.vyer) ? 3 : -1) : n === 2 ? -1 : n === 1 ? par.indexOf(true) : 4
  }
  const vyer = q.options as unknown as Vy[]
  const ok = r.kind === 'kub-nat' ? ((d) => vyer.map((v) => lagen(d).some((x) => passar(x, lasVy(v))) && Object.keys(d).length === 6))(rulla(r.celler)) : vyer.map((v) => kan(r as Vy, v))
  return ok.filter(Boolean).length === 1 ? ok.indexOf(true) : -1
}

describe('bankversion 6', () => {
  it('300 per nivå, fyra sorter, egna id', () => {
    expect(new Set(alla.map((q) => q.id)).size).toBe(900)
    for (const n of NIVAER) {
      const antal = (s: string) => TARNING_BANK[n].filter((q) => q.tarning === s).length
      expect([antal('par'), antal('tre'), antal('fyra'), antal('nat')]).toEqual([90, 90, 60, 60])
    }
  })
  it('exakt ett rätt svar i varje fråga, enligt den oberoende lösaren', () => {
    expect(alla.filter((q) => facit(q) !== q.correctAnswer).map((q) => q.id)).toEqual([])
  })
  it('inga dubbletter', () => {
    const k = alla.map((q) => JSON.stringify([q.referens, q.tarning === 'par' || q.tarning === 'tre' ? 0 : q.options]))
    expect(new Set(k).size).toBe(900)
  })
  it('texterna: en förklaring och ett misstag per fel svar, aldrig tankstreck eller undefined', () => {
    for (const q of alla) {
      expect(q.misstag.filter(Boolean).length, q.id).toBe(q.options.length - 1)
      expect(q.misstag[q.correctAnswer]).toBe('')
      expect(q.forklaring.length).toBeGreaterThan(20)
      expect([q.forklaring, ...q.misstag].join(' '), q.id).not.toMatch(/[—–]|undefined|null/)
    }
  })
  it('gissning lönar sig inte: likhet mellan alternativen avslöjar inte svaret', () => {
    // Välj alternativet som liknar de andra mest, det klassiska sättet att gissa bland fyra bilder.
    const lik = (a: Vy, b: Vy) => gemensamma(a, b).length + (['t', 'l', 'r'] as const).filter((p) => a[p].symbol === b[p].symbol).length
    for (const n of NIVAER)
      for (const sort of ['fyra', 'nat']) {
        const qs = TARNING_BANK[n].filter((q) => q.tarning === sort)
        for (const tecken of [1, -1]) {
          const traff = qs.reduce((s, q) => {
            const v = q.options as unknown as Vy[]
            const p = v.map((a, i) => tecken * v.reduce((m, b, j) => m + (i === j ? 0 : lik(a, b)), 0))
            const b = p.map((x, i) => (x === Math.max(...p) ? i : -1)).filter((i) => i >= 0)
            return s + (b.includes(q.correctAnswer) ? 1 / b.length : 0)
          }, 0)
          expect(traff / qs.length, `${n} ${sort} ${tecken}`).toBeLessThan(0.45)
        }
      }
  })
  it('p_prior ligger över ren gissning', () => {
    const gissning = { par: 0.5, tre: 0.2, fyra: 0.25, nat: 0.25 }
    for (const q of alla) expect(q.p_prior).toBeGreaterThan(gissning[q.tarning!])
  })
  it('ritas inom rutan med kontrast nog', () => {
    for (const q of alla) for (const f of [q.referens!, ...q.options]) expect(matFigur(f, 1, q.id)).toEqual([])
  })
})

describe('visning och dom', () => {
  it('svar i ord står i fast ordning, svar i bild blandas, och domen stämmer med det visade', () => {
    let blandade = 0
    for (const q of alla) {
      const v = visaSpatial(q, 'session-1')
      const g = genomgaSpatial(q, 'session-1')
      const text = v.options.map((o) => (o.kind === 'text' ? o.text : null))
      if (q.tarning === 'par') expect(text).toEqual([...PAR_SVAR])
      else if (q.tarning === 'tre') expect(text).toEqual([...TRE_SVAR])
      else if (g.rattVisat !== q.correctAnswer) blandade++
      expect(JSON.stringify(v)).not.toMatch(/rattVisat|correctAnswer|misstag|forklaring|typer/)
      v.options.forEach((_, i) => expect(bedomSpatialSvar(q, 'session-1', true, i)!.correct, q.id).toBe(i === g.rattVisat))
    }
    expect(blandade).toBeGreaterThan(200)
  })
  it('genomgången: varje jämförelse säger samma sak som facit och slutar i den andra tärningen', () => {
    for (const q of alla) {
      const g = genomgaSpatial(q, 's')
      const par = tarningPar(g, g.rattVisat)
      expect(par.length).toBe({ par: 1, tre: 3, fyra: 4, nat: 4 }[q.tarning!])
      for (let i = 0; i < g.options.length; i++) expect(par[startPar(g, i, g.rattVisat)]).toBeTruthy()
      par.forEach((p, i) => {
        const m = berakna(p)
        const lika = q.tarning === 'par' ? g.rattVisat === 0 : q.tarning === 'tre' ? g.rattVisat === 3 || g.rattVisat === i : g.rattVisat === i
        expect(m.f.lika, `${q.id} ${i}`).toBe(lika)
        expect(Object.keys(m.krock).length === 0, `${q.id} ${i}`).toBe(lika)
        expect(new Set(m.kropp.map((x) => x.s)).size).toBe(6)
        const bild = m.nat ? ritaVikning(m.nat, m.Q, 0.5) : ritaKropp(m.kropp, delvis(m.Q, 0.5))
        expect(bild).not.toContain('NaN')
        expect(beskrivTarning(p.b)).not.toContain('undefined')
      })
    }
  })
})

describe('urvalet', () => {
  it('version 6 har inga gamla tärningar, version 5 inga nya', () => {
    for (const n of NIVAER) {
      expect(poolFor(n, 6).some((q) => q.referens?.kind === 'kub' && !q.tarning)).toBe(false)
      expect(poolFor(n, 5).some((q) => q.tarning)).toBe(false)
      expect(poolFor(n, 5).filter((q) => q.referens?.kind === 'kub').length).toBeGreaterThan(38)
    }
  })
  it('nivåtestets fyra C är två tärningar och två kroppar, ett svar i ord och ett i bild', () => {
    for (const n of NIVAER)
      for (let i = 0; i < 60; i++) {
        const u = valjSpatial(n, `v6-${i}`, 7)
        expect(u.length).toBe(15)
        expect(new Set(u.map((q) => q.id)).size).toBe(15)
        expect(u.filter((q) => q.form === 'C').map(cDel).sort()).toEqual(['bild', 'kropp', 'kropp', 'ord'])
        for (let k = 1; k < u.length; k++) expect(u[k].form).not.toBe(u[k - 1].form)
      }
    expect(valjForm('grund', 'C', 'x', 10_000, { version: 7 }).length).toBe(322)
  })
})
