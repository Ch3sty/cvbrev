import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { describe, expect, it } from 'vitest'
import { kallradLankar } from '../Granskning'
import robots from '@/app/robots'

const SLUGAR = ['matrigma-test', 'alva-labs-logiktest', 'aon-cut-e-test', 'map-test-personlighetstest', 'logiska-tester']

describe('granskningsrutan (SEO-läget 2026-12-21)', () => {
  it('räknar länkarna i källraden', () => {
    expect(kallradLankar('Text\n*Källor: [A](https://a.se), [B](https://b.se/x) och [C](http://c.se).*\n')).toBe(3)
    expect(kallradLankar('Ingen källrad här [A](https://a.se)')).toBe(0)
  })

  for (const slug of SLUGAR) {
    it(`${slug} har granskning, datum och källor med fullständiga adresser`, () => {
      const fil = fs.readFileSync(path.join(process.cwd(), 'content/artiklar', `${slug}.mdx`), 'utf8')
      const { data, content } = matter(fil)
      // Omtaget v3 (2026-12-28) granskar och ändrar sidorna igen: datumen får vara senare.
      expect(String(data.granskad) >= '2026-12-21').toBe(true)
      expect(String(data.updated) >= String(data.granskad) || String(data.updated) >= '2026-12-21').toBe(true)
      expect(typeof data.granskning?.text).toBe('string')
      expect(data.granskning.text).not.toMatch(/—/)
      expect(data.granskning.kallor.length).toBeGreaterThanOrEqual(3)
      for (const k of data.granskning.kallor) {
        expect(k.url).toMatch(/^https:\/\//)
        expect(k.namn && k.typ && k.stod).toBeTruthy()
        expect(k.stod).not.toMatch(/—/)
      }
      expect(kallradLankar(content)).toBeGreaterThan(0)
    })
  }
})

describe('robots.txt', () => {
  // Teknisk SEO 2026-12-28, punkt 5: ingen disallow, startflödena har noindex
  // och noindex fungerar bara om sidan får crawlas.
  it('spärrar ingenting och listar båda sajtkartorna', () => {
    const { rules, sitemap } = robots()
    const r = Array.isArray(rules) ? rules[0] : rules
    expect(([] as string[]).concat(r.disallow ?? [])).toEqual([])
    expect(([] as string[]).concat(sitemap ?? [])).toEqual([
      'https://www.jobbcoach.ai/sitemap.xml',
      'https://www.jobbcoach.ai/sitemap-omdirigeringar.xml',
    ])
  })
})
