import 'server-only';

/**
 * Läsningarna för Drifts period och logg. Ocachade: tabellerna är små, och
 * den som just gjort något ska se det direkt.
 */

import { getSupabaseAdmin } from '@/lib/supabase/admin';
import { hamtaUndantagCachad } from '@/lib/admin/metrics';
import { DYGN_MS } from '@/app/api/admin/oversikt/sedanIgar';
import { felFranUndantag } from './status';
import { loggRad, type FelPost, type LoggRad } from './period';

interface Svar {
  data?: unknown;
  error?: { message?: string } | null;
}

/** Felen under perioden, utan undantagna konton. Null när loggen inte svarar. */
export async function hamtaFel(dagar: number): Promise<FelPost[] | null> {
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const admin = getSupabaseAdmin() as any;
    const [u, svar] = await Promise.all([
      hamtaUndantagCachad(),
      admin
        .from('admin_error_log')
        .select('kalla, rutt, meddelande, antal, created_at, metadata')
        .gte('created_at', new Date(Date.now() - (dagar + 1) * DYGN_MS).toISOString())
        .order('created_at', { ascending: false })
        .limit(1000) as PromiseLike<Svar>,
    ]);
    if (svar.error) throw new Error(svar.error.message);
    return (
      (svar.data ?? []) as Array<{
        kalla: string;
        rutt: string | null;
        meddelande: string;
        antal: number | null;
        created_at: string;
        metadata: unknown;
      }>
    )
      .filter((r) => !felFranUndantag(r.metadata, u))
      .map((r) => ({ kalla: r.kalla, rutt: r.rutt, meddelande: r.meddelande, antal: r.antal ?? 1, tid: r.created_at }));
  } catch (fel) {
    console.error('[admin/drift] felloggen:', fel instanceof Error ? fel.message : fel);
    return null;
  }
}

export interface LoggSvar {
  rader: LoggRad[];
  /** Namn per konto, för de konton som finns kvar. */
  namn: Record<string, string>;
  ok: boolean;
}

/**
 * Loggen över det adminen ändrat. status finns först när migreringen
 * 20261230100000 är körd; utan den läses raderna utan kolumnen.
 */
export async function hamtaLogg(antal: number, medNamn = true): Promise<LoggSvar> {
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const admin = getSupabaseAdmin() as any;
    const BAS = 'id, action_type, target_user_id, description, created_at';
    const las = (kolumner: string): PromiseLike<Svar> =>
      admin.from('admin_actions').select(kolumner).order('created_at', { ascending: false }).limit(antal);

    let svar = await las(`${BAS}, status`);
    if (svar.error) svar = await las(BAS);
    if (svar.error) throw new Error(svar.error.message);

    const rader = ((svar.data ?? []) as Array<Record<string, unknown>>).map(loggRad);
    const ids = [...new Set(rader.map((r) => r.userId).filter((id): id is string => id !== null))];
    const namn: Record<string, string> = {};
    if (medNamn && ids.length) {
      const { data } = await admin.from('profiles').select('id, full_name, email').in('id', ids);
      for (const p of (data ?? []) as Array<{ id: string; full_name: string | null; email: string | null }>) {
        namn[p.id] = p.full_name?.trim() || p.email || 'Utan namn';
      }
    }
    return { rader, namn, ok: true };
  } catch (fel) {
    console.error('[admin/drift] åtgärdsloggen:', fel instanceof Error ? fel.message : fel);
    return { rader: [], namn: {}, ok: false };
  }
}
