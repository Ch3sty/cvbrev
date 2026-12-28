/**
 * Hjältens knapp (byggordern L och I, docs/artiklar-2026-11/seo-slutgranskning.md):
 * testklustret öppnar provet i artikelns egen typ, matris och artiklar utan
 * prov behåller exakt adressen utan parameter, I-provet säger sex uppgifter.
 */
import fs from 'fs'
import path from 'path'
import { describe, expect, it } from 'vitest'
import {
  PERSONLIGHET_ANKARE,
  PERSONLIGHET_HREF,
  PROVA_HREF,
  arPersonlighetsArtikel,
  artikelProvTyp,
  harPersonlighetsprov,
  hjalteKnapp,
} from '../artikel-kluster'
import { getCtaVariantForTags } from '@/lib/cta/clusters'

describe('hjalteKnapp', () => {
  it('matris och artiklar utan prov: oförändrad adress och text', () => {
    expect(hjalteKnapp('test', 'test', 'matris')).toEqual({ text: 'Prova fem uppgifter gratis', href: PROVA_HREF })
    expect(hjalteKnapp('test', 'test', null)).toEqual({ text: 'Prova fem uppgifter gratis', href: PROVA_HREF })
    expect(hjalteKnapp('test', 'test')).toEqual({ text: 'Prova fem uppgifter gratis', href: PROVA_HREF })
    expect(hjalteKnapp('test', 'test', 'okand')).toEqual({ text: 'Prova fem uppgifter gratis', href: PROVA_HREF })
  })

  it('egen typ: provet i typen, I-provet med sex uppgifter', () => {
    expect(hjalteKnapp('test', 'test', 'spatial')).toEqual({ text: 'Prova fem uppgifter gratis', href: `${PROVA_HREF}?typ=spatial` })
    expect(hjalteKnapp('test', 'test', 'talserie')).toEqual({ text: 'Prova fem uppgifter gratis', href: `${PROVA_HREF}?typ=talserie` })
    expect(hjalteKnapp('test', 'test', 'iprov')).toEqual({ text: 'Prova sex uppgifter gratis', href: `${PROVA_HREF}?typ=iprov` })
  })

  it('andra kluster rörs inte av provtypen', () => {
    expect(hjalteKnapp('letter', 'brev', 'spatial')).toEqual(hjalteKnapp('letter', 'brev'))
    expect(hjalteKnapp('interview', 'test', 'spatial')).toEqual(hjalteKnapp('interview', 'test'))
    expect(hjalteKnapp('career', 'lankrad', 'spatial')).toEqual(hjalteKnapp('career', 'lankrad'))
  })

  it('typen läses ur första ArtikelProv i artikeln', () => {
    const mdx = fs.readFileSync(path.join(process.cwd(), 'content/artiklar/rotation-test-guide.mdx'), 'utf8')
    expect(artikelProvTyp(mdx)).toBe('spatial')
    expect(artikelProvTyp('<ArtikelProv typ="iprov" ersatterProvkort />')).toBe('iprov')
    expect(artikelProvTyp('Ingen komponent här')).toBeNull()
  })
})

describe('personlighetsartiklarna', () => {
  const las = (slug: string) => {
    const fil = fs.readFileSync(path.join(process.cwd(), `content/artiklar/${slug}.mdx`), 'utf8')
    const tags = (fil.match(/^tags: (\[.*\])$/m)?.[1] ?? '[]')
    return { mdx: fil, tags: JSON.parse(tags) as string[] }
  }

  const MED_PROV = [
    'personlighet-farg',
    'bla-personlighet',
    'rod-personlighet',
    'gron-personlighet',
    'gul-personlighet',
    // map-test-personlighetstest: provblocket ersatt av exempelpåståenden och länk till personlighetstestet (plan v3 5.13).
    'alva-labs-personlighetstest',
    'personlighetstest-jobb-guide',
  ]

  for (const slug of MED_PROV) {
    it(`${slug}: testklustret, men hjälten går till snabbtestet på sidan`, () => {
      const { mdx, tags } = las(slug)
      expect(getCtaVariantForTags(tags)).toBe('test')
      expect(arPersonlighetsArtikel(tags, mdx)).toBe(true)
      expect(hjalteKnapp('test', 'test', artikelProvTyp(mdx), { harProv: harPersonlighetsprov(mdx) })).toEqual({
        text: 'Gör snabbtestet gratis',
        href: `#${PERSONLIGHET_ANKARE}`,
      })
    })
  }

  it('utan inbäddat prov: testsidan för personlighetstestet', () => {
    expect(arPersonlighetsArtikel(['personlighetstest', 'big five'], 'Ingen komponent')).toBe(true)
    expect(hjalteKnapp('test', 'test', null, { harProv: false })).toEqual({ text: 'Gör snabbtestet gratis', href: PERSONLIGHET_HREF })
  })

  it('översikten över alla tester och logikartiklarna behåller logikprovet', () => {
    const a = las('arbetspsykologiska-tester')
    expect(arPersonlighetsArtikel(a.tags, a.mdx)).toBe(false)
    const r = las('rotation-test-guide')
    expect(arPersonlighetsArtikel(r.tags, r.mdx)).toBe(false)
    expect(hjalteKnapp('test', 'test', 'matris', null)).toEqual({ text: 'Prova fem uppgifter gratis', href: PROVA_HREF })
  })
})
