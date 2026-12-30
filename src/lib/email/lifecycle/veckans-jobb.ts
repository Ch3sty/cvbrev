// src/lib/email/lifecycle/veckans-jobb.ts
// Nya annonser från den senaste veckan som passar personens matchnings-CV,
// räknade med samma kedja som Matchade jobb (bastaTraffar). Annonser personen
// redan sparat eller sökt är borträknade.

import type { AnySupabase } from './types';
import type { MejlJobb } from './templates/veckomejl';
import type { ActiveCVData } from '@/app/dashboard/jobbmatchning/getJobbmatchningData';
import { bastaTraffar, lattRad } from '@/lib/jobmatching/basta';
import { sistaAnsokningsdag } from '@/lib/jobbsok/matchning';
import { toJobPreferences } from '@/types/user.types';

const SOK = 'https://jobsearch.api.jobtechdev.se/search';
/** Matchgraden en annons måste ha för att vara värd ett mejl. */
export const MINSTA_MATCHGRAD = 60;

async function sok(params: string, sedan: string): Promise<Record<string, any>[]> {
  const r = await fetch(`${SOK}?${params}&published-after=${sedan}&sort=pubdate-desc&limit=100`, {
    headers: { accept: 'application/json' },
    signal: AbortSignal.timeout(4000),
    cache: 'no-store',
  });
  if (!r.ok) throw new Error(`JobTech ${r.status}`);
  return ((await r.json()) as { hits?: Record<string, any>[] }).hits ?? [];
}

export async function hittaVeckansJobb(admin: AnySupabase, userId: string, jobPreferences: unknown, now: Date = new Date()): Promise<MejlJobb[]> {
  const [cvRes, sparatRes] = await Promise.all([
    (admin as any).from('active_cv_for_matching').select('*').eq('user_id', userId).maybeSingle(),
    (admin as any).from('job_saved_ads').select('af_ad_id').eq('user_id', userId).not('af_ad_id', 'is', null).limit(1000),
  ]);
  if (cvRes.error) throw cvRes.error;
  if (sparatRes.error) throw sparatRes.error;
  const cv = cvRes.data as ActiveCVData | null;
  const prefs = toJobPreferences(jobPreferences);
  // Utan ort går avståndet inte att räkna, och då kan jobbet ligga var som helst.
  if (!cv || (!cv.extracted_location?.trim() && prefs.locations.length === 0)) return [];

  const sedan = new Date(now.getTime() - 7 * 86400000).toISOString().slice(0, 19);
  const roller = (cv.extracted_occupations ?? []).slice(0, 3);
  const svar = await Promise.all(
    roller.map((o) => sok(o.concept_id ? `occupation-name=${encodeURIComponent(o.concept_id)}` : `q=${encodeURIComponent(o.normalized || o.original)}`, sedan))
  );
  const redan = new Set((sparatRes.data ?? []).map((r: { af_ad_id: string }) => String(r.af_ad_id)));
  const annonser = [...new Map(svar.flat().map((a) => [String(a.id), a])).values()].filter((a) => !redan.has(String(a.id)));

  const ut: MejlJobb[] = [];
  const sedda = new Set<string>();
  for (const t of bastaTraffar(annonser, cv, prefs)) {
    if (t.score.score < MINSTA_MATCHGRAD || t.score.roleHits === 0) continue;
    const r = lattRad(t, cv, prefs.locations);
    const sista = sistaAnsokningsdag(t.job as any, now);
    if (sista?.passerad || !r.headline) continue;
    // Samma tjänst i flera annonser räknas en gång.
    const nyckel = `${r.headline}|${r.employer}`.toLowerCase();
    if (sedda.has(nyckel)) continue;
    sedda.add(nyckel);
    ut.push({
      id: r.id,
      rubrik: r.headline.slice(0, 90),
      arbetsgivare: r.employer.slice(0, 60),
      ort: r.municipality,
      skal: skal(r.reasons.filter((x) => x !== r.municipality)),
      sista: sista ? `Sista dag ${datum(sista.dag)}` : null,
      url: typeof t.job.webpage_url === 'string' ? t.job.webpage_url : r.url,
    });
    if (ut.length === 3) break;
  }
  return ut;
}

/** "1 av dina 3 roller" läses som en svag träff utan listan runt om. */
const skal = (reasons: string[]) =>
  reasons.map((x) => (/^\d+ av dina \d+ roller$/.test(x) ? 'Matchar din yrkesroll' : x)).slice(0, 2).join('. ');

const datum = (dag: string) =>
  new Intl.DateTimeFormat('sv-SE', { day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(`${dag}T00:00:00Z`));
