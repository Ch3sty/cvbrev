/**
 * Resultatet efter 50 och 120 (docs/plan-personlighet-resultat-2026-12.md
 * P3, skissen A4, A5, C, D, E) med Sara, Amir och Elin: rubriken, de tre,
 * lägena, färgvarianten, Premiumkortets fyra eller fem löften, och att
 * inget låst når webbläsaren för den som saknar Premium (varken i vyns
 * data, som är serverkomponentens props, eller i HTML).
 */

import { cleanup, render } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

vi.mock('@/lib/analytics/events', () => ({ capture: vi.fn(), identifyUser: vi.fn() }))

import { FRAGOR, NIVAER, YRKESOMRADEN } from '@/lib/personlighet/innehall'
import { allaYrken, gratisYrken } from '@/lib/personlighet/yrken'
import ResultatVy from '../ResultatVy'
import { byggResultatVy, type ResultatVyData } from '../vy'
import { amir, elin, resultatUrZ, sara, SARA_Z } from './personer'

afterEach(() => cleanup())

const ARBETSSTIL = { titel: 'Pålitlig lagspelare', text: 'Du levererar noggrant.', spektra: [{ vanster: 'Improviserar och anpassar', hoger: 'Planerar och strukturerar', band: 4 as const }], energi: ['Tid för eget fokusarbete.'] }

function vy50(r = sara(), premium = false): ResultatVyData {
  return byggResultatVy({ resultat: r, testType: 'personlighet-grund', completedAt: '2026-12-14T10:00:00Z', premium, dag: '14 dec' })
}
function vy120(premium = true): ResultatVyData {
  return byggResultatVy({ resultat: sara(120), testType: 'personlighet-avancerad', completedAt: '2026-12-14T10:00:00Z', premium, arbetsstil: ARBETSSTIL, dag: '14 dec' })
}

/** Alla frågetexter i banken för de drag och den sida personen ligger på. */
function allaFrageTexter(): string[] {
  const ut: string[] = []
  for (const f of Object.values(FRAGOR.drag)) for (const sida of Object.values(f)) for (const q of sida) ut.push(q.text)
  return ut
}

