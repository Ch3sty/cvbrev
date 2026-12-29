// src/lib/email/lifecycle/runner.ts
// Skickar schemalagda livscykelmail (plan D2). Körs som sektion i
// pricing-sync morgonslot.
//
// Ordningen är medvetet: sent_at skrivs FÖRE email_log. Kraschar processen
// däremellan tappar vi en loggrad, vilket bara påverkar statistiken. Motsatt
// ordning hade riskerat ett andra utskick till samma person, vilket är värre.

import { Resend } from 'resend';
import { getSupabaseAdmin } from '@/lib/supabase/admin';
import type { AnySupabase, LifecycleProfile, LifecycleContext } from './types';
import { lifecycleTags } from './types';
import { resolveLifecycleEmail, WEEKLY_DIGEST_TYPE, KOMIGANG_TYPE, PAKET_FORNYAS_TYPE } from './registry';
import { harPaket } from '@/lib/plans/harPaket';
import { PLAN_BY_KEY, foregaendeDragning } from '@/lib/plans/plans';
import { scheduleEmail, sendAfterStockholm, isoWeekKey } from './schedule';
import { valjTraningsmejl } from './traningsmejl';
import { giltigMejladress } from '../omgang';
import { skapaTakt, skickaMedForsok, SANDNING_MELLANRUM_MS } from '../resendTakt';

/** Avsändaren som redan är verifierad för domänen i Resend. */
export const LIFECYCLE_FROM = 'Jobbcoach.ai <noreply@jobbcoach.ai>';

const MAX_DUE = 150;
const MAX_ATTEMPTS = 3;
const CHUNK_SIZE = 10;
// Runnern startar några sekunder in i morgonkörningen och följs av win-back,
// notiser och rensning, och en omgång kan dra över budgeten med de nya
// försöken vid hastighetsgränsen (resendTakt.ts). 30 s lämnar marginal mot
// funktionens 60 s. I takten fem i sekunden hinner den ungefär MAX_DUE rader;
// det som blir kvar tas nästa morgon (dagsmejl avbryts då, se inaktuellDag).
const TIME_BUDGET_MS = 30_000;

/** Dagar utan inloggning då veckosammanfattningen slutar skickas av sig själv. */
const DIGEST_INACTIVE_DAYS = 28;

const PROFILE_COLUMNS =
  'id, email, full_name, subscription_tier, subscription_status, current_period_end, premium_until, premium_source, quota_emails_opt_out, weekly_digest_opt_out, last_active, created_at';

export interface RunnerResult {
  due: number;
  sent: number;
  canceled: number;
  failed: number;
}

interface ScheduleRow {
  id: string;
  user_id: string;
  email_type: string;
  attempts: number;
  metadata: Record<string, unknown> | null;
}

async function cancelRow(admin: AnySupabase, rowId: string, reason: string): Promise<void> {
  await (admin as any)
    .from('email_schedule')
    .update({ canceled_at: new Date().toISOString(), cancel_reason: reason.slice(0, 200) })
    .eq('id', rowId);
}

async function failRow(
  admin: AnySupabase,
  row: ScheduleRow,
  message: string
): Promise<void> {
  await (admin as any)
    .from('email_schedule')
    .update({ attempts: row.attempts + 1, last_error: message.slice(0, 500) })
    .eq('id', row.id);
}

/**
 * Mejlets tidpunkt på dagen (RenderedEmail.skickaVid) som Resends
 * scheduledAt. En tidpunkt som redan passerat, eller ligger inom en minut,
 * ger undefined: då går mejlet direkt.
 */
export function schemalaggTill(skickaVid: string | undefined, now: Date = new Date()): string | undefined {
  if (!skickaVid) return undefined;
  const t = new Date(skickaVid).getTime();
  if (!Number.isFinite(t) || t <= now.getTime() + 60_000) return undefined;
  return new Date(t).toISOString();
}

/**
 * Är mejlets datumsuffix (komigang_2026-12-02, pass_dag2_2026-12-02 och
 * övriga dagsmejl) en annan dag än i dag i svensk tid? Dagsmejlen
 * schemaläggs till samma morgons körning och gäller bara den dagen. En rad
 * som föll och står kvar till nästa morgon (attempts under MAX_ATTEMPTS)
 * hade annars gått ut en dag för sent: komigang i dubbel upplaga bredvid
 * dagens nya rad, eller paket_fornyas som säger "i morgon" samma dag som
 * dragningen. Träningsmejlen hade redan egen spärr (traning.ts); komigang
 * och paket_fornyas saknade den. Veckosuffix (2026w49) och eventsuffix rörs
 * inte.
 */
