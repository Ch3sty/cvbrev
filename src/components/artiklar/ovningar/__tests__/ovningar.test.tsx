/**
 * Övningsrutan i testartiklarna: allt en läsare behöver för att lösa varje
 * uppgift står i serverns HTML, och inget ur bankerna visas med facit.
 */
import fs from 'node:fs'
import path from 'node:path'
import { act, cleanup, fireEvent, render } from '@testing-library/react'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'

const capture = vi.fn()
vi.mock('@/lib/analytics/events', () => ({ capture: (...a: unknown[]) => capture(...a) }))

import Ovningar from '../Ovningar'
import TypKort from '../TypKort'
import OvaMer from '../OvaMer'
import { artikelOvning, OVNINGSDATA } from '@/lib/artikelfigurer/ovningar.server'

/** Övningarna per artikel, i rutans ordning. */
const SIDOR: Record<string, string> = Object.fromEntries(
  fs
    .readdirSync(path.join(process.cwd(), 'content/artiklar'))
    .filter((f) => f.endsWith('.mdx'))
    .map((f) => [f.slice(0, -4), fs.readFileSync(path.join(process.cwd(), 'content/artiklar', f), 'utf8')] as const)
    .filter(([, t]) => t.includes('<Ovningar '))
)
const ids = (t: string) => t.match(/<Ovningar uppgifter="([^"]+)"/)![1].split(',')
const ALLA = [...new Set(Object.values(SIDOR).flatMap(ids))]

beforeAll(async () => {
  globalThis.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver
  window.scrollTo = (() => {}) as typeof window.scrollTo
  // Sorterna laddas var för sig (next/dynamic): hämta dem innan testerna ritar.
  await Promise.all([import('../kort/Deduktiv'), import('../kort/Numerisk'), import('../kort/Tal'), import('../kort/Ord'), import('../kort/Enkel'), import('../kort/KroppSteg'), import('../kort/FigurSteg')])
})
afterEach(() => {
  cleanup()
  capture.mockClear()
})

async function rita(uppgifter: string, provovanfor?: string) {
  const r = render(<Ovningar uppgifter={uppgifter} slug="test" provovanfor={provovanfor} />)
  await act(async () => {
    await new Promise((ok) => setTimeout(ok, 0))
  })
  return r
}

it('tio artiklar har en övningsruta var, 48 övningar', () => {
  expect(Object.keys(SIDOR).sort()).toEqual(['aon-cut-e-test', 'arbetspsykologiska-tester', 'cubiks-logiks-test', 'deduktivt-induktivt-test', 'i-prov', 'logiska-tester', 'numeriskt-test-guide', 'rotation-test-guide', 'shl-test', 'verbalt-test-guide'])
  for (const [slug, t] of Object.entries(SIDOR)) expect(t.split('<Ovningar ').length - 1, slug).toBe(1)
  expect(Object.values(SIDOR).flatMap(ids)).toHaveLength(48)
})

describe.each(ALLA)('%s', (id) => {
  it('fråga, minst två svar, tips, rätt svar och varför de andra är fel', async () => {
    const o = artikelOvning(id)
    const { container } = await rita(id)
    const ov = container.querySelector('.yt-ov')!
    const text = ov.textContent ?? ''
    expect(o.tips.length).toBeGreaterThan(15)
    expect(text).toContain(o.tips)
    expect(text).toContain('Rätt svar:')
    expect(container.querySelectorAll('h1,h2,h3,h4,h5,h6')).toHaveLength(0)
    expect(ov.querySelector('[data-yt=svara]')).not.toBeNull()
    expect(ov.querySelector('[data-yt=visa]')).not.toBeNull()
    if (o.slag === 'enkel') {
      expect(text).toContain(o.fraga)
      expect(o.fel).toHaveLength(o.alt.length)
      o.fel.forEach((f, i) => expect(!!f, `${id} svar ${i + 1}`).toBe(i !== o.ratt))
      for (const s of o.steg) expect(text).toContain(s)
      if (o.text) expect(text).toContain(o.text)
      if (o.pastaende) expect(text).toContain(o.pastaende)
    }
  })

  it('Visa lösningen visar lösningen och inget omdöme om rätt eller fel', async () => {
    const { container } = await rita(id)
    await act(async () => {
      fireEvent.click(container.querySelector('[data-yt=visa]')!)
    })
    expect(container.querySelector('.yt-ov')!.getAttribute('data-lage')).toBe('visa')
    expect(container.querySelector('[data-dom=obesvarad]')).not.toBeNull()
    expect(capture).toHaveBeenCalledWith('example_solution_opened', { slug: 'test', uppgift_id: id, efter_svar: false })
  })
})

