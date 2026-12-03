/**
 * Datainsamlingen bakom docs/rapporter/analys-seo-innehall-2026-12-03.
 *
 *   cd <rotmappen med .env.local>
 *   npx tsx <arbetskopian>/scripts/analys-seo-innehall.ts [utkatalog]
 *
 * Bara läsning. Hämtar:
 *   1. Search Console (API, inte admin_gsc_daily): dag, dag+sida, och per
 *      fönster totalsiffror, sidor, frågor, fråga+sida och enhet.
 *      Fönster: senaste 28 dagarna (s28), de 28 före (f28), 90 dagar (s90),
 *      sedan förra rapporten (22 sep till slutet) och förra rapportens
 *      sista 14 dagar (8 till 21 sep).
 *   2. PostHog: svenska sessioner per ingångssida och hänvisande domän, med
 *      provstart, CTA-klick och registrering i samma session; registreringar
 *      per förstalandning (source_page); köp (subscription_paid).
 *      Ägaren och testkontona undantas med hogqlUteslutning().
 *   3. Supabase: nya konton sedan 22 sep med acquisition_source, en lätt
 *      select på profiles (några hundra rader), undantagna konton bortplockade.
 *   4. Stripe: debiteringar sedan 22 sep, kopplade till kontots landningssida.
 *
 * Skriver gsc.json, posthog.json, konton.json och sammanfattning.json i
 * utkatalogen (standard: .data-seo-innehall/ i arbetskatalogen; filerna
 * innehåller konto-id och ska inte committas).
 *
 * Fler lägen:
 *   --volymer                     räkningar (head:true) för egen data
 *   --inspektera                  URL-inspektion av sidorna sedan förra rapporten
 *   --bara-sammanfatta <katalog>  räknar om sammanfattningen ur sparade filer
 */
import { laddaEnv } from './_env';
import { google } from 'googleapis';
import { createClient } from '@supabase/supabase-js';
import Stripe from 'stripe';
import fs from 'node:fs';
import path from 'node:path';
import { hogql } from './posthog-query';
import { hamtaUndantag, hogqlUteslutning } from '../src/lib/admin/undantag';

laddaEnv();

// Utkatalogen ska ligga utanför git (scratchpad eller liknande); standard är
// en mapp i arbetskatalogen som inte committas.
const UT = process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2] : path.resolve('.data-seo-innehall');
const FORRA_RAPPORTEN = '2026-09-22';
const GSC_START = '2026-06-12';

// ---------------------------------------------------------------- kluster

export type Kluster =
  | 'tester'
  | 'cv'
  | 'brev'
  | 'intervju'
  | 'rakna-ut'
  | 'jobbkartan'
  | 'rekryterare'
  | 'start'
  | 'ovrigt';

export type Sidtyp =
  | 'artikel'
  | 'cv-exempel'
  | 'brev-exempel'
  | 'cv-mallar'
  | 'verktyg'
  | 'rakna-ut'
  | 'jobbkartan'
  | 'rekryterare'
  | 'startsida'
  | 'ovrigt';

const TEST_ORD =
  /(test|logik|matris|matrigma|alva|i-prov|talserier|ordforstaelse|stanine|cubiks|aon-|rotation|spatial|deduktiv|arbetspsykolog|myndigheter|verifierade-testresultat)/;
const INTERVJU_ORD =
  /(intervju|star-metoden|styrkor-svagheter|varfor-ska-vi|varfor-soker|vad-motiverar|var-ser-du-dig|loneansprak|beratta-om-dig|beskriva-sig|personliga-egenskaper|kroppssprak|nervos)/;
const BREV_ORD = /(personligt-brev|personliga-brev|cover-letter|motivationsbrev|rekommendationsbrev|inleda-personligt|bild-i-personligt|brev)/;
const CV_ORD =
  /(cv|mall|resume|referenser|kompetens|fardighet|profil|meritforteckning|handlingsord|europass|arbetslivserfarenhet|hobbyer|utbildning-i|datorkunskaper|sprak-i|prestationer|tidshantering|ledarskapsformagor|ats-)/;