export function inaktuellDag(emailType: string, now: Date = new Date()): boolean {
  const m = emailType.match(/_(\d{4}-\d{2}-\d{2})$/);
  if (!m) return false;
  const idag = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Stockholm' }).format(now);
  return m[1] !== idag;
}

/**
 * Skickar ett schemalagt mail. Returnerar vad som hände så räknarna i
 * RunnerResult kan hållas på ett ställe.
 */
async function processRow(
  admin: AnySupabase,
  resend: Resend,
  row: ScheduleRow,
  profiles: Map<string, LifecycleProfile>,
  takt?: () => Promise<void>,
  now: Date = new Date()
): Promise<'sent' | 'canceled' | 'failed'> {
  const template = resolveLifecycleEmail(row.email_type);
  if (!template) {
    await cancelRow(admin, row.id, 'unknown_email_type');
    return 'canceled';
  }

  if (inaktuellDag(row.email_type, now)) {
    await cancelRow(admin, row.id, 'inaktuell_dag');
    return 'canceled';
  }

  const profile = profiles.get(row.user_id);
  if (!profile || !profile.email) {
    await cancelRow(admin, row.id, 'no_email');
    return 'canceled';
  }

  // En adress med fel form (till exempel utan toppdomän) underkänns av Resend
  // varje gång. Utan den här spärren stod raden kvar och prövades varje
  // morgon tills försöken tog slut, och kön visade ett fel som inte gick att
  // rätta härifrån (winback_14 och winback_30, november 2026).
  if (!giltigMejladress(profile.email)) {
    await cancelRow(admin, row.id, 'ogiltig_adress');
    return 'canceled';
  }

  // Opt-out gäller allt utom det snävt transaktionella (betalning, uppsägning).
  if (profile.quota_emails_opt_out === true && !template.transactional) {
    await cancelRow(admin, row.id, 'opted_out');
    return 'canceled';
  }

  const ctx: LifecycleContext = {
    admin,
    userId: row.user_id,
    profile,
    metadata: row.metadata ?? {},
  };

  try {
    if (!(await template.shouldSend(ctx))) {
      await cancelRow(admin, row.id, 'should_send_false');
      return 'canceled';
    }
  } catch (error: any) {
    await failRow(admin, row, `shouldSend: ${error?.message ?? 'okänt fel'}`);
    return 'failed';
  }

  let rendered;
  try {
    rendered = await template.render(ctx);
  } catch (error: any) {
    await failRow(admin, row, `render: ${error?.message ?? 'okänt fel'}`);
    return 'failed';
  }

  const scheduledAt = schemalaggTill(rendered.skickaVid);
  // Takten delas av körningens parallella rader (resendTakt.ts), och ett svar
  // med hastighetsgränsen prövas igen efter en kort väntan.
  const { data, error } = await skickaMedForsok(
    () =>
      resend.emails.send({
        from: LIFECYCLE_FROM,
        to: [profile.email!],
        subject: rendered.subject,
        html: rendered.html,
        tags: lifecycleTags(row.email_type),
        ...(scheduledAt ? { scheduledAt } : {}),
      }),
    { takt }
  );

  if (error) {
    // Ämnet står med i felet, så ett försök som stoppades går att läsa i
    // email_schedule utan att mallen renderas om.
    await failRow(admin, row, `resend: ${error.message ?? 'okänt fel'} | ämne: ${rendered.subject}`);
    return 'failed';
  }

  // sent_at först, email_log sedan. Se filhuvudet.
  await (admin as any)
    .from('email_schedule')
    .update({ sent_at: new Date().toISOString(), last_error: null })
    .eq('id', row.id);

  const { error: logError } = await (admin as any).from('email_log').insert({
    resend_id: data?.id ?? null,
    user_id: row.user_id,
    email_type: row.email_type,
    feature: 'lifecycle',
    recipient: profile.email,
    subject: rendered.subject,
  });
  if (logError) {
    console.error(`[lifecycle] email_log misslyckades för ${row.id}:`, logError.message);
  }

  if (row.attempts > 0) {
    console.warn(`[lifecycle] ${row.email_type} till ${row.user_id} lyckades efter ${row.attempts} försök`);
  }

  return 'sent';
}

