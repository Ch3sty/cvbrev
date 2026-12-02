/**
 * Frågan "Vad vill du börja med?" ställs högst en gång
 * (docs/qa/qa-slutflode-2026-09-24.md, iakttagelse 2). Sedan släpp 3
 * (2026-12-02) landar ett nytt konto utan paket direkt på frågan, utan
 * priser, och den som hoppade över den i registreringen på hemskärmen.
 * ?hoppat=1 fungerar som förut för gamla länkar: Börja gratis går då
 * direkt till hemskärmen utan gratisfrågan.
 */

import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { landningsgren, FRAGA_PARAM, INTENTS, type SignupCookie } from '@/components/registrering/intent'
import { KOPSTEG, SPARVAL } from '@/components/pricing/paket-copy'
import { SPARVAL_GRATIS } from '@/lib/onboarding/program'

const push = vi.fn()
vi.mock('next/navigation', () => ({ useRouter: () => ({ push, replace: vi.fn() }), usePathname: () => '/dashboard/valj-spar' }))
vi.mock('@/lib/analytics/events', () => ({ capture: vi.fn(), identifyUser: vi.fn() }))

import ValjSparClient, { gratisvalMal, kopSource } from '../ValjSparClient'
import { capture } from '@/lib/analytics/events'

// FlowShell mäter sin fot med ResizeObserver, som jsdom saknar.
globalThis.ResizeObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
} as unknown as typeof ResizeObserver

const SPARVAL_PATH = '/dashboard/valj-spar'
const bas: SignupCookie = { intent: null, entry: 'header', skipped: false, smakprov: null, paket: null, redirect: null }

describe('landningen efter kontot (släpp 3: inget köpsteg utan köp)', () => {
  it('hoppade över: hemskärmen, varken frågan igen eller köpsteget', () => {
    expect(landningsgren({ ...bas, skipped: true }, SPARVAL_PATH)).toEqual({ via: 'hem', destination: '/dashboard' })
  })

  it('utan cookie eller utan att hoppa: frågan utan priser', () => {
    expect(landningsgren(null, SPARVAL_PATH)).toEqual({ via: 'fraga', destination: `${SPARVAL_PATH}?${FRAGA_PARAM}=1` })
    expect(landningsgren(bas, SPARVAL_PATH)).toEqual({ via: 'fraga', destination: `${SPARVAL_PATH}?${FRAGA_PARAM}=1` })
  })

  it('bara den som bett om köp (?paket=) får köpsteget', () => {
    expect(landningsgren({ ...bas, paket: 'all_month' }, SPARVAL_PATH).via).toBe('paket')
    expect(landningsgren({ ...bas, paket: 'all_month', skipped: true }, SPARVAL_PATH).via).toBe('paket')
  })
})