export function sokvag(url: string): string {
  try {
    return decodeURIComponent(new URL(url).pathname).replace(/\/$/, '') || '/';
  } catch {
    return url.replace(/\/$/, '') || '/';
  }
}

export function klassa(urlEllerSokvag: string): { kluster: Kluster; sidtyp: Sidtyp } {
  const p = urlEllerSokvag.startsWith('http') ? sokvag(urlEllerSokvag) : urlEllerSokvag.split('?')[0].replace(/\/$/, '') || '/';
  if (p === '/') return { kluster: 'start', sidtyp: 'startsida' };
  const art = p.match(/^\/artiklar\/([^/]+)/);
  if (art) {
    const s = art[1];
    if (TEST_ORD.test(s)) return { kluster: 'tester', sidtyp: 'artikel' };
    if (INTERVJU_ORD.test(s)) return { kluster: 'intervju', sidtyp: 'artikel' };
    if (BREV_ORD.test(s)) return { kluster: 'brev', sidtyp: 'artikel' };
    if (CV_ORD.test(s)) return { kluster: 'cv', sidtyp: 'artikel' };
    if (/(uppsagning|saga-upp|lon)/.test(s)) return { kluster: 'ovrigt', sidtyp: 'artikel' };
    return { kluster: 'ovrigt', sidtyp: 'artikel' };
  }
  if (p === '/artiklar') return { kluster: 'ovrigt', sidtyp: 'ovrigt' };
  if (p.startsWith('/verktyg/rekryteringstester') || p.startsWith('/verktyg/personlighetstest'))
    return { kluster: 'tester', sidtyp: 'verktyg' };
  if (p.startsWith('/cv-exempel')) return { kluster: 'cv', sidtyp: 'cv-exempel' };
  if (p.startsWith('/personligt-brev-exempel')) return { kluster: 'brev', sidtyp: 'brev-exempel' };
  if (p.startsWith('/cv-mallar')) return { kluster: 'cv', sidtyp: 'cv-mallar' };
  if (p.startsWith('/exempel')) return { kluster: 'cv', sidtyp: 'cv-exempel' };
  if (p.startsWith('/verktyg/skapa-cv') || p.startsWith('/verktyg/cv-') || p.startsWith('/skapa-cv') || p.startsWith('/analysera-cv'))
    return { kluster: 'cv', sidtyp: 'verktyg' };
  if (p.startsWith('/verktyg/personligt-brev') || p.startsWith('/skapa-brev')) return { kluster: 'brev', sidtyp: 'verktyg' };
  if (p.startsWith('/rakna-ut')) return { kluster: 'rakna-ut', sidtyp: 'rakna-ut' };
  if (p.startsWith('/jobbkartan')) return { kluster: 'jobbkartan', sidtyp: 'jobbkartan' };
  if (p.startsWith('/for-rekryterare') || p.startsWith('/rekryterare')) return { kluster: 'rekryterare', sidtyp: 'rekryterare' };
  if (p.startsWith('/verktyg')) return { kluster: 'ovrigt', sidtyp: 'verktyg' };
  return { kluster: 'ovrigt', sidtyp: 'ovrigt' };
}

export function kallgrupp(domän: string | null | undefined): string {
  const d = (domän ?? '').toLowerCase();
  if (!d || d === '$direct') return 'direkt';
  if (d.includes('chatgpt') || d.includes('openai') || d.includes('perplexity') || d.includes('gemini') || d.includes('claude') || d.includes('copilot'))
    return 'ai';
  if (d.includes('google')) return 'google';
  if (d.includes('bing') || d.includes('msn') || d.includes('duckduckgo') || d.includes('ecosia') || d.includes('yahoo') || d.includes('qwant'))
    return 'bing och partner';
  if (d.includes('brave')) return 'ovrig sokmotor';
  if (d.includes('jobbcoach')) return 'internt';
  if (d.includes('facebook') || d.includes('instagram') || d.includes('tiktok') || d.includes('linkedin') || d.includes('youtube') || d.includes('t.co'))
    return 'socialt';
  return 'ovrigt';
}

