/**
 * Yrkessidorna i SEO-svepet december 2026 (docs/seo-avstamning-2026-12-14.md,
 * 3.3, 5.1, 5.3 och 5.7): titel, H1 och description per formel och inom
 * ramarna, texten per yrke, frågorna, backningen per sida, omdirigeringarna i
 * ett hopp och sajtkartan utan omdirigerade adresser.
 */
import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { BESKRIVNING_MAX, BESKRIVNING_MIN, TITEL_MAX } from '../cv-kluster'
import { FAQ_ANTAL, SAMMANSLAGNA_YRKEN, arAllmanFraga, brevRubriker, cvRubriker, valjFragor } from '../yrkessida'
import { YRKES_PAR, YRKES_TEXT } from '../yrkessida-text'
import { BACKADE_BREV, BACKADE_CV, GAMLA_BREV, GAMLA_CV, backad } from '../titel-undantag'
import { CV_MALLAR_SAMMANSLAGNA, OMDIRIGERINGAR_SVEP_B } from '../redirects-svep-b'
import { GRANSKARE_ORGANISATION, GRANSKARE_RAD, datumILopptext } from '../granskare'
import { exampleData as BREV } from '@/app/(public)/personligt-brev-exempel/[yrke]/exempel-data'
import { YRKESMALL_LIST } from '@/app/(public)/cv-mallar/yrkesmall-data'
import nextConfig from '../../../../next.config'
import sitemap from '@/app/sitemap'

const TANKSTRECK = /[–—]/

