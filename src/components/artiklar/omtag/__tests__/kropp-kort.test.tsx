import { afterEach, expect, it } from 'vitest'
import { cleanup, fireEvent, render, waitFor } from '@testing-library/react'
import { renderToStaticMarkup } from 'react-dom/server'
import { ARTIKELKROPPAR } from '@/lib/artikelfigurer/kroppar8.server'
import { KROPP8_BANK } from '@/lib/spatialV1/kropp8/bank'
import KroppOvning from '../KroppOvning'

afterEach(cleanup)

type C = number[][]
const nyckel = (c: C) => {
  const m = c[0].map((_, i) => Math.min(...c.map((p) => p[i])))
  return c.map((p) => p.map((v, i) => v - m[i]).join()).sort().join(' ')
}
const ORDNING = [[0, 1, 2], [1, 2, 0], [2, 0, 1], [0, 2, 1], [2, 1, 0], [1, 0, 2]]
/** Samma nyckel för alla 48 sätt att vrida och spegla en kropp. */
const fri = (c: C) => ORDNING.flatMap((p) => Array.from({ length: 8 }, (_, s) => nyckel(c.map((x) => p.map((a, i) => (s & (1 << i) ? -x[a] : x[a])))))).sort()[0]
const staplar = (h: number[][]): C => h.flatMap((r, y) => r.flatMap((v, x) => Array.from({ length: v }, (_, z) => [x, y, z])))

it('uppgifterna finns inte i testernas bank, inte ens vridna eller spegelvända', () => {
  const bank = [...KROPP8_BANK.grund, ...KROPP8_BANK.avancerad, ...KROPP8_BANK.expert].map((q) => q.kropp8!)
  const egna = Object.values(ARTIKELKROPPAR).map(({ k }) => fri(k.ref ?? staplar(k.h!)))
  const alla = new Set(bank.flatMap((k) => (k.sort === 'vrid' ? [k.ref!] : k.sort === 'udda' ? (k.alt as C[]) : k.sort === 'vyer' ? [staplar(k.alt[k.svar] as number[][])] : k.h ? [staplar(k.h)] : [])).map(fri))
  expect(alla.size).toBeGreaterThan(400)
  for (const e of egna) expect(alla.has(e)).toBe(false)
})

it.each(Object.keys(ARTIKELKROPPAR))('%s: frågan, svaren, kroppen i ord och lösningen står i serverns HTML', (id) => {
  const html = renderToStaticMarkup(<KroppOvning id={id} slug="x" />)
  const doc = new DOMParser().parseFromString(html, 'text/html')
  expect(doc.querySelectorAll('[data-ov-alt]').length).toBe(4)
  expect(doc.querySelectorAll('[data-ov-alt] svg').length).toBe(4)
  expect(doc.querySelector('[role="img"]')!.getAttribute('aria-label')).toContain('Kroppen')
  expect(doc.querySelectorAll('details ol > li').length).toBeGreaterThan(0)
  expect(doc.querySelectorAll('.ov-felen li').length).toBe(3)
  expect(doc.querySelectorAll('h1,h2,h3,h4').length).toBe(0)
  expect(html).not.toMatch(/§|undefined|NaN|[–—]|sp-[gae]-|kr-[gae]-/)
})

it('ett fel svar får sin egen förklaring, och lösningen spelas bara i det egna kortet', async () => {
  const { container } = render(
    <>
      <KroppOvning id="kropp-fran-framsidan" slug="x" />
      <KroppOvning id="kropp-vriden" slug="x" />
    </>
  )
  const [a, b] = Array.from(container.querySelectorAll('.ov'))
  fireEvent.click(a.querySelectorAll('[data-ov-alt]')[3])
  expect(a.querySelector('.ov-d3')!.textContent).toContain('främsta raden')
  expect(b.querySelector('.ov-dom')!.getAttribute('data-dom')).toBe('tom')
  const [fore, foreB] = [a, b].map((k) => k.querySelector('.k8-bild')!.innerHTML)
  const d = a.querySelector('details')!
  d.open = true
  fireEvent(d, new Event('toggle'))
  await waitFor(() => expect(a.querySelector('.k8-bild')!.innerHTML).not.toBe(fore), { timeout: 4000 })
  expect(b.querySelector('details')!.open).toBe(false)
  expect(b.querySelector('.k8-bild')!.innerHTML).toBe(foreB)
})