// ---------------------------------------------------------------- datum

const dag = (d: Date) => d.toISOString().slice(0, 10);
const minus = (s: string, n: number) => {
  const d = new Date(s + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() - n);
  return dag(d);
};
const plus = (s: string, n: number) => minus(s, -n);

/** Måndagen i veckan (ISO), som sträng. */
export function veckostart(s: string): string {
  const d = new Date(s + 'T00:00:00Z');
  const wd = (d.getUTCDay() + 6) % 7;
  d.setUTCDate(d.getUTCDate() - wd);
  return dag(d);
}

// ---------------------------------------------------------------- GSC

async function gsc() {
  const credentials = JSON.parse(process.env.GSC_SERVICE_ACCOUNT_JSON!);
  const siteUrl = process.env.GSC_SITE_URL!;
  const auth = new google.auth.GoogleAuth({ credentials, scopes: ['https://www.googleapis.com/auth/webmasters.readonly'] });
  const sc = google.searchconsole({ version: 'v1', auth });

  const q = async (body: Record<string, unknown>, max = 100000) => {
    const out: any[] = [];
    for (let startRow = 0; startRow < max; startRow += 25000) {
      const res = await sc.searchanalytics.query({ siteUrl, requestBody: { dataState: 'final', ...body, rowLimit: 25000, startRow } });
      const rows = res.data.rows ?? [];
      out.push(...rows);
      if (rows.length < 25000) break;
    }
    return out;
  };

  let end = '';
  for (let i = 1; i <= 10; i++) {
    const s = dag(new Date(Date.now() - i * 86400000));
    if ((await q({ startDate: s, endDate: s, dimensions: ['date'] }, 1)).length) {
      end = s;
      break;
    }
  }
  console.error('Search Console, senaste dag med slutlig data:', end);

  const fonster: Record<string, [string, string]> = {
    s28: [minus(end, 27), end],
    f28: [minus(end, 55), minus(end, 28)],
    s90: [minus(end, 89), end],
    sedan_forra: [FORRA_RAPPORTEN, end],
    forra14: ['2026-09-08', '2026-09-21'],
  };

  const out: any = { end, fonster, perioder: {} };
  out.byDate = await q({ startDate: GSC_START, endDate: end, dimensions: ['date'] });
  out.byDateSwe = await q({
    startDate: GSC_START,
    endDate: end,
    dimensions: ['date'],
    dimensionFilterGroups: [{ filters: [{ dimension: 'country', operator: 'equals', expression: 'swe' }] }],
  });
  out.byDatePage = await q({ startDate: '2026-09-14', endDate: end, dimensions: ['date', 'page'] }, 200000);
  for (const [namn, [s, e]] of Object.entries(fonster)) {
    const medQp = namn === 's28' || namn === 'f28' || namn === 's90';
    const [tot, pages, queries, qp, dev, land] = await Promise.all([
      q({ startDate: s, endDate: e, dimensions: [] }),
      q({ startDate: s, endDate: e, dimensions: ['page'] }),
      q({ startDate: s, endDate: e, dimensions: ['query'] }),
      medQp ? q({ startDate: s, endDate: e, dimensions: ['query', 'page'] }) : Promise.resolve([]),
      q({ startDate: s, endDate: e, dimensions: ['device'] }),
      q({ startDate: s, endDate: e, dimensions: ['country'] }),
    ]);
    out.perioder[namn] = { start: s, end: e, totals: tot[0] ?? null, pages, queries, queryPage: qp, devices: dev, countries: land.slice(0, 10) };
    console.error(namn, s, e, 'sidor', pages.length, 'frågor', queries.length, 'fråga+sida', qp.length);
  }
  return out;
}

