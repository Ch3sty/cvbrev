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
      expect(data.granskad).toBe('2026-12-21')
      expect(data.updated).toBe('2026-12-21')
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
  it('spärrar startflödena men inte verktygssidan för CV', () => {
    const regel = robots().rules
    const r = Array.isArray(regel) ? regel[0] : regel
    const spärrat = ([] as string[]).concat(r.disallow ?? [])
    expect(spärrat).toContain('/verktyg/skapa-cv/start')
    expect(spärrat).toContain('/skapa-brev/start')
    // Prefixmatchning: ingen spärr får träffa /verktyg/skapa-cv själv.
    expect(spärrat.some((s) => '/verktyg/skapa-cv'.startsWith(s))).toBe(false)
  })
})
