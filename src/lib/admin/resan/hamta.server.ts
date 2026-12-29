// src/lib/admin/resan/hamta.server.ts
//
// Läsningarna bakom Köp och avhopp. Fem tabeller, var och en sidindelad
// eftersom Supabase tyst kapar vid 1000 rader. Resultatet är färdigräknat
// och cachas 15 minuter, utan namn. Namnen hämtas färska för dem som visas.
//
// Stripe läses för sig, i en Suspense-gräns: en lista över alla
// prenumerationer och köpliggaren som Översikt redan använder. Inget anrop
// per kund.

import 'server-only'

import { unstable_cache } from 'next/cache'
import Stripe from 'stripe'
import { lasKopLiggare } from '@/app/admin/intakter/kopKalla'
import { kundId } from '@/lib/admin/collect'
import { ADMIN_CACHE_SEKUNDER, ADMIN_METRICS_TAG, hamtaUndantagCachad } from '@/lib/admin/metrics'
import { uteslut } from '@/lib/admin/undantag'
import { platsUrSource } from '@/lib/stripe/plats'
import { getSupabaseAdmin } from '@/lib/supabase/admin'
import { allaSidor, idelar, type Sidsvar } from './sidor'
import { byggResan, kopUppgift, type Aktivitet, type Kund, type KopUppgift, type Pass, type PrenRad, type Resan, type Uppsagning } from './resan'

interface ProfilRad {
  id: string
  created_at: string
  paket_started_at: string
  subscription_status: string | null
  cancel_at_period_end: boolean | null
  acquisition_source: unknown
  stripe_customer_id: string
}

export interface ResanData extends Resan {
  /** Stripe-kunden per konto, för att hitta köpet i Stripe. */
  stripeKund: Record<string, string>
}

const lasResan = unstable_cache(
  async (): Promise<ResanData> => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const admin = getSupabaseAdmin() as any
    const u = await hamtaUndantagCachad()

    const profiler = await allaSidor<ProfilRad>((a, b) =>
      uteslut(
        admin
          .from('profiles')
          .select('id, created_at, paket_started_at, subscription_status, cancel_at_period_end, acquisition_source, stripe_customer_id')
          .not('stripe_customer_id', 'is', null)
          .not('paket_started_at', 'is', null),
        'id',
        u
      )
        .order('created_at')
        .order('id')
        .range(a, b)
    )
    const ids = profiler.map((p) => p.id)

    /** Alla rader för kunderna, i omgångar om hundra konton. */
    const perKund = async <T>(tabell: string, kolumner: string): Promise<T[]> => {
      const ut: T[] = []
      for (const del of idelar(ids, 100)) {
        ut.push(
          ...(await allaSidor<T>(
            (a, b): PromiseLike<Sidsvar> =>
              admin.from(tabell).select(kolumner).in('user_id', del).order('created_at').order('id').range(a, b)
          ))
        )
      }
      return ut
    }

    const [aktiviteter, logik, personlighet, uppsagningar] = await Promise.all([
      perKund<Aktivitet>(
        'user_activities',
        'user_id, activity_type, created_at, path:metadata->>path, score:metadata->>score, total:metadata->>total, anonym:metadata->>anonymous_origin'
      ),
      perKund<Omit<Pass, 'typ' | 'antal'> & { test_type: string | null; antal: string | null }>(
        'logic_test_v4_sessions',
        'id, user_id, test_type, started_at, completed_at, score, antal:meta->>antal'
      ),
      perKund<Pick<Pass, 'id' | 'user_id' | 'started_at' | 'completed_at'>>(
        'personality_test_sessions',
        'id, user_id, started_at, completed_at'
      ),
      perKund<Uppsagning>('cancel_intents', 'user_id, reason, completed_cancel, created_at'),
    ])

    const kunder: Kund[] = profiler.map((p) => ({
      id: p.id,
      skapad: p.created_at,
      kopt: p.paket_started_at,
      status: p.subscription_status,
      uppsagd: p.cancel_at_period_end === true,
      kalla: p.acquisition_source,
    }))
    const pass: Pass[] = [
      ...logik.map(({ test_type, antal, ...r }) => ({ ...r, typ: test_type ?? '', antal: Number(antal) || null })),
      ...personlighet.map((r) => ({ ...r, typ: 'personlighet', score: null, antal: null })),
    ]
    return {
      ...byggResan({ kunder, aktiviteter, pass, uppsagningar }, Date.now()),
      stripeKund: Object.fromEntries(profiler.map((p) => [p.id, p.stripe_customer_id])),
    }
  },
  ['admin-resan-v2'],
  { revalidate: ADMIN_CACHE_SEKUNDER, tags: [ADMIN_METRICS_TAG] }
)

