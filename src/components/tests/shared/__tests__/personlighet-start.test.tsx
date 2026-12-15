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
  return { forsok: [], pagaende: null, last: false, lage: 'ny', snabbtest: null, ...p }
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
