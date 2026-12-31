// @vitest-environment jsdom
/**
 * Talserierna som övningskort (2026-12-30): uppgiften, svaren, de tre stegen
 * och artikelns egen lösning står i serverns HTML, facit i datan är samma som
 * i lösningstexten, och två av fem tal väljs i ordning.
 */
import fs from 'node:fs'
import path from 'node:path'
import { renderToStaticMarkup } from 'react-dom/server'
import { cleanup, fireEvent, render } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

const capture = vi.fn()
vi.mock('@/lib/analytics/events', () => ({ capture: (...a: unknown[]) => capture(...a), identifyUser: vi.fn() }))

import { Ovning } from '../Ovning'
import { artikelFacit, artikelTalserie, artikelTalserier } from '@/lib/artikelfigurer/talserier.server'
import { hela, m, rita, ritaSmal } from '@/lib/talserierV1/m6/rita'
import { talserieText } from '@/lib/artikelfigurer/talserier.server'

afterEach(() => {
  cleanup()
  capture.mockClear()
})

const kort = (slug: string) =>
  [...fs.readFileSync(path.join(process.cwd(), `content/artiklar/${slug}.mdx`), 'utf8').replace(/\r\n/g, '\n').matchAll(/<Ovning id="(ts-art-[^"]+)"[^>]*>\n\n([\s\S]*?)<\/Ovning>/g)].map((x) => ({ id: x[1], text: x[2] }))

describe('korten i artiklarna', () => {
  const alla = kort('talserier')

  it('21 kort i talserier, och inget i i-prov: där står talserien i övningsrutan', () => {
    expect(kort('talserier')).toHaveLength(21)
    expect(kort('i-prov')).toHaveLength(0)
  })

  it('facit i datan är facit i lösningstexten, och alla svar och steg står i HTML:en', () => {
    for (const k of alla) {
      const q = artikelTalserie(k.id)!
      const svar = k.text.match(/\*\*Rätt svar: ([^*]+)\*\*/)![1]
      if (q.val) expect(svar, k.id).toBe(`${m(q.facit[0])} i ruta 1 och ${m(q.facit[1])} i ruta 2.`)
      else expect(svar, k.id).toBe(`${'ABCDE'[q.ratt!]}, ${q.facit.map(m).join(' och ')}.`)
      const d = new DOMParser().parseFromString(renderToStaticMarkup(<Ovning id={k.id} slug="talserier">lösningen</Ovning>), 'text/html')
      expect(d.querySelectorAll('[data-ov-alt]'), k.id).toHaveLength(5)
      expect(d.querySelectorAll('[data-tal-losning] li'), k.id).toHaveLength(3)
      expect(d.querySelectorAll('.ov-tallucka'), k.id).toHaveLength(q.facit.length)
      expect([...d.querySelectorAll('.ov-tallucka .ov-facit')].map((x) => x.textContent)).toEqual(q.facit.map(m))
      expect(d.querySelectorAll('h1,h2,h3,h4,h5,h6')).toHaveLength(0)
      expect(d.querySelector('figcaption')!.textContent).toBe(talserieText(q))
    }
  })

  it('förklaringen går att rita för varje uppgift och landar på facit', () => {
    for (const q of artikelTalserier()) {
      const g = artikelFacit(q.id)!
      expect(hela(g)).toHaveLength(q.rad.length)
      expect(g.steg, q.id).toHaveLength(3)
      for (const v of q.facit) expect(g.steg[2][1], q.id).toContain(`= ${m(v)}`)
      for (const s of [rita(g, { facit: true, t: 1 }), ritaSmal(g, { nu: 3 })]) expect(s, q.id).not.toMatch(/undefined|NaN/)
    }
  })
})

describe('två av fem tal', () => {
  const tryck = (c: HTMLElement, tal: string) => fireEvent.click([...c.querySelectorAll<HTMLElement>('[data-ov-alt]')].find((b) => b.querySelector('.ov-text')!.textContent === tal)!)

  it('rätt tal i rätt ordning är rätt, omvänd ordning förklaras, och ett tal går att ta bort', () => {
    const a = render(<Ovning id="ts-art-p1" slug="talserier">x</Ovning>).container
    tryck(a, '93')
    tryck(a, '93')
    tryck(a, '324')
    expect(a.querySelector('.ov-dom')!.textContent).toBe('')
    tryck(a, '224')
    expect(a.querySelector('.ov-dom')!.getAttribute('data-dom')).toBe('ratt')
    expect(capture).toHaveBeenCalledWith('example_task_answered', { slug: 'talserier', uppgift_id: 'ts-art-p1', ratt: true, typ: 'tal' })
    cleanup()
    const b = render(<Ovning id="ts-art-p1" slug="talserier">x</Ovning>).container
    tryck(b, '224')
    tryck(b, '324')
    expect(b.querySelector('.ov-dom')!.getAttribute('data-dom')).toBe('fel')
    expect(b.querySelector('.ov-dom')!.textContent).toContain('fel ordning')
  })

  it('ett färdigt par: domen säger vad felet beror på', () => {
    const c = render(<Ovning id="ts-art-10" slug="talserier">x</Ovning>).container
    tryck(c, '309 och 252')
    expect(c.querySelector('.ov-dom')!.textContent).toContain('plus 84 i stället för gånger 2')
  })
})
