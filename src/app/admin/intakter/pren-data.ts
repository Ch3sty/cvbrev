import 'server-only';

/**
 * Prenumerationernas närmaste 30 dagar, skälen och månaderna.
 * Bara Supabase: profiles, cancel_intents och admin_daily_metrics, en fråga
 * var. Stripe läses aldrig här. Cachat 15 minuter som resten av adminen.
 */

import { unstable_cache } from 'next/cache';
import { getSupabaseAdmin } from '@/lib/supabase/admin';
import { ADMIN_CACHE_SEKUNDER, ADMIN_METRICS_TAG, hamtaUndantagCachad } from '@/lib/admin/metrics';
import { uteslut } from '@/lib/admin/undantag';
import { paketFranPrisId } from '@/lib/admin/collect';
import { PLANS } from '@/lib/plans/plans';
import type { KalenderKund } from '@/components/admin/pren/kalender';
import {
  perManad,
  sammanstallSkal,
  type ManadRad,
  type SkalData,
  type SkalProfil,
  type SkalRad,
} from '@/components/admin/pren/skal';

/** Skälen började sparas i september 2026. */
export const SKAL_FRAN = '2026-09-01';

export interface PrenData {
  kunder: KalenderKund[];
  skal: SkalData;
  manader: ManadRad[];
  /** Det som inte gick att läsa, i klartext. */
  fel: string[];
}

interface ProfilRad {
  id: string;
  full_name: string | null;
  email: string | null;
  price_id: string | null;
  subscription_status: string | null;
  cancel_at_period_end: boolean | null;
  current_period_end: string | null;
}

export const hamtaPrenData = unstable_cache(
  async (): Promise<PrenData> => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const admin = getSupabaseAdmin() as any;
    const u = await hamtaUndantagCachad();
    const manaderFran = new Date();
    manaderFran.setUTCMonth(manaderFran.getUTCMonth() - 6, 1);

    const [profilRes, intentRes, metrikRes] = await Promise.all([
      uteslut(
        admin
          .from('profiles')
          .select('id, full_name, email, price_id, subscription_status, cancel_at_period_end, current_period_end')
          .not('subscription_status', 'is', null),
        'id',
        u
      ).limit(1000),
      uteslut(
        admin
          .from('cancel_intents')
          .select('user_id, reason, free_text, completed_cancel, created_at')
          .gte('created_at', SKAL_FRAN),
        'user_id',
        u
      )
        .order('created_at', { ascending: false })
        .limit(1000),
      admin
        .from('admin_daily_metrics')
        .select('dag, new_paying, churned')
        .gte('dag', manaderFran.toISOString().slice(0, 10) < SKAL_FRAN ? manaderFran.toISOString().slice(0, 10) : SKAL_FRAN)
        .order('dag', { ascending: true })
        .limit(1000),
    ]);

    const fel: string[] = [];
    if (profilRes.error) fel.push('Användarna gick inte att läsa.');
    if (intentRes.error) fel.push('Skälen gick inte att läsa.');
    if (metrikRes.error) fel.push('Antalet nya och uppsagda gick inte att läsa.');
    for (const r of [profilRes, intentRes, metrikRes]) {
      if (r.error) console.error('[admin/intakter] prenumerationerna:', r.error.message);
    }

    const profiler = (profilRes.data ?? []) as ProfilRad[];
    const intents = (intentRes.data ?? []) as SkalRad[];
    const metrik = (metrikRes.data ?? []) as { dag: string; new_paying: number | null; churned: number | null }[];

    // Nyast först: den senaste raden per konto är det skäl som gäller.
    const skalPer = new Map<string, string | null>();
    for (const r of intents) if (!skalPer.has(r.user_id)) skalPer.set(r.user_id, r.reason);

    const kunder: KalenderKund[] = profiler
      .filter((p) => (p.subscription_status === 'active' || p.subscription_status === 'trialing') && p.current_period_end)
      .map((p) => {
        const paket = paketFranPrisId(p.price_id);
        return {
          id: p.id,
          namn: p.full_name,
          epost: p.email,
          tid: p.current_period_end as string,
          slutar: p.cancel_at_period_end === true,
          kr: PLANS.find((x) => x.key === paket)?.amount ?? null,
          skal: skalPer.get(p.id) ?? null,
        };
      });

    const skalProfiler: SkalProfil[] = profiler.map((p) => ({
      id: p.id,
      namn: p.full_name,
      epost: p.email,
      subscription_status: p.subscription_status,
      cancel_at_period_end: p.cancel_at_period_end,
      current_period_end: p.current_period_end,
    }));
    const uppsagda = metrik.filter((d) => d.dag >= SKAL_FRAN).reduce((s, d) => s + (d.churned ?? 0), 0);

    return {
      kunder,
      skal: sammanstallSkal(intents, skalProfiler, uppsagda, `${SKAL_FRAN}T00:00:00Z`),
      manader: perManad(metrik),
      fel,
    };
  },
  ['admin-prenumerationer-v1'],
  { revalidate: ADMIN_CACHE_SEKUNDER, tags: [ADMIN_METRICS_TAG] }
);