describe('svaren', () => {
  const enkla = ALLA.map(artikelOvning).filter((o) => o.slag === 'enkel' || o.slag === 'spatial' || o.slag === 'tarningar' || o.slag === 'kropp' || o.slag === 'figur')
  it.each(enkla.map((o) => [o.id]))('%s: exakt ett svar är rätt och varje fel svar förklaras', async (id) => {
    const { container } = await rita(id)
    const n = container.querySelectorAll('[data-yt-svar]').length
    expect(n).toBeGreaterThanOrEqual(2)
    let ratt = 0
    for (let i = 0; i < n; i++) {
      await act(async () => {
        fireEvent.click(container.querySelector(`[data-yt-svar="${i}"]`)!)
      })
      await act(async () => {
        fireEvent.click(container.querySelector('[data-yt=svara]')!)
      })
      const dom = container.querySelector('.yt-dom')!
      if (dom.getAttribute('data-dom') === 'ratt') ratt++
      else expect(dom.querySelector('.yt-varfor')?.textContent?.length ?? 0, `${id} svar ${i + 1}`).toBeGreaterThan(15)
      await act(async () => {
        fireEvent.click(container.querySelector('[data-yt=om]')!)
      })
    }
    expect(ratt).toBe(1)
  })
})

it('en knapp öppnar aldrig lösningen på en annan övning, och länkarna byter övning', async () => {
  const { container } = await rita('arb-tal,arb-jonas,arb-l', 'deduktiv')
  const ov = () => Array.from(container.querySelectorAll('.yt-ov'))
  await act(async () => {
    fireEvent.click(ov()[0].querySelector('[data-yt=visa]')!)
  })
  expect(ov().map((x) => x.getAttribute('data-lage'))).toEqual(['visa', null, null])
  const a = document.createElement('a')
  a.href = '#ovning-3'
  document.body.append(a)
  await act(async () => {
    fireEvent.click(a)
  })
  expect(ov().map((x) => x.hasAttribute('data-nu'))).toEqual([false, false, true])
  expect(capture).toHaveBeenCalledWith('example_opened', { slug: 'test', uppgift_id: 'arb-l', kalla: 'kort' })
  await act(async () => {
    fireEvent.click(ov()[2].querySelector('[data-yt=visa]')!)
  })
  expect(ov()[2].querySelector('[data-yt=prov]')!.textContent).toBe('Gör fem nya uppgifter')
  a.remove()
})

it('okända id stoppar bygget', () => {
  expect(() => artikelOvning('finns-inte')).toThrow(/finns inte/)
  expect(() => TypKort({ id: 'finns-inte', children: null })).toThrow(/finns inte/)
  expect(() => OvaMer({ typ: 'finns-inte' })).toThrow(/finns inte/)
})

