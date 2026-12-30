import { beforeEach, describe, expect, it, vi } from 'vitest'
import { ADMIN, Databas, KUND, KUND2, NYCKEL, begaran, medId } from '@/lib/admin/kunder/__tests__/attrapp'

const DYGN = 86_400
const nu = () => Math.floor(Date.now() / 1000)
const vakt = vi.fn()
const grant = vi.fn()
let db: Databas
let charge: Record<string, unknown>
let sub: Record<string, unknown> | null
let refunds: Record<string, unknown>[]

const stripe = {
  charges: { retrieve: vi.fn() },
  refunds: { create: vi.fn(), list: vi.fn() },
  subscriptions: { list: vi.fn(), update: vi.fn(), cancel: vi.fn() },
  invoices: { list: vi.fn() },
}
vi.mock('@/lib/stripe/server', () => ({ stripe }))
vi.mock('@/lib/admin/requireSuperAdmin', () => ({ requireSuperAdmin: () => vakt() }))
vi.mock('@/lib/supabase/admin', () => ({ getSupabaseAdmin: () => db }))
vi.mock('@/lib/admin/kunder/cache.server', () => ({ rensaAdminCache: vi.fn() }))
vi.mock('@/lib/stripe/grantPremiumDays', () => ({ grantPremiumDays: (...a: unknown[]) => grant(...a) }))

import { POST as aterbetala } from '../[id]/aterbetala/route'
import { POST as avsluta } from '../[id]/avsluta/route'
import { POST as angra } from '../[id]/angra/route'
import { POST as dagar } from '../[id]/dagar/route'
import { POST as bulk } from '../bulk/route'

type Rutt = (r: never, p: ReturnType<typeof medId>) => Promise<Response>
const kor = async (rutt: unknown, body: Record<string, unknown> = {}, huvuden?: Record<string, string>) => {
  const svar = await (rutt as Rutt)(begaran({ nyckel: NYCKEL, ...body }, huvuden) as never, medId(KUND))
  return { status: svar.status, data: await svar.json().catch(() => ({})) }
}
const HELA = { kop: 'ch_1', belopp: 14900, redanAterbetalt: 0, avsluta: true }
const ror = () => [stripe.refunds.create, stripe.subscriptions.update, stripe.subscriptions.cancel].flatMap((f) => f.mock.calls)

beforeEach(() => {
  vi.clearAllMocks()
  vi.spyOn(console, 'error').mockImplementation(() => {})
  db = new Databas()
  db.tabeller.profiles = [
    { id: KUND, email: 'a@exempel.se', stripe_customer_id: 'cus_1', subscription_status: 'active', subscription_tier: 'premium', premium_until: null },
    { id: KUND2, email: 'b@exempel.se', stripe_customer_id: null, subscription_status: null, subscription_tier: 'free', premium_until: null },
  ]
  charge = { id: 'ch_1', customer: 'cus_1', paid: true, status: 'succeeded', amount: 14900, amount_refunded: 0, disputed: false }
  sub = { id: 'sub_1', status: 'active', created: 1, cancel_at_period_end: false, cancel_at: null, current_period_end: nu() + 10 * DYGN, items: { data: [] } }
  refunds = []
  vakt.mockResolvedValue({ ok: true, userId: ADMIN })
  grant.mockResolvedValue({ granted: true, premiumUntil: '2027-01-20T00:00:00.000Z' })
  stripe.charges.retrieve.mockImplementation(async () => ({ ...charge }))
  stripe.refunds.list.mockImplementation(async () => ({ data: refunds }))
  stripe.refunds.create.mockImplementation(async (p: Record<string, unknown>) => {
    const r = { id: 're_1', status: 'succeeded', amount: p.amount, metadata: p.metadata }
    refunds.push(r)
    charge.amount_refunded = (charge.amount_refunded as number) + (p.amount as number)
    return r
  })
  stripe.subscriptions.list.mockImplementation(async () => ({ data: sub ? [sub] : [] }))
  stripe.subscriptions.cancel.mockImplementation(async () => ((sub = null), { ended_at: nu() }))
  stripe.subscriptions.update.mockImplementation(async (_id: string, p: Record<string, unknown>) => {
    sub = { ...sub, ...p, ...(p.trial_end ? { current_period_end: p.trial_end, status: 'trialing' } : {}), ...(p.cancel_at === '' ? { cancel_at: null } : {}) }
    return sub
  })
})