/** CV-exemplen ur källan (datan står i page.tsx): slug och yrke. */
function cvSidor(): { slug: string; yrke: string }[] {
  const kalla = fs.readFileSync(path.join(process.cwd(), 'src/app/(public)/cv-exempel/[yrke]/page.tsx'), 'utf8')
  const ut: { slug: string; yrke: string }[] = []
  let slug: string | null = null
  for (const rad of kalla.split(/\r?\n/)) {
    const s = rad.match(/^  '([a-z0-9-]+)': \{/)
    if (s) slug = s[1]
    const y = rad.match(/^    yrke: '(.*)',$/)
    if (y && slug) {
      ut.push({ slug, yrke: y[1] })
      slug = null
    }
  }
  return ut
}

const CV = cvSidor()
const BREV_SIDOR = Object.entries(BREV as Record<string, { yrke: string }>).map(([slug, d]) => ({ slug, yrke: d.yrke }))

describe('titel, H1 och description', () => {
  it('datan har inga sammanslagna yrken kvar och samma yrken i CV och brev', () => {
    for (const s of Object.keys(SAMMANSLAGNA_YRKEN.cv)) expect(CV.some((x) => x.slug === s), s).toBe(false)
    for (const s of Object.keys(SAMMANSLAGNA_YRKEN.brev)) expect(BREV_SIDOR.some((x) => x.slug === s), s).toBe(false)
    expect(CV.map((x) => x.slug).sort()).toEqual(BREV_SIDOR.map((x) => x.slug).sort())
  })

  it.each(CV.map((s) => [s.slug, s.yrke]))('CV %s', (slug, yrke) => {
    const r = cvRubriker(slug, yrke)
    expect(r.titel.length, r.titel).toBeLessThanOrEqual(TITEL_MAX)
    expect(r.titel.startsWith('CV för ')).toBe(true)
    expect(r.h1).toMatch(/^CV för .+: exempel och mall$/)
    expect(r.beskrivning.length, r.beskrivning).toBeGreaterThanOrEqual(BESKRIVNING_MIN)
    expect(r.beskrivning.length, r.beskrivning).toBeLessThanOrEqual(BESKRIVNING_MAX)
    for (const t of [r.titel, r.h1, r.beskrivning]) expect(t).not.toMatch(TANKSTRECK)
  })

  it.each(BREV_SIDOR.map((s) => [s.slug, s.yrke]))('brev %s', (slug, yrke) => {
    const r = brevRubriker(slug, yrke)
    expect(r.titel.length, r.titel).toBeLessThanOrEqual(TITEL_MAX)
    expect(r.titel.startsWith('Personligt brev ')).toBe(true)
    expect(r.h1).toMatch(/^Personligt brev för .+: exempel$/)
    expect(r.beskrivning.length, r.beskrivning).toBeGreaterThanOrEqual(BESKRIVNING_MIN)
    expect(r.beskrivning.length, r.beskrivning).toBeLessThanOrEqual(BESKRIVNING_MAX)
    for (const t of [r.titel, r.h1, r.beskrivning]) expect(t).not.toMatch(TANKSTRECK)
  })

  it('formlerna och de handskrivna i avstämningen', () => {
    expect(cvRubriker('underskoterska', 'Undersköterska').titel).toBe('CV för undersköterska: exempel och mall att fylla i')
    expect(cvRubriker('underskoterska', 'Undersköterska').h1).toBe('CV för undersköterska: exempel och mall')
    expect(brevRubriker('underskoterska', 'Undersköterska').titel).toBe('Personligt brev undersköterska: exempel och tips')
    expect(brevRubriker('underskoterska', 'Undersköterska').h1).toBe('Personligt brev för undersköterska: exempel')
    expect(brevRubriker('student', 'Student').titel).toBe('Personligt brev student: exempel och tips för extrajobb')
    expect(brevRubriker('student', 'Student').h1).toBe('Personligt brev för student: exempel')
    expect(cvRubriker('larare', 'Lärare').beskrivning).toBe(
      'CV för lärare med legitimation, ämnen och årskurser överst. Färdigt exempel med rekryterarens kommentarer, välj mall och ladda ner gratis som PDF eller Word.',
    )
    expect(brevRubriker('hemtjanstpersonal', 'Hemtjänstpersonal').titel).toBe('Personligt brev hemtjänst: exempel och tips')
  })

  it('inga dubbletter av titel eller H1', () => {
    const t = [...CV.map((s) => cvRubriker(s.slug, s.yrke).titel), ...BREV_SIDOR.map((s) => brevRubriker(s.slug, s.yrke).titel)]
    expect(new Set(t).size).toBe(t.length)
    const h = [...CV.map((s) => cvRubriker(s.slug, s.yrke).h1), ...BREV_SIDOR.map((s) => brevRubriker(s.slug, s.yrke).h1)]
    expect(new Set(h).size).toBe(h.length)
  })
})

describe('texten per yrke', () => {
  it('varje yrke har hjältemening och detalj för båda sidorna, utan tankstreck', () => {
    for (const { slug } of CV) {
      const t = YRKES_TEXT[slug]
      expect(t, slug).toBeDefined()
      for (const v of Object.values(t)) {
        expect(v.trim().length, slug).toBeGreaterThan(10)
        expect(v, slug).not.toMatch(TANKSTRECK)
      }
      expect(t.cvHjalte.endsWith('.'), slug).toBe(true)
      expect(t.brevHjalte.endsWith('.'), slug).toBe(true)
    }
    for (const s of Object.keys(YRKES_TEXT)) expect(CV.some((x) => x.slug === s), s).toBe(true)
  })

  it('paren pekar på yrken som finns och har inga tankstreck', () => {
    for (const [slug, p] of Object.entries(YRKES_PAR)) {
      expect(CV.some((x) => x.slug === slug), slug).toBe(true)
      expect(p.text).not.toMatch(TANKSTRECK)
      for (const t of p.till) expect(CV.some((x) => x.slug === t), `${slug} -> ${t}`).toBe(true)
    }
  })
})

describe('frågorna', () => {
  it('allmänna frågor väljs bort, högst fyra och tre', () => {
    expect(arAllmanFraga('Hur långt ska mitt CV vara?')).toBe(true)
    expect(arAllmanFraga('Ska jag ha med profilbild på CV:t?')).toBe(true)
    expect(arAllmanFraga('Hur visar jag medicinsk delegering i mitt CV?')).toBe(false)
    const f = Array.from({ length: 8 }, (_, i) => ({ q: `Fråga ${i} om delegering?`, a: 'Svar.' }))
    expect(valjFragor('cv', f)).toHaveLength(FAQ_ANTAL.cv)
    expect(valjFragor('brev', f)).toHaveLength(FAQ_ANTAL.brev)
    expect(valjFragor('cv', [{ q: 'A?', a: 'x' }], [{ q: 'a?', a: 'y' }])).toHaveLength(1)
  })
})

describe('backning per sida (5.7 punkt 3)', () => {
  it('ögonblicksbilden täcker alla yrken, och ingen sida är backad vid start', () => {
    for (const { slug } of CV) expect(GAMLA_CV[slug], slug).toBeDefined()
    for (const { slug } of BREV_SIDOR) expect(GAMLA_BREV[slug], slug).toBeDefined()
    expect(BACKADE_CV).toEqual([])
    expect(BACKADE_BREV).toEqual([])
    expect(backad('cv', 'larare')).toBeNull()
  })
})

describe('granskarraden (5.6)', () => {
  it('redaktionen, organisationen som author och ett riktigt datum', () => {
    expect(GRANSKARE_RAD).toBe('Granskad av redaktionen på jobbcoach.ai')
    expect(GRANSKARE_ORGANISATION['@type']).toBe('Organization')
    expect(datumILopptext('2026-12-15')).toBe('15 december 2026')
  })
})

type Omdirigering = { source: string; destination: string; permanent?: boolean; has?: unknown }

describe('omdirigeringarna (spår B)', () => {
  it('varje /cv-mallar/{yrke} går till en exempelsida som finns, stilsidorna står kvar', () => {
    expect([...CV_MALLAR_SAMMANSLAGNA, 'saljare', 'butikssaljare', 'barnskotare', 'ingenjor', 'larare'].sort()).toEqual(
      YRKESMALL_LIST.map((y) => y.slug).sort(),
    )
    for (const r of OMDIRIGERINGAR_SVEP_B) {
      const m = r.destination.match(/^\/(cv-exempel|personligt-brev-exempel)\/([a-z0-9-]+)$/)
      expect(m, r.destination).not.toBeNull()
      expect(CV.some((x) => x.slug === m![2]), r.destination).toBe(true)
    }
    for (const s of ['enkla', 'foto', 'word', 'prova']) expect(OMDIRIGERINGAR_SVEP_B.some((r) => r.source === `/cv-mallar/${s}`)).toBe(false)
  })

  it('synonymerna går i ett hopp till sidan datan pekar ut', async () => {
    const lista = ((await nextConfig.redirects!()) as Omdirigering[]).filter((r) => !r.has)
    const till = (k: string) => lista.find((r) => r.source === k)?.destination
    expect(till('/cv-exempel/hemtjanst')).toBe('/cv-exempel/hemtjanstpersonal')
    expect(till('/cv-mallar/hemtjanst')).toBe('/cv-exempel/hemtjanstpersonal')
    expect(till('/cv-mallar/hemtjanstpersonal')).toBe('/cv-exempel/hemtjanstpersonal')
    expect(till('/personligt-brev-exempel/hemtjanst')).toBe('/personligt-brev-exempel/hemtjanstpersonal')
    expect(till('/cv-exempel/kundtjanst')).toBe('/cv-exempel/kundtjanstmedarbetare')
    expect(till('/cv-mallar/kundtjanst')).toBe('/cv-exempel/kundtjanstmedarbetare')
    expect(till('/personligt-brev-exempel/kundtjanst')).toBe('/personligt-brev-exempel/kundtjanstmedarbetare')
    expect(till('/cv-exempel/stadare')).toBe('/cv-exempel/lokalvardare')
    expect(till('/personligt-brev-exempel/stadare')).toBe('/personligt-brev-exempel/lokalvardare')
  })

  it('alla omdirigeringar i next.config är permanenta, unika och utan kedjor', async () => {
    const lista = ((await nextConfig.redirects!()) as Omdirigering[]).filter((r) => !r.has)
    const kallor = new Map<string, number>()
    for (const r of lista) kallor.set(r.source, (kallor.get(r.source) ?? 0) + 1)
    expect([...kallor].filter(([, n]) => n > 1).map(([k]) => k)).toEqual([])
    expect(lista.filter((r) => kallor.has(r.destination)).map((r) => `${r.source} -> ${r.destination}`)).toEqual([])
    for (const r of OMDIRIGERINGAR_SVEP_B) expect(r.permanent).toBe(true)
  })
})

describe('sajtkartan (5.4)', () => {
  const poster = sitemap()
  const sokvagar = poster.map((p) => p.url.replace('https://www.jobbcoach.ai', '') || '/')

  it('ingen omdirigerad adress, inga dubbletter', async () => {
    const lista = ((await nextConfig.redirects!()) as Omdirigering[]).filter((r) => !r.has && !r.source.includes(':'))
    const kallor = new Set(lista.map((r) => r.source))
    expect(sokvagar.filter((s) => kallor.has(s))).toEqual([])
    expect(new Set(sokvagar).size).toBe(sokvagar.length)
    for (const s of ['/cv-exempel/stadare', '/personligt-brev-exempel/stadare', '/cv-exempel/hemtjanst', '/cv-mallar/underskoterska']) {
      expect(sokvagar).not.toContain(s)
    }
  })

  it('yrkessidorna har riktigt datum och bilder, inget byggdatum', () => {
    const yrkes = poster.filter((p) => /\/(cv-exempel|personligt-brev-exempel)\/[a-z0-9-]+$/.test(p.url) && !p.url.includes('/kategori/'))
    expect(yrkes.length).toBe(CV.length + BREV_SIDOR.length)
    for (const p of yrkes) {
      expect(p.lastModified, p.url).toEqual(new Date('2026-12-15'))
      expect(p.images?.length, p.url).toBe(2)
    }
  })

  it('sajtkartans källa sätter inget byggdatum', () => {
    const kalla = fs.readFileSync(path.join(process.cwd(), 'src/app/sitemap.ts'), 'utf8')
    expect(kalla).not.toContain('lastModified: new Date(),')
  })
})

describe('yrkesinnehållet (5.3)', () => {
  it('alla CV-sidor har innehållet från mallsidan, de 14 nya utan tankstreck', async () => {
    const { yrkesInnehall, YRKES_CONTENT_NYA } = await import('@/app/(public)/cv-mallar/yrkesmall-content-nya')
    for (const { slug } of CV) expect(yrkesInnehall(slug), slug).toBeDefined()
    expect(Object.keys(YRKES_CONTENT_NYA)).toHaveLength(14)
    expect(JSON.stringify(YRKES_CONTENT_NYA)).not.toMatch(TANKSTRECK)
  })
})
