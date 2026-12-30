import { renderToStaticMarkup } from 'react-dom/server'
import { cleanup, fireEvent, render, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

vi.mock('@/lib/analytics/events', () => ({ capture: vi.fn() }))
globalThis.ResizeObserver ??= class { observe() {} unobserve() {} disconnect() {} } as unknown as typeof ResizeObserver
Element.prototype.scrollIntoView ??= () => {}

import { Ovning } from '../Ovning'
import { artikelDeduktiv, artikelDeduktivFacit, artikelDeduktivIdn } from '@/lib/artikelfigurer/deduktiv6.server'
import { GET, generateStaticParams } from '@/app/api/artiklar/losning/[id]/route'

afterEach(() => { cleanup(); vi.unstubAllGlobals() })

describe('deduktiva uppgifter på brädet i artiklarna', () => {
  it('uppgiften och lösningen i ord står i serverns HTML, utan rubriker', () => {
    for (const id of artikelDeduktivIdn()) {
      const html = renderToStaticMarkup(<Ovning id={id} slug="x" />)
      const doc = new DOMParser().parseFromString(html, 'text/html')
      const d = artikelDeduktiv(id)!
      expect(doc.querySelectorAll('details ol li')).toHaveLength(d.steg.length)
      for (const s of d.steg) expect(doc.querySelector('details')!.textContent).toContain(s.text)
      for (const v of d.u.villkor) expect(doc.body.textContent).toContain(v)
      expect(doc.querySelectorAll('h1,h2,h3,h4')).toHaveLength(0)
      expect(JSON.stringify(d.u)).not.toMatch(/"(ratt|formell|steg|fel)"/)
    }
  })

  it('facit hämtas först när lösningen öppnas', async () => {
    const hamta = vi.fn(async () => ({ ok: true, json: async () => artikelDeduktivFacit('ded-ordna') }) as unknown as Response)
    vi.stubGlobal('fetch', hamta)
    const { container } = render(<Ovning id="ded-ordna" slug="x" />)
    expect(hamta).not.toHaveBeenCalled()
    expect(container.querySelector<HTMLButtonElement>('[data-ov-ded-svara]')!.disabled).toBe(true)
    const el = container.querySelector('details')!
    el.open = true
    fireEvent(el, new Event('toggle'))
    await waitFor(() => expect(container.querySelector('[data-har-facit]')).not.toBeNull())
    expect(hamta).toHaveBeenCalledWith('/api/artiklar/losning/ded-ordna')
  })

  it('adressen ger bara artiklarnas egna uppgifter', async () => {
    expect(generateStaticParams().map((x) => x.id)).toEqual(expect.arrayContaining(['ded-ordna', 'ded-schema', 'ded-para']))
    const svar = (id: string) => GET(new Request('http://x'), { params: Promise.resolve({ id }) })
    expect((await svar('ded-schema')).status).toBe(200)
    expect((await svar('d6-g-or-01')).status).toBe(404)
  })
})
