// src/lib/admin/kunder/stripe.server.ts
//
// Kundkortets läsning ur Stripe och adminens ändringar där. Alla skrivningar
// går genom samma klient som resten av sajten (lib/stripe/server).
//
// Profilen skrivs aldrig här: när en prenumeration ändras är det webhooken
// som uppdaterar profiles. Undantaget är Dagspasset, som inte har någon
// prenumeration och därför ingen webhook som kan avsluta det.

import 'server-only'
import type Stripe from 'stripe'
import { byggKopRad } from '@/lib/admin/kop'
import { byggUndantag } from '@/lib/admin/undantag'
import { subscriptionPeriodEnd } from '@/lib/stripe/invoiceFields'
import type { Admin } from './rutt.server'

const LEVANDE = new Set<string>(['active', 'trialing', 'past_due', 'unpaid'])
/** Läsningen får inte hålla sidan längre än så här. */
const LAS_OPT = { timeout: 8000, maxNetworkRetries: 1 } as const

async function klient(): Promise<Stripe> {
  return (await import('@/lib/stripe/server')).stripe
}

const idAv = (v: string | { id: string } | null | undefined): string | null =>
  !v ? null : typeof v === 'string' ? v : v.id
const iso = (s: number | null | undefined): string | null => (typeof s === 'number' ? new Date(s * 1000).toISOString() : null)

/** Kundens levande prenumeration: en som löper före en obetald. */
export async function levandePrenumeration(
  kund: string,
  opt: Stripe.RequestOptions = {}
): Promise<Stripe.Subscription | null> {
  const stripe = await klient()
  const lista = await stripe.subscriptions.list({ customer: kund, status: 'all', limit: 100 }, opt)
  const lever = lista.data.filter((s) => LEVANDE.has(s.status))
  const vikt = (s: Stripe.Subscription) => (s.status === 'active' || s.status === 'trialing' ? 0 : 1)
  return lever.sort((a, b) => vikt(a) - vikt(b) || b.created - a.created)[0] ?? null
}

export const uppsagd = (s: Pick<Stripe.Subscription, 'cancel_at_period_end' | 'cancel_at'>): boolean =>
  s.cancel_at_period_end === true || typeof s.cancel_at === 'number'

/** Sista dagen, eller nästa dragning, i sekunder. */
export function slutSek(s: Stripe.Subscription): number | null {
  const period = subscriptionPeriodEnd(s)
  return typeof s.cancel_at === 'number' ? Math.min(s.cancel_at, period ?? s.cancel_at) : period
}

export interface Betalning {
  id: string
  tid: string
  paketNamn: string
  belopp: number
  aterbetalt: number
  betalsatt: string | null
  kvitto: string | null
  /** Kortinnehavaren har bestridit köpet hos sin bank. */
  tvist: boolean
}

export interface StripeKund {
  betalningar: Betalning[]
  pren: {
    status: string
    uppsagd: boolean
    start: string | null
    saUpp: string | null
    slut: string | null
    periodStart: string | null
  } | null
  /** Den obetalda fakturan när kortet nekats. */
  obetald: { belopp: number; forsok: number; nasta: string | null; skapad: string | null } | null
  fel: boolean
}

export const TOM_STRIPE: StripeKund = { betalningar: [], pren: null, obetald: null, fel: false }