describe('Sara efter 50, gratiskonto', () => {
  const v = vy50()

  it('rubriken, de tre och lägena följer skissen', () => {
    expect(v.rubrik).toBe('Omtänksam, eftertänksam och strukturerad')
    expect(v.tre.map((t) => t.ord)).toEqual(['Omtänksam', 'Eftertänksam', 'Strukturerad'])
    expect(v.tre.map((t) => t.kort)).toEqual(['Tydligt mer än de flesta', 'Något mer än de flesta', 'Något mer än de flesta'])
    expect(v.drag.map((d) => d.nivaOrd)).toEqual([
      'Tydligt mer omtänksam än de flesta',
      'Något mer eftertänksam än de flesta',
      'Något mer strukturerad än de flesta',
      'Som de flesta',
      'Som de flesta',
    ])
    expect(v.under).toBe('50 påståenden · 14 dec')
  })

  it('Vänlighet 1,6 ligger inte nära en gräns; Öppenhet och Stabilitet gör det', () => {
    expect(v.drag.find((d) => d.faktor === 'agreeableness')?.nara).toBe(false)
    expect(v.drag.filter((d) => d.nara).map((d) => d.faktor).sort()).toEqual(['openness', 'stability'])
  })

  it('grön, ren färg med retrievern och de tre andra personlighetsdragen', () => {
    expect(v.farg.nyckel).toBe('gron')
    expect(v.farg.typ).toBe('ren')
    expect(v.farg.djur).toBe('golden retrievern')
    expect(v.farg.ovriga.map((o) => o.kort)).toEqual(['Något mer strukturerad', 'Som de flesta', 'Som de flesta'])
    expect(v.farg.naraRad).toBeNull()
  })

  it('rekryterarraderna säger kan och Var beredd, och de som de flesta samlas', () => {
    expect(v.rekryterare.rader[0].text).toBe('Kan läsas som någon som håller ihop gruppen. Var beredd på en fråga om när du senast sa emot.')
    expect(v.rekryterare.somDeFlesta).toBe('Öppenhet och Stabilitet ligger som hos de flesta och väcker sällan följdfrågor.')
  })

  it('tre hela frågor med Varför-chip, två låsta som fyra ord, inget exempel', () => {
    expect(v.fragor.oppna).toHaveLength(3)
    expect(v.fragor.oppna[0].varfor).toBe('Varför: du är tydligt mer omtänksam')
    expect(v.fragor.oppna.every((f) => f.exempelRedo === undefined)).toBe(true)
    expect(v.fragor.lasta).toHaveLength(2)
    for (const l of v.fragor.lasta) expect(l.borjan.split(/\s+/).length).toBeLessThanOrEqual(4)
  })

  it('sex yrkesområden med utfall och tre namn utan utfall', () => {
    expect(v.yrken.lista).toHaveLength(6)
    expect(v.yrken.lista.every((y) => y.skal === undefined)).toBe(true)
    expect(v.yrken.suddade).toHaveLength(3)
    expect(v.yrken.antalTotalt).toBe(YRKESOMRADEN.length)
  })

  it('Premiumkortet med pris och fem löften (löfte 4 för Stabilitet och Öppenhet)', () => {
    expect(v.premiumkort?.medPris).toBe(true)
    expect(v.premiumkort?.lofte4?.text).toBe('På Öppenhet och Stabilitet ligger du nära gränsen mellan två lägen. Med fler påståenden ser du vilken sida du hamnar på.')
    expect(v.premiumkort?.lofte4?.etikett).toBe('Stabilitet')
  })

  it('inget låst i vyns data: inga hela låsta frågor, inga delar, ingen arbetsstil, inga utfall för de tre', () => {
    const json = JSON.stringify(v)
    const oppna = new Set(v.fragor.oppna.map((f) => f.text))
    for (const t of allaFrageTexter()) if (!oppna.has(t)) expect(json).not.toContain(t)
    expect(v.delar).toBeNull()
    expect(v.skiljer).toBeNull()
    expect(v.arbetsstil).toBeNull()
    expect(json).not.toContain('exempelRedo')
    // De tre suddade har bara namn: deras "Brukar kräva" och utfall skickas inte.
    const sudd = allaYrken({ drag: sara().drag }).filter((u) => v.yrken.suddade.includes(u.omrade.namn))
    for (const u of sudd) expect(json).not.toContain(u.omrade.bruka)
  })

  it('HTML:en har inga tal av 100, inga procent och inga hela låsta frågor', () => {
    const { container } = render(<ResultatVy vy={v} />)
    const text = container.textContent ?? ''
    expect(text).not.toMatch(/av 100/)
    expect(text).not.toMatch(/\d\s?%/)
    expect(container.querySelectorAll('[data-fraga]')).toHaveLength(3)
    expect(container.querySelector('[data-premiumkort="pris"]')).not.toBeNull()
    expect(container.querySelectorAll('[data-lofte]')).toHaveLength(5)
    expect(container.querySelector('[data-delar]')).toBeNull()
    expect(container.querySelector('[data-arbetsstil]')).toBeNull()
    expect(text).toContain('Omtänksam, eftertänksam och strukturerad')
    expect(text).toContain('Nära gränsen mellan två lägen. Det fördjupade testet visar vilken sida du hamnar på.')
  })

  it('Big Five nämns bara i Om testet', () => {
    const { container } = render(<ResultatVy vy={v} />)
    const om = container.querySelector('[data-om-testet]')
    const utan = (container.textContent ?? '').replace(om?.textContent ?? '', '')
    expect(om?.textContent).toContain('Big Five')
    expect(utan).not.toContain('Big Five')
  })
})

