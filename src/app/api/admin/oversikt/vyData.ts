import 'server-only';

/**
 * Läsningarna bakom Översikt (skissen 2026-12-29).
 *
 * Det mesta kommer ur Supabase och renderas direkt. Beloppen i prognosen
 * kommer ur Stripe och läses av sidan i en Suspense-gräns, cachade 15
 * minuter. Namn och e-post hämtas alltid färska och läggs aldrig i cachen.
 */

import { senaste } from '@/lib/admin/kunder/urval';
import { unstable_cache } from 'next/cache';
import Stripe from 'stripe';
import { getSupabaseAdmin } from '@/lib/supabase/admin';
import {
  ADMIN_CACHE_SEKUNDER,
  ADMIN_METRICS_TAG,
  hamtaDagligaMetrik,
  hamtaUndantagCachad,
} from '@/lib/admin/metrics';
import { uteslut } from '@/lib/admin/undantag';
import { kundId, uppsagdDelFranSubscriptions, type DagligaMetrik, type SlutUnderlag } from '@/lib/admin/collect';
import { felFranUndantag } from '@/app/admin/drift/status';
import { DYGN_MS, svenskDag } from './sedanIgar';
import {
  FORNYAS_DAGAR,
  TYST_DAGAR,
  behoverRader,
  dagarMellan,
  flyttaDag,
  googleVeckor,
  type BehoverRad,
  type FunnelRad,
  type SlutSteg,
} from './vy';

export interface SlutarKund {
  id: string;
  namn: string | null;
  epost: string | null;
  /** Svensk dag då perioden tar slut. */
  dag: string;
}

export interface VyData {
  idag: string;
  rader: DagligaMetrik[];
  slutar: SlutarKund[];
  behover: BehoverRad[];
  /** Svensk dag för nästa förnyelse, till det tomma läget. */
  nastaFornyelse: string | null;
  funnel: FunnelRad[];
  /** Det som inte gick att läsa, i klartext. */
  saknas: string[];
}

interface Svar {
  data?: unknown;
  error?: { message?: string } | null;
}

/** Tysta kunder bland dem som förnyas de närmaste dagarna. */
interface ProfilRad {
  id: string;
  full_name: string | null;
  email: string | null;
  subscription_status: string;
  current_period_end: string | null;
  cancel_at_period_end: boolean | null;
}