describe('behörighet, för alla rutter', () => {
  const rutter: [string, unknown, Record<string, unknown>][] = [
    ['aterbetala', aterbetala, HELA],
    ['avsluta', avsluta, { direkt: true }],
    ['angra', angra, { hur: 'Mejl i dag' }],
    ['dagar', dagar, { dagar: 7 }],
    ['bulk', bulk, { ids: [KUND], dagar: 7 }],
  ]
  it.each(rutter)('%s nekar 401, 403, fel ursprung och saknad nyckel', async (_n, rutt, body) => {
    for (const status of [401, 403]) {
      vakt.mockResolvedValueOnce({ ok: false, response: new Response(null, { status }) })
      expect((await kor(rutt, body)).status).toBe(status)
    }
    expect((await kor(rutt, body, { origin: 'https://annan.example' })).status).toBe(403)
    expect((await kor(rutt, { ...body, nyckel: undefined })).status).toBe(400)
    expect(ror()).toEqual([])
    expect(db.skrivet).toEqual([])
  })

  it.each(rutter)('%s gör inget när loggen inte går att skriva', async (_n, rutt, body) => {
    if (rutt === angra) sub = { ...sub, cancel_at_period_end: true }
    db.fel['admin_actions.insert'] = { message: 'column "nyckel" does not exist', code: '42703' }
    const r = await kor(rutt, body)
    expect(r.status).toBe(503)
    expect(r.data.kod).toBe('logg')
    expect(ror()).toEqual([])
    expect(grant).not.toHaveBeenCalled()
  })
})