/**
 * Skickar en redan schemalagd rad direkt, utanför morgonkörningen. För mejl
 * som ska ut i samma sekund som händelsen, som kvittot. Raden är
 * idempotensnyckeln: den som lade in den äger utskicket. Misslyckas
 * sändningen står raden kvar med attempts och last_error, och morgonens
 * körning försöker igen.
 */
export async function sendScheduledRowNow(
  admin: AnySupabase,
  rowId: string
): Promise<'sent' | 'canceled' | 'failed'> {
  const { data: row, error } = await (admin as any)
    .from('email_schedule')
    .select('id, user_id, email_type, attempts, metadata')
    .eq('id', rowId)
    .is('sent_at', null)
    .is('canceled_at', null)
    .maybeSingle();
  if (error || !row) return 'canceled';

  const { data: profile } = await (admin as any)
    .from('profiles')
    .select(PROFILE_COLUMNS)
    .eq('id', row.user_id)
    .maybeSingle();
  const profiles = new Map<string, LifecycleProfile>(
    profile ? [[profile.id as string, profile as LifecycleProfile]] : []
  );

  const resend = new Resend(process.env.RESEND_API_KEY);
  return processRow(admin, resend, row as ScheduleRow, profiles);
}

/** Kör alla förfallna livscykelmail. */
export async function runLifecycleEmails(
  adminClient?: AnySupabase
): Promise<RunnerResult> {
  const admin = (adminClient ?? getSupabaseAdmin()) as AnySupabase;
  const resend = new Resend(process.env.RESEND_API_KEY);
  const startedAt = Date.now();
  const result: RunnerResult = { due: 0, sent: 0, canceled: 0, failed: 0 };
  // Raderna i en omgång förbereds parallellt men sändningarna går i takt,
  // högst fem i sekunden (resendTakt.ts).
  const takt = skapaTakt(SANDNING_MELLANRUM_MS);

  const { data: dueRows, error } = await (admin as any)
    .from('email_schedule')
    .select('id, user_id, email_type, attempts, metadata')
    .is('sent_at', null)
    .is('canceled_at', null)
    .lt('attempts', MAX_ATTEMPTS)
    .lte('send_after', new Date().toISOString())
    .order('send_after', { ascending: true })
    .limit(MAX_DUE);

  if (error) {
    console.error('[lifecycle] kunde inte hämta förfallna rader:', error.message);
    return result;
  }

  const rows: ScheduleRow[] = dueRows ?? [];
  result.due = rows.length;
  if (rows.length === 0) return result;

  // En profilhämtning för hela körningen i stället för en per rad.
  const userIds = Array.from(new Set(rows.map((row) => row.user_id)));
  const { data: profileRows } = await (admin as any)
    .from('profiles')
    .select(PROFILE_COLUMNS)
    .in('id', userIds);

  const profiles = new Map<string, LifecycleProfile>(
    (profileRows ?? []).map((profile: LifecycleProfile) => [profile.id, profile])
  );

  for (let i = 0; i < rows.length; i += CHUNK_SIZE) {
    if (Date.now() - startedAt > TIME_BUDGET_MS) {
      console.warn(`[lifecycle] tidsbudget slut, ${rows.length - i} rader kvar till nästa körning`);
      break;
    }

    const chunk = rows.slice(i, i + CHUNK_SIZE);
    const outcomes = await Promise.all(
      chunk.map((row) =>
        processRow(admin, resend, row, profiles, takt).catch((error: any) => {
          console.error(`[lifecycle] oväntat fel på ${row.id}:`, error?.message);
          return 'failed' as const;
        })
      )
    );

    for (const outcome of outcomes) result[outcome] += 1;
  }

  console.log(
    `[lifecycle] due=${result.due} sent=${result.sent} canceled=${result.canceled} failed=${result.failed}`
  );
  return result;
}

/**
 * Win-back-sidojobb: schemalägg winback_14 och winback_30 för profiler som
 * varit borta så länge. Max 50 per typ och körning (planens spamtak).
 * Unique-indexet gör att redan schemalagda rader inte rörs.
 */
