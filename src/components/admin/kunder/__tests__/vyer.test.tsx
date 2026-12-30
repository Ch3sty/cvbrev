import { beforeEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { KNAPP_PRIMAR_SMAL } from '@/components/shell/knappar'
import type { Kundkort } from '@/lib/admin/kunder/kundkort.server'
import type { StripeKund } from '@/lib/admin/kunder/stripe.server'
import { STANDARDFILTER, type ListRad } from '@/lib/admin/kunder/urval'
import { kundRad } from '@/lib/admin/kunder/__tests__/rad'

const router = { push: vi.fn(), refresh: vi.fn() }
vi.mock('next/navigation', () => ({ useRouter: () => router }))

import KundVy from '../KundVy'
import Listan from '../Listan'

const NU = Date.parse('2026-12-29T12:00:00Z')
const kort = (rad: Parameters<typeof kundRad>[0] = {}, over: Partial<Kundkort> = {}): Kundkort => ({
  rad: kundRad(rad),
  stripeKund: 'cus_1',
  prov: null,
  tester: [{ typ: 'matris', tid: '2026-12-23T10:00:00Z', ratt: 14, antal: 20 }],
  smakprov: null,
  uppsagningar: [],
  mejl: [],
  atgarder: [],
  brev: [],
  cv: [],
  prisbesok: 2,
  besok: ['2026-12-28T10:00:00Z'],
  inloggningar: 3,
  inloggad: ['2026-12-28T10:00:00Z'],
  anteckningar: [],
  ...over,
})
const kop = { id: 'ch_1', tid: '2026-12-14T10:00:00Z', paketNamn: 'Jobbcoach Premium, en månad', belopp: 14900, aterbetalt: 0, betalsatt: 'Kort', kvitto: 'https://exempel.se/kvitto', tvist: false }
const stripe = (status: string | null, over: Partial<StripeKund> = {}, uppsagd = false): StripeKund => ({
  betalningar: [kop],
  pren: status ? { status, uppsagd, start: '2026-12-14T10:00:00Z', saUpp: null, slut: '2027-01-14T10:00:00Z', periodStart: '2026-12-14T10:00:00Z' } : null,
  obetald: null,
  fel: false,
  ...over,
})
const visa = (k: Kundkort, s: StripeKund | null, laddar = false) => render(<KundVy k={k} stripe={s} laddar={laddar} tillbaka="/admin/anvandare?grupp=betalar" nu={NU} />)
const knapp = (namn: string) => screen.queryAllByRole('button', { name: namn }).length

beforeEach(() => {
  cleanup()
  router.push.mockReset()
  router.refresh.mockReset()
  vi.stubGlobal('matchMedia', () => ({ matches: true, addEventListener() {}, removeEventListener() {} }))
})

describe('användarsidans lägen', () => {
  it.each([
    ['uppsagd', stripe('active', {}, true), 'Slutar om 16 dagar', ['Skicka mejl', 'Användaren ångrar sig', 'Betala tillbaka']],
    ['betalar', stripe('active'), 'Förnyas den 14 januari', ['Skicka mejl', 'Avsluta åt användaren']],
    ['tidigare', stripe('canceled'), 'Har betalat tidigare', ['Skicka mejl']],
    ['misslyckad', stripe('past_due', { obetald: { belopp: 14900, forsok: 2, nasta: '2027-01-02T10:00:00Z', skapad: null } }), 'Kortet nekades', ['Mejla betalningslänk', 'Ge fler dagar']],
    ['gratis', stripe(null, { betalningar: [] }), 'Har aldrig köpt', ['Skicka mejl', 'Ge fler dagar']],
  ])('%s', (_n, s, rubrik, knappar) => {
    const { container } = visa(kort(), s)
    expect(screen.getByRole('heading', { name: rubrik })).toBeTruthy()
    for (const k of knappar) expect(knapp(k), k).toBeGreaterThan(0)
    // Exakt en primär knapp i vyn.
    expect([...container.querySelectorAll('.knapp-primar')]).toHaveLength(1)
    expect(container.textContent).not.toMatch(/[–—]|undefined|NaN|appköp/i)
  })

  it('innan Stripe har svarat finns inga knappar som ändrar något', () => {
    visa(kort(), null, true)
    for (const n of ['Radera konto', 'Skicka mejl', 'Betala tillbaka', 'Avsluta åt användaren']) expect(knapp(n)).toBe(0)
  })

  it('svarar inte Stripe går det att läsa men inte ändra betalningar', () => {
    visa(kort({ status: 'active', periodSlut: '2027-01-14T10:00:00Z' }), { ...stripe(null, { betalningar: [] }), fel: true })
    expect(screen.getByText(/Stripe svarar inte just nu/)).toBeTruthy()
    expect(knapp('Avsluta åt användaren')).toBe(0)
    expect(knapp('Försök igen')).toBe(1)
  })
})

describe('återbetalningen i dialogen', () => {
  it('skickar beloppet, och säger ärligt till när Premium inte avslutades', async () => {
    const anrop: { url: string; body: Record<string, unknown> }[] = []
    vi.stubGlobal('fetch', vi.fn(async (url: string, o: RequestInit) => {
      anrop.push({ url, body: JSON.parse(String(o.body)) })
      return new Response(JSON.stringify({ ok: true, aterbetalt: 14900, vantar: false, avslutat: url.endsWith('/avsluta') ? undefined : false }), { status: 200 })
    }))
    visa(kort(), stripe('active'))
    fireEvent.click(screen.getByRole('button', { name: 'Betala tillbaka' }))
    const ruta = await screen.findByRole('dialog')
    const knappen = [...ruta.querySelectorAll('button')].find((b) => /^Betala tillbaka/.test(b.textContent ?? '')) as HTMLButtonElement
    fireEvent.click(knappen)
    fireEvent.click(knappen)
    await waitFor(() => expect(anrop).toHaveLength(1))
    expect(anrop[0].url).toContain('/aterbetala')
    expect(anrop[0].body).toMatchObject({ kop: 'ch_1', belopp: 14900, redanAterbetalt: 0, avsluta: true })
    await waitFor(() => expect(screen.getByRole('dialog').textContent).toMatch(/avslut/i))
    const fortsatt = within(screen.getByRole('dialog')).getAllByRole('button').find((b) => /avsluta/i.test(b.textContent ?? '')) as HTMLButtonElement
    fireEvent.click(fortsatt)
    await waitFor(() => expect(anrop).toHaveLength(2))
    expect(anrop[1].url).toMatch(/\/avsluta$/)
  })
})

describe('listan', () => {
  const rad = (id: string, namn: string, over = {}): ListRad => ({ ...kundRad({ id, namn, epost: `${id}@exempel.se`, ...over }), veckor: [0, 0, 0, 0, 0, 0, 1, 2], antalTester: 3, senasteTest: null, skal: null })
  const rader = [rad('a', 'Anna Exempel'), rad('b', 'Bo Exempel', { avbojt: true })]
  const lista = (r = rader, filter = STANDARDFILTER) =>
    render(<Listan rader={r} markerbara={r} total={r.length} sida={1} antalSidor={1} filter={filter} kallor={[]} rubrik="Alla konton" nu={NU} />)

  it('raderna länkar till kortet med filtret, och sökfältet har rätt id', () => {
    const { container } = lista(rader, { ...STANDARDFILTER, grupp: 'betalar' })
    expect(container.querySelector('a[href="/admin/anvandare/a?lista=grupp%3Dbetalar"]')).toBeTruthy()
    expect(container.querySelector('#sok')).toBeTruthy()
    expect(container.querySelectorAll('.knapp-primar')).toHaveLength(1)
  })

  it('ett klick på en annan rad visar den i panelen', () => {
    lista()
    fireEvent.click(screen.getByRole('link', { name: /Bo Exempel/ }))
    expect(screen.getByRole('complementary', { name: 'Bo Exempel' })).toBeTruthy()
  })

  it('markerar alla och öppnar mejlet utan den som tackat nej', async () => {
    const { container } = lista()
    fireEvent.click(screen.getByRole('button', { name: /Markera/ }))
    fireEvent.click(screen.getByRole('button', { name: 'Markera alla 2' }))
    expect(screen.getByText('2 markerade')).toBeTruthy()
    expect(container.querySelector('a[href="/api/admin/kunder/export?ids=a,b"]')).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'Mejla två' }))
    const ruta = await screen.findByRole('dialog')
    expect(ruta.textContent).toContain('En användare är borttagen')
    expect(within(ruta).queryByRole('button', { name: 'Ta bort Bo Exempel' })).toBeNull()
  })

  it('tomt läge', () => {
    lista([], { ...STANDARDFILTER, sok: 'zzz' })
    expect(screen.getByText('Ingen användare matchar ”zzz”')).toBeTruthy()
  })
})

it('primärknappens klass är den testerna letar efter', () => expect(KNAPP_PRIMAR_SMAL).toContain('knapp-primar'))