/** Null när databasen inte svarar. Felet sparas aldrig i cachen. */
export async function hamtaResan(): Promise<ResanData | null> {
  try {
    return await lasResan()
  } catch (fel) {
    console.error('[admin/resan] underlaget:', fel instanceof Error ? fel.message : fel)
    return null
  }
}

export interface Person {
  /** Hela namnet, för initialerna. */
  namn: string | null
  epost: string | null
  /** Förnamnet, annars början på adressen. */
  visas: string
}

export async function hamtaPersoner(ids: readonly string[]): Promise<Record<string, Person>> {
  const ut: Record<string, Person> = {}
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const admin = getSupabaseAdmin() as any
    for (const del of idelar([...new Set(ids)], 100)) {
      const { data, error } = await admin.from('profiles').select('id, full_name, email').in('id', del)
      if (error) throw new Error(error.message)
      for (const p of (data ?? []) as Array<{ id: string; full_name: string | null; email: string | null }>) {
        ut[p.id] = {
          namn: p.full_name,
          epost: p.email,
          visas: p.full_name?.trim().split(/\s+/)[0] || p.email?.split('@')[0] || 'Utan namn',
        }
      }
    }
  } catch (fel) {
    console.error('[admin/resan] namnen:', fel instanceof Error ? fel.message : fel)
  }
  return ut
}

const lasPrenumerationer = unstable_cache(
  async (): Promise<PrenRad[]> => {
    const nyckel = process.env.STRIPE_SECRET_KEY
    if (!nyckel) throw new Error('Stripe-nyckeln saknas')
    const stripe = new Stripe(nyckel, { apiVersion: '2025-02-24.acacia' })
    const ut: PrenRad[] = []
    for await (const s of stripe.subscriptions.list({ status: 'all', limit: 100 })) {
      // En kassa som aldrig betalades är inget köp.
      if (s.status === 'incomplete' || s.status === 'incomplete_expired') continue
      const kund = kundId(s.customer as string | { id: string } | null)
      if (!kund) continue
      ut.push({ kund, skapad: new Date(s.created * 1000).toISOString(), plats: platsUrSource(s.metadata?.source) ?? null })
    }
    return ut
  },
  ['admin-resan-prenumerationer-v1'],
  { revalidate: ADMIN_CACHE_SEKUNDER, tags: [ADMIN_METRICS_TAG] }
)

/** Beloppet och platsen per köp. Null när Stripe inte svarar. */
export async function hamtaKopUppgifter(
  kop: ReadonlyArray<{ id: string; kopt: string }>,
  stripeKund: Record<string, string>
): Promise<Record<string, KopUppgift> | null> {
  try {
    const [pren, liggare] = await Promise.all([lasPrenumerationer(), lasKopLiggare()])
    if (liggare.fel) throw new Error(liggare.fel)
    return Object.fromEntries(
      kop.map((k) => [k.id, kopUppgift({ ...k, stripeKund: stripeKund[k.id] ?? '' }, pren, liggare.rader)])
    )
  } catch (fel) {
    console.error('[admin/resan] Stripe:', fel instanceof Error ? fel.message : fel)
    return null
  }
}