export async function scheduleWinbacks(adminClient?: AnySupabase): Promise<{
  winback_14: number;
  winback_30: number;
}> {
  const admin = (adminClient ?? getSupabaseAdmin()) as AnySupabase;
  const counts = { winback_14: 0, winback_30: 0 };

  for (const [type, days] of [
    ['winback_14', 14],
    ['winback_30', 30],
  ] as const) {
    // Fönster: mellan days och days+7 dagars inaktivitet. Utan den övre
    // gränsen skulle varje sedan länge död profil plockas upp varje dag.
    const upper = new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();
    const lower = new Date(Date.now() - (days + 7) * 24 * 60 * 60 * 1000).toISOString();

    const { data, error } = await (admin as any)
      .from('profiles')
      .select('id')
      .not('email', 'is', null)
      .or('quota_emails_opt_out.is.null,quota_emails_opt_out.eq.false')
      .lt('last_active', upper)
      .gte('last_active', lower)
      .limit(50);

    if (error) {
      console.error(`[lifecycle] win-back-urval ${type} misslyckades:`, error.message);
      continue;
    }

    for (const profile of data ?? []) {
      // Skickas i morgondagens körning, samma morgonrytm som resten.
      await scheduleEmail(admin, profile.id, type, sendAfterStockholm(1));
      counts[type] += 1;
    }
  }

  console.log(`[lifecycle] win-back schemalagt: 14d=${counts.winback_14} 30d=${counts.winback_30}`);
  return counts;
}

/**
 * Veckosammanfattningen (plan avsnitt 8, våg 1 punkt 11).
 *
 * Urvalet körs söndag morgon och schemalägger mailet till samma dags körning
 * hos dem som faktiskt har ansökningar igång. Tre spärrar, i den ordning de
 * kostar minst att kontrollera:
 *
 *   1. weekly_digest_opt_out: den egna avregistreringen, som bara stänger
 *      det här mailet och lämnar kvotpåminnelserna orörda.
 *   2. quota_emails_opt_out: den globala avregistreringen. Runnern fångar den
 *      också, men då har vi redan skrivit en rad i onödan.
 *   3. Fyra veckor utan inloggning: den som slutat komma tillbaka ska inte få
 *      ett veckobrev i all evighet. Win-back-spåret äger det fallet i stället.
 *
 * Veckosuffixet i email_type (weekly_digest_2026w37) gör unique-indexet på
 * (user_id, email_type) till dubblettspärr: samma vecka går aldrig två gånger,
 * nästa vecka släpps igenom.
 */
export async function scheduleWeeklyDigests(
  adminClient?: AnySupabase,
  now: Date = new Date()
): Promise<{ scheduled: number; skipped: number }> {
  const admin = (adminClient ?? getSupabaseAdmin()) as AnySupabase;
  const result = { scheduled: 0, skipped: 0 };

  const emailType = `${WEEKLY_DIGEST_TYPE}_${isoWeekKey(now)}`;
  const inactiveCutoff = new Date(now.getTime() - DIGEST_INACTIVE_DAYS * 24 * 60 * 60 * 1000).toISOString();

  // Bara konton med minst en ansökan är intressanta. Vi läser distinkta
  // user_id ur job_applications i stället för att gå igenom alla profiler.
  const { data: appRows, error: appError } = await (admin as any)
    .from('job_applications')
    .select('user_id')
    .limit(5000);

  if (appError) {
    console.error('[weekly_digest] kunde inte läsa ansökningar:', appError.message);
    return result;
  }

  const userIds = Array.from(new Set((appRows ?? []).map((row: any) => row.user_id as string)));
  if (userIds.length === 0) return result;

  const { data: profileRows, error: profileError } = await (admin as any)
    .from('profiles')
    .select('id, email, last_active, quota_emails_opt_out, weekly_digest_opt_out')
    .in('id', userIds);

  if (profileError) {
    console.error('[weekly_digest] kunde inte läsa profiler:', profileError.message);
    return result;
  }

  for (const profile of profileRows ?? []) {
    if (!profile.email) { result.skipped += 1; continue; }
    if (profile.weekly_digest_opt_out === true) { result.skipped += 1; continue; }
    if (profile.quota_emails_opt_out === true) { result.skipped += 1; continue; }
    // Saknad last_active räknas som inaktiv: vi vet inte att hon är kvar.
    if (!profile.last_active || profile.last_active < inactiveCutoff) {
      result.skipped += 1;
      continue;
    }

    // Skickas i samma morgonkörning. shouldSend avgör sedan om veckan har
    // något att berätta, så vi aldrig skickar ett brev om ingenting.
    await scheduleEmail(admin, profile.id, emailType, now);
    result.scheduled += 1;
  }

  console.log(`[weekly_digest] ${emailType}: schemalagt=${result.scheduled} hoppade=${result.skipped}`);
  return result;
}

