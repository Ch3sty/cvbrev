// @vitest-environment node
/**
 * Vakten mot påhittade skribenter (docs/design/redaktionen-2026-12, planen
 * avsnitt 6). Avsändaren är redaktionen på jobbcoach.ai: inga påhittade
 * namn, inga påhittade meriter och inga författarsidor i src/, content/ eller
 * public/. Artiklarnas schema har Organization som author och publisher med
 * samma @id, aldrig Person.
 *
 * Listan över tillåtna undantag är tom. Hittar testet ett namn ska texten
 * ändras, inte listan.
 */
import { describe, it, expect } from 'vitest'
import fs from 'fs'
import path from 'path'
import { getAllPostsMeta, getPostBySlug } from '@/lib/blog'
import { artikelSchema } from '@/lib/artiklar/artikelSchema'
import { ORGANISATION_ID, SAJT_URL } from '@/lib/seo/granskare'

const ROT = path.resolve(__dirname, '../../..')
const DENNA_FIL = path.resolve(__filename)

/** Ord som aldrig får stå (skiftlägesokänsligt). */
const FORBJUDNA: readonly string[] = [
  'Helena Andersson',
  'Johan Lindberg',
  'Linda Eriksson',
  'HR-expert',
  'Skrivet av rekryteringsexperter',
  'Senior Karriärcoach',
  'Chefsrekryterare',
  'images/jobbcoach/',
  '/authors/',
]

const TEXTFILER = /\.(ts|tsx|js|jsx|mjs|cjs|mdx|md|json|txt|xml|css|html|svg)$/i

function filer(mapp: string): string[] {
  const ut: string[] = []
  const stack = [path.join(ROT, mapp)]
  while (stack.length) {
    const dir = stack.pop()!
    if (!fs.existsSync(dir)) continue
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (e.name === 'node_modules' || e.name.startsWith('.')) continue
      const p = path.join(dir, e.name)
      if (e.isDirectory()) stack.push(p)
      else if (TEXTFILER.test(e.name) && path.resolve(p) !== DENNA_FIL) ut.push(p)
    }
  }
  return ut
}

describe('inga påhittade personer', () => {
  for (const mapp of ['src', 'content', 'public']) {
    it(`${mapp}/ nämner inga påhittade skribenter, meriter eller författarsidor`, () => {
      const traffar: string[] = []
      for (const fil of filer(mapp)) {
        const text = fs.readFileSync(fil, 'utf8').toLowerCase()
        // Omdirigeringstestet nämner de gamla adresserna för att vakta 308:orna.
        const arTest = fil.split(path.sep).includes('__tests__')
        for (const ord of FORBJUDNA) {
          if (ord === '/authors/' && arTest) continue
          if (text.includes(ord.toLowerCase())) traffar.push(`${path.relative(ROT, fil)}: ${ord}`)
        }
      }
      expect(traffar).toEqual([])
    })
  }

  it('författarregistret och författarsidorna finns inte', () => {
    expect(fs.existsSync(path.join(ROT, 'src/lib/authors.ts'))).toBe(false)
    expect(fs.existsSync(path.join(ROT, 'src/app/(public)/authors'))).toBe(false)
    expect(fs.existsSync(path.join(ROT, 'public/images/jobbcoach'))).toBe(false)
  })
})

describe('artiklarnas schema', () => {
  const alla = getAllPostsMeta()
  // En ny, en äldre utan updated och en topprankad artikel, plus stickprov över alla.
  const urval = new Set(['hur-langt-ska-personligt-brev-vara', 'loneforhandling', 'bild-i-cv-ja-eller-nej'])
  alla.forEach((p, i) => {
    if (i % 10 === 0) urval.add(p.slug)
  })

  it('det finns artiklar att pröva', () => {
    expect(alla.length).toBeGreaterThan(100)
  })

  for (const slug of urval) {
    it(`${slug}: author och publisher är samma Organization, ingen Person`, () => {
      const post = getPostBySlug(slug)
      expect(post, slug).toBeTruthy()
      const schema = artikelSchema(post!, slug, [])!
      const author = schema.author as Record<string, unknown>
      const publisher = schema.publisher as Record<string, unknown>
      expect(author['@type']).toBe('Organization')
      expect(publisher['@type']).toBe('Organization')
      expect(author['@id']).toBe(ORGANISATION_ID)
      expect(publisher['@id']).toBe(ORGANISATION_ID)
      // Teknisk SEO 2026-12-28, punkt 2: author är en ren referens till noden, publisher bär url och publishingPrinciples.
      expect(author.url).toBeUndefined()
      expect(publisher.url).toBe(SAJT_URL)
      expect(publisher.publishingPrinciples).toBe(`${SAJT_URL}/redaktionen`)
      expect((publisher.logo as Record<string, unknown>).url).toBe(`${SAJT_URL}/icon.png`)
      expect(JSON.stringify(schema)).not.toContain('"Person"')
    })
  }
})
