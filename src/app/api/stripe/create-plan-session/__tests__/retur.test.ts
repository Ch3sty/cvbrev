import { describe, it, expect, beforeEach, vi } from 'vitest'

// Testerna gäller ordinarie kassa. Utan fast klocka går de sönder under en
// pågående kampanj (kampanjForKop läser profilen, som mockarna saknar).
process.env.KAMPANJ_NU = '2026-11-13T12:00:00+01:00'
import { samtyckeVidKop } from '@/components/pricing/paket-copy'

const ANVANDARE = { id: 'user-1', email: 'kund@example.com', user_metadata: {} }

const sessionsSkapa = vi.fn()
const kundSkapa = vi.fn()
const kundHamta = vi.fn()

vi.mock('next/headers', () => ({
  cookies: async () => ({ get: () => undefined, getAll: () => [], set: () => {} }),
}))

vi.mock('@/lib/stripe/server', () => ({
  stripe: {
    checkout: { sessions: { create: (...a: unknown[]) => sessionsSkapa(...a) } },
    customers: {
      create: (...a: unknown[]) => kundSkapa(...a),
      retrieve: (...a: unknown[]) => kundHamta(...a),
    },
  },
}))

// Profilen har redan en Stripe-kund, så rutten hoppar över kundskapandet.
vi.mock('@/lib/supabase/server', () => ({
  createServerClient: () => ({
    auth: { getUser: async () => ({ data: { user: ANVANDARE }, error: null }) },
    from: () => ({
      select: () => ({
        eq: () => ({
          single: async () => ({
            data: { stripe_customer_id: 'cus_1', email: ANVANDARE.email },
          }),
        }),
      }),
      update: () => ({ eq: async () => ({ error: null }) }),
    }),
  }),
}))

// Ingen levande prenumeration: spärren mot dubbletter ska aldrig vara det
// som fäller ett test om samtycket.
vi.mock('@/lib/stripe/guard-existing-subscription', () => ({
  findLiveSubscription: async () => null,
  alreadySubscribedResponse: () => ({ error: 'finns redan' }),
  blocksAsDuplicate: () => false,
}))

vi.mock('@/lib/stripe/planPrices', () => ({
  getStripePriceId: (plan: string) => `price_${plan}`,
}))

import { POST } from '../route'

const anrop = (body: unknown) =>
  POST({ json: async () => body } as unknown as Parameters<typeof POST>[0])

beforeEach(() => {
  vi.clearAllMocks()
  kundHamta.mockResolvedValue({ id: 'cus_1' })
  sessionsSkapa.mockResolvedValue({ id: 'cs_1', url: 'https://checkout.stripe.com/c/pay/cs_1' })
})

/** Köpreturen ur mallflödet (affärsgranskningen B2). */
describe('create-plan-session, köpet tillbaka till filen', () => {
  it('skickar tillbaka till galleriet med ladda=1 och avbryter till galleriet', async () => {
    const retur = '/dashboard/cv-mallar?cv=abc&mall=kalksten&format=pdf'
    const res = await anrop({ plan: 'all_month', source: 'betalvagg:mall:kalksten', consent: true, retur })
    expect(res.status).toBe(200)
    const arg = sessionsSkapa.mock.calls[0][0]
    expect(arg.success_url).toMatch(/\/dashboard\/cv-mallar\?cv=abc&mall=kalksten&format=pdf&ladda=1&premium_activated=true$/)
    expect(arg.cancel_url).toMatch(/\/dashboard\/cv-mallar\?cv=abc&mall=kalksten&format=pdf$/)
    expect(arg.metadata.source).toBe('betalvagg:mall:kalksten')
  })

  it('godtar brevrummets Mallar och Brevet och skickar tillbaka med ladda=1', async () => {
    for (const retur of [
      '/dashboard/mina-brev/mallar?brev=0f8fad5b-d9cb-469f-a165-70867728950e&mall=koppar&format=pdf',
      '/dashboard/mina-brev/0f8fad5b-d9cb-469f-a165-70867728950e?format=docx',
    ]) {
      sessionsSkapa.mockClear()
      await anrop({ plan: 'all_month', source: 'betalvagg:nedladdning', consent: true, retur })
      const arg = sessionsSkapa.mock.calls[0][0]
      expect(arg.success_url, retur).toMatch(new RegExp(`${retur.replace(/[?]/g, '\\?')}&ladda=1&premium_activated=true$`))
      expect(arg.cancel_url, retur).toMatch(new RegExp(`${retur.replace(/[?]/g, '\\?')}$`))
    }
  })

  it('ignorerar en retur som inte är galleriet eller brevrummet', async () => {
    for (const retur of [
      'https://ond.example/x',
      '/dashboard/profil?x=1',
      '//ond.example',
      '/dashboard/cv-mallar?x=<s>',
      '/dashboard/mina-brev?x=1',
      '/dashboard/mina-brev/inte-ett-id?x=1',
      '/dashboard/mina-brev/mallar/../../profil?x=1',
    ]) {
      sessionsSkapa.mockClear()
      await anrop({ plan: 'all_month', source: 'test', consent: true, retur })
      const arg = sessionsSkapa.mock.calls[0][0]
      expect(arg.success_url, retur).not.toContain('cv-mallar')
      expect(arg.cancel_url, retur).toMatch(/\/priser$/)
    }
  })
})

