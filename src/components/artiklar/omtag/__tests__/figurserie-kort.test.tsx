// @vitest-environment jsdom
/**
 * Figurserierna som övningskort (2026-12-30): figurerna, svaren, stegen och
 * skälen står i serverns HTML, facit i datan är samma som i lösningstexten,
 * och uppgifterna finns inte i banken.
 */
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
import { renderToStaticMarkup } from 'react-dom/server'
import { cleanup, fireEvent, render } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

vi.mock('@/lib/analytics/events', () => ({ capture: vi.fn(), identifyUser: vi.fn() }))

import { Ovning } from '../Ovning'
import { artikelFigur, artikelFigurIdn } from '@/lib/artikelfigurer/figurer6.server'

afterEach(cleanup)

const SIDOR = ['logiskt-test-figurer', 'logiktest-exempel-med-losningar', 'aon-cut-e-test', 'deduktivt-induktivt-test']
const kort = SIDOR.flatMap((slug) =>
  [...fs.readFileSync(path.join(process.cwd(), `content/artiklar/${slug}.mdx`), 'utf8').replace(/\r\n/g, '\n').matchAll(/<Ovning id="([^"]+)"[^>]*>\n\n([\s\S]*?)<\/Ovning>/g)].map((x) => ({ id: x[1], text: x[2] }))
).filter((k) => artikelFigur(k.id))

describe('figurserierna i artiklarna', () => {
  it('varje uppgift utom hubbens provbild och Aon-övningen i övningsrutan står på en sida, en gång', () => {
    expect(kort.map((k) => k.id).sort()).toEqual(artikelFigurIdn().filter((id) => id !== 'hubb-u1' && id !== 'aon-u1').sort())
  })

  it('facit i datan är facit i texten, och allt står i serverns HTML', () => {
    for (const k of kort) {
      const f = artikelFigur(k.id)!
      const svar = k.text.match(/\*\*Rätt svar: (?:figur )?([A-F]|\d)/)![1]
      expect(svar, k.id).toBe(f.udda ? String(f.ratt + 1) : 'ABCDEF'[f.ratt])
      const s = renderToStaticMarkup(<Ovning id={k.id}>lösningen</Ovning>)
      const d = new DOMParser().parseFromString(s, 'text/html')
      expect(d.querySelectorAll('[data-ov-alt]'), k.id).toHaveLength(f.alternativ.length)
      expect(d.querySelectorAll('[data-figur-losning] li'), k.id).toHaveLength(f.facit.steg.length)
      expect(d.querySelectorAll('.ov-los-kropp ul li'), k.id).toHaveLength(f.udda ? 0 : 5)
      expect(d.querySelector('figcaption')!.textContent).toBe(f.beskrivning)
      expect(d.querySelectorAll('h1,h2,h3,h4,h5,h6')).toHaveLength(0)
      expect(s).not.toMatch(/undefined|NaN|fs6-[gae]-/)
    }
  })

  it('fel svar i Hör inte ihop: domen säger figurens nummer och varför', () => {
    const { container } = render(<Ovning id="aon-u1">lösningen</Ovning>)
    fireEvent.click(container.querySelectorAll('[data-ov-alt]')[0])
    expect(container.querySelector('.ov-dom')!.textContent).toContain('figur 1')
    expect(container.querySelector('.ov-dom')!.textContent).toContain('figur 6')
    expect(container.querySelector('.ov-dom')!.textContent).toContain('samma regel')
  })

  it('uppgifterna har ett svar och finns inte i banken', () => {
    expect(createRequire(import.meta.url)(path.join(process.cwd(), 'scripts/figurserier6/artiklar.cjs')).artikelFel(process.cwd())).toEqual([])
  }, 30000)
})
