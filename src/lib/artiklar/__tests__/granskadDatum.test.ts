// @vitest-environment node
/**
 * "Senast granskad" (docs/design/redaktionen-2026-12, planen avsnitt 4):
 * frontmatter vinner, faktagranskningens dag gäller bara sidor med underlag
 * och aldrig före publiceringen, annars publiceringsdagen. Aldrig byggdagen.
 */
import { OMDIRIGERINGAR_OMTAG_V3 } from '@/lib/seo/redirects-omtag-v3'
import { describe, it, expect, vi, afterEach } from 'vitest'
import fs from 'fs'
import path from 'path'
import { granskadDatum, isoDag, rattelser } from '../granskadDatum'
import { FAKTAGRANSKADE, FAKTAGRANSKNING_DATUM } from '../faktagranskade'
import { getAllPostsMeta, getPostBySlug } from '@/lib/blog'

const ROT = path.resolve(__dirname, '../../../..')
const UNDERLAG = new Set(['med-underlag'])

afterEach(() => vi.useRealTimers())

describe('granskadDatum', () => {
  it('frontmatter granskad vinner', () => {
    expect(granskadDatum({ slug: 'med-underlag', date: '2025-01-10', granskad: '2026-12-01' }, UNDERLAG)).toBe('2026-12-01')
    expect(granskadDatum({ slug: 'utan', date: '2025-01-10', granskad: new Date('2026-12-03T00:00:00Z') }, UNDERLAG)).toBe('2026-12-03')
  })

  it('faktagranskningens dag för sidor med underlag', () => {
    expect(granskadDatum({ slug: 'med-underlag', date: '2025-01-10' }, UNDERLAG)).toBe(FAKTAGRANSKNING_DATUM)
  })

  it('aldrig före publiceringsdagen', () => {
    expect(granskadDatum({ slug: 'med-underlag', date: '2026-12-04' }, UNDERLAG)).toBe('2026-12-04')
  })

  it('utan underlag: publiceringsdagen', () => {
    expect(granskadDatum({ slug: 'utan', date: '2025-01-10' }, UNDERLAG)).toBe('2025-01-10')
  })

  it('aldrig byggdagen', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2027-03-01T12:00:00Z'))
    for (const p of getAllPostsMeta()) {
      const d = granskadDatum({ slug: p.slug, date: p.date, granskad: getPostBySlug(p.slug)?.frontmatter.granskad })
      expect(d, p.slug).not.toBe('2027-03-01')
      expect(d, p.slug).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    }
  })

  it('isoDag läser text och Date, inget annat', () => {
    expect(isoDag('2026-11-15')).toBe('2026-11-15')
    expect(isoDag('2026-11-15T08:00:00Z')).toBe('2026-11-15')
    expect(isoDag(undefined)).toBeUndefined()
    expect(isoDag('igår')).toBeUndefined()
  })
})

describe('rattelser', () => {
  it('nyast först, ofullständiga rader faller bort', () => {
    expect(
      rattelser([
        { datum: '2026-12-01', text: 'Första' },
        { datum: '2026-12-09', text: 'Andra' },
        { datum: '2026-12-10' },
        { text: 'utan datum' },
      ])
    ).toEqual([
      { datum: '2026-12-09', text: 'Andra' },
      { datum: '2026-12-01', text: 'Första' },
    ])
    expect(rattelser(undefined)).toEqual([])
  })
})

describe('faktagranskningens underlag', () => {
  it('listan är lika med docs/qa/faktagranskning-2026-11', () => {
    const mapp = path.join(ROT, 'docs/qa/faktagranskning-2026-11')
    const filer = fs
      .readdirSync(mapp)
      .filter((f) => f.endsWith('.md'))
      .map((f) => f.replace(/\.md$/, ''))
      // Sidor som slagits ihop med 301 i omtaget v3 har underlaget kvar men är borta ur listan (plan 4.1).
      .filter((s) => !OMDIRIGERINGAR_OMTAG_V3.some((r) => r.source === `/artiklar/${s}`))
      .sort()
    expect([...FAKTAGRANSKADE].sort()).toEqual(filer)
  })
})