/** Tacksidan följer köpets källa (beslutet 2026-11-23, K1). */
describe('create-plan-session, kalla och fran på den vanliga returen', () => {
  it('lägger till kalla och fran när de klarar prövningen', async () => {
    const res = await anrop({
      plan: 'all_month',
      source: 'betalvagg:provlage',
      consent: true,
      fran: '/dashboard/tester/pass?typ=nivakoll&kind=deduktiv',
    })
    expect(res.status).toBe(200)
    const arg = sessionsSkapa.mock.calls[0][0]
    expect(arg.success_url.endsWith(
      '/dashboard/vecka/start?premium_activated=true&plan=all_month&kalla=provlage&fran=%2Fdashboard%2Ftester%2Fpass%3Ftyp%3Dnivakoll%26kind%3Ddeduktiv',
    )).toBe(true)
    expect(arg.cancel_url.endsWith('/priser')).toBe(true)
    expect(arg.metadata.source).toBe('betalvagg:provlage')
    // Mallen följer inte med i kalla.
    sessionsSkapa.mockClear()
    await anrop({ plan: 'all_month', source: 'betalvagg:mall:kalksten', consent: true })
    expect(sessionsSkapa.mock.calls[0][0].success_url).toMatch(/&kalla=mall$/)
  })

  it('utan fran, eller med en fran som inte klarar prövningen, blir adressen som förut', async () => {
    for (const fran of [undefined, 'https://ond.example', '//ond.example', '/\\ond.example', '/dashboard//ond', '%2F%2Fond.example', '/dashboard/valj-spar', 42, { x: 1 }]) {
      sessionsSkapa.mockClear()
      const res = await anrop({ plan: 'all_month', source: 'onboarding_paket', consent: true, ...(fran === undefined ? {} : { fran }) })
      expect(res.status, String(fran)).toBe(200)
      const arg = sessionsSkapa.mock.calls[0][0]
      expect(arg.success_url.endsWith('/dashboard/vecka/start?premium_activated=true&plan=all_month&kalla=onboarding_paket'), String(fran)).toBe(true)
      expect(arg.success_url, String(fran)).not.toContain('ond')
    }
    // Utan source och utan fran (en gammal klient): exakt dagens adress.
    sessionsSkapa.mockClear()
    await anrop({ plan: 'all_month', consent: true })
    expect(sessionsSkapa.mock.calls[0][0].success_url.endsWith('/dashboard/vecka/start?premium_activated=true&plan=all_month')).toBe(true)
  })

  it('retur-grenen rörs inte av fran', async () => {
    const retur = '/dashboard/cv-mallar?cv=abc&mall=kalksten&format=pdf'
    await anrop({ plan: 'all_month', source: 'betalvagg:mall:kalksten', consent: true, retur, fran: '/dashboard/cv-mallar' })
    const arg = sessionsSkapa.mock.calls[0][0]
    expect(arg.success_url.endsWith('/dashboard/cv-mallar?cv=abc&mall=kalksten&format=pdf&ladda=1&premium_activated=true')).toBe(true)
  })
})