export async function hamtaVyData(periodDagar: number): Promise<VyData> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const admin = getSupabaseAdmin() as any;
  const nu = Date.now();
  const idag = svenskDag(nu);
  const saknas: string[] = [];

  /** En fråga som fallerar tar bort sin del och nämns, den fäller inte sidan. */
  const las = async <T>(vad: string, fraga: PromiseLike<unknown>): Promise<T[]> => {
    try {
      const { data, error } = (await fraga) as Svar;
      if (error) throw new Error(error.message);
      return (data ?? []) as T[];
    } catch (fel) {
      console.error(`[admin/oversikt] ${vad}:`, fel instanceof Error ? fel.message : fel);
      saknas.push(vad);
      return [];
    }
  };

  const u = await hamtaUndantagCachad();
  const rapportFraga = (medHanterad: boolean) => {
    const q = uteslut(admin.from('fraga_rapporter').select('orsak'), 'user_id', u, true);
    return (medHanterad ? q.is('hanterad_at', null) : q).limit(1000);
  };

  const [rader, profiler, rapporter, svar, fel, funnel] = await Promise.all([
    // Google och tratten behöver fyra hela veckor även när perioden är kort.
    hamtaDagligaMetrik(Math.max(45, periodDagar + 1)),
    las<ProfilRad>(
      'användarnas prenumerationer',
      uteslut(
        admin
          .from('profiles')
          .select('id, full_name, email, subscription_status, current_period_end, cancel_at_period_end')
          .in('subscription_status', ['active', 'trialing', 'past_due']),
        'id',
        u
      ).limit(5000)
    ),
    las<{ orsak: string }>(
      'rapporterna om testfrågor',
      // hanterad_at finns först när migreringen är körd. Utan den är alla öppna.
      rapportFraga(true).then((s: Svar) => (s.error ? rapportFraga(false) : s))
    ),
    las<{ user_id: string | null; free_text: string | null }>(
      'svaren från dem som sagt upp',
      uteslut(
        admin
          .from('cancel_intents')
          .select('user_id, free_text')
          .not('free_text', 'is', null)
          .gte('created_at', new Date(nu - 30 * DYGN_MS).toISOString()),
        'user_id',
        u
      ).limit(500)
    ),
    las<{ antal: number | null; metadata: unknown }>(
      'felloggen',
      admin
        .from('admin_error_log')
        .select('antal, metadata')
        .gte('created_at', new Date(nu - DYGN_MS).toISOString())
        .limit(500)
    ),
    las<FunnelRad>(
      'besöken per vecka',
      admin
        .from('admin_funnel_weekly')
        .select('vecka, steg, antal')
        .eq('kalla', 'alla')
        .gte('vecka', flyttaDag(idag, -21))
        .limit(200)
    ),
  ]);

  const levande = profiler.filter((p) => p.current_period_end && p.subscription_status !== 'past_due');
  const slutar = levande
    .filter((p) => p.cancel_at_period_end)
    .map((p) => ({ id: p.id, namn: p.full_name, epost: p.email, dag: svenskDag(p.current_period_end!) }))
    .filter((p) => p.dag >= idag)
    .sort((a, b) => a.dag.localeCompare(b.dag));
  const fornyas = levande
    .filter((p) => !p.cancel_at_period_end)
    .map((p) => ({ id: p.id, dag: svenskDag(p.current_period_end!) }))
    .filter((p) => p.dag >= idag)
    .sort((a, b) => a.dag.localeCompare(b.dag));

  const nara = fornyas.filter((p) => dagarMellan(idag, p.dag) <= FORNYAS_DAGAR);
  let tysta: typeof nara = [];
  if (nara.length) {
    const aktivitet = await las<{ id: string; last_activity_at: string | null; last_active: string | null }>(
      'när användarna senast var inne',
      admin.from('admin_user_rows').select('id, last_activity_at, last_active').in('id', nara.map((n) => n.id))
    );
    const grans = nu - TYST_DAGAR * DYGN_MS;
    const aktiv = new Map(aktivitet.map((a) => [a.id, senaste(a.last_activity_at, a.last_active)]));
    // Saknas raden vet vi inget, och då påstår vi inget om kunden.
    tysta = nara.filter((n) => {
      if (!aktiv.has(n.id)) return false;
      const t = aktiv.get(n.id);
      return !t || Date.parse(t) < grans;
    });
  }

  const uppdaterad = (rader[0] as { uppdaterad?: string } | undefined)?.uppdaterad;
  return {
    idag,
    rader,
    slutar,
    nastaFornyelse: fornyas[0]?.dag ?? null,
    funnel,
    saknas,
    behover: behoverRader({
      idag,
      tysta,
      obetalda: profiler.filter((p) => p.subscription_status === 'past_due').map((p) => p.id),
      misslyckade7: rader
        .filter((r) => String(r.dag) > flyttaDag(idag, -7))
        .reduce((s, r) => s + (Number(r.failed_payments) || 0), 0),
      google: googleVeckor(rader),
      rapporter: {
        antal: rapporter.length,
        felFacit: rapporter.filter((r) => r.orsak === 'ratt_svar_fel').length,
      },
      svar: [...new Set(svar.filter((s) => s.free_text?.trim() && s.user_id).map((s) => s.user_id!))],
      fel24: fel.filter((f) => !felFranUndantag(f.metadata, u)).reduce((s, f) => s + (f.antal ?? 1), 0),
      timmarSedanInsamling: uppdaterad
        ? Math.max(0, Math.floor((nu - Date.parse(uppdaterad)) / 3_600_000))
        : null,
    }),
  };
}

export interface Prognos {
  totaltKr: number;
  kvarKr: number;
  /** Kunder som har sagt upp. */
  antal: number;
  steg: SlutSteg[];
}

/**
 * Löpande intäkt just nu och vad som är uppsagt, ur Stripe. Null när Stripe
 * inte svarar. Felet kastas inuti cachen, så att det aldrig sparas.
 */
const lasPrognos = unstable_cache(
  async (): Promise<Prognos> => {
    const nyckel = process.env.STRIPE_SECRET_KEY;
    if (!nyckel) throw new Error('Stripe-nyckeln saknas');
    const stripe = new Stripe(nyckel, { apiVersion: '2025-02-24.acacia' });
    const u = await hamtaUndantagCachad();
    const subs: SlutUnderlag[] = [];
    for (const status of ['active', 'trialing'] as const) {
      for await (const s of stripe.subscriptions.list({ status, limit: 100 })) {
        const kund = kundId(s.customer as string | { id: string } | null);
        if (kund && u.stripeKunder.has(kund)) continue;
        subs.push(s as unknown as SlutUnderlag);
      }
    }
    const d = uppsagdDelFranSubscriptions(subs);
    return {
      totaltKr: Math.round(d.totaltOre / 100),
      kvarKr: Math.round(d.kvarOre / 100),
      antal: new Set(d.slut.map((s, i) => s.kund ?? `utan-kund-${i}`)).size,
      steg: d.slut.map((s) => ({ dag: svenskDag(s.slutar), kr: s.ore / 100 })),
    };
  },
  ['admin-oversikt-prognos'],
  { revalidate: ADMIN_CACHE_SEKUNDER, tags: [ADMIN_METRICS_TAG] }
);

export async function hamtaPrognos(): Promise<Prognos | null> {
  try {
    return await lasPrognos();
  } catch (fel) {
    console.error('[admin/oversikt] prognosen:', fel instanceof Error ? fel.message : fel);
    return null;
  }
}
