// @vitest-environment jsdom
/**
 * Övningskortet (uppgiftsvisning-gemensam-plan-2026-12-29): uppgiften, alla
 * alternativ och lösningen står i serverns HTML, domplatsen är tom, summary
 * säger exakt "Visa lösning", inga rubriker i kortet, och ett tryck är svaret.
 * Övningsarket: varje kort på de sex sidorna har samma facit som lösningen.
 */
import fs from 'node:fs'
import path from 'node:path'
import { renderToStaticMarkup } from 'react-dom/server'
import { act, cleanup, fireEvent, render } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

const capture = vi.fn()
vi.mock('@/lib/analytics/events', () => ({ capture: (...a: unknown[]) => capture(...a), identifyUser: vi.fn() }))

import { Ovning, UttagenOvning, type OvningProps } from '../Ovning'
import { VisaLosning } from '../OmtagKomponenter'
import { markeraProvOvanfor, broText } from '@/lib/artiklar/ovning'

afterEach(() => {
  cleanup()
  capture.mockClear()
})

const SIDOR = [
  'matrigma-test',
  'alva-labs-logiktest',
  'logiktest-exempel-med-losningar',
  'matrislogik-test-guide',
  'logiskt-test-figurer',
  'rotation-test-guide',
]

type Kort = { attr: Record<string, string>; kropp: string }

function kortPa(slug: string): Kort[] {
  const mdx = markeraProvOvanfor(fs.readFileSync(path.join(process.cwd(), 'content/artiklar', `${slug}.mdx`), 'utf8').replace(/\r\n/g, '\n'))
  return [...mdx.matchAll(/<Ovning ([^>]*)>\n\n([\s\S]*?)<\/Ovning>/g)].map((m) => ({
    attr: Object.fromEntries([...m[1].matchAll(/(\w+)="([^"]*)"/g)].map((a) => [a[1], a[2]])),
    kropp: m[2],
  }))
}

const html = (p: OvningProps, slug = 'x') => renderToStaticMarkup(<Ovning {...p} slug={slug} />)
const dom = (s: string) => new DOMParser().parseFromString(s, 'text/html')

describe('korten på de sex sidorna', () => {
  it('antalet kort per sida', () => {
    expect(SIDOR.map((s) => kortPa(s).length)).toEqual([10, 3, 20, 3, 7, 1])
  })

  it.each(SIDOR)('%s: serverns HTML har alternativen, tom dom, "Visa lösning" och inga rubriker', (slug) => {
    for (const k of kortPa(slug)) {
      const d = dom(html({ ...(k.attr as unknown as OvningProps), children: k.kropp }, slug))
      const kort = d.querySelector('figure.ov')!
      expect(kort, k.attr.id).toBeTruthy()
      expect(kort.querySelectorAll('h1, h2, h3, h4, h5, h6').length).toBe(0)
      expect(kort.querySelector('summary')?.textContent).toBe('Visa lösning')
      expect(kort.querySelector('.ov-dom')?.textContent).toBe('')
      expect(kort.querySelector('.ov-dom')?.getAttribute('aria-live')).toBe('polite')
      const knappar = kort.querySelectorAll('button[data-ov-alt]')
      expect(knappar.length).toBeGreaterThanOrEqual(3)
      expect(kort.querySelectorAll('button[data-ratt]').length).toBe(1)
      // Varje alternativtext står som knapptext, ordagrant (V2).
      for (const t of (k.attr.alternativ ?? '').split('|').filter(Boolean)) {
        expect([...knappar].some((b) => b.querySelector('.ov-text')?.textContent === t), t).toBe(true)
      }
      // Facit i luckan finns i HTML och är aria-hidden.
      if (!k.attr.typ || k.attr.typ === 'tal') expect(kort.querySelector('.ov-lucka .ov-facit')).toBeTruthy()
      // Lös först, öppna sedan står aldrig i HTML (V4).
      expect(kort.textContent).not.toContain('Lös först')
    }
  })

  it('talserien behåller kommatecknen (V3)', () => {
    const k = kortPa('logiktest-exempel-med-losningar')[0]
    const d = dom(html({ ...(k.attr as unknown as OvningProps), children: k.kropp }))
    d.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove())
    expect(d.querySelector('ol.ov-talbrade')?.textContent).toBe('4, 9, 14, 19, ?')
  })

  it('påståendet står ordagrant med sin etikett', () => {
    const k = kortPa('logiktest-exempel-med-losningar')[12]
    const d = dom(html({ ...(k.attr as unknown as OvningProps), children: k.kropp }))
    expect(d.querySelector('.ov-pastaende')?.textContent).toBe('Påstående: Mötesrum kan i dag bokas via webben.')
  })

  it('bron står bara efter provrutan och där typen matchar (V7)', () => {
    const bro = (slug: string) =>
      kortPa(slug).map((k) => dom(html({ ...(k.attr as unknown as OvningProps), children: k.kropp }, slug)).querySelector('a.ov-bro')?.getAttribute('href') ?? null)
    expect(bro('matrigma-test').every((h) => h === '#prova')).toBe(true)
    expect(bro('logiskt-test-figurer').every((h) => h === null)).toBe(true)
    expect(bro('rotation-test-guide')).toEqual(['#prova'])
    // logiktest-exempel: bara de tre matriserna (uppgift 7 till 9).
    const lx = bro('logiktest-exempel-med-losningar')
    expect(lx.map((h, i) => (h ? i + 1 : 0)).filter(Boolean)).toEqual([7, 8, 9])
    expect(broText('matris')).toBe('Gör fem nya på tid i provet ovanför')
  })

  it('väntetexten bara på matrigma-test, som CSS (data-vanta)', () => {
    const k = kortPa('alva-labs-logiktest')[0]
    expect(html(k.attr as unknown as OvningProps, 'matrigma-test')).toContain('data-vanta')
    expect(html(k.attr as unknown as OvningProps, 'alva-labs-logiktest')).not.toContain('data-vanta')
  })

  it('D4 ritas som kort med facit och regeltext ur uttagsdatan', () => {
    const d = dom(renderToStaticMarkup(<UttagenOvning id="v7g-q25-poly-rotate-walk" slug="matrigma-test" provovanfor="matris" />))
    expect(d.querySelector('.ov-los-kropp strong')?.textContent).toMatch(/^Rätt svar: [A-F]\.$/)
    const ratt = d.querySelector('.ov-los-kropp strong')!.textContent!.match(/: ([A-F])/)![1]
    expect(d.querySelector('button[data-ratt]')?.getAttribute('data-svar')).toBe(ratt)
    // Samma bokstav som scripts/ovningskort/facit.mjs räknar fram ur banken.
    expect(ratt).toBe('D')
    expect(d.querySelector('a.ov-bro')).toBeTruthy()
  })
})

