/**
 * Talen som de publika sidorna visar om tjänsten. Startsidans talrad och
 * Om oss läser härifrån, en gång per dygn (sidornas revalidate).
 *
 * Ägarens och testkontonas rader räknas aldrig (admin_undantagna_konton(),
 * src/lib/admin/undantag.ts). Går undantagen inte att läsa visas inget tal
 * alls: hellre inget bevis än ett med våra egna klick i. Ett tal som inte går
 * att läsa, eller som är noll, blir null och beviset faller bort.
 *
 * Om oss (redaktionen 2026-12, skissen C): konton, genomförda
 * rekryteringstester, inlästa CV och personliga brev, avrundade nedåt med
 * omRunt(). Mallnedladdningar och CV-analyser visas inte (ägarens besked
 * 2026-12-15).
 */
import { getSupabaseAdmin } from '@/lib/supabase/admin';

type Admin = ReturnType<typeof getSupabaseAdmin>;

async function undantagna(admin: Admin): Promise<string[] | null> {
  const { data, error } = await admin.rpc('admin_undantagna_konton');
  if (error) return null;
  return ((data ?? []) as { user_id: string }[]).map((r) => r.user_id);
}

async function rakna(
  admin: Admin,
  tabell: string,
  kolumn: string,
  ids: string[],
  bara?: { slutford: string }
): Promise<number | null> {
  let q = admin.from(tabell).select('*', { count: 'exact', head: true });
  if (bara) q = q.not(bara.slutford, 'is', null);
  if (ids.length) q = q.not(kolumn, 'in', `(${ids.join(',')})`);
  const { count, error } = await q;
  if (error) return null;
  return typeof count === 'number' && count > 0 ? count : null;
}

/** Antal konton (profiles), utan ägaren och testkontona. */
export async function antalKonton(): Promise<number | null> {
  try {
    const admin = getSupabaseAdmin();
    const ids = await undantagna(admin);
    if (!ids) return null;
    return await rakna(admin, 'profiles', 'id', ids);
  } catch {
    return null;
  }
}

export type OmOssTal = {
  konton: number | null;
  /** Slutförda rekryteringstester: logiktesterna och personlighetstestet. */
  tester: number | null;
  /** Inlästa CV (cv_texts). */
  cv: number | null;
  /** Personliga brev (letters) skrivna i ett konto. */
  brev: number | null;
};

/** Om oss-talen i ett svep, alla utan ägaren och testkontona. */
export async function omOssTal(): Promise<OmOssTal> {
  const tomt: OmOssTal = { konton: null, tester: null, cv: null, brev: null };
  try {
    const admin = getSupabaseAdmin();
    const ids = await undantagna(admin);
    if (!ids) return tomt;
    const [konton, logik, personlighet, cv, brev] = await Promise.all([
      rakna(admin, 'profiles', 'id', ids),
      rakna(admin, 'logic_test_v4_sessions', 'user_id', ids, { slutford: 'completed_at' }),
      rakna(admin, 'personality_test_sessions', 'user_id', ids, { slutford: 'completed_at' }),
      rakna(admin, 'cv_texts', 'user_id', ids),
      rakna(admin, 'letters', 'user_id', ids),
    ]);
    const tester = logik === null && personlighet === null ? null : (logik ?? 0) + (personlighet ?? 0);
    return { konton, tester, cv, brev };
  } catch {
    return tomt;
  }
}

/**
 * Avrundat nedåt så att "över" alltid är sant: under tusen till närmaste
 * femtiotal, annars till hundratal. 622 blir 600, 766 blir 750, 228 blir 200.
 * Ett jämnt tal går ett steg ned (600 blir 550). Under 50 visas inget.
 */
export function omRunt(n: number | null): number | null {
  if (n === null || n <= 50) return null;
  const steg = n < 1000 ? 50 : 100;
  return Math.floor((n - 1) / steg) * steg;
}