// ---------------------------------------------------------------- PostHog

async function posthog(uteslut: string, fonster: Record<string, [string, string]>) {
  const out: any = { fonster, sessioner: {}, signupPerKalla: {}, kop: [] };
  for (const [namn, [s, e]] of Object.entries(fonster)) {
    const sql = `
      select e, r, count() as sessioner, sum(su) as konton, sum(ss) as prov, sum(cta) as cta
      from (
        select \`$session_id\` as sid,
          any(properties.$session_entry_pathname) as e,
          any(properties.$session_entry_referring_domain) as r,
          max(event = 'signup_completed') as su,
          max(event = 'sample_started') as ss,
          max(event = 'article_cta_clicked') as cta
        from events
        where timestamp >= toDateTime('${s} 00:00:00', 'Europe/Stockholm')
          and timestamp < toDateTime('${plus(e, 1)} 00:00:00', 'Europe/Stockholm')
          and event in ('$pageview', 'signup_completed', 'sample_started', 'article_cta_clicked')
          and properties.$geoip_country_code = 'SE'
          and \`$session_id\` is not null
          ${uteslut}
        group by sid
      )
      group by e, r
      order by sessioner desc
      limit 5000`;
    const res = await hogql(sql);
    out.sessioner[namn] = res.results.map(([e, r, n, k, p, c]) => ({ entry: e, ref: r, sessioner: n, konton: k, prov: p, cta: c }));
    const sq = `
      select properties.source_page as sida, properties.source_cluster as kl, count() as n
      from events
      where event = 'signup_completed'
        and timestamp >= toDateTime('${s} 00:00:00', 'Europe/Stockholm')
        and timestamp < toDateTime('${plus(e, 1)} 00:00:00', 'Europe/Stockholm')
        ${uteslut}
      group by sida, kl order by n desc limit 500`;
    out.signupPerKalla[namn] = (await hogql(sq)).results;
    console.error('PostHog', namn, 'ingångar', out.sessioner[namn].length);
  }
  const kq = `
    select timestamp, properties.plan, properties.konto_kalla, properties.mitt_test, properties.plats
    from events where event = 'subscription_paid' and timestamp >= '${FORRA_RAPPORTEN}' ${uteslut}
    order by timestamp`;
  out.kop = (await hogql(kq)).results;
  return out;
}

// ---------------------------------------------------------------- Supabase + Stripe