/** Högst så här många Kom igång-mejl per person, någonsin. */
export const MAX_KOMIGANG = 2;
/** Minsta antal dygn mellan ett Kom igång-mejl och det förra mejlet från oss. */
export const KOMIGANG_VILA_DAGAR = 7;

/**
 * Vilka som inte ska få Kom igång i dag. Mejlet gick tidigare varje morgon
 * tills uppgiften var gjord: 568 mejl till 22 personer på 90 dagar, samma
 * ämne upp till 30 dagar i rad (mätt 2026-12-30). Null när läsningen
 * misslyckas: då skickas inget, hellre ett mejl för lite än ett för mycket.
 */
async function lasKomigangVila(admin: AnySupabase, userIds: string[], now: Date): Promise<Set<string> | null> {
  const vila = new Set<string>();
  if (userIds.length === 0) return vila;
  // Sju dygn minus en timme: morgonkörningen startar inte på exakt samma sekund.
  const grans = new Date(now.getTime() - KOMIGANG_VILA_DAGAR * 86400000 + 3600000).toISOString();
  const [tidigare, nyligen] = await Promise.all([
    (admin as any)
      .from('email_log')
      .select('user_id')
      .in('user_id', userIds)
      .like('email_type', `${KOMIGANG_TYPE}_%`)
      .order('sent_at', { ascending: false })
      .limit(1000),
    (admin as any).from('email_log').select('user_id').in('user_id', userIds).gte('sent_at', grans).limit(1000),
  ]);
  if (tidigare.error || nyligen.error) {
    console.error('[komigang] kunde inte läsa mejlloggen:', (tidigare.error ?? nyligen.error).message);
    return null;
  }
  const antal = new Map<string, number>();
  for (const r of tidigare.data ?? []) antal.set(r.user_id, (antal.get(r.user_id) ?? 0) + 1);
  for (const [id, n] of antal) if (n >= MAX_KOMIGANG) vila.add(id);
  for (const r of nyligen.data ?? []) vila.add(r.user_id);
  return vila;
}

/**
 * Hjälpredans mejl (docs/design/spec-onboarding-2026-09-22.html, sektion 6).
 *
 * Körs varje morgon och schemalägger till samma körning:
 *
 *   paket_fornyas_<datum>  när nästa dragning ligger inom 36 timmar
 *   komigang_<datum>       annars, om nästa föreslagna bricka, högst två per person
 *                          och aldrig inom sju dygn från ett annat mejl
 *
 * Bara till den som betalar (aktiv prenumeration med scope). Köpdagen
 * hoppas över: köparen såg just välkomstskärmen, och samma förslag i
 * mejlen samma kväll vore en upprepning. Mallens shouldSend räknar om
 * läget vid sändning, så den som provat allt får inget förrän dagen före
 * förnyelsen. Datumsuffixet gör unique-indexet till dubblettspärr per dag.
 */