describe('löfte 4 och färgvarianterna', () => {
  it('utan nära gräns: fyra löften', () => {
    const r = resultatUrZ({ ...SARA_Z, openness: 0.7, stability: -0.7 })
    const v = vy50(r)
    expect(v.premiumkort?.lofte4).toBeNull()
    const { container } = render(<ResultatVy vy={v} />)
    expect(container.querySelectorAll('[data-lofte]')).toHaveLength(4)
  })

  it('Amir: gul med inslag av röd, raden om gränsen och löfte 4 för färgen', () => {
    const v = vy50(amir())
    expect(v.farg.nyckel).toBe('gul')
    expect(v.farg.typ).toBe('tva')
    expect(v.farg.inslag).toBe('rod')
    expect(v.farg.naraRad).toBe('Du ligger nära gränsen mellan gul och röd. Gör du testet en annan dag kan det bli röd med inslag av gul. Du är fortfarande samma person.')
    expect(v.farg.naraFordjupat).toBe(true)
    expect(v.farg.beskrivning.startsWith('Utåtriktad och lika rak som omtänksam.')).toBe(true)
    expect(v.farg.beskrivning.endsWith('Inslaget av röd betyder att du också säger vad du tycker när det behövs.')).toBe(true)
    expect(v.premiumkort?.lofte4?.text).toContain('gränsen mellan gul och röd')
  })

  it('Elin: mittemellan, liten rad i toppen och avslutet om de fem', () => {
    const v = vy50(elin())
    expect(v.rubrik).toBe('Strukturerad, lugn under press och rak')
    expect(v.farg.nyckel).toBe('mittemellan')
    expect(v.farg.djur).toBe('lite av alla fyra')
    expect(v.farg.avslut).toContain('För dig säger de fem personlighetsdragen ovanför mer än färgen.')
    const { container } = render(<ResultatVy vy={v} />)
    expect(container.querySelector('.pers-fargrad')?.textContent).toContain('mittemellan')
  })

  it('färgen bytt sedan snabbtestet ger raden i toppen', () => {
    const r = { ...sara(), fargFranSnabbtest: 'gul' as const }
    expect(vy50(r).farg.byttRad).toBe('Med alla 50 svar blev det grön.')
  })
})

describe('Premium', () => {
  it('efter 50: kortet som ingång utan pris, frågorna och jobben på gratisnivån', () => {
    const v = vy50(sara(), true)
    expect(v.behorighet).toBe('gratis')
    expect(v.premiumkort?.medPris).toBe(false)
    const { container } = render(<ResultatVy vy={v} />)
    expect(container.querySelector('[data-premiumkort="premium"]')).not.toBeNull()
    expect(container.querySelector('[data-prisrad]')).toBeNull()
  })

  it('efter 120: alla frågor med exempel, alla yrkesområden med skäl, det som skiljer, delar och arbetsstil, inget Premiumkort', () => {
    const v = vy120()
    expect(v.behorighet).toBe('premium')
    expect(v.premiumkort).toBeNull()
    expect(v.fragor.oppna.length).toBeGreaterThanOrEqual(10)
    expect(v.fragor.oppna.length).toBeLessThanOrEqual(13)
    expect(v.fragor.oppna.every((f) => typeof f.exempelRedo === 'string')).toBe(true)
    expect(v.fragor.lasta).toHaveLength(0)
    expect(v.yrken.lista).toHaveLength(YRKESOMRADEN.length)
    expect(v.yrken.lista.every((y) => typeof y.skal === 'string' && y.skal.startsWith('Därför: '))).toBe(true)
    expect(v.skiljer?.map((s) => s.rubrik)).toContain('Du levererar, men inte genom pärmar')
    expect(v.delar).toHaveLength(5)
    expect(v.arbetsstil?.titel).toBe('Pålitlig lagspelare')
    const { container } = render(<ResultatVy vy={v} />)
    expect(container.querySelector('[data-premiumkort]')).toBeNull()
    expect(container.querySelectorAll('[data-skillnad]').length).toBe(v.skiljer?.length)
    expect(container.textContent).not.toMatch(/av 100/)
  })

  it('120 utan Premium nu: inga delar, ingen arbetsstil, inget som skiljer, Premiumkortet med pris', () => {
    const v = vy120(false)
    expect(v.behorighet).toBe('gratis')
    expect(v.delar).toBeNull()
    expect(v.arbetsstil).toBeNull()
    expect(v.skiljer).toBeNull()
    expect(v.premiumkort?.medPris).toBe(true)
    expect(JSON.stringify(v)).not.toContain('Pålitlig lagspelare')
  })

  it('gratisnivåns sex följer samma bedömning som Premium', () => {
    const v = vy50()
    const g = gratisYrken({ drag: sara().drag })
    expect(v.yrken.lista.map((y) => y.namn)).toEqual(g.map((u) => u.omrade.namn))
  })
})