async function kontonOchKop() {
  const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);
  const u = await hamtaUndantag(sb);
  const { data, error } = await sb
    .from('profiles')
    .select('id, created_at, acquisition_source, stripe_customer_id')
    .gte('created_at', FORRA_RAPPORTEN + 'T00:00:00+02:00')
    .order('created_at');
  if (error) throw new Error('profiles: ' + error.message);
  const konton = (data ?? [])
    .filter((p: any) => !u.har(p.id))
    .map((p: any) => {
      const a = p.acquisition_source ?? {};
      return {
        id: p.id,
        skapad: p.created_at,
        landning: a.landing_path ?? null,
        referrer: a.referrer ?? null,
        kalla: a.kalla ?? null,
        artikel: a.artikel ?? null,
        mitt_test: a.mitt_test ?? null,
        utm: a.utm_source ?? null,
        stripe: p.stripe_customer_id ?? null,
      };
    });

  let kop: any[] = [];
  const key = process.env.STRIPE_SECRET_KEY;
  if (key) {
    const stripe = new Stripe(key);
    const since = Math.floor(new Date(FORRA_RAPPORTEN + 'T00:00:00+02:00').getTime() / 1000);
    for await (const ch of stripe.charges.list({ created: { gte: since }, limit: 100 })) {
      if (!ch.paid || ch.refunded || !ch.customer) continue;
      const kund = typeof ch.customer === 'string' ? ch.customer : ch.customer.id;
      if (u.stripeKunder.has(kund)) continue;
      kop.push({ tid: new Date(ch.created * 1000).toISOString(), belopp: ch.amount / 100, kund, beskrivning: ch.description ?? null });
    }
    // Kunder som skapades före 22 sep finns inte i kontolistan; hämta deras landning separat.
    const kanda = new Set(konton.map((k) => k.stripe).filter(Boolean));
    const okanda = [...new Set(kop.map((k) => k.kund))].filter((k) => !kanda.has(k));
    const extra: Record<string, any> = {};
    if (okanda.length) {
      const { data: d2 } = await sb.from('profiles').select('id, created_at, acquisition_source, stripe_customer_id').in('stripe_customer_id', okanda);
      for (const p of (d2 ?? []) as any[]) extra[p.stripe_customer_id] = { skapad: p.created_at, landning: p.acquisition_source?.landing_path ?? null, kalla: p.acquisition_source?.kalla ?? null };
    }
    const perKund = new Map(konton.filter((k) => k.stripe).map((k) => [k.stripe, k]));
    kop = kop.map((k) => {
      const konto = perKund.get(k.kund) ?? extra[k.kund] ?? null;
      return { ...k, kontoSkapat: konto?.skapad ?? null, landning: konto?.landning ?? null, kalla: konto?.kalla ?? null };
    });
  }
  return { undantagna: u.ids.length, konton, kop };
}

// ---------------------------------------------------------------- sammanfattning

function summa(rows: any[]) {
  const c = rows.reduce((a, r) => a + (r.clicks ?? 0), 0);
  const i = rows.reduce((a, r) => a + (r.impressions ?? 0), 0);
  const p = i ? rows.reduce((a, r) => a + (r.position ?? 0) * (r.impressions ?? 0), 0) / i : 0;
  return { klick: c, visningar: i, ctr: i ? c / i : 0, position: p };
}

/**
 * Search Console räknar hopplänkarna (sida#rubrik) som egna sidor. De får
 * visningar men nästan aldrig klick, och samma sökresultat räknas då två
 * gånger på sidnivå. Sidanalysen använder bara rena adresser; hopplänkarna
 * redovisas för sig.
 */
const utanFragment = (rows: any[]) => rows.filter((r) => !String(r.keys[0]).includes('#'));