/** Allt kundkortet visar ur Stripe. Kastar aldrig. */
export async function hamtaStripeKund(kund: string | null): Promise<StripeKund> {
  if (!kund) return TOM_STRIPE
  try {
    const stripe = await klient()
    const [charges, subs, oppna] = await Promise.all([
      stripe.charges.list({ customer: kund, limit: 100, expand: ['data.invoice'] }, LAS_OPT),
      stripe.subscriptions.list({ customer: kund, status: 'all', limit: 100 }, LAS_OPT),
      stripe.invoices.list({ customer: kund, status: 'open', limit: 5 }, LAS_OPT),
    ])
    const lyckade = charges.data.filter((c) => c.paid && c.status === 'succeeded').sort((a, b) => a.created - b.created)
    const u = byggUndantag([])
    const betalningar = lyckade
      .map((c, i): Betalning => {
        const rad = byggKopRad(c, i > 0, new Map(), u)
        const faktura = c.invoice && typeof c.invoice === 'object' ? c.invoice : null
        return {
          id: c.id,
          tid: rad.tid,
          paketNamn: rad.paketNamn,
          belopp: c.amount,
          aterbetalt: c.amount_refunded,
          betalsatt: rad.betalsatt,
          kvitto: c.receipt_url ?? faktura?.hosted_invoice_url ?? null,
          tvist: c.disputed === true,
        }
      })
      .reverse()

    const vikt = (s: Stripe.Subscription) => (s.status === 'active' || s.status === 'trialing' ? 0 : LEVANDE.has(s.status) ? 1 : 2)
    // Den som aldrig blev betald räknas inte som en prenumeration.
    const pren =
      subs.data
        .filter((s) => s.status !== 'incomplete' && s.status !== 'incomplete_expired')
        .sort((a, b) => vikt(a) - vikt(b) || b.created - a.created)[0] ?? null
    const obetald =
      pren && (pren.status === 'past_due' || pren.status === 'unpaid')
        ? (oppna.data.find((f) => idAv(f.subscription) === pren.id) ?? null)
        : null

    return {
      betalningar,
      pren: pren
        ? {
            status: pren.status,
            uppsagd: uppsagd(pren),
            start: iso(pren.start_date),
            saUpp: iso(pren.canceled_at),
            slut: iso(pren.ended_at) ?? iso(slutSek(pren)),
            periodStart: iso(pren.current_period_start),
          }
        : null,
      obetald: obetald
        ? {
            belopp: obetald.amount_remaining,
            forsok: obetald.attempt_count,
            nasta: iso(obetald.next_payment_attempt),
            skapad: iso(obetald.created),
          }
        : null,
      fel: false,
    }
  } catch (e) {
    console.error('[admin/kunder] Stripe svarade inte:', e instanceof Error ? e.message : e)
    return { ...TOM_STRIPE, fel: true }
  }
}

// ---------------------------------------------------------------------------
// Ändringar
// ---------------------------------------------------------------------------

/** Avslutar i Stripe. nu: direkt, annars vid periodens slut. Redan klart ger null. */
export async function avslutaPrenumeration(kund: string, nu: boolean, nyckel: string): Promise<{ slut: string | null } | null> {
  const stripe = await klient()
  const sub = await levandePrenumeration(kund)
  if (!sub) return null
  if (nu) {
    const s = await stripe.subscriptions.cancel(sub.id, { prorate: false, invoice_now: false }, { idempotencyKey: nyckel })
    return { slut: iso(s.ended_at) ?? new Date().toISOString() }
  }
  if (uppsagd(sub)) return { slut: iso(slutSek(sub)) }
  const s = await stripe.subscriptions.update(sub.id, { cancel_at_period_end: true }, { idempotencyKey: nyckel })
  return { slut: iso(slutSek(s)) }
}

/** Tar bort uppsägningen så att prenumerationen förnyas som vanligt. */
export async function angraUppsagning(sub: Stripe.Subscription, nyckel: string): Promise<{ nasta: string | null }> {
  const stripe = await klient()
  const s = await stripe.subscriptions.update(
    sub.id,
    sub.cancel_at_period_end ? { cancel_at_period_end: false } : { cancel_at: '' },
    { idempotencyKey: nyckel }
  )
  if (uppsagd(s)) throw new Error('Stripe behöll uppsägningen')
  return { nasta: iso(subscriptionPeriodEnd(s)) }
}

export type DebiteringsKoll = { ok: true; charge: Stripe.Charge; kvar: number } | { ok: false; status: number; fel: string }