describe('frågan som första skärm för ett nytt konto (startMedFraga)', () => {
  const fetchMock = vi.fn(async () => new Response(JSON.stringify({ ok: true }), { status: 200 }))
  beforeEach(() => {
    push.mockClear()
    fetchMock.mockClear()
    vi.stubGlobal('fetch', fetchMock)
    vi.mocked(capture).mockClear()
  })

  it('visar frågan direkt: inga priser, inget köpsteg, ingen väg tillbaka till köpsteget', () => {
    render(<ValjSparClient initialTrack={null} startMedFraga />)
    expect(screen.getByText(SPARVAL_GRATIS.fraga)).toBeTruthy()
    expect(document.body.textContent).not.toMatch(/\d+\s*kr\b/)
    expect(screen.queryByRole('button', { name: KOPSTEG.primar() })).toBeNull()
    expect(screen.queryByRole('button', { name: /Föregående|Tillbaka/ })).toBeNull()
    // Inget pris har visats, så köpstegets händelser skjuts inte.
    const namn = vi.mocked(capture).mock.calls.map((c) => c[0])
    expect(namn).not.toContain('purchase_step_viewed')
    expect(namn).not.toContain('pricing_viewed')
  })

  it('CV leder till CV-verktyget och testerna till testerna, spåret sparas som förut', async () => {
    for (const [kort, mal, spar] of [
      [SPARVAL_GRATIS.kort.cv.titel, INTENTS.cv.landning, 'cv'],
      [SPARVAL_GRATIS.kort.tester.titel, INTENTS.tester.landning, 'tester'],
      [SPARVAL_GRATIS.kort.ingen.titel, '/dashboard', null],
    ] as const) {
      push.mockClear()
      fetchMock.mockClear()
      const v = render(<ValjSparClient initialTrack={null} startMedFraga />)
      fireEvent.click(screen.getByText(kort))
      fireEvent.click(screen.getByRole('button', { name: spar ? SPARVAL_GRATIS.primarVerktyg : SPARVAL_GRATIS.primar }))
      await waitFor(() => expect(push).toHaveBeenCalledWith(mal))
      const kropp = JSON.parse((fetchMock.mock.calls[0] as unknown as [string, RequestInit])[1].body as string)
      expect(kropp).toEqual({ track: spar })
      v.unmount()
    }
  })

  it('gratisvalMal', () => {
    expect(gratisvalMal('cv')).toBe('/dashboard/skapa-cv?fran=registrering')
    expect(gratisvalMal('tester')).toBe('/dashboard/tester')
    expect(gratisvalMal('ingen')).toBe('/dashboard')
  })
})

describe('Börja gratis i köpsteget', () => {
  const fetchMock = vi.fn(async () => new Response(JSON.stringify({ ok: true }), { status: 200 }))
  beforeEach(() => {
    push.mockClear()
    fetchMock.mockClear()
    vi.stubGlobal('fetch', fetchMock)
  })

  it('efter Hoppa över: direkt till hemskärmen, ingen fråga till', async () => {
    render(<ValjSparClient initialTrack={null} utanGratisfraga />)
    fireEvent.click(screen.getByRole('button', { name: SPARVAL.sekundar }))
    await waitFor(() => expect(push).toHaveBeenCalledWith('/dashboard'))
    expect(screen.queryByText(SPARVAL_GRATIS.fraga)).toBeNull()
    const kropp = JSON.parse((fetchMock.mock.calls[0] as unknown as [string, RequestInit])[1].body as string)
    expect(kropp).toEqual({ track: null })
  })

  it('utan Hoppa över ställs frågan en gång, som förut', () => {
    render(<ValjSparClient initialTrack={null} />)
    fireEvent.click(screen.getByRole('button', { name: SPARVAL.sekundar }))
    expect(screen.getByText(SPARVAL_GRATIS.fraga)).toBeTruthy()
    expect(push).not.toHaveBeenCalled()
  })

  it('med ett sparat spår går Börja gratis direkt till hemskärmen', async () => {
    render(<ValjSparClient initialTrack="cv" />)
    fireEvent.click(screen.getByRole('button', { name: SPARVAL.sekundar }))
    await waitFor(() => expect(push).toHaveBeenCalledWith('/dashboard'))
  })
})