describe('betala tillbaka', () => {
  it('hela köpet avslutar också Premium, med nyckeln mot Stripe', async () => {
    const r = await kor(aterbetala, HELA)
    expect(r).toMatchObject({ status: 200, data: { ok: true, aterbetalt: 14900, avslutat: true } })
    expect(stripe.refunds.create.mock.calls[0][0]).toMatchObject({ charge: 'ch_1', amount: 14900 })
    expect(stripe.refunds.create.mock.calls[0][1]).toEqual({ idempotencyKey: NYCKEL })
    expect(stripe.subscriptions.cancel).toHaveBeenCalledTimes(1)
    expect(db.tabeller.admin_actions.map((a) => [a.action_type, a.status])).toEqual([
      ['aterbetalning', 'klar'],
      ['avsluta', 'klar'],
    ])
    // Webhooken skriver profilen, inte adminen.
    expect(db.skrivet.filter((s) => s.tabell === 'profiles')).toEqual([])
  })

  it('en del låter prenumerationen vara', async () => {
    const r = await kor(aterbetala, { ...HELA, belopp: 5000, avsluta: false })
    expect(r.data).toMatchObject({ aterbetalt: 5000, avslutat: null })
    expect(stripe.subscriptions.cancel).not.toHaveBeenCalled()
  })

  it.each([
    ['en annan användares köp', { customer: 'cus_2' }, {}, 403],
    ['för högt belopp', {}, { belopp: 14901 }, 400],
    ['mer än som är kvar', { amount_refunded: 10000 }, { belopp: 5000, redanAterbetalt: 10000 }, 400],
    ['köpet har ändrats sedan dialogen', { amount_refunded: 5000 }, { belopp: 5000 }, 409],
    ['hela köpet redan återbetalt', { amount_refunded: 14900 }, { redanAterbetalt: 14900 }, 409],
    ['tvist hos banken', { disputed: true }, {}, 400],
    ['obetalt köp', { paid: false }, {}, 400],
    ['noll', {}, { belopp: 0 }, 400],
    ['minus', {}, { belopp: -100 }, 400],
    ['decimaler i öre', {}, { belopp: 10.5 }, 400],
    ['text i stället för tal', {}, { belopp: '14900' }, 400],
    ['skräp som köp', {}, { kop: 'ch_1/../x' }, 400],
  ])('nekar: %s', async (_n, c, b, status) => {
    Object.assign(charge, c)
    expect((await kor(aterbetala, { ...HELA, ...b })).status).toBe(status)
    expect(stripe.refunds.create).not.toHaveBeenCalled()
  })

  it('dubbeltryck ger en återbetalning', async () => {
    // Det andra trycket kommer medan Stripe fortfarande arbetar med det första.
    let slapp = () => {}
    const vantar = new Promise<void>((r) => (slapp = r))
    stripe.refunds.create.mockImplementationOnce(async (p: Record<string, unknown>) => {
      await vantar
      charge.amount_refunded = p.amount
      return { id: 're_1', status: 'succeeded', amount: p.amount, metadata: p.metadata }
    })
    const forsta = kor(aterbetala, HELA)
    await vi.waitFor(() => expect(stripe.refunds.create).toHaveBeenCalledTimes(1))
    expect((await kor(aterbetala, HELA)).status).toBe(409)
    slapp()
    expect((await forsta).status).toBe(200)
    expect(stripe.refunds.create).toHaveBeenCalledTimes(1)
  })

  it('samma tryck en gång till berättar hur det gick', async () => {
    await kor(aterbetala, HELA)
    const r = await kor(aterbetala, HELA)
    expect(r).toMatchObject({ status: 200, data: { redanGjord: true, aterbetalt: 14900, avslutat: true } })
    expect(stripe.refunds.create).toHaveBeenCalledTimes(1)
  })

  it('pengarna gick men Premium avslutades inte: säger det, och går att fortsätta utan nya pengar', async () => {
    stripe.subscriptions.cancel.mockRejectedValueOnce(new Error('nere'))
    const r = await kor(aterbetala, HELA)
    expect(r).toMatchObject({ status: 200, data: { aterbetalt: 14900, avslutat: false } })
    // Ett nytt försök med samma nyckel säger fortfarande att den lever.
    expect((await kor(aterbetala, HELA)).data).toMatchObject({ redanGjord: true, avslutat: false })
    const f = await kor(avsluta, { nyckel: 'nyckel-fortsatt-1', direkt: true })
    expect(f.status).toBe(200)
    expect(stripe.refunds.create).toHaveBeenCalledTimes(1)
    expect(sub).toBeNull()
  })

  it('tappat svar från Stripe: återbetalningen letas upp i stället för att göras om', async () => {
    stripe.refunds.create.mockImplementationOnce(async (p: Record<string, unknown>) => {
      refunds.push({ id: 're_9', status: 'succeeded', amount: p.amount, metadata: p.metadata })
      throw new Error('timeout')
    })
    expect((await kor(aterbetala, { ...HELA, avsluta: false })).data).toMatchObject({ ok: true, aterbetalt: 14900 })
  })

  it('Stripe säger nej: inget avslutas', async () => {
    stripe.refunds.create.mockRejectedValueOnce(new Error('insufficient funds'))
    expect((await kor(aterbetala, HELA)).status).toBe(502)
    expect(stripe.subscriptions.cancel).not.toHaveBeenCalled()
    expect(db.tabeller.admin_actions[0].status).toBe('misslyckad')
  })

  it('ett återbetalat dagspass kortas på köpets rader', async () => {
    sub = null
    const sen = '2099-01-01T00:00:00.000Z'
    Object.assign(db.tabeller.profiles[0], { subscription_status: null, premium_source: 'onetime_1d', premium_until: sen })
    db.tabeller.premium_grants = [
      { id: 'g1', user_id: KUND, source: 'onetime_1d', premium_until_after: sen },
      { id: 'g2', user_id: KUND, source: 'reward_extension', premium_until_after: sen },
    ]
    expect((await kor(aterbetala, HELA)).data.avslutat).toBe(true)
    expect(db.tabeller.premium_grants[0].premium_until_after).not.toBe(sen)
    expect(db.tabeller.premium_grants[1].premium_until_after).toBe(sen)
    expect(db.tabeller.profiles[0].subscription_tier).toBe('free')
  })
})

describe('avsluta och ångra', () => {
  it('vid periodens slut säger upp utan att avbryta', async () => {
    expect((await kor(avsluta, { direkt: false })).status).toBe(200)
    expect(stripe.subscriptions.update.mock.calls[0][1]).toEqual({ cancel_at_period_end: true })
    expect(stripe.subscriptions.cancel).not.toHaveBeenCalled()
  })

  it('ångra kräver hur användaren bad om det', async () => {
    sub = { ...sub, cancel_at_period_end: true }
    expect((await kor(angra, { hur: '  ' })).status).toBe(400)
    expect((await kor(angra)).status).toBe(400)
    expect(ror()).toEqual([])
  })

  it('texten blir en anteckning och finns aldrig i loggen', async () => {
    sub = { ...sub, cancel_at_period_end: true }
    expect((await kor(angra, { hur: 'Mejl den 29 december' })).status).toBe(200)
    expect(stripe.subscriptions.update.mock.calls[0][1]).toEqual({ cancel_at_period_end: false })
    expect(db.tabeller.admin_anteckningar[0].text).toContain('Mejl den 29 december')
    expect(JSON.stringify(db.tabeller.admin_actions)).not.toContain('29 december')
  })

  it('ångra nekas när det inte finns en uppsägning', async () => {
    expect((await kor(angra, { hur: 'Mejl i dag' })).status).toBe(409)
    sub = null
    expect((await kor(angra, { hur: 'Mejl i dag' })).status).toBe(409)
  })
})

