/**
 * Tacksidan: väntan på köpet (UX-beskedet fråga 6, beslutet K2) och
 * mätningen av trycken (spec avsnitt 8).
 */
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent, act } from '@testing-library/react'
import { tackKnappar, tackText } from '@/lib/onboarding/tack'

const refreshRouter = vi.fn()
const prefetch = vi.fn()
vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), refresh: refreshRouter, prefetch }),
  usePathname: () => '/dashboard/vecka/start',
}))
const capture = vi.fn()
vi.mock('@/lib/analytics/events', () => ({ capture: (...a: unknown[]) => capture(...a) }))
const refreshSummering = vi.fn(async () => {})
vi.mock('@/contexts/DashboardDataContext', () => ({ useDashboardData: () => ({ refresh: refreshSummering }) }))

import ValkommenClient, { TACK_VANTAR } from '../VeckaStartClient'

const fran = '/dashboard/tester/ovningsprov/logik'
const knappar = tackKnappar('tester', { harCv: false, fran })
const text = tackText('tester', { paket: 'allt', harCv: false })

function rita(behorighetSyns: boolean) {
  return render(
    <ValkommenClient
      paket="allt"
      harCv={false}
      lage="tester"
      skal="kalla"
      kalla="provlage"
      rum="tran"
      topp="Jobbcoach Premium"
      text={text}
      knappar={knappar}
      behorighetSyns={behorighetSyns}
    />,
  )
}

beforeEach(() => {
  refreshRouter.mockClear()
  refreshSummering.mockClear()
  capture.mockClear()
})
afterEach(() => {
  vi.useRealTimers()
})

describe('tacksidan', () => {
  it('köpet syns: knapparna släppta direkt, welcome_viewed med läget', () => {
    rita(true)
    expect(screen.getAllByText('Till övningsprovet')).toHaveLength(2)
    expect(screen.queryByText(TACK_VANTAR)).toBeNull()
    expect(capture).toHaveBeenCalledWith('welcome_viewed', {
      paket: 'allt',
      has_cv: false,
      lage: 'tester',
      skal: 'kalla',
      kalla: 'provlage',
      tillbaka: true,
    })
    expect(screen.getByRole('link', { name: 'Till Tester' }).getAttribute('href')).toBe('/dashboard/tester')
  })

  it('köpet syns inte: Ett ögonblick…, omhämtning varannan sekund högst fem gånger, släpps efter tio sekunder', () => {
    vi.useFakeTimers()
    rita(false)
    expect(screen.getAllByText(TACK_VANTAR).length).toBe(4)
    // Ett tryck medan köpet väntas in leder ingenstans och mäts inte.
    const vantar = screen.getAllByText(TACK_VANTAR)[0].closest('a')!
    fireEvent.click(vantar)
    expect(capture).not.toHaveBeenCalledWith('welcome_cta_clicked', expect.anything())
    // Krysset och dörrarna spärras aldrig.
    expect(screen.getByRole('link', { name: 'Till Tester' }).getAttribute('aria-disabled')).toBeNull()
    act(() => {
      vi.advanceTimersByTime(9_999)
    })
    expect(refreshRouter).toHaveBeenCalledTimes(4)
    expect(screen.getAllByText(TACK_VANTAR).length).toBe(4)
    act(() => {
      vi.advanceTimersByTime(1)
    })
    expect(screen.queryByText(TACK_VANTAR)).toBeNull()
    act(() => {
      vi.advanceTimersByTime(20_000)
    })
    expect(refreshRouter.mock.calls.length).toBeLessThanOrEqual(5)
  })

  it('köpet syns efter en omhämtning: summeringen läses om innan knapparna släpps', async () => {
    vi.useFakeTimers()
    let klar: () => void = () => {}
    refreshSummering.mockImplementationOnce(() => new Promise<void>((r) => (klar = r)))
    const v = rita(false)
    act(() => {
      vi.advanceTimersByTime(2000)
    })
    v.rerender(
      <ValkommenClient
        paket="allt"
        harCv={false}
        lage="tester"
        skal="kalla"
        kalla="provlage"
        rum="tran"
        topp="Jobbcoach Premium"
        text={text}
        knappar={knappar}
        behorighetSyns
      />,
    )
    expect(refreshSummering).toHaveBeenCalledTimes(1)
    expect(screen.getAllByText(TACK_VANTAR).length).toBe(4)
    await act(async () => {
      klar()
    })
    expect(screen.queryByText(TACK_VANTAR)).toBeNull()
  })

  it('ett tryck på huvudknappen mäts en gång med mål tillbaka, en dörr med rummet', () => {
    rita(true)
    fireEvent.click(screen.getAllByText('Till övningsprovet')[0].closest('a')!)
    fireEvent.click(screen.getByText('CV').closest('a')!)
    const tryck = capture.mock.calls.filter(([e]) => e === 'welcome_cta_clicked')
    expect(tryck).toEqual([
      ['welcome_cta_clicked', { lage: 'tester', cta: 'primary', mal: 'tillbaka', tillbaka: true }],
      ['welcome_cta_clicked', { lage: 'tester', cta: 'dorr', mal: 'cv', tillbaka: false }],
    ])
  })
})
