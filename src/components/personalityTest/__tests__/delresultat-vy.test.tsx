/**
 * Snabbtestet för inloggade i sessionsramen (P6): de 20 första i version 2
 * är snabbtestet, och när påstående 20 besvaras visas delresultatet med
 * "Fortsätt på påstående 21". Inte för den som redan sett snabbtestet.
 */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const capture = vi.fn()
vi.mock('@/lib/analytics/events', () => ({ capture: (...a: unknown[]) => capture(...a) }))
vi.mock('next/navigation', () => ({ useRouter: () => ({ push: vi.fn(), replace: vi.fn(), prefetch: vi.fn() }), usePathname: () => '/x' }))
vi.mock('@/components/traning/FragaRapport', () => ({ default: () => null }))

import TestSessionView from '../TestSessionView'
import { ordningForSession } from '@/lib/personalityTest/itemsGrundV2'

const ID = 'a1b2c3d4-0000-4000-8000-000000001234'
const items = ordningForSession(ID, null)
// 19 av snabbtestets 20 besvarade: nästa tryck är påstående 20.
const sparade = { completed: false, answers: items.slice(0, 19).map((i) => ({ questionId: i.id, value: 4 })) }

beforeEach(() => {
  vi.useFakeTimers({ shouldAdvanceTime: true })
  capture.mockClear()
  window.scrollTo = (() => {}) as typeof window.scrollTo
  global.fetch = vi.fn(async (url: string) => {
    if (String(url).startsWith('/api/personalityTest/delresultat')) {
      return new Response(JSON.stringify({ delresultat: { rubrik: 'Troligen omtänksam', stickerUt: [{ faktor: 'agreeableness', namn: 'Vänlighet', nivaOrd: 'Troligen mer omtänksam' }], farg: 'gron' } }), { status: 200 })
    }
    return new Response(JSON.stringify({ success: true }), { status: 200 })
  }) as unknown as typeof fetch
})
afterEach(() => {
  vi.useRealTimers()
  cleanup()
})

async function svaraPaastaende() {
  await act(async () => {
    fireEvent.click(screen.getAllByRole('radio')[3])
  })
  await act(async () => {
    await vi.advanceTimersByTimeAsync(400)
  })
}

describe('delresultatet efter påstående 20', () => {
  it('visas efter 20, med färgen troligen, och Fortsätt leder till påstående 21', async () => {
    render(<TestSessionView sessionId={ID} testType="personlighet-grund" items={items} resultsBasePath="/b" sparade={sparade} delresultatEfter={20} />)
    expect(screen.getByRole('heading', { level: 2 }).textContent).toBe(items[19].text)
    await svaraPaastaende()
    expect(await screen.findByText('Troligen omtänksam')).toBeTruthy()
    expect(document.body.textContent).toContain('Ditt snabbtest')
    expect(document.body.textContent).toContain('Din färg, troligen')
    expect(document.body.textContent).toContain('Grön, Lyssnaren')
    expect(document.body.textContent).toContain('Dina 20 svar följer med. Du fortsätter på påstående 21 av 50.')
    expect(capture).toHaveBeenCalledWith('personality_result_viewed', { antal: 20, version: 'grund-v2' })
    await act(async () => {
      fireEvent.click(screen.getByText('Fortsätt på påstående 21'))
    })
    expect(screen.getByRole('heading', { level: 2 }).textContent).toBe(items[20].text)
  })

  it('utan delresultatEfter (snabbtestet redan gjort före kontot) går det rakt vidare', async () => {
    render(<TestSessionView sessionId={ID} testType="personlighet-grund" items={items} resultsBasePath="/b" sparade={sparade} />)
    await svaraPaastaende()
    expect(screen.queryByText('Ditt snabbtest')).toBeNull()
    expect(screen.getByRole('heading', { level: 2 }).textContent).toBe(items[20].text)
  })
})
