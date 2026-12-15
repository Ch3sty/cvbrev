import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render } from '@testing-library/react'
import { HjalpProvider } from '@/components/hjalp'
import TestKategori from '../components/TestKategori'
import { TEST_GROUPS } from '../components/testCatalog'
import { emptyHubData } from '../getHubData'
import { spann } from '../components/Fakta'

afterEach(() => cleanup())

const logik = TEST_GROUPS.find((g) => g.key === 'logik')!
const numerisk = TEST_GROUPS.find((g) => g.key === 'numerisk')!
const verbal = TEST_GROUPS.find((g) => g.key === 'verbal')!

function medGrund(scope: 'allt' | null) {
  const data = emptyHubData(scope !== null, scope !== null, scope)
  data.perTest['matrislogik-grund'] = {
    attempts: 20,
    bestScore: 14,
    bestPercentage: 93,
    totalTimeSeconds: 600,
    lastAttempt: '2026-10-10T10:00:00Z',
    history: [],
  }
  return data
}

describe('faktaraden', () => {
  it('skriver ett tal eller ett spann', () => {
    expect(spann([15, 15, 15])).toBe('15')
    expect(spann([20, 30, 25])).toBe('20 till 30')
  })
})

describe('testkortets nivåsegment (skiss version 3)', () => {
  it('ett tal bär segmentet, "X av Y" och försöken står bara i title och aria', () => {
    const data = medGrund('allt')
    const { container } = render(
      <HjalpProvider dold={null} forsta={false}>
        <TestKategori group={logik} perTest={data.perTest} scope="allt" />
      </HjalpProvider>,
    )
    const gjord = container.querySelector('[data-niva="gjord"]') as HTMLElement
    expect(gjord.textContent).toContain('93 %')
    expect(gjord.textContent).not.toMatch(/av|försök/)
    expect(gjord.getAttribute('title')).toBe('14 av 15, 20 försök')
    expect(gjord.getAttribute('aria-label')).toContain('bäst 93 procent, 14 av 15, 20 försök')
    // inga mittpunkter i kortets text
    expect(container.textContent).not.toContain('·')
    // talet förklaras under rutnätet när något är gjort
    expect(container.textContent).toContain('Bästa resultat per nivå')
    // inte gjord: minuterna och vad nivån gör, aldrig "lätt"
    const ny = container.querySelectorAll('[data-niva="ny"]')
    expect(ny.length).toBe(2)
    expect(ny[0].textContent).toMatch(/\d+ min/)
    expect(ny[0].textContent).toContain('två regler')
    expect(ny[1].textContent).toContain('tre regler')
    expect(container.textContent).not.toMatch(/lätt/i)
    // grund sitter (93 procent): Nästa på avancerad, bara där
    expect(container.querySelectorAll('[data-nasta]').length).toBe(1)
    expect(ny[0].getAttribute('data-nasta')).toBe('ja')
  })

  it('låsta nivåer har lås och "Premium" och är knappar', () => {
    const data = emptyHubData(false, false, null)
    const { container } = render(
      <HjalpProvider dold={null} forsta={false}>
        <TestKategori group={numerisk} perTest={data.perTest} scope={null} />
      </HjalpProvider>,
    )
    const last = container.querySelectorAll('[data-niva="last"]')
    expect(last.length).toBeGreaterThan(0)
    expect(last[0].tagName).toBe('BUTTON')
    expect(last[0].textContent).toContain('Premium')
    expect(container.textContent).not.toContain('Bästa resultat per nivå')
  })

  it('alla tre kognitiva kort har tre nivåsegment och provraden (Testerna v2, skiss 1)', () => {
    const data = emptyHubData(true, true, 'allt')
    const logikKort = render(
      <HjalpProvider dold={null} forsta={false}>
        <TestKategori group={logik} perTest={data.perTest} scope="allt" />
      </HjalpProvider>,
    ).container
    expect(logikKort.querySelectorAll('[data-niva]').length).toBe(3)
    expect(logikKort.querySelectorAll('[data-provrad]').length).toBe(1)
    cleanup()
    const verbalKort = render(
      <HjalpProvider dold={null} forsta={false}>
        <TestKategori group={verbal} perTest={data.perTest} scope="allt" />
      </HjalpProvider>,
    ).container
    expect(verbalKort.querySelectorAll('[data-niva]').length).toBe(3)
    expect(verbalKort.querySelectorAll('[data-provrad]').length).toBe(1)
    expect(verbalKort.textContent).toContain('Vårt format: 32 påståenden på 20 minuter.')
    expect(verbalKort.textContent).not.toContain('Prov ')
  })

  it('har en i-knapp per kort och rubriken som fråga', () => {
    const data = emptyHubData(false, false, null)
    const { container, getByRole } = render(
      <HjalpProvider dold={null} forsta={false}>
        <TestKategori group={numerisk} perTest={data.perTest} scope={null} />
      </HjalpProvider>,
    )
    expect(getByRole('heading', { level: 2 }).textContent).toBe('Läs tabellen och räkna under tid.')
    expect(container.querySelectorAll('button[aria-haspopup="dialog"]').length).toBe(1)
  })
})