// Spec-rummen våg 5: bara Jobbcoach Premium säljs. Köpsteget visas direkt,
// utan spårval och utan längdval.
describe('köpsteget', () => {
  const fetchMock = vi.fn()
  beforeEach(() => {
    push.mockClear()
    fetchMock.mockReset()
    vi.stubGlobal('fetch', fetchMock)
  })

  const svar = (status: number, body: unknown) =>
    new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } })

  it('visar Premium direkt: fulla namnet i rubriken, prisraden i kort form', () => {
    render(<ValjSparClient initialTrack={null} />)
    expect(screen.getByRole('heading', { name: 'Jobbcoach Premium' })).toBeTruthy()
    // Väggen i ordinarie läge (släpp 2): beloppet stort, perioden och
    // pillen bredvid, som på lapparna, med mellanrum i textinnehållet.
    expect(screen.getByText('149 kr')).toBeTruthy()
    expect(screen.getByText('i månaden')).toBeTruthy()
    expect(screen.getByText('Säg upp när du vill')).toBeTruthy()
    const pris = document.querySelector('.kop-v2 .kop-pris')
    expect(pris?.textContent).toBe('149 kr i månaden Säg upp när du vill')
    // De fyra delarna: plattorna och remsan med namnen (remsan visas under 440 px).
    expect(document.querySelectorAll('.kop-delar li')).toHaveLength(4)
    expect(document.querySelectorAll('.kop-remsa-tel .ob-remsa > span')).toHaveLength(4)
    expect(screen.getByText('Rekryteringstester, CV, personliga brev och Jobbsöket')).toBeTruthy()
    expect(screen.queryByRole('radiogroup')).toBeNull()
    expect(screen.getByRole('button', { name: KOPSTEG.primar() })).toBeTruthy()
  })

  it('knappen är spärrad tills rutan är kryssad, och raden under säger varför', () => {
    render(<ValjSparClient initialTrack={null} />)
    const knapp = screen.getByRole('button', { name: KOPSTEG.primar() }) as HTMLButtonElement
    // Släpp 1: full färg, spärrad med aria-disabled, aldrig med disabled.
    expect(knapp.disabled).toBe(false)
    expect(knapp.getAttribute('aria-disabled')).toBe('true')
    expect(screen.getByText('Kryssa i rutan för att fortsätta.')).toBeTruthy()
    fireEvent.click(screen.getByRole('checkbox'))
    expect(knapp.getAttribute('aria-disabled')).toBeNull()
    expect(screen.getByText(KOPSTEG.fotnot)).toBeTruthy()
  })

  // Släpp 1 (beslut-ordinarie-premium-v2): ett tryck utan kryss kryssar
  // aldrig rutan och öppnar aldrig kassan. Det flyttar fokus till rutan och
  // sätter påminnelseläget på foten. Samma i ordinarie läge och kampanjläge.
  for (const kampanjLage of [false, true]) {
    const kampanj = kampanjLage
      ? {
          nyckel: 'black-week-2026' as const,
          namn: 'Black Week',
          etikett: 'BLACK WEEK',
          pris: 99,
          rabattKr: 50,
          giltigTill: 'till och med söndag 29 november 23.59',
          tema: 'svart' as const,
          slutMs: Date.parse('2026-11-30T00:00:00+01:00'),
          copy: { bannerText: '', bannerLank: '', kortRubrik: '', kortKnapp: '', kortStang: '', prisKnapp: '', prisFotnot: '' },
        }
      : null
    const namn = kampanjLage ? 'Till betalning, 99 kr' : KOPSTEG.primar()

    it(`${kampanjLage ? 'kampanjläge' : 'ordinarie läge'}: tryck och Enter utan kryss ger fokus på rutan, inget samtycke, ingen kassa`, async () => {
      fetchMock.mockImplementation(async (url: string) =>
        url.includes('onboarding') ? svar(200, { ok: true }) : svar(200, { url: 'https://checkout.stripe.com/x' })
      )
      const { container } = render(<ValjSparClient initialTrack="allt" plats="provlage" kampanj={kampanj} />)
      const knapp = screen.getByRole('button', { name: namn })
      const ruta = screen.getByRole('checkbox') as HTMLInputElement
      fireEvent.click(knapp)
      expect(ruta.checked).toBe(false)
      expect(document.activeElement).toBe(ruta)
      expect(container.querySelector('.kop-fot')?.classList.contains('kop-pamind')).toBe(true)
      expect(screen.getByText(KOPSTEG.samtyckeSparr).getAttribute('aria-live')).toBe('polite')
      // Enter på knappen: webbläsaren gör det till ett klick på en button.
      knapp.focus()
      fireEvent.keyDown(knapp, { key: 'Enter' })
      fireEvent.click(knapp)
      expect(ruta.checked).toBe(false)
      expect(document.activeElement).toBe(ruta)
      await new Promise((r) => setTimeout(r, 20))
      expect(fetchMock).not.toHaveBeenCalled()
    })

    it(`${kampanjLage ? 'kampanjläge' : 'ordinarie läge'}: med kryss går köpet som förut`, async () => {
      fetchMock.mockImplementation(async (url: string) =>
        url.includes('onboarding') ? svar(200, { ok: true }) : svar(200, { url: 'https://checkout.stripe.com/x' })
      )
      const href = vi.spyOn(window, 'location', 'get')
      href.mockReturnValue({ href: '' } as Location)
      const { container } = render(<ValjSparClient initialTrack="allt" plats="provlage" kampanj={kampanj} />)
      fireEvent.click(screen.getByRole('button', { name: namn }))
      fireEvent.click(screen.getByRole('checkbox'))
      expect(container.querySelector('.kop-fot')?.classList.contains('kop-pamind')).toBe(false)
      fireEvent.click(screen.getByRole('button', { name: namn }))
      await waitFor(() => expect(fetchMock.mock.calls.some(([u]) => String(u).includes('create-plan-session'))).toBe(true))
      const anrop = fetchMock.mock.calls.find(([u]) => String(u).includes('create-plan-session'))!
      const kropp = JSON.parse((anrop[1] as RequestInit).body as string)
      expect(kropp).toEqual({ plan: 'all_month', source: 'betalvagg:provlage', consent: true, kampanj: kampanjLage ? 'black-week-2026' : null })
      href.mockRestore()
    })
  }

  it('sidan före köpet följer med till kassan när den klarar prövningen, aldrig annars', async () => {
    fetchMock.mockImplementation(async (url: string) =>
      url.includes('onboarding') ? svar(200, { ok: true }) : svar(200, { url: 'https://checkout.stripe.com/x' })
    )
    const href = vi.spyOn(window, 'location', 'get')
    href.mockReturnValue({ href: '' } as Location)
    for (const [sparad, vantad] of [
      ['/dashboard/tester/ovningsprov/logik', '/dashboard/tester/ovningsprov/logik'],
      ['https://ond.example/dashboard', undefined],
    ] as const) {
      fetchMock.mockClear()
      window.sessionStorage.setItem('jc_sida_fore_kop', sparad)
      const v = render(<ValjSparClient initialTrack="allt" plats="provlage" />)
      fireEvent.click(screen.getByRole('checkbox'))
      fireEvent.click(screen.getByRole('button', { name: KOPSTEG.primar() }))
      await waitFor(() => expect(fetchMock.mock.calls.some(([u]) => String(u).includes('create-plan-session'))).toBe(true))
      const anrop = fetchMock.mock.calls.find(([u]) => String(u).includes('create-plan-session'))!
      expect(JSON.parse((anrop[1] as RequestInit).body as string).fran).toBe(vantad)
      v.unmount()
    }
    window.sessionStorage.removeItem('jc_sida_fore_kop')
    href.mockRestore()
  })

  it('under en kampanj: kampanjens pris, nedräkningen och samma kropp till kassan som förut', async () => {
    const bw = {
      nyckel: 'black-week-2026' as const,
      namn: 'Black Week',
      etikett: 'BLACK WEEK',
      pris: 99,
      rabattKr: 50,
      giltigTill: 'till och med söndag 29 november 23.59',
      tema: 'svart' as const,
      slutMs: Date.parse('2026-11-30T00:00:00+01:00'),
      copy: {
        bannerText: '',
        bannerLank: '',
        kortRubrik: '',
        kortKnapp: '',
        kortStang: '',
        prisKnapp: '',
        prisFotnot: '',
      },
    }
    fetchMock.mockImplementation(async (url: string) =>
      url.includes('onboarding') ? svar(200, { ok: true }) : svar(200, { url: 'https://checkout.stripe.com/x' })
    )
    const href = vi.spyOn(window, 'location', 'get')
    href.mockReturnValue({ href: '' } as Location)
    const { container } = render(<ValjSparClient initialTrack="allt" plats="kampanjmejl" kampanj={bw} />)
    expect(screen.getByText('99 kr')).toBeTruthy()
    expect(screen.getByText('Du sparar 50 kr')).toBeTruthy()
    expect(screen.getByText(KOPSTEG.prisradKampanjUtanBelopp())).toBeTruthy()
    expect(container.querySelector('[data-kn]')?.getAttribute('data-kn')).toBe(String(bw.slutMs))
    expect(screen.getByText('Gäller till och med söndag 29 november 23.59')).toBeTruthy()
    fireEvent.click(screen.getByRole('checkbox'))
    fireEvent.click(screen.getByRole('button', { name: 'Till betalning, 99 kr' }))
    await waitFor(() => expect(fetchMock.mock.calls.some(([u]) => String(u).includes('create-plan-session'))).toBe(true))
    const anrop = fetchMock.mock.calls.find(([u]) => String(u).includes('create-plan-session'))!
    const kropp = JSON.parse((anrop[1] as RequestInit).body as string)
    expect(kropp).toEqual({ plan: 'all_month', source: 'betalvagg:kampanjmejl', consent: true, kampanj: 'black-week-2026' })
    href.mockRestore()
  })

  it('gratisvägen står i foten för den som inte bett om köp, och under korten för den som kom från en betalvägg', () => {
    // Regression 2026-11-23: ett nytt konto landar här utan plats, och i
    // telefon låg länken en och en halv skärm ned.
    const utan = render(<ValjSparClient initialTrack="allt" />)
    const iFot = utan.container.querySelectorAll('.kop-fot .kop-gratis button')
    expect(iFot).toHaveLength(1)
    expect(utan.container.querySelectorAll('.kop-gratis button')).toHaveLength(1)
    utan.unmount()

    const med = render(<ValjSparClient initialTrack="allt" plats="matning" />)
    expect(med.container.querySelectorAll('.kop-fot .kop-gratis button')).toHaveLength(0)
    expect(med.container.querySelectorAll('.kop-golv .kop-gratis button')).toHaveLength(1)
    med.unmount()
  })

  it('skickar platsen som source till kassan', async () => {
    fetchMock.mockImplementation(async (url: string) =>
      url.includes('onboarding') ? svar(200, { ok: true }) : svar(200, { url: 'https://checkout.stripe.com/x' })
    )
    const href = vi.spyOn(window, 'location', 'get')
    href.mockReturnValue({ href: '' } as Location)
    render(<ValjSparClient initialTrack="allt" plats="matning" />)
    fireEvent.click(screen.getByRole('checkbox'))
    fireEvent.click(screen.getByRole('button', { name: KOPSTEG.primar() }))
    await waitFor(() => expect(fetchMock).toHaveBeenCalled())
    const anrop = fetchMock.mock.calls.find(([u]) => String(u).includes('create-plan-session'))!
    const kropp = JSON.parse((anrop[1] as RequestInit).body as string)
    expect(kropp).toEqual({ plan: 'all_month', source: 'betalvagg:matning', consent: true, kampanj: null })
    href.mockRestore()
  })

  it('400 med saljs: false visas som fel, aldrig som klart', async () => {
    fetchMock.mockImplementation(async (url: string) =>
      url.includes('onboarding')
        ? svar(200, { ok: true })
        : svar(400, { error: 'Jobbcoach Premium är det vi säljer i dag.', saljs: false, plan: 'all_month' })
    )
    render(<ValjSparClient initialTrack="allt" />)
    fireEvent.click(screen.getByRole('checkbox'))
    fireEvent.click(screen.getByRole('button', { name: KOPSTEG.primar() }))
    await waitFor(() => expect(screen.getByText(KOPSTEG.saljsInte)).toBeTruthy())
  })
})

describe('kopSource', () => {
  it('prissidan, registreringen och prenumerationen står för sig, resten är en betalvägg', () => {
    expect(kopSource('priser')).toBe('priser')
    expect(kopSource('registrering')).toBe('registrering')
    expect(kopSource('prenumeration')).toBe('prenumeration')
    expect(kopSource('matning')).toBe('betalvagg:matning')
    expect(kopSource(null)).toBe('onboarding_paket')
  })
})