describe('övningsarket: facit i kortet är lösningens', () => {
  it.each(SIDOR)('%s', (slug) => {
    for (const k of kortPa(slug)) {
      const d = dom(html({ ...(k.attr as unknown as OvningProps), children: k.kropp }))
      const kortets = d.querySelector('button[data-ratt]')?.getAttribute('data-svar')
      const losning = k.kropp.match(/\*\*(?:Rätt svar|Svar): ([A-F])\b/)?.[1]
      expect(kortets, `${slug} ${k.attr.id}`).toBe(losning)
    }
  })
})

describe('klienten', () => {
  const k = kortPa('logiktest-exempel-med-losningar')[2] // uppgift 3, rätt D

  it('ett tryck är svaret: fel kloss röd, rätt grön, låst, domen och mätningen', async () => {
    const { container } = render(<Ovning {...(k.attr as unknown as OvningProps)} slug="logiktest-exempel-med-losningar">{k.kropp}</Ovning>)
    const kort = container.querySelector('figure.ov')!
    const [a, , c, d] = [...kort.querySelectorAll<HTMLButtonElement>('button[data-ov-alt]')]
    await act(async () => {
      fireEvent.click(c)
    })
    expect(kort.getAttribute('data-facit')).toBe('D')
    expect(c.getAttribute('data-tillstand')).toBe('fel')
    expect(d.getAttribute('data-tillstand')).toBe('ratt')
    expect(a.getAttribute('data-tillstand')).toBe('dampad')
    expect(c.getAttribute('aria-pressed')).toBe('true')
    expect(c.getAttribute('aria-disabled')).toBe('true')
    expect(kort.querySelector('.ov-dom')?.textContent).toContain('Du valde C. Rätt svar är D.')
    expect(capture).toHaveBeenCalledWith('example_task_answered', { slug: 'logiktest-exempel-med-losningar', uppgift_id: 'logik-u3', ratt: false, typ: 'tal' })
    // Ett försök: ett nytt tryck ändrar inget.
    await act(async () => {
      fireEvent.click(d)
    })
    expect(c.getAttribute('data-tillstand')).toBe('fel')
    expect(capture).toHaveBeenCalledTimes(1)
  })

  it('lösningen öppnas: "Dölj lösning" och example_solution_opened en gång', async () => {
    const { container } = render(<Ovning {...(k.attr as unknown as OvningProps)} slug="s">{k.kropp}</Ovning>)
    const details = container.querySelector('details')!
    await act(async () => {
      details.open = true
      details.dispatchEvent(new Event('toggle'))
    })
    expect(details.querySelector('summary')?.textContent).toBe('Dölj lösning')
    await act(async () => {
      details.open = false
      details.dispatchEvent(new Event('toggle'))
      details.open = true
      details.dispatchEvent(new Event('toggle'))
    })
    expect(capture.mock.calls.filter((c) => c[0] === 'example_solution_opened')).toEqual([
      ['example_solution_opened', { slug: 's', uppgift_id: 'logik-u3', efter_svar: false }],
    ])
  })

  it('bron mäts', async () => {
    const m = kortPa('matrigma-test')[0]
    const { container } = render(<Ovning {...(m.attr as unknown as OvningProps)} slug="matrigma-test">{m.kropp}</Ovning>)
    await act(async () => {
      fireEvent.click(container.querySelector('a.ov-bro')!)
    })
    expect(capture).toHaveBeenCalledWith('example_bridge_clicked', { slug: 'matrigma-test', uppgift_id: 'matrigma-e1' })
  })
})

describe('VisaLosning (våg B)', () => {
  it('summary säger exakt "Visa lösning" i serverns HTML, lösningen står i details', () => {
    const d = dom(renderToStaticMarkup(<VisaLosning slug="shl-test"><p>Rätt svar: B.</p></VisaLosning>))
    expect(d.querySelector('summary')?.textContent).toBe('Visa lösning')
    expect(d.querySelector('details[data-losning]')?.textContent).toContain('Rätt svar: B.')
  })
})