export async function scheduleKomIgangMejl(
  adminClient?: AnySupabase,
  now: Date = new Date(),
  /** Får ett träningsmejl i dag (scheduleTraningsmejl): ingen komigang samma dag. */
  hoppaOver: Iterable<string> = []
): Promise<{ komigang: number; fornyas: number; skipped: number }> {
  const admin = (adminClient ?? getSupabaseAdmin()) as AnySupabase;
  const result = { komigang: 0, fornyas: 0, skipped: 0 };
  const traningIdag = new Set(hoppaOver);

  const datum = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Stockholm' }).format(now);

  const { data: rows, error } = await (admin as any)
    .from('profiles')
    .select('id, email, premium_scope, premium_until, current_period_end, subscription_status, price_id, cancel_at_period_end, quota_emails_opt_out')
    .in('subscription_status', ['active', 'trialing'])
    .not('email', 'is', null)
    .limit(1000);

  if (error) {
    console.error('[komigang] kunde inte läsa betalande profiler:', error.message);
    return result;
  }

  const vila = await lasKomigangVila(admin, (rows ?? []).map((r: { id: string }) => r.id), now);

  for (const profile of rows ?? []) {
    const scope = profile.premium_scope === 'cv' || profile.premium_scope === 'tester' ? profile.premium_scope : 'allt';
    const premiumUntil = profile.premium_until ? new Date(profile.premium_until) : null;
    const planKey = harPaket(scope, premiumUntil, now, {
      priceId: profile.price_id ?? null,
      status: profile.subscription_status ?? null,
    });
    const fornyas = profile.current_period_end ? new Date(profile.current_period_end) : premiumUntil;
    const timmarKvar = fornyas ? (fornyas.getTime() - now.getTime()) / 3600000 : null;

    // Ett uppsagt paket förnyas inte, så det får ingen påminnelse om det.
    // Hjälpredans dagliga mejl fortsätter perioden ut: hon har betalat för den.
    if (timmarKvar !== null && timmarKvar > 0 && timmarKvar <= 36 && profile.cancel_at_period_end !== true) {
      // Perioden började en periodlängd före nästa dragning, räknat som
      // Stripe räknar: samma datum förra månaden, inte trettio dagar bakåt.
      const periodStart = fornyas ? foregaendeDragning(planKey ?? 'all_week', fornyas).toISOString() : null;
      await scheduleEmail(admin, profile.id, `${PAKET_FORNYAS_TYPE}_${datum}`, now, { scope, planKey, periodStart });
      result.fornyas += 1;
      continue;
    }

    // Avregistrerade får förnyelsebeskedet (transaktionellt, beslut-mejl-och-radering 1a) men inget Kom igång-mejl.
    if (profile.quota_emails_opt_out === true) { result.skipped += 1; continue; }

    // Köpdagen: veckopaketens period började för mindre än 20 timmar sedan.
    if (planKey && PLAN_BY_KEY[planKey].length === 'vecka' && fornyas) {
      const start = fornyas.getTime() - 7 * 86400000;
      if (now.getTime() - start < 20 * 3600000) { result.skipped += 1; continue; }
    }

    // Ett mejl om dagen: träningsmejlet går före hjälpredans bricka.
    if (traningIdag.has(profile.id)) { result.skipped += 1; continue; }

    if (vila === null || vila.has(profile.id)) { result.skipped += 1; continue; }

    await scheduleEmail(admin, profile.id, `${KOMIGANG_TYPE}_${datum}`, now, { scope, planKey });
    result.komigang += 1;
  }

  console.log(`[komigang] schemalagt: komigang=${result.komigang} fornyas=${result.fornyas} skipped=${result.skipped}`);
  return result;
}

/**
 * Träningsmejlen (riktlinjer tester v2, "Ägarbeslut 2026-10-11 kväll").
 *
 * Körs i morgonslotten FÖRE scheduleKomIgangMejl och schemalägger till samma
 * körning (send_after = now). Tidpunkten på dagen (07:00, 11:30 eller 18:00
 * för passet, 08:00 dagen före provet) sätter mallen som skickaVid, och
 * runnern lämnar den till Resend som scheduledAt. Urvalet (valjTraningsmejl i
 * traningsmejl.ts) ger högst ett träningsmejl per användare och dag och
 * aldrig fler än två totalt.
 *
 * anvandare är de som fick en rad i dag: skicka dem som hoppaOver till
 * scheduleKomIgangMejl, så att ingen får två mejl samma morgon. Paketets
 * förnyelsemejl (transaktionellt) påverkas inte.
 */
export async function scheduleTraningsmejl(
  adminClient?: AnySupabase,
  now: Date = new Date()
): Promise<{ pass_dag2: number; dagen_fore_provet: number; vecka_utan_datum: number; anvandare: string[] }> {
  const admin = (adminClient ?? getSupabaseAdmin()) as AnySupabase;
  const result = { pass_dag2: 0, dagen_fore_provet: 0, vecka_utan_datum: 0, anvandare: [] as string[] };

  let urval: Awaited<ReturnType<typeof valjTraningsmejl>>;
  try {
    urval = await valjTraningsmejl(admin, now);
  } catch (error: any) {
    console.error('[traningsmejl] urvalet misslyckades:', error?.message ?? error);
    return result;
  }

  for (const u of urval) {
    await scheduleEmail(admin, u.userId, u.emailType, now, u.metadata);
    result[u.typ] += 1;
    result.anvandare.push(u.userId);
  }

  console.log(
    `[traningsmejl] schemalagt: pass_dag2=${result.pass_dag2} dagen_fore_provet=${result.dagen_fore_provet} vecka_utan_datum=${result.vecka_utan_datum}`
  );
  return result;
}