describe('jämförelsetexten är sann för normversionen', () => {
  it('prior a: bara svenska svar', () => {
    const v = vy50(resultatUrZ(SARA_Z, { normVersion: 'prior-2026-12a' }))
    expect(v.omTestet.jamforelse).toContain('närmare 2 000 svenskars svar')
    expect(v.omTestet.jamforelse).not.toMatch(/svaren från dem som gjort testet hos oss/)
  })
  it('prior b: Utåtriktning och Vänlighet bygger också på våra användares svar', () => {
    const v = vy50(resultatUrZ(SARA_Z, { normVersion: 'prior-2026-12b' }))
    expect(v.omTestet.jamforelse).toContain('För Utåtriktning och Vänlighet bygger jämförelsen också på svaren från dem som gjort testet hos oss.')
  })
  it('månadsnorm: våra användares svar', () => {
    const v = vy50(resultatUrZ(SARA_Z, { normVersion: 'grund-v2-2027-01' }))
    expect(v.omTestet.jamforelse).toContain('svaren från dem som gjort testet hos oss')
  })
})

describe('texterna', () => {
  it('inga tankstreck och inga tal av 100 i någon vy', () => {
    for (const v of [vy50(), vy50(amir()), vy50(elin()), vy120()]) {
      const json = JSON.stringify(v)
      expect(json).not.toContain('—')
      expect(json).not.toMatch(/av 100/)
    }
  })
  it('personlighetsdragens namn kommer ur innehållet', () => {
    expect(vy50().drag[0].namn).toBe(NIVAER.agreeableness.namn)
  })
})

describe('Dela (P6)', () => {
  it('utan delningens data ritas varken kortet eller färgkortets knapp', () => {
    const { container } = render(<ResultatVy vy={vy50()} />)
    expect(container.querySelector('[data-dela]')).toBeNull()
    expect(container.querySelector('[data-dela-farg]')).toBeNull()
  })

  it('med data: kortet C6 och knappen i färgkortet, inga ord eller nivåer i knapparna', async () => {
    const { delningsFarg, fargInnehall, ordVal } = await import('@/lib/personlighet/delning')
    const r = sara()
    const v = { ...vy50(r), delning: { sessionId: '11111111-2222-4333-8444-555555555555', ord: ordVal(r), farg: fargInnehall(delningsFarg(r))! } }
    const { container } = render(<ResultatVy vy={v} />)
    expect(container.querySelector('[data-dela]')?.textContent).toContain('Dela ditt resultat')
    expect(container.querySelectorAll('[data-dela-farg]').length).toBeGreaterThan(0)
    expect(container.querySelector('[data-dela-farg]')?.getAttribute('aria-label')).toBe('Dela din färg och ditt djur')
  })
})

describe('ramen: direkt efter testet eller den sparade profilen', () => {
  it('direkt efter testet: sessionsramen över hela skärmen, med krysset ut', () => {
    const { container } = render(<ResultatVy vy={vy50()} />)
    const rot = container.querySelector('[data-resultatskarm="personlighet"]')!
    expect(rot.className).toContain('fixed')
    expect(rot.getAttribute('data-personlighet-ram')).toBe('session')
    expect(container.querySelector('main')).not.toBeNull()
    expect(container.querySelector('[data-kryss]')).not.toBeNull()
  })

  it('den sparade profilen: i appens ram med rummets topprad, utan kryss, samma innehåll', () => {
    const v = vy50()
    const { container } = render(<ResultatVy vy={v} inline topprad={<div data-topprad="" />} />)
    const rot = container.querySelector('[data-resultatskarm="personlighet"]')!
    expect(rot.className).not.toContain('fixed')
    expect(rot.getAttribute('data-personlighet-ram')).toBe('sida')
    // Skalet äger <main>; sidan lägger ingen egen.
    expect(container.querySelector('main')).toBeNull()
    expect(container.querySelector('[data-kryss]')).toBeNull()
    expect(container.querySelector('[data-topprad]')).not.toBeNull()
    expect(container.querySelectorAll('[data-fraga]')).toHaveLength(3)
    expect(container.textContent).toContain(v.rubrik)
  })
})
