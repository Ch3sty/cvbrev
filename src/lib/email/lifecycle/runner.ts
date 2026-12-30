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
import { resolveLifecycleEmail } from './registry';
import { harPaket } from '@/lib/plans/harPaket';
import { scheduleEmail } from './schedule';
import { lasMejlhistorik, sparrBesked, villHaTips } from './sparr';
import { BORTA_DAGAR, WINBACK_30_TYPE } from './templates/winback';
import { FORE_DRAGNINGEN_PA, FORE_DRAGNINGEN_TYPE } from './templates/veckomejl';
import { hamtaUndantag } from '@/lib/admin/undantag';
import { dagSthlm } from '@/lib/traning/datum';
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

const PROFILE_COLUMNS =
  'id, email, full_name, subscription_tier, subscription_status, current_period_end, premium_until, premium_source, quota_emails_opt_out, weekly_digest_opt_out, erbjudanden_mejl, test_installningar, last_active, created_at';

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
 * Är mejlets datumsuffix (pass_dag2_2026-12-02, veckans_uppgift_2027-01-05 och
 * övriga dagsmejl) en annan dag än i dag i svensk tid? Dagsmejlen
 * schemaläggs till samma morgons körning och gäller bara den dagen. En rad
 * som föll och står kvar till nästa morgon (attempts under MAX_ATTEMPTS)
 * hade annars gått ut en dag för sent. Eventsuffix rörs inte.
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

  if (template.tips && !villHaTips(profile, template.tips === 'vecka')) {
    await cancelRow(admin, row.id, 'nej_till_tips');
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

  // Spärren gäller varje mejl (sparr.ts). Går historiken inte att läsa skickas
  // inget: hellre ett mejl för lite än ett för mycket.
  if (!template.transactional) {
    try {
      const historik = await lasMejlhistorik(admin, [row.user_id], now);
      const besked = sparrBesked(row.email_type, historik.get(row.user_id) ?? [], profile.last_active, now);
      if (besked !== 'ok') {
        await cancelRow(admin, row.id, `sparr_${besked}`);
        return 'canceled';
      }
    } catch (error: any) {
      await failRow(admin, row, `sparr: ${error?.message ?? 'okänt fel'}`);
      return 'failed';
    }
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
 * "Fick du jobbet?" till den som varit borta i 30 till 37 dygn. En gång per
 * person, någonsin: den som redan fått frågan väljs aldrig igen. Den som
 * nyligen fått ett annat mejl väljs en senare morgon i stället, så länge
 * fönstret är öppet. Den som varit borta längre än så mejlas inte.
 */
export async function scheduleFickDuJobbet(
  adminClient?: AnySupabase,
  now: Date = new Date(),
  hoppaOver: Iterable<string> = []
): Promise<number> {
  const admin = (adminClient ?? getSupabaseAdmin()) as AnySupabase;
  const hoppa = new Set(hoppaOver);
  const sedan = (d: number) => new Date(now.getTime() - d * 86400000).toISOString();
  const { data, error } = await (admin as any)
    .from('profiles')
    .select('id, last_active, subscription_status, premium_until, erbjudanden_mejl')
    .not('email', 'is', null)
    .or('quota_emails_opt_out.is.null,quota_emails_opt_out.eq.false')
    .lt('last_active', sedan(BORTA_DAGAR))
    .gte('last_active', sedan(BORTA_DAGAR + 7))
    .limit(500);
  if (error) throw error;
  const undantag = await hamtaUndantag(admin);
  const kandidater = ((data ?? []) as LifecycleProfile[]).filter((p) => !hoppa.has(p.id) && !undantag.har(p.id) && villHaTips(p));
  if (kandidater.length === 0) return 0;

  const ids = kandidater.map((p) => p.id);
  const [historik, fragade] = await Promise.all([
    lasMejlhistorik(admin, ids, now),
    (admin as any).from('email_log').select('user_id').in('user_id', ids).like('email_type', `${WINBACK_30_TYPE}%`).limit(1000),
  ]);
  if (fragade.error) throw fragade.error;
  const redan = new Set((fragade.data ?? []).map((r: { user_id: string }) => r.user_id));

  let antal = 0;
  for (const p of kandidater) {
    if (redan.has(p.id) || sparrBesked(WINBACK_30_TYPE, historik.get(p.id) ?? [], p.last_active, now) !== 'ok') continue;
    await scheduleEmail(admin, p.id, `${WINBACK_30_TYPE}_${dagSthlm(now)}`, now);
    antal += 1;
  }
  console.log(`[lifecycle] Fick du jobbet: ${antal} schemalagda`);
  return antal;
}

/**
 * Beskedet tre dagar före dragningen. AVSTÄNGT (FORE_DRAGNINGEN_PA, ägarens
 * beslut 2026-12-30). Gör ingenting, inte ens en läsning, medan det är av.
 */
export async function scheduleForeDragningen(adminClient?: AnySupabase, now: Date = new Date()): Promise<number> {
  if (!FORE_DRAGNINGEN_PA) return 0;
  const admin = (adminClient ?? getSupabaseAdmin()) as AnySupabase;
  const { data, error } = await (admin as any)
    .from('profiles')
    .select('id, premium_scope, premium_until, current_period_end, subscription_status, price_id, cancel_at_period_end')
    .in('subscription_status', ['active', 'trialing'])
    .not('email', 'is', null)
    .gt('current_period_end', new Date(now.getTime() + 2 * 86400000).toISOString())
    .lte('current_period_end', new Date(now.getTime() + 3 * 86400000).toISOString())
    .limit(1000);
  if (error) throw error;
  let antal = 0;
  for (const p of data ?? []) {
    // Ett uppsagt paket förnyas inte.
    if (p.cancel_at_period_end === true) continue;
    const scope = p.premium_scope === 'cv' || p.premium_scope === 'tester' ? p.premium_scope : 'allt';
    const planKey = harPaket(scope, p.premium_until ? new Date(p.premium_until) : null, now, {
      priceId: p.price_id ?? null,
      status: p.subscription_status ?? null,
    });
    await scheduleEmail(admin, p.id, `${FORE_DRAGNINGEN_TYPE}_${dagSthlm(now)}`, now, { planKey });
    antal += 1;
  }
  return antal;
}

/**
 * Träningsmejlen (riktlinjer tester v2, "Ägarbeslut 2026-10-11 kväll").
 *
 * Körs i morgonslotten före veckomejlen och schemalägger till samma
 * körning (send_after = now). Tidpunkten på dagen (07:00, 11:30 eller 18:00
 * för passet, 08:00 dagen före provet) sätter mallen som skickaVid, och
 * runnern lämnar den till Resend som scheduledAt. Urvalet (valjTraningsmejl i
 * traningsmejl.ts) ger högst ett träningsmejl per användare och dag och
 * aldrig fler än två totalt.
 *
 * anvandare är de som fick en rad i dag: skicka dem som hoppaOver till
 * scheduleVeckomejl, så att ingen får två mejl samma morgon.
 */
export async function scheduleTraningsmejl(
  adminClient?: AnySupabase,
  now: Date = new Date()
): Promise<{ pass_dag2: number; dagen_fore_provet: number; anvandare: string[] }> {
  const admin = (adminClient ?? getSupabaseAdmin()) as AnySupabase;
  const result = { pass_dag2: 0, dagen_fore_provet: 0, anvandare: [] as string[] };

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
    `[traningsmejl] schemalagt: pass_dag2=${result.pass_dag2} dagen_fore_provet=${result.dagen_fore_provet}`
  );
  return result;
}
