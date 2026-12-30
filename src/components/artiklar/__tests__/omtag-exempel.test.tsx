// @vitest-environment jsdom
/**
 * De lösta matriserna i artiklarna (matriser8.json) ritas i serverns HTML,
 * varje id som MDX använder finns, och provet med uppmaning="provdatum"
 * ritar uppgift 1 på leverantörssidorna, shl-test och i-prov inräknade.
 */
import fs from 'node:fs'
import path from 'node:path'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'

vi.mock('@/lib/analytics/events', () => ({ capture: vi.fn(), identifyUser: vi.fn() }))

import { MatrisUppgift, MatrisFacit } from '../MatrisUppgift'
import ArtikelProv from '../prov/ArtikelProv'
import { ARTIKELMATRISER } from '@/lib/artikelfigurer/matriser8.server'

const IDS = ARTIKELMATRISER.map((e) => e.id)

describe('omtagets matrisexempel', () => {
  it('tjugo exempel, ett per id', () => {
    expect([...IDS].sort()).toEqual(
      ['alva-x1', 'alva-x2', 'alva-x3', 'logik-u7', 'logik-u8', 'logik-u9', 'matrigma-e1', 'matrislogik-u1', 'matrislogik-u2', 'matrislogik-u3', 'rotation-u1', ...[2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => `matrigma-x${n}`)].sort(),
    )
  })

  it.each(IDS)('%s ritas med åtta rutor, en lucka och sex alternativ, och facit med luckan ifylld', (id) => {
    const html = renderToStaticMarkup(<MatrisUppgift id={id} />)
    const doc = new DOMParser().parseFromString(html, 'text/html')
    expect(doc.querySelectorAll('svg').length).toBe(8 + 1 + 6)
    expect(doc.querySelector('figcaption')?.textContent).toMatch(/^Matris med tre rader/)
    const facit = new DOMParser().parseFromString(renderToStaticMarkup(<MatrisFacit id={id} />), 'text/html')
    expect(facit.querySelectorAll('.ratt-fylld').length).toBe(1)
  })

  it('varje övningskort (och MatrisUppgift) i matrigma-test och alva-labs-logiktest finns', () => {
    for (const slug of ['matrigma-test', 'alva-labs-logiktest']) {
      const mdx = fs.readFileSync(path.join(process.cwd(), 'content/artiklar', `${slug}.mdx`), 'utf8')
      for (const m of mdx.matchAll(/<(?:Matris(?:Uppgift|Facit)|Ovning) id="([^"]+)"/g)) {
        expect(() => renderToStaticMarkup(<MatrisUppgift id={m[1]} />), `${slug}: ${m[1]}`).not.toThrow()
      }
    }
  })
})

describe('provet med uppmaning="provdatum"', () => {
  it.each([
    ['shl-test', 'deduktiv'],
    ['i-prov', 'iprov'],
    ['matrigma-test', 'matris'],
    ['alva-labs-logiktest', 'matris'],
    ['aon-cut-e-test', 'figurserie'],
  ])('%s ritar uppgift 1 (%s) utan facit', (slug, typ) => {
    const html = renderToStaticMarkup(<ArtikelProv typ={typ} slug={slug} cluster="test" uppmaning="provdatum" />)
    expect(html).toContain(`data-artikel-prov="${typ}"`)
    expect(html).not.toMatch(/correctAnswer|forklaring|losning/)
    const mdx = fs.readFileSync(path.join(process.cwd(), 'content/artiklar', `${slug}.mdx`), 'utf8')
    expect(mdx).toMatch(/^mall: omtag$/m)
    expect(mdx).toMatch(new RegExp(`<ArtikelProv typ="${typ}" uppmaning="provdatum" />`))
  })
})