describe('ge fler dagar', () => {
  it('den som betalar får nästa dragning flyttad framåt, utan delfaktura', async () => {
    const fore = sub!.current_period_end as number
    expect((await kor(dagar, { dagar: 14 })).status).toBe(200)
    const p = stripe.subscriptions.update.mock.calls[0][1]
    expect(p).toEqual({
      trial_end: fore + 14 * DYGN,
      proration_behavior: 'none',
      metadata: { admin_dagar_till: String(fore + 14 * DYGN) },
    })
    expect(grant).not.toHaveBeenCalled()
  })

  it('en uppsagd behåller uppsägningen', async () => {
    sub = { ...sub, cancel_at_period_end: true }
    await kor(dagar, { dagar: 7 })
    expect(stripe.subscriptions.update.mock.calls[0][1]).toMatchObject({ cancel_at_period_end: true })
  })

  it('försvinner uppsägningen i Stripe sägs det', async () => {
    sub = { ...sub, cancel_at_period_end: true }
    stripe.subscriptions.update.mockImplementationOnce(async (_i: string, p: Record<string, unknown>) => ({
      ...sub,
      cancel_at_period_end: false,
      current_period_end: p.trial_end,
    }))
    const r = await kor(dagar, { dagar: 7 })
    expect(r.status).toBe(502)
    expect(r.data.error).toContain('uppsägningen försvann')
  })

  it('utan prenumeration och med nekat kort blir det bonusdagar', async () => {
    sub = { ...sub, status: 'past_due' }
    await kor(dagar, { dagar: 7 })
    expect(stripe.subscriptions.update).not.toHaveBeenCalled()
    expect(grant.mock.calls[0][1]).toMatchObject({ days: 7, source: 'reward_extension' })
  })

  it('Premium utan slutdatum kortas aldrig', async () => {
    sub = null
    Object.assign(db.tabeller.profiles[0], { subscription_status: null, premium_until: null, subscription_tier: 'premium' })
    expect((await kor(dagar, { dagar: 7 })).status).toBe(502)
    expect(grant).not.toHaveBeenCalled()
  })

  it('andra antal dagar nekas', async () => {
    for (const d of [0, -7, 365, '14']) expect((await kor(dagar, { dagar: d })).status).toBe(400)
  })

  it('dubbeltryck ger dagarna en gång', async () => {
    const svar = await Promise.all([kor(dagar, { dagar: 7 }), kor(dagar, { dagar: 7 })])
    expect(svar.map((s) => s.status).sort()).toEqual([200, 409])
    expect(stripe.subscriptions.update).toHaveBeenCalledTimes(1)
  })

  it('flera konton: säger vilka som inte fick, och andra gången får ingen dubbelt', async () => {
    const saknas = '00000000-0000-4000-8000-000000000009'
    const body = { ids: [KUND, KUND2, saknas], dagar: 7 }
    const r = await kor(bulk, body)
    expect(r.data.klara).toEqual([KUND, KUND2])
    expect(r.data.misslyckade).toEqual([{ id: saknas, fel: 'Kontot finns inte' }])
    expect((await kor(bulk, body)).data.klara).toEqual([])
    expect(grant).toHaveBeenCalledTimes(1)
  })

  it('flera konton: högst 20 och aldrig det egna', async () => {
    const ids = Array.from({ length: 21 }, (_, i) => `00000000-0000-4000-8000-0000000001${String(i).padStart(2, '0')}`)
    expect((await kor(bulk, { ids, dagar: 7 })).status).toBe(400)
    expect((await kor(bulk, { ids: [ADMIN], dagar: 7 })).status).toBe(400)
  })
})
