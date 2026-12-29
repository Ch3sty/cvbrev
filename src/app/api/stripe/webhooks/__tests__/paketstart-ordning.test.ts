// Cyber Monday 2026-11-30: köpet 10.37 fick subscription_status active,
// tier premium och scope allt, men aldrig paket_started_at. Stripe skickade
// invoice.payment_succeeded en sekund före customer.subscription.updated,
// och när fakturagrenen hämtade prenumerationen stod den kvar som
// incomplete. Köpet 19.00 fick händelserna i omvänd ordning och datumet.
// Stripe, Supabase, mejl och PostHog är dubbler: inget lämnar testet.
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { medBetaldForstaFaktura } from '@/lib/stripe/invoiceFields'

const h = vi.hoisted(() => ({
  event: null as any,
  subStatus: 'incomplete' as string,
  subExtra: {} as Record<string, unknown>,
  profil: null as any,
  onPaketStarted: vi.fn(async () => {}),
  onPaymentReceipt: vi.fn(async () => {}),
}))

vi.mock('next/headers', () => ({ headers: async () => new Map([['stripe-signature', 'sig']]) }))
vi.mock('@/lib/stripe/server', () => ({
  stripe: {
    webhooks: { constructEvent: () => h.event },
    subscriptions: {
      retrieve: async (id: string) => ({
        id,
        object: 'subscription',
        status: h.subStatus,
        created: 1764495457,
        cancel_at_period_end: false,
        cancel_at: null,
        metadata: { planKey: 'all_month', scope: 'allt', kampanj: 'cyber-monday-2026' },
        items: { data: [{ price: { id: 'price_all_month' }, current_period_end: 1767087457 }] },
        ...h.subExtra,
      }),
    },
  },
}))
vi.mock('@/lib/supabase/admin', () => ({
  getSupabaseAdmin: () => {
    const kedja = (rad: any) => {
      let uppdatering: any = null
      const b: any = {
        select: () => b,
        update: (p: any) => ((uppdatering = p), b),
        eq: () => {
          if (uppdatering) {
            Object.assign(rad, uppdatering)
            return Promise.resolve({ data: null, error: null })
          }
          return b
        },
        is: () => Promise.resolve({ data: null, error: null }),
        single: async () => ({ data: rad, error: null }),
        maybeSingle: async () => ({ data: rad, error: null }),
      }
      return b
    }
    return { from: () => kedja(h.profil) }
  },
}))
vi.mock('@/lib/email/lifecycle/hooks', () => ({
  onPaymentFailed: vi.fn(),
  onSubscriptionDeleted: vi.fn(),
  onPaketStarted: h.onPaketStarted,
  onPaketEnded: vi.fn(),
  onPaymentReceipt: h.onPaymentReceipt,
}))
vi.mock('@/lib/analytics/server', () => ({ captureServer: vi.fn() }))
vi.mock('@/lib/stripe/planPrices', () => ({ priceIdToPlanKey: () => 'all_month' }))

import { POST } from '../route'

function fakturan(over: Record<string, unknown> = {}) {
  return {
    id: 'evt_faktura',
    type: 'invoice.payment_succeeded',
    data: {
      object: {
        object: 'invoice',
        id: 'in_1',
        customer: 'cus_1',
        status: 'paid',
        billing_reason: 'subscription_create',
        amount_paid: 4900,
        created: 1764495457,
        parent: { subscription_details: { subscription: 'sub_1' } },
        lines: { data: [{ period: { start: 1764495457, end: 1767087457 } }] },
        ...over,
      },
    },
  }
}

async function skicka() {
  process.env.STRIPE_WEBHOOK_SECRET = 'whsec_test'
  return POST(new Request('http://localhost/api/stripe/webhooks', { method: 'POST', body: '{}' }))
}

beforeEach(() => {
  h.profil = { id: 'u-kop', premium_source: null, paket_started_at: null }
  h.subExtra = {}
  h.onPaketStarted.mockClear()
  h.onPaymentReceipt.mockClear()
})

