/**
 * Köpstegets besked när någon trycker på "Till betalning" utan kryss
 * (brief-nivakoll-saljkort-2026-12-04 avsnitt 9). Beskedet står mellan rutan
 * och knappen, läses upp (aria-live assertive i en region som finns från
 * början), försvinner när rutan kryssas, och varje tryck mäts. Samtyckets
 * lydelse och kroppen till kassan är orörda.
 */

import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { KOPSTEG, samtyckeVidKop } from '@/components/pricing/paket-copy'

const capture = vi.fn()
vi.mock('next/navigation', () => ({ useRouter: () => ({ push: vi.fn(), replace: vi.fn() }), usePathname: () => '/dashboard/valj-spar' }))
vi.mock('@/lib/analytics/events', () => ({ capture: (...a: unknown[]) => capture(...a), identifyUser: vi.fn() }))

import ValjSparClient from '../ValjSparClient'

globalThis.ResizeObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
} as unknown as typeof ResizeObserver

const svar = (status: number, body: unknown) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } })

describe('köpstegets besked utan kryss', () => {
  const fetchMock = vi.fn()
  beforeEach(() => {
    capture.mockClear()
    fetchMock.mockReset()
    fetchMock.mockImplementation(async (url: string) => (url.includes('onboarding') ? svar(200, { ok: true }) : svar(200, { url: 'https://checkout.stripe.com/x' })))
    vi.stubGlobal('fetch', fetchMock)
  })

  it('regionen finns från början men är tom; beskedet kommer först vid trycket', () => {
    const { container } = render(<ValjSparClient initialTrack="allt" plats="matning" />)
    const region = container.querySelector('.kop-besked-region')!
    expect(region).toBeTruthy()
    expect(region.getAttribute('aria-live')).toBe('assertive')
    expect(region.textContent).toBe('')
    expect(screen.getByText(KOPSTEG.samtyckeSparr)).toBeTruthy()
  })

  it('trycket utan kryss: beskedet står mellan rutan och knappen, hjälpraden viker, rutan markeras', () => {
    const { container } = render(<ValjSparClient initialTrack="allt" plats="matning" />)
    fireEvent.click(screen.getByRole('button', { name: KOPSTEG.primar() }))
    const region = container.querySelector('.kop-besked-region')!
    expect(region.textContent).toContain(KOPSTEG.samtyckeBeskedTel)
    expect(region.textContent).toContain(KOPSTEG.samtyckeBeskedDator)
    expect(KOPSTEG.samtyckeBeskedTel).toBe('Kryssa i rutan ovanför först. Sedan öppnar vi kassan.')
    expect(KOPSTEG.samtyckeBeskedDator).toBe('Kryssa i rutan till vänster först. Sedan öppnar vi kassan.')
    expect(screen.queryByText(KOPSTEG.samtyckeSparr)).toBeNull()
    // Ordningen i foten: rutan, beskedet, knappen.
    const fot = container.querySelector('.kop-fot')!
    const ordning = [...fot.querySelectorAll('.kop-samtycke, .kop-besked, .kop-knapp')].map((el) => el.className.split(' ')[0])
    expect(ordning).toEqual(['kop-samtycke', 'kop-besked', 'kop-knapp'])
    expect(fot.classList.contains('kop-pamind')).toBe(true)
    expect(container.querySelector('.kop-samtycke')?.getAttribute('data-ryck')).toBe('1')
    // Rutan kryssas aldrig av trycket, och fokus står på den.
    const ruta = screen.getByRole('checkbox') as HTMLInputElement
    expect(ruta.checked).toBe(false)
    expect(document.activeElement).toBe(ruta)
  })

  it('varje tryck mäts med gången, och ryck-animationen växlar så att den spelas igen', () => {
    const { container } = render(<ValjSparClient initialTrack="allt" plats="matning" />)
    const knapp = screen.getByRole('button', { name: KOPSTEG.primar() })
    fireEvent.click(knapp)
    fireEvent.click(knapp)
    const tryck = capture.mock.calls.filter(([e]) => e === 'kop_utan_samtycke')
    expect(tryck.map(([, p]) => p)).toEqual([
      { plan: 'all_month', plats: 'matning', gang: 1, kampanj: null },
      { plan: 'all_month', plats: 'matning', gang: 2, kampanj: null },
    ])
    expect(container.querySelector('.kop-samtycke')?.getAttribute('data-ryck')).toBe('0')
  })

  it('krysset tar bort beskedet, hjälpraden kommer tillbaka, och consent_checked säger att beskedet kom först', () => {
    const { container } = render(<ValjSparClient initialTrack="allt" plats="matning" />)
    fireEvent.click(screen.getByRole('button', { name: KOPSTEG.primar() }))
    fireEvent.click(screen.getByRole('checkbox'))
    expect(container.querySelector('.kop-besked')).toBeNull()
    expect(container.querySelector('.kop-fot')?.classList.contains('kop-pamind')).toBe(false)
    expect(screen.getByText(KOPSTEG.fotnot)).toBeTruthy()
    const samtycke = capture.mock.calls.find(([e]) => e === 'consent_checked')![1] as Record<string, unknown>
    expect(samtycke.plan).toBe('all_month')
    expect(samtycke.efter_besked).toBe(true)
    expect(typeof samtycke.ms_efter_besked).toBe('number')
  })

  it('kryss utan besked: consent_checked som förut, utan de nya fälten', () => {
    render(<ValjSparClient initialTrack="allt" plats="matning" />)
    fireEvent.click(screen.getByRole('checkbox'))
    expect(capture.mock.calls.find(([e]) => e === 'consent_checked')![1]).toEqual({ plan: 'all_month' })
  })

  it('samtyckets lydelse och kroppen till kassan är orörda', async () => {
    const href = vi.spyOn(window, 'location', 'get')
    href.mockReturnValue({ href: '' } as Location)
    render(<ValjSparClient initialTrack="allt" plats="matning" />)
    fireEvent.click(screen.getByRole('button', { name: KOPSTEG.primar() }))
    expect(screen.getByText(samtyckeVidKop('all_month', new Date(), null))).toBeTruthy()
    expect(KOPSTEG.primar()).toBe('Till betalning, 149 kr')
    await new Promise((r) => setTimeout(r, 10))
    expect(fetchMock).not.toHaveBeenCalled()
    fireEvent.click(screen.getByRole('checkbox'))
    fireEvent.click(screen.getByRole('button', { name: KOPSTEG.primar() }))
    await waitFor(() => expect(fetchMock.mock.calls.some(([u]) => String(u).includes('create-plan-session'))).toBe(true))
    const anrop = fetchMock.mock.calls.find(([u]) => String(u).includes('create-plan-session'))!
    expect(JSON.parse((anrop[1] as RequestInit).body as string)).toEqual({ plan: 'all_month', source: 'betalvagg:matning', consent: true, kampanj: null })
    href.mockRestore()
  })
})
