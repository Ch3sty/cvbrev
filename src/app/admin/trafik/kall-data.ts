import 'server-only';

/**
 * Nya konton med källa, första sida och om de har köpt. En fråga mot
 * profiles och en mot premium_grants (engångsköpen), cachade i 15 minuter.
 *
 * Kund är den som har eller har haft en prenumeration i Stripe eller har
 * gjort ett engångsköp. Raderade konton finns inte kvar i profiles.
 */

import { unstable_cache } from 'next/cache';
import { getSupabaseAdmin } from '@/lib/supabase/admin';
import { ADMIN_CACHE_SEKUNDER, ADMIN_METRICS_TAG, hamtaUndantagCachad } from '@/lib/admin/metrics';
import { uteslut } from '@/lib/admin/undantag';
import {
  forstaSidan,
  klassaKalla,
  sammanstallKallor,
  type KallData,
  type NyttKonto,
} from '@/components/admin/trafik/kallor';

export const KALL_PERIODER = [7, 30, 60] as const;
export type KallPeriod = (typeof KALL_PERIODER)[number];

interface Profil {
  id: string;
  acquisition_source: unknown;
  subscription_id: string | null;
  subscription_status: string | null;
}

const SIDA = 1000;

export const hamtaKallor = unstable_cache(
  async (dagar: KallPeriod): Promise<KallData | null> => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const admin = getSupabaseAdmin() as any;
    const u = await hamtaUndantagCachad();
    const fran = new Date(Date.now() - dagar * 86_400_000).toISOString();

    const kop = await admin
      .from('premium_grants')
      .select('user_id')
      .not('stripe_event_id', 'is', null)
      .gte('granted_at', fran)
      .limit(SIDA);
    if (kop.error) console.error('[admin/trafik] engångsköpen:', kop.error.message);
    const harKopt = new Set(((kop.data ?? []) as { user_id: string }[]).map((r) => r.user_id));

    const nya: NyttKonto[] = [];
    for (let i = 0; i < 20; i++) {
      const { data, error } = await uteslut(
        admin
          .from('profiles')
          .select('id, acquisition_source, subscription_id, subscription_status')
          .gte('created_at', fran),
        'id',
        u
      )
        .order('created_at', { ascending: false })
        .order('id')
        .range(i * SIDA, (i + 1) * SIDA - 1);
      if (error) {
        console.error('[admin/trafik] kontona gick inte att läsa:', error.message);
        return null;
      }
      const rader = (data ?? []) as Profil[];
      for (const p of rader) {
        nya.push({
          kalla: klassaKalla(p.acquisition_source),
          sida: forstaSidan(p.acquisition_source),
          kund: Boolean(p.subscription_id) || harKopt.has(p.id),
          betalar: p.subscription_status === 'active' || p.subscription_status === 'trialing',
        });
      }
      if (rader.length < SIDA) break;
    }
    return sammanstallKallor(nya);
  },
  ['admin-trafik-kallor-v1'],
  { revalidate: ADMIN_CACHE_SEKUNDER, tags: [ADMIN_METRICS_TAG] }
);
