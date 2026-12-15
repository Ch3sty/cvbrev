/**
 * Startskärmen för personlighetstestet efter snabbtestet (P2, skissen B3
 * och H4): färgen och djuret "troligen" över kortet, 20 av 50, "Fortsätt på
 * påstående 21" som skapar sessionen med provet, bandet efter 20 och 50, och
 * den grå rutan när provet är äldre än 90 dagar.
 */

import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const capture = vi.fn()
const push = vi.fn()
vi.mock('@/lib/analytics/events', () => ({ capture: (...a: unknown[]) => capture(...a), identifyUser: vi.fn() }))
vi.mock('next/navigation', () => ({
  useRouter: () => ({ push, replace: vi.fn(), prefetch: vi.fn() }),
  usePathname: () => '/dashboard/tester/personlighet-grund',
  useSearchParams: () => new URLSearchParams(),
}))
vi.mock('@/components/rum/Topprad', () => ({ default: () => null }))
vi.mock('@/contexts/DashboardDataContext', () => ({ useDashboardData: () => ({ summary: null }) }))

import PersonalityHubPage from '../PersonalityHubPage'
import { getTestConfig } from '@/app/dashboard/tester/testConfig'
import type { PersonlighetStartlage } from '@/lib/personalityTest/sparade.server'

const TOKEN = '11111111-2222-4333-8444-555555555555'
const config = getTestConfig('personlighet-grund')!

function lage(p: Partial<PersonlighetStartlage>): PersonlighetStartlage {
  return { forsok: [], pagaende: null, last: false, lage: 'ny', snabbtest: null, svar: null, yrken: { antal: 21, visa: true }, ...p }
}

let fetchMock: ReturnType<typeof vi.fn>
beforeEach(() => {
  cleanup()
  capture.mockClear()
  push.mockClear()
  fetchMock = vi.fn(async () => ({ ok: true, status: 200, json: async () => ({ session: { id: 'sess-1' } }) }) as Response)
  vi.stubGlobal('fetch', fetchMock)
})
afterEach(() => vi.unstubAllGlobals())

describe('startskärmen, snabbtestet hämtat', () => {
  it('B3 direkt efter kontot: färgen troligen, 20 av 50 och fortsättningen på 21', async () => {
    const { container } = render(
      <PersonalityHubPage
        config={config}
        startlage={lage({ lage: 'fran_snabbtest', snabbtest: { token: TOKEN, created_at: '2026-12-10T10:00:00Z', farg: 'gron', z: 1.1 } })}
        fran={TOKEN}
      />
    )
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Här är din färg och ditt djur')
    const kort = container.querySelector<HTMLElement>('[data-fargkort]')!
    expect(kort.textContent).toContain('Din färg, troligen')
    expect(kort.textContent).toContain('Grön, Lyssnaren')
    expect(kort.textContent).toContain('golden retrievern')
    expect(container.textContent).toContain('50 påståenden, 20 redan besvarade.')
    expect(container.textContent).toContain('Du har 30 påståenden kvar.')
    expect(container.querySelectorAll('[data-spannbild] [data-matare]')).toHaveLength(2)
    expect(capture).toHaveBeenCalledWith('personality_start_viewed', { lage: 'fran_snabbtest', test: 'personlighet-grund' })

    fireEvent.click(screen.getByRole('button', { name: 'Fortsätt på påstående 21' }))
    await waitFor(() => expect(push).toHaveBeenCalled())
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit]
    expect(url).toBe('/api/personalityTest/session')
    expect(JSON.parse(String(init.body))).toEqual({ testType: 'personlighet-grund', franSnabbtest: TOKEN })
  })

  it('H4 från testsidan: samma läge med stegets eyebrow och testets namn', () => {
    render(
      <PersonalityHubPage
        config={config}
        startlage={lage({ lage: 'fran_snabbtest', snabbtest: { token: TOKEN, created_at: '2026-12-10T10:00:00Z', farg: 'bla', z: -0.4 } })}
      />
    )
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Personlighetstest')
    expect(document.body.textContent).toContain('Personlighetstest · steg 2 av 3')
    expect(document.body.textContent).toContain('Blå, Iakttagaren')
  })

  it('äldre än 90 dagar: den grå rutan, start på påstående 1 utan provet', async () => {
    const { container } = render(
      <PersonalityHubPage config={config} startlage={lage({ lage: 'snabbtest_gammal', snabbtest: { token: TOKEN, created_at: '2026-09-02T10:00:00Z' } })} />
    )
    expect(container.querySelector('[data-snabbtest-gammal]')!.textContent).toContain('Ditt snabbtest är från 2 september.')
    expect(container.querySelector('[data-fargkort]')).toBeNull()
    fireEvent.click(container.querySelector<HTMLButtonElement>('[data-starta]')!)
    await waitFor(() => expect(push).toHaveBeenCalled())
    expect(JSON.parse(String((fetchMock.mock.calls[0] as [string, RequestInit])[1].body))).toEqual({ testType: 'personlighet-grund' })
  })
})