function sammanfatta(g: any, ph: any, k: any) {
  for (const p of Object.values<any>(g.perioder)) {
    const frag = p.pages.filter((r: any) => String(r.keys[0]).includes('#'));
    p.fragment = { urls: frag.length, ...summa(frag) };
    p.pages = utanFragment(p.pages);
    p.queryPage = p.queryPage.filter((r: any) => !String(r.keys[1]).includes('#'));
  }
  g.byDatePage = g.byDatePage.filter((r: any) => !String(r.keys[1]).includes('#'));
  const s: any = { gscSlut: g.end, fonster: g.fonster };
  s.hopplankar = Object.fromEntries(Object.entries<any>(g.perioder).map(([n, p]) => [n, p.fragment]));

  // Vecka för vecka, hela sajten och per kluster.
  const veckor: Record<string, any> = {};
  for (const r of g.byDate) {
    const v = veckostart(r.keys[0]);
    (veckor[v] ??= []).push(r);
  }
  s.perVecka = Object.entries(veckor)
    .filter(([v]) => v >= '2026-09-07')
    .map(([v, rows]: any) => ({ vecka: v, dagar: rows.length, ...summa(rows) }));

  const klVecka: Record<string, Record<string, any[]>> = {};
  for (const r of g.byDatePage) {
    const v = veckostart(r.keys[0]);
    const { kluster } = klassa(r.keys[1]);
    ((klVecka[v] ??= {})[kluster] ??= []).push(r);
  }
  s.klusterPerVecka = Object.entries(klVecka).map(([v, kl]) => ({
    vecka: v,
    ...Object.fromEntries(Object.entries(kl).map(([n, rows]) => [n, summa(rows)])),
  }));

  // Fönster mot fönster per kluster och sidtyp.
  const perGrupp = (pages: any[], nyckel: 'kluster' | 'sidtyp') => {
    const m: Record<string, any[]> = {};
    for (const r of pages) (m[klassa(r.keys[0])[nyckel]] ??= []).push(r);
    return Object.fromEntries(Object.entries(m).map(([n, rows]) => [n, { ...summa(rows), sidor: rows.length }]));
  };
  for (const f of ['s28', 'f28', 'forra14', 'sedan_forra']) {
    const p = g.perioder[f];
    s[f] = { totals: p.totals, kluster: perGrupp(p.pages, 'kluster'), sidtyp: perGrupp(p.pages, 'sidtyp') };
  }

  // Sidor: vinnare, förlorare, låg CTR, position 4-15.
  const idx = (rows: any[]) => new Map(rows.map((r: any) => [r.keys[0], r]));
  const a = idx(g.perioder.s28.pages);
  const b = idx(g.perioder.f28.pages);
  const allaSidor = new Set([...a.keys(), ...b.keys()]);
  const diff = [...allaSidor].map((u) => {
    const x = a.get(u) ?? { clicks: 0, impressions: 0, position: 0 };
    const y = b.get(u) ?? { clicks: 0, impressions: 0, position: 0 };
    return { sida: sokvag(u), klick: x.clicks, klickFore: y.clicks, dKlick: x.clicks - y.clicks, visn: x.impressions, visnFore: y.impressions, pos: x.position, posFore: y.position };
  });
  s.vinnare = [...diff].sort((p, q) => q.dKlick - p.dKlick).slice(0, 25);
  s.forlorare = [...diff].sort((p, q) => p.dKlick - q.dKlick).slice(0, 25);
  s.visnUtanKlick = g.perioder.s28.pages
    .filter((r: any) => r.impressions >= 300 && r.ctr < 0.006)
    .sort((p: any, q: any) => q.impressions - p.impressions)
    .slice(0, 30)
    .map((r: any) => ({ sida: sokvag(r.keys[0]), visn: r.impressions, klick: r.clicks, ctr: r.ctr, pos: r.position }));
  s.pos4till15 = g.perioder.s28.pages
    .filter((r: any) => r.position >= 4 && r.position <= 15 && r.impressions >= 200)
    .sort((p: any, q: any) => q.impressions - p.impressions)
    .slice(0, 40)
    .map((r: any) => ({ sida: sokvag(r.keys[0]), visn: r.impressions, klick: r.clicks, ctr: r.ctr, pos: r.position }));

  // Frågor: största, och kannibalisering (flera sidor med visningar på samma fråga, 90 dagar).
  s.topFragor28 = g.perioder.s28.queries
    .sort((p: any, q: any) => q.impressions - p.impressions)
    .slice(0, 80)
    .map((r: any) => ({ fraga: r.keys[0], visn: r.impressions, klick: r.clicks, pos: r.position }));
  const perFraga: Record<string, any[]> = {};
  for (const r of g.perioder.s90.queryPage) (perFraga[r.keys[0]] ??= []).push(r);
  s.kannibalisering = Object.entries(perFraga)
    .map(([f, rows]) => {
      const t = summa(rows);
      const sidor = rows
        .filter((r) => r.impressions >= Math.max(10, t.visningar * 0.15))
        .sort((p, q) => q.impressions - p.impressions)
        .map((r) => ({ sida: sokvag(r.keys[1]), visn: r.impressions, pos: Math.round(r.position * 10) / 10, klick: r.clicks }));
      return { fraga: f, visn: t.visningar, klick: t.klick, sidor };
    })
    .filter((x) => x.sidor.length >= 2 && x.visn >= 150)
    .sort((p, q) => q.visn - p.visn)
    .slice(0, 40);

  // PostHog: sessioner per ingångskluster och källa.
  const ingang: any = {};
  for (const [f, rows] of Object.entries<any[]>(ph.sessioner)) {
    const m: Record<string, any> = {};
    for (const r of rows) {
      const { kluster, sidtyp } = klassa(String(r.entry ?? '/'));
      const kg = kallgrupp(r.ref);
      for (const nyckel of [`kluster+sidtyp:${kluster}|${sidtyp}`, `kluster:${kluster}`, `sidtyp:${sidtyp}`, `kalla:${kg}`, `kluster+kalla:${kluster}|${kg}`, 'alla']) {
        const x = (m[nyckel] ??= { sessioner: 0, konton: 0, prov: 0, cta: 0 });
        x.sessioner += Number(r.sessioner);
        x.konton += Number(r.konton);
        x.prov += Number(r.prov);
        x.cta += Number(r.cta);
      }
    }
    ingang[f] = m;
  }
  s.posthogIngang = ingang;
  s.posthogSignupKalla = ph.signupPerKalla;
  s.posthogKop = ph.kop;

  // Supabase: konton per landningskluster och vecka.
  const kontoKl: Record<string, number> = {};
  const kontoKlVecka: Record<string, Record<string, number>> = {};
  for (const x of k.konton) {
    const kl = x.landning ? klassa(x.landning).kluster : x.kalla === 'direkt' ? 'direkt/okand' : 'saknas';
    kontoKl[kl] = (kontoKl[kl] ?? 0) + 1;
    const v = veckostart(String(x.skapad).slice(0, 10));
    (kontoKlVecka[v] ??= {})[kl] = (kontoKlVecka[v][kl] ?? 0) + 1;
  }
  s.konton = { antal: k.konton.length, undantagna: k.undantagna, perKluster: kontoKl, perVecka: kontoKlVecka };
  s.kop = k.kop;
  return s;
}

