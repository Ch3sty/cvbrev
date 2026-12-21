import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { describe, expect, it } from 'vitest'
import { getPostBySlug } from '@/lib/blog'
import { artikelSchema, granskningCitation } from '@/lib/artiklar/artikelSchema'

// citation i BlogPosting (2026-12-21): granskningskällorna som CreativeWork,
// bara på artiklar med frontmatter granskning.
const MED = ['matrigma-test', 'alva-labs-logiktest', 'aon-cut-e-test', 'map-test-personlighetstest', 'logiska-tester']
const UTAN = ['i-prov', 'arbetspsykologiska-tester']

describe('BlogPosting citation', () => {
  it('delar "Utgivare: Titel" i publisher och name, hoppar över trasiga rader', () => {
    expect(
      granskningCitation([
        { namn: 'DNV: Testcertifiering', url: 'https://www.dnv.com/se/services/testcertifiering/' },
        { namn: 'Utan utgivare', url: 'https://exempel.se/' },
        { namn: 'Ingen adress', url: 'ftp://x' },
      ])
    ).toEqual([
      { '@type': 'CreativeWork', name: 'Testcertifiering', url: 'https://www.dnv.com/se/services/testcertifiering/', publisher: { '@type': 'Organization', name: 'DNV' } },
      { '@type': 'CreativeWork', name: 'Utan utgivare', url: 'https://exempel.se/' },
    ])
    expect(granskningCitation(undefined)).toEqual([])
  })

  for (const slug of MED) {
    it(`${slug}: citation motsvarar granskning.kallor och schemat är giltig JSON`, () => {
      const { data } = matter(fs.readFileSync(path.join(process.cwd(), 'content/artiklar', `${slug}.mdx`), 'utf8'))
      const schema = artikelSchema(getPostBySlug(slug)!, slug, [])!
      const tolkat = JSON.parse(JSON.stringify(schema))
      expect(tolkat['@type']).toBe('BlogPosting')
      const citation = tolkat.citation as Array<Record<string, any>>
      expect(citation.length).toBe(data.granskning.kallor.length)
      citation.forEach((c, i) => {
        expect(c['@type']).toBe('CreativeWork')
        expect(c.url).toBe(data.granskning.kallor[i].url)
        expect(c.url).toMatch(/^https:\/\//)
        expect(typeof c.name).toBe('string')
        expect(c.name.length).toBeGreaterThan(0)
        expect(c.publisher?.['@type']).toBe('Organization')
        expect(data.granskning.kallor[i].namn).toBe(`${c.publisher.name}: ${c.name}`)
      })
    })
  }

  for (const slug of UTAN) {
    it(`${slug}: utan granskning, ingen citation`, () => {
      const post = getPostBySlug(slug)!
      expect(post.frontmatter.granskning).toBeUndefined()
      expect('citation' in artikelSchema(post, slug, [])!).toBe(false)
    })
  }
})
