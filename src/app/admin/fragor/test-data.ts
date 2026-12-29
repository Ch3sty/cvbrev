import 'server-only';

/**
 * Hur testerna används: sessionerna och de kommande proven. Sessionerna läses
 * utan svaren, sidvis, och namnen i en fråga. Cachat i 15 minuter.
 */

import { unstable_cache } from 'next/cache';
import { getSupabaseAdmin } from '@/lib/supabase/admin';
import { ADMIN_CACHE_SEKUNDER, ADMIN_METRICS_TAG, hamtaUndantagCachad } from '@/lib/admin/metrics';
import { uteslut } from '@/lib/admin/undantag';
import { dagSthlm } from '@/lib/traning/datum';
import {
  grupperaDagar,
  kommandeProv,
  perTyp,
  type DagGrupper,
  type Prov,
  type Session,
  type TypRad,
} from '@/components/admin/tester/berakning';

export const TEST_PERIODER = [7, 30, 90] as const;
export type TestPeriod = (typeof TEST_PERIODER)[number];

export interface TestBruk {
  grupper: DagGrupper;
  typer: TypRad[];
  pagaende: number;
}

const SIDA = 1000;

/** Null när sessionerna inte gick att läsa. */
export const hamtaTestBruk = unstable_cache(
  async (dagar: TestPeriod): Promise<TestBruk | null> => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const admin = getSupabaseAdmin() as any;
    const u = await hamtaUndantagCachad();
    const nuMs = Date.now();
    const fran = new Date(nuMs - dagar * 86_400_000).toISOString();
    const alla: Session[] = [];
    for (let i = 0; i < 50; i++) {
      const { data, error } = await uteslut(
        admin.from('logic_test_v4_sessions').select('user_id, test_type, started_at, completed_at').gte('started_at', fran),
        'user_id',
        u
      )
        .order('started_at', { ascending: true })
        .order('id')
        .range(i * SIDA, (i + 1) * SIDA - 1);
      if (error) {
        console.error('[admin/fragor] sessionerna gick inte att läsa:', error.message);
        return null;
      }
      alla.push(...((data ?? []) as Session[]));
      if (!data || data.length < SIDA) break;
    }
    const { rader, pagaende } = perTyp(alla, nuMs);
    return { grupper: grupperaDagar(alla), typer: rader, pagaende };
  },
  ['admin-tester-bruk-v1'],
  { revalidate: ADMIN_CACHE_SEKUNDER, tags: [ADMIN_METRICS_TAG] }
);

export const hamtaProv = unstable_cache(
  async (): Promise<{ alla: Prov[]; snart: number } | null> => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const admin = getSupabaseAdmin() as any;
    const u = await hamtaUndantagCachad();
    const idag = dagSthlm();
    const { data, error } = await uteslut(admin.from('test_planer').select('user_id, provdatum').gte('provdatum', idag), 'user_id', u)
      .order('provdatum', { ascending: true })
      .limit(200);
    if (error) {
      console.error('[admin/fragor] proven gick inte att läsa:', error.message);
      return null;
    }
    const rader = (data ?? []) as { user_id: string; provdatum: string }[];
    const namn = new Map<string, { full_name: string | null; email: string | null }>();
    if (rader.length) {
      const { data: profiler } = await admin.from('profiles').select('id, full_name, email').in('id', [...new Set(rader.map((r) => r.user_id))]);
      for (const p of (profiler ?? []) as { id: string; full_name: string | null; email: string | null }[]) namn.set(p.id, p);
    }
    return kommandeProv(
      rader.map((r) => ({
        id: r.user_id,
        namn: namn.get(r.user_id)?.full_name ?? null,
        epost: namn.get(r.user_id)?.email ?? null,
        provdatum: r.provdatum,
      })),
      idag
    );
  },
  ['admin-tester-prov-v1'],
  { revalidate: ADMIN_CACHE_SEKUNDER, tags: [ADMIN_METRICS_TAG] }
);