async function main() {
  fs.mkdirSync(UT, { recursive: true });
  const g = await gsc();
  fs.writeFileSync(path.join(UT, 'gsc.json'), JSON.stringify(g));

  const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);
  const u = await hamtaUndantag(sb);
  const uteslut = hogqlUteslutning(u);

  // PostHog-fönstren följer kalendern till och med i går, inte GSC:s eftersläpning.
  const igar = dag(new Date(Date.now() - 86400000));
  const phFonster: Record<string, [string, string]> = {
    s28: [minus(igar, 27), igar],
    f28: [minus(igar, 55), minus(igar, 28)],
    sedan_forra: [FORRA_RAPPORTEN, igar],
    black_week: ['2026-11-23', '2026-11-30'],
  };
  const ph = await posthog(uteslut, phFonster);
  fs.writeFileSync(path.join(UT, 'posthog.json'), JSON.stringify(ph));

  const k = await kontonOchKop();
  fs.writeFileSync(path.join(UT, 'konton.json'), JSON.stringify(k));

  const s = sammanfatta(g, ph, k);
  fs.writeFileSync(path.join(UT, 'sammanfattning.json'), JSON.stringify(s, null, 1));
  console.error('Skrev', UT);
}

/**
 * Volymerna bakom förslagen om egen data: --volymer. Bara count med head:true,
 * en fråga i taget, så att den lilla produktionsdatabasen inte belastas.
 * Ägaren och testkontona är inte bortplockade här (de är några få av tusentals
 * rader); talen används bara för att avgöra om underlaget räcker.
 */