/** Rätt svar omräknat, skilt från datan. */
describe('rätt svar, räknat om', () => {
  const svar = (id: string) => {
    const o = artikelOvning(id)
    if (o.slag !== 'enkel') throw new Error(id)
    return o.alt[o.ratt]
  }
  it('talen', () => {
    expect(svar('arb-tal')).toBe(String(78 * 2 + 2))
    expect(svar('log-tal')).toBe(String(3 / 3))
    expect(svar('cub-order')).toBe(`${((460 - 400) / 400) * 100} %`)
    expect(svar('shl-kvinnor')).toBe(String(120 * 0.9 * 0.25))
    expect(svar('shl-serie')).toBe(`${String.fromCharCode('K'.charCodeAt(0) + 5)}${24 * 2}`)
    expect(svar('arb-matris')).toBe('6')
    expect(svar('rot-motstaende')).toBe(['', 'Ett', 'Två', 'Tre', 'Fyra', 'Fem', 'Sex'][7 - 1])
    expect(234 / 180).toBeGreaterThan(580 / 500)
    expect(svar('arb-regioner')).toBe('Nord')
    expect(480 / 400).toBeGreaterThan(550 / 500)
    expect(svar('aon-butiker')).toBe('Sant')
  })
  it('riktningarna och koden', () => {
    const vader = ['Norr', 'Öster', 'Söder', 'Väster']
    expect(svar('rot-vader')).toBe(vader[(0 + 1 + 2) % 4])
    expect(svar('arb-l')).toBe(['Uppåt', 'Åt höger', 'Nedåt', 'Åt vänster'][(1 + 1) % 4])
    const indata = ['cirkel', 'kvadrat', 'triangel', 'stjärna']
    expect(svar('aon-kod')).toBe(['triangel', 'cirkel', 'stjärna', 'kvadrat'].map((f) => indata.indexOf(f) + 1).join('-'))
  })
  it('rutnätet: bara kvadraten går vid frågetecknet', () => {
    const g = ['C', 'K', '', '', '', '', 'C', '', '', '', '', 'C', '', '', '', 'T']
    const losningar = new Set<string>()
    const los = (i: number) => {
      if (i === 16) return void losningar.add(g[7])
      if (g[i]) return los(i + 1)
      for (const f of 'CKTS') {
        const r = Math.floor(i / 4)
        const k = i % 4
        if ([0, 1, 2, 3].some((x) => g[r * 4 + x] === f || g[x * 4 + k] === f)) continue
        g[i] = f
        los(i + 1)
        g[i] = ''
      }
    }
    los(0)
    expect([...losningar]).toEqual(['K'])
  })
})

it('korten: numret i "Gör övningen" leder till rätt övning, och varje kort har en rubrik', () => {
  for (const [slug, t] of Object.entries(SIDOR)) {
    const lista = ids(t)
    for (const m of t.matchAll(/<TypKort id="([^"]+)"([^>]*)>([\s\S]*?)<\/TypKort>/g)) {
      expect(m[3].match(/^### /gm), `${slug} ${m[1]}`).toHaveLength(1)
      const nr = m[2].match(/ovning="([^"]+)"/)?.[1].split(',') ?? []
      if (nr.length === 1 && lista.includes(m[1])) expect(lista[Number(nr[0]) - 1], slug).toBe(m[1])
      for (const n of nr) expect(Number(n), slug).toBeLessThanOrEqual(lista.length)
    }
    for (const m of t.matchAll(/#ovning-(\d+)/g)) expect(Number(m[1]), slug).toBeLessThanOrEqual(lista.length)
  }
})

it('ingen övning finns i bankerna', () => {
  const dir = path.join(process.cwd(), 'src/lib')
  const banker: string[] = []
  const ga = (d: string) => {
    for (const f of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, f.name)
      if (f.isDirectory()) {
        if (!/artikelfigurer|__tests__|node_modules/.test(f.name)) ga(p)
      } else if (/\.(json)$/.test(f.name)) banker.push(fs.readFileSync(p, 'utf8'))
    }
  }
  ga(dir)
  const allt = banker.join('\n')
  const J = JSON.stringify
  for (const q of OVNINGSDATA.ded as { villkor: string[] }[]) expect(allt.includes(J(q.villkor)), q.villkor.join(" ")).toBe(false)
  for (const q of OVNINGSDATA.num.underlag as { intro: string }[]) {
    expect(q.intro.length).toBeGreaterThan(10)
    expect(allt.includes(J(q.intro)), q.intro).toBe(false)
  }
  for (const q of OVNINGSDATA.tal as { rad: unknown[] }[]) expect(allt.replace(/\s/g, '').includes(`"rad":${J(q.rad)}`)).toBe(false)
  for (const o of ALLA.map(artikelOvning)) if (o.slag === 'enkel' && o.text) expect(allt.includes(J(o.text).slice(1, -1)), o.id).toBe(false)
})
