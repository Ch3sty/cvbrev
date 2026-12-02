/**
 * Släpp 3 (beslut-ordinarie-premium-v2 punkt 12 och 13): registreringens
 * steg 3 är borta. Valkommen-sidan skickar den som valt område direkt till
 * valets verktyg, med spåret och valet sparade som förut, och ett nytt konto
 * utan paket till frågan utan priser. Köpsteget bara med ?paket=.
 */
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render, waitFor } from '@testing-library/react'

const replace = vi.fn()
vi.mock('next/navigation', () => ({ useRouter: () => ({ replace, push: vi.fn(), refresh: vi.fn() }) }))
vi.mock('@/contexts/DashboardDataContext', () => ({ useDashboardData: () => ({ refresh: async () => {} }) }))
vi.mock('@/lib/analytics/events', () => ({ capture: vi.fn() }))
vi.mock('@/lib/analytics/provkalla', () => ({ rensaProvkalla: vi.fn(), sparaKontokalla: vi.fn() }))
vi.mock('@/lib/letters/claim-draft-client', () => ({
  claimPendingDraft: async () => null,
  claimPendingCvStart: async () => null,
  claimPendingTestSession: async () => null,
  claimPendingIntervju: async () => null,
  claimPendingPersonlighet: async () => null,
}))
vi.mock('@/lib/jobbsok/provaSokt', () => ({ claimPendingSokt: async () => null }))
vi.mock('@/lib/jobmatching/provaCv', () => ({ claimPendingJobbCv: async () => null }))

import ValkommenClient from '../ValkommenClient'
import { capture } from '@/lib/analytics/events'
import { INTENTS, INTENT_ORDNING, type SignupCookie } from '@/components/registrering/intent'

const bas: SignupCookie = { intent: null, entry: 'direkt', skipped: false, smakprov: null, paket: null, redirect: null }
const fetchMock = vi.fn(async (_u: string, _i?: RequestInit) => new Response(JSON.stringify({ success: true }), { status: 200 }))

beforeEach(() => {
  replace.mockClear()
  fetchMock.mockClear()
  vi.mocked(capture).mockClear()
  vi.stubGlobal('fetch', fetchMock)
})

describe('valkommen-sidan efter kontot', () => {
  for (const intent of INTENT_ORDNING) {
    it(`valet ${intent}: spåret och valet sparas, sedan direkt till verktyget`, async () => {
      render(<ValkommenClient signup={{ ...bas, intent }} />)
      await waitFor(() => expect(replace).toHaveBeenCalledWith(INTENTS[intent].landning))
      const anrop = fetchMock.mock.calls.find(([u]) => String(u) === '/api/onboarding/track')!
      expect(JSON.parse(anrop[1]!.body as string)).toEqual({ track: INTENTS[intent].track, intent })
      // Sparandet hinner före landningen.
      expect(fetchMock.mock.invocationCallOrder[0]).toBeLessThan(replace.mock.invocationCallOrder[0])
      const namn = vi.mocked(capture).mock.calls.map((c) => c[0])
      expect(namn).not.toContain('pricing_viewed')
      expect(vi.mocked(capture).mock.calls.find((c) => c[0] === 'signup_landed')?.[1]).toMatchObject({ via: 'val', destination: INTENTS[intent].landning })
    })
  }

  it('utan val: frågan "Vad vill du börja med?" utan priser, inget köpsteg', async () => {
    render(<ValkommenClient signup={{ ...bas, skipped: true, fragaVisad: false }} />)
    await waitFor(() => expect(replace).toHaveBeenCalledWith('/dashboard/valj-spar?fraga=1'))
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('utan cookie (blockerade kakor): också frågan', async () => {
    render(<ValkommenClient signup={null} />)
    await waitFor(() => expect(replace).toHaveBeenCalledWith('/dashboard/valj-spar?fraga=1'))
  })

  it('med ?paket=: köpsteget, som förut', async () => {
    render(<ValkommenClient signup={{ ...bas, entry: 'pris', paket: 'all_month' }} />)
    await waitFor(() =>
      expect(replace).toHaveBeenCalledWith('/dashboard/valj-spar?paket=all_month&steg=kop&plats=priser')
    )
  })

  it('ett hängande sparande stoppar inte landningen (högst två sekunder)', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true })
    fetchMock.mockImplementationOnce(() => new Promise(() => {}))
    render(<ValkommenClient signup={{ ...bas, intent: 'cv' }} />)
    await vi.advanceTimersByTimeAsync(2100)
    vi.useRealTimers()
    await waitFor(() => expect(replace).toHaveBeenCalledWith(INTENTS.cv.landning))
  })
})