/* ------------------------------------------------------------------------
   P4: personlighetskortet på testsidan i fyra lägen (skissen H1 till H5).
   Inget gjort, hämtat prov, 50 klart och Premium med 120 klart. Kortet
   länkar bara inom personlighetstestet (testerna ostört), visar inga tal av
   100 och inget pris.
   ------------------------------------------------------------------------ */

const fangat = vi.hoisted(() => [] as unknown[][])
vi.mock('@/lib/analytics/events', async (orig) => ({
  ...(await orig<typeof import('@/lib/analytics/events')>()),
  capture: (...a: unknown[]) => fangat.push(a),
}))

import PersonlighetsKort from '@/components/personlighet/kort/PersonlighetsKort'
import { kortSvar, type PersonlighetKort } from '@/lib/personlighet/kort'
import { sara } from '@/components/personlighet/resultat/__tests__/personer'

const TILLATNA = /^(\/dashboard\/tester\/personlighet-(grund|avancerad)(\/|\?|$)|\/verktyg\/personlighetstest#)/

function kontrollera(container: HTMLElement) {
  for (const a of container.querySelectorAll('a')) expect(a.getAttribute('href')).toMatch(TILLATNA)
  expect(container.textContent).not.toMatch(/av 100|\d+ kr|—/)
}

const klar = (antal: 50 | 120, fordjupatKlar: boolean): PersonlighetKort => ({
  lage: 'klar',
  test: antal === 120 ? 'personlighet-avancerad' : 'personlighet-grund',
  antal,
  dag: '14 dec',
  svar: kortSvar(sara(antal)),
  resultatHref: `/dashboard/tester/personlighet-${antal === 120 ? 'avancerad' : 'grund'}/test/s1/results`,
  fordjupat: { klar: fordjupatKlar, pagar: null },
  yrken: { antal: 21, visa: true },
})

describe('personlighetskortet (P4)', () => {
  it('H1, inget gjort: frågan, minitrappan och snabbtestet', () => {
    const { container } = render(<PersonlighetsKort kort={{ lage: 'ny', gammalt: false }} premium={false} />)
    const kort = container.querySelector('[data-pkort="ny"]')!
    expect(kort.textContent).toContain('Personlighetstest · inga rätta svar')
    expect(kort.textContent).toContain('Hur är du på jobbet, och vad ser en rekryterare?')
    const steg = [...kort.querySelectorAll('[data-steg]')].map((s) => s.getAttribute('data-steg'))
    expect(steg).toEqual(['nu', 'kommer', 'kommer'])
    expect(kort.textContent).toContain('20 · 3 min')
    expect(kort.textContent).toContain('50 · 6 min')
    expect(kort.textContent).toContain('120 · Premium')
    expect(kort.querySelector('a')!.getAttribute('href')).toBe('/dashboard/tester/personlighet-grund?snabbtest=1')
    expect(kort.textContent).toContain('Börja med snabbtestet')
    kontrollera(container)
  })

  it('H2, prov hämtat: färgen troligen, 20 av 50 och fortsättningen på 21', () => {
    const { container } = render(
      <PersonlighetsKort kort={{ lage: 'fran_snabbtest', farg: 'gron', fargNamn: 'Grön, Lyssnaren', rubrik: 'Troligen omtänksam och eftertänksam', provDag: '12 dec' }} premium={false} />
    )
    const kort = container.querySelector('[data-pkort="fran_snabbtest"]')!
    expect(kort.textContent).toContain('Personlighetstest · pågår')
    expect(kort.textContent).toContain('Din färg, troligen')
    expect(kort.textContent).toContain('Grön, Lyssnaren')
    expect(kort.textContent).toContain('20 av 50')
    expect(kort.textContent).toContain('ungefär fyra minuter kvar')
    expect(kort.textContent).toContain('Klart 12 dec')
    expect(kort.textContent).toContain('21 av 50')
    const knapp = [...kort.querySelectorAll('a')].at(-1)!
    expect(knapp.textContent).toContain('Fortsätt på påstående 21')
    expect(knapp.getAttribute('href')).toBe('/dashboard/tester/personlighet-grund')
    kontrollera(container)
  })

  it('H3, 50 klart utan Premium: tre svar, Se din profil, Fördjupat-raden mäts som personlighet_dashboard', () => {
    fangat.length = 0
    const { container } = render(<PersonlighetsKort kort={klar(50, false)} premium={false} />)
    const kort = container.querySelector('[data-pkort="klar"]')!
    expect(kort.textContent).toContain('Personlighetstest· klart 14 dec')
    expect(kort.textContent).toContain('Om dig')
    expect(kort.textContent).toContain('Omtänksam, eftertänksam och strukturerad')
    expect(kort.textContent).toContain('Grön, Lyssnaren · golden retrievern')
    expect(kort.textContent).toContain('Kan läsas som någon som håller ihop gruppen.')
    expect(kort.textContent).toContain('Här är din profil en styrka')
    expect(kort.querySelector('a.pers-knapp-vit')!.getAttribute('href')).toBe('/dashboard/tester/personlighet-grund/test/s1/results')
    const rad = kort.querySelector<HTMLAnchorElement>('[data-prisyta="personlighet_dashboard"]')!
    expect(rad.textContent).toContain('Med Personlighetstest Fördjupat ser du också')
    expect(rad.textContent).toContain('alla 21 yrkesområden')
    expect(rad.textContent).toContain('Premium')
    expect(rad.getAttribute('href')).toBe('/dashboard/tester/personlighet-avancerad')
    expect(rad.querySelectorAll('svg.pers-lf-ill')).toHaveLength(3)
    fireEvent.click(rad)
    expect(fangat.find((a) => a[0] === 'paywall_cta_clicked')?.[1]).toMatchObject({ surface: 'personlighet_dashboard', plats: 'personlighet_dashboard' })
    kontrollera(container)
  })

  it('Premium med 120 klart: Personlighetstest Fördjupat, steg 3 klart, ingen Fördjupat-rad', () => {
    const { container } = render(<PersonlighetsKort kort={klar(120, true)} premium />)
    const kort = container.querySelector('[data-pkort="klar"]')!
    expect(kort.textContent).toContain('Personlighetstest Fördjupat')
    const steg = [...kort.querySelectorAll('[data-steg]')].map((s) => s.getAttribute('data-steg'))
    expect(steg).toEqual(['klar', 'klar', 'klar'])
    expect(kort.querySelector('.pers-pk-djupare')).toBeNull()
    expect(kort.querySelector('[data-prisyta]')).toBeNull()
    kontrollera(container)
  })
})