async function volymer() {
  const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);
  const rakna = async (namn: string, f: (q: any) => any) => {
    const { count, error } = await f(sb.from(namn).select('*', { count: 'exact', head: true }));
    return error ? `fel: ${error.message}` : count;
  };
  const ut: Record<string, unknown> = {};
  ut.prov_utfall = await rakna('prov_utfall', (q) => q);
  for (const k of ['matris', 'figurserie', 'verbal', 'numerisk', 'deduktiv', 'spatial', 'talserie', 'ordforrad'])
    ut[`prov_utfall_${k}`] = await rakna('prov_utfall', (q) => q.eq('test_kind', k));
  ut.v4_avslutade = await rakna('logic_test_v4_sessions', (q) => q.not('completed_at', 'is', null));
  ut.v4_avslutade_sedan_1_nov = await rakna('logic_test_v4_sessions', (q) => q.not('completed_at', 'is', null).gte('completed_at', '2026-11-01'));
  ut.anon_interview_samples = await rakna('anon_interview_samples', (q) => q);
  ut.anon_personality_samples = await rakna('anon_personality_samples', (q) => q);
  ut.job_applications = await rakna('job_applications', (q) => q);
  ut.job_matching_summaries = await rakna('job_matching_summaries', (q) => q);
  ut.konto_avslut = await rakna('konto_avslut', (q) => q);
  console.log(JSON.stringify(ut, null, 1));
}

/** URL-inspektion av sidorna som släppts sedan förra rapporten: --inspektera. */
const INSPEKTERA = [
  '/artiklar/aktivitetsrapport-arbetsformedlingen',
  '/artiklar/cv-och-personligt-brev-samma-mall',
  '/artiklar/rotation-test-guide',
  '/artiklar/cubiks-logiks-test',
  '/artiklar/tester-hos-myndigheter',
  '/artiklar/stanine-testresultat',
  '/artiklar/logiktest-tips',
  '/artiklar/videointervju-tips',
  '/artiklar/online-cv-byggare-gratis',
  '/artiklar/cv-profil-sammanfattning',
  '/verktyg/sokta-tjanster',
  '/cv-mallar',
  '/cv-mallar/word',
  '/cv-mallar/enkla',
  '/cv-mallar/foto',
  '/jobbkartan',
  '/rakna-ut/timlon-till-manadslon',
];
async function inspektera() {
  const credentials = JSON.parse(process.env.GSC_SERVICE_ACCOUNT_JSON!);
  const siteUrl = process.env.GSC_SITE_URL!;
  const auth = new google.auth.GoogleAuth({ credentials, scopes: ['https://www.googleapis.com/auth/webmasters.readonly'] });
  const sc = google.searchconsole({ version: 'v1', auth });
  for (const p of INSPEKTERA) {
    try {
      const r = await sc.urlInspection.index.inspect({ requestBody: { inspectionUrl: 'https://www.jobbcoach.ai' + p, siteUrl } });
      const i = r.data.inspectionResult?.indexStatusResult;
      console.log([p, i?.verdict, i?.coverageState, i?.lastCrawlTime?.slice(0, 10) ?? '-'].join(' | '));
    } catch (e: any) {
      console.log(p, 'fel', e?.message);
    }
  }
}

/** Räknar om sammanfattningen ur sparade råfiler utan nya anrop: --bara-sammanfatta <katalog>. */
export function sammanfattaIgen(katalog: string) {
  const las = (f: string) => JSON.parse(fs.readFileSync(path.join(katalog, f), 'utf8'));
  const s = sammanfatta(las('gsc.json'), las('posthog.json'), las('konton.json'));
  fs.writeFileSync(path.join(katalog, 'sammanfattning.json'), JSON.stringify(s, null, 1));
}

if (process.argv[1] && process.argv[1].endsWith('analys-seo-innehall.ts')) {
  const i = process.argv.indexOf('--bara-sammanfatta');
  const korning = process.argv.includes('--volymer')
    ? volymer()
    : process.argv.includes('--inspektera')
      ? inspektera()
    : i > 0
      ? Promise.resolve(sammanfattaIgen(process.argv[i + 1]))
      : main();
  korning.catch((e) => {
    console.error(e?.message ?? e);
    process.exit(1);
  });
}