describe('startskärmen för Fördjupat, låst (P4, skissen H4b)', () => {
  const fordjupat = getTestConfig('personlighet-avancerad')!

  it('väggen utan regler, löftena 1, 2 och 5 med illustrationer, knappen, paketnamn och pris ur PLANS, exempelrapporten', () => {
    const { container } = render(<PersonalityHubPage config={fordjupat} startlage={lage({ last: true, lage: 'last' })} />)
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Gå förberedd till intervjun')
    expect(container.textContent).toContain('Personlighetstest Fördjupat · Premium')
    expect(container.textContent).toContain('120 påståenden, ungefär tolv minuter, i Premium. När du svarat klart ser du:')
    expect(container.querySelector('[data-start-regler]')).toBeNull()
    expect(container.querySelector('svg.pers-h4b-bild')).not.toBeNull()
    const loften = container.querySelectorAll('[data-loften] li')
    expect(loften).toHaveLength(3)
    expect(loften[1].textContent).toContain('i alla 21 yrkesområden hos Arbetsförmedlingen')
    expect(container.querySelectorAll('[data-loften] svg.pers-lf-ill')).toHaveLength(3)
    const kort = container.querySelector('[data-sparr="personlighet"]')!
    expect(kort.querySelector('[data-sparr-kop]')!.textContent).toBe('Gör det fördjupade testet')
    const pris = kort.querySelector('[data-sparr-pris]')!.textContent!
    expect(pris).toMatch(/^Ingår i .+, \d+ kr/)
    expect(kort.querySelector('[data-exempelrapport="personlighet_start"]')!.textContent).toBe('Se ett exempel på rapporten')
    // Knappen står i kortet, ingen fot på mobilen.
    expect(container.querySelector('[data-start-fot]')).toBeNull()
    expect(capture).toHaveBeenCalledWith('paywall_shown', expect.objectContaining({ surface: 'personlighet_start' }))
    expect(capture).toHaveBeenCalledWith('betalvagg_visad', expect.objectContaining({ plats: 'personlighet_start' }))
    expect(capture).toHaveBeenCalledWith('personality_start_viewed', { lage: 'last', test: 'personlighet-avancerad' })
  })

  it('utan löftet om yrkesområden när färre än 15 har källa', () => {
    const { container } = render(<PersonalityHubPage config={fordjupat} startlage={lage({ last: true, lage: 'last', yrken: { antal: 12, visa: false } })} />)
    expect(container.querySelectorAll('[data-loften] li')).toHaveLength(2)
    expect(container.textContent).not.toContain('yrkesområden hos Arbetsförmedlingen')
  })
})

describe('startskärmen i läget klar (P4)', () => {
  it('den senaste profilen i tre korta svar, utan tal av 100', async () => {
    const { kortSvar } = await import('@/lib/personlighet/kort')
    const { sara } = await import('@/components/personlighet/resultat/__tests__/personer')
    const { container } = render(
      <PersonalityHubPage
        config={config}
        startlage={lage({
          lage: 'klar',
          forsok: [{ id: 's1', scores: { openness: 55, conscientiousness: 70, extraversion: 30, agreeableness: 85, neuroticism: 45 }, completed_at: '2026-12-14T10:00:00Z' }],
          svar: kortSvar(sara()),
        })}
      />
    )
    const sektion = container.querySelector('[data-senaste-profil]')!
    expect(sektion.textContent).toContain('Omtänksam, eftertänksam och strukturerad')
    expect(sektion.textContent).toContain('Grön, Lyssnaren · golden retrievern')
    expect(sektion.querySelector('a')!.getAttribute('href')).toBe('/dashboard/tester/personlighet-grund/test/s1/results')
    expect(sektion.textContent).not.toMatch(/\b(55|70|30|85|45)\b/)
  })
})

describe('snabbtestet för inloggade (P6)', () => {
  it('?snabbtest=1 utan påbörjat: snabbtestets startskärm, 20 påståenden och delresultatet efter 20', async () => {
    render(<PersonalityHubPage config={config} startlage={lage({ lage: 'ny' })} snabbtest />)
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Personlighetstest Snabbtest')
    expect(document.body.textContent).toContain('Personlighetstest Snabbtest · steg 1 av 3')
    expect(document.body.textContent).toContain('20 påståenden, ungefär tre minuter.')
    expect(document.body.textContent).toContain('Efter 20 ser du')
    fireEvent.click(screen.getByRole('button', { name: 'Börja med snabbtestet' }))
    await waitFor(() => expect(push).toHaveBeenCalledWith('/dashboard/tester/personlighet-grund/test/sess-1'))
    const [, init] = fetchMock.mock.calls[0] as [string, RequestInit]
    expect(JSON.parse(String(init.body))).toEqual({ testType: 'personlighet-grund' })
  })

  it('med ett påbörjat test gäller fortsättningen, inte snabbtestet', () => {
    render(<PersonalityHubPage config={config} startlage={lage({ lage: 'pagaende', pagaende: { id: 'p1', kvar: 12 } as never })} snabbtest />)
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Personlighetstest')
  })
})