/** Debiteringen hör till kunden, är betald och har något kvar att betala tillbaka. */
export async function kollaDebitering(chargeId: string, kund: string): Promise<DebiteringsKoll> {
  const stripe = await klient()
  let charge: Stripe.Charge
  try {
    charge = await stripe.charges.retrieve(chargeId)
  } catch (e) {
    const saknas = (e as { code?: string } | null)?.code === 'resource_missing'
    return saknas
      ? { ok: false, status: 404, fel: 'Köpet finns inte i Stripe.' }
      : { ok: false, status: 502, fel: 'Stripe svarar inte. Inget har betalats tillbaka.' }
  }
  if (idAv(charge.customer) !== kund) return { ok: false, status: 403, fel: 'Köpet hör inte till den här användaren.' }
  if (!charge.paid || charge.status !== 'succeeded') return { ok: false, status: 400, fel: 'Köpet är inte betalt.' }
  if (charge.disputed) {
    return { ok: false, status: 400, fel: 'Användaren har bestridit köpet hos sin bank. Hantera det i Stripe.' }
  }
  const kvar = charge.amount - charge.amount_refunded
  if (kvar <= 0) return { ok: false, status: 409, fel: 'Hela köpet är redan återbetalt.' }
  return { ok: true, charge, kvar }
}

/** Återbetalningen som gjordes med nyckeln, om den finns. */
export async function hittaAterbetalning(chargeId: string, nyckel: string): Promise<Stripe.Refund | null> {
  const stripe = await klient()
  const lista = await stripe.refunds.list({ charge: chargeId, limit: 100 })
  return lista.data.find((r) => r.metadata?.admin_nyckel === nyckel && r.status !== 'failed' && r.status !== 'canceled') ?? null
}

/**
 * Betalar tillbaka. Tappas svaret från Stripe frågar vi efter återbetalningen
 * innan vi säger att den misslyckades, så att den aldrig görs en gång till.
 */
export async function betalaTillbaka(chargeId: string, belopp: number, nyckel: string): Promise<{ id: string; vantar: boolean }> {
  const stripe = await klient()
  let r: Stripe.Refund | null
  try {
    r = await stripe.refunds.create(
      { charge: chargeId, amount: belopp, reason: 'requested_by_customer', metadata: { admin_nyckel: nyckel } },
      { idempotencyKey: nyckel }
    )
  } catch (e) {
    r = await hittaAterbetalning(chargeId, nyckel).catch(() => {
      throw new Error('Stripe svarade inte och det är oklart om pengarna gick iväg. Kontrollera köpet i Stripe innan du försöker igen')
    })
    if (!r) throw e
  }
  if (r.status === 'failed' || r.status === 'canceled') throw new Error('Stripe kunde inte genomföra återbetalningen')
  return { id: r.id, vantar: r.status !== 'succeeded' }
}

/**
 * Avslutar ett dagspass som betalats tillbaka. Det har ingen prenumeration,
 * så tiden kortas på köpets rader. Dagar som inte kommer från ett köp rörs
 * inte. Svarar false när det inte finns något dagspass att avsluta.
 */
export async function avslutaDagspass(admin: Admin, userId: string): Promise<boolean> {
  const nu = new Date().toISOString()
  const { data, error } = await admin
    .from('premium_grants')
    .update({ premium_until_after: nu })
    .eq('user_id', userId)
    .like('source', 'onetime_%')
    .gt('premium_until_after', nu)
    .select('id')
  if (error) throw new Error(error.message)
  const { data: p, error: e2 } = await admin
    .from('profiles')
    .update({ premium_until: nu, subscription_tier: 'free' })
    .eq('id', userId)
    .like('premium_source', 'onetime_%')
    .gt('premium_until', nu)
    .or('subscription_status.is.null,subscription_status.not.in.(active,trialing,past_due)')
    .select('id')
  if (e2) throw new Error(e2.message)
  return (data ?? []).length > 0 || (p ?? []).length > 0
}

/** Länken där kunden betalar den nekade fakturan. */
export async function betalningslank(kund: string): Promise<{ url: string; belopp: number } | null> {
  const stripe = await klient()
  const lista = await stripe.invoices.list({ customer: kund, status: 'open', limit: 5 })
  const f = lista.data.find((x) => x.hosted_invoice_url && x.amount_remaining > 0)
  return f?.hosted_invoice_url ? { url: f.hosted_invoice_url, belopp: f.amount_remaining } : null
}