describe('medBetaldForstaFaktura', () => {
  it('incomplete med betald första faktura räknas som active', () => {
    const sub = { id: 'sub_1', status: 'incomplete' }
    expect(medBetaldForstaFaktura(sub, { status: 'paid', billing_reason: 'subscription_create' }).status).toBe('active')
    expect(sub.status).toBe('incomplete')
  })
  it('lämnar allt annat orört', () => {
    const paid = { status: 'paid', billing_reason: 'subscription_create' }
    expect(medBetaldForstaFaktura({ status: 'past_due' }, paid).status).toBe('past_due')
    expect(medBetaldForstaFaktura({ status: 'active' }, paid).status).toBe('active')
    expect(medBetaldForstaFaktura({ status: 'incomplete' }, { status: 'open', billing_reason: 'subscription_create' }).status).toBe('incomplete')
    expect(medBetaldForstaFaktura({ status: 'incomplete' }, { status: 'paid', billing_reason: 'subscription_cycle' }).status).toBe('incomplete')
    expect(medBetaldForstaFaktura({ status: 'incomplete' }, null).status).toBe('incomplete')
  })
})

describe('webhooken när fakturan kommer före subscription.updated', () => {
  it('skriver paket_started_at, scope och premium fast prenumerationen ännu står som incomplete', async () => {
    h.subStatus = 'incomplete'
    h.event = fakturan()
    const svar = await skicka()
    expect(svar.status).toBe(200)
    expect(h.profil.paket_started_at).toBeTruthy()
    expect(h.profil.premium_scope).toBe('allt')
    expect(h.profil.subscription_tier).toBe('premium')
    expect(h.profil.subscription_status).toBe('active')
    expect(h.onPaketStarted).toHaveBeenCalledWith(expect.anything(), 'u-kop')
    expect(h.onPaymentReceipt).toHaveBeenCalledTimes(1)
  })

  it('den omvända ordningen (prenumerationen redan active) ger samma resultat', async () => {
    h.subStatus = 'active'
    h.event = fakturan()
    await skicka()
    expect(h.profil.paket_started_at).toBeTruthy()
    expect(h.profil.premium_scope).toBe('allt')
  })

  it('en obetald första faktura ger ingen paketstart', async () => {
    h.subStatus = 'incomplete'
    h.event = fakturan({ status: 'open' })
    await skicka()
    expect(h.profil.paket_started_at).toBeNull()
    expect(h.profil.premium_scope).toBeNull()
    expect(h.onPaketStarted).not.toHaveBeenCalled()
  })
})

describe('nollfakturan när adminen har gett fler dagar', () => {
  const noll = () => fakturan({ billing_reason: 'subscription_update', amount_paid: 0 })
  beforeEach(() => {
    h.subStatus = 'trialing'
    h.profil.paket_started_at = '2026-12-01T10:00:00.000Z'
  })

  it('börjar inte om paketet och skickar inga startmejl, men Premium är kvar', async () => {
    h.subExtra = { trial_end: 1768000000, metadata: { planKey: 'all_month', scope: 'allt', admin_dagar_till: '1768000000' } }
    h.event = noll()
    expect((await skicka()).status).toBe(200)
    expect(h.profil.paket_started_at).toBe('2026-12-01T10:00:00.000Z')
    expect(h.profil.subscription_tier).toBe('premium')
    expect(h.onPaketStarted).not.toHaveBeenCalled()
  })

  it('ett senare paketbyte räknas som vanligt trots den gamla märkningen', async () => {
    h.subExtra = { trial_end: 1769000000, metadata: { planKey: 'all_month', scope: 'allt', admin_dagar_till: '1768000000' } }
    h.event = noll()
    await skicka()
    expect(h.onPaketStarted).toHaveBeenCalledTimes(1)
  })
})
