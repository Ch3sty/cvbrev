/**
 * Rena funktioner bakom Översikt (skissen 2026-12-29): meningen om vad som
 * är uppsagt, kurvans och trattens form, raderna i "Behöver dig" och
 * jämförelsen för gårdagen. Ingen databas och inget Stripe, så att testerna
 * kör dem rakt av.
 */

import type { DagligaMetrik } from '@/lib/admin/collect';
import { MATSTART } from '@/lib/admin/tomt';
import { DYGN_MS, svenskDag } from './sedanIgar';

// ---------------------------------------------------------------------------
// Ord och datum
// ---------------------------------------------------------------------------

const TALORD = ['Noll', 'En', 'Två', 'Tre', 'Fyra', 'Fem', 'Sex', 'Sju', 'Åtta', 'Nio', 'Tio', 'Elva', 'Tolv'];
const MANADER = [
  'januari', 'februari', 'mars', 'april', 'maj', 'juni',
  'juli', 'augusti', 'september', 'oktober', 'november', 'december',
];
const VECKODAGAR = ['söndagen', 'måndagen', 'tisdagen', 'onsdagen', 'torsdagen', 'fredagen', 'lördagen'];

/** "Fem" upp till tolv, sedan siffror. */
export function antalOrd(n: number): string {
  return TALORD[n] ?? n.toLocaleString('sv-SE');
}

/** Mitt på dagen UTC, så att sommartiden aldrig flyttar en svensk dag. */
function middag(dag: string): Date {
  return new Date(`${dag}T12:00:00Z`);
}

export function flyttaDag(dag: string, antal: number): string {
  const d = middag(dag);
  d.setUTCDate(d.getUTCDate() + antal);
  return d.toISOString().slice(0, 10);
}

export function dagarMellan(fran: string, till: string): number {
  return Math.round((middag(till).getTime() - middag(fran).getTime()) / DYGN_MS);
}

/** "14 januari" */
export function datumUt(dag: string): string {
  const d = middag(dag);
  return `${d.getUTCDate()} ${MANADER[d.getUTCMonth()]}`;
}

/** "14 jan" */
export function datumSmal(dag: string): string {
  const d = middag(dag);
  return `${d.getUTCDate()} ${MANADER[d.getUTCMonth()].slice(0, 3)}`;
}

export function veckodagen(dag: string): string {
  return VECKODAGAR[middag(dag).getUTCDay()];
}

function mandag(dag: string): string {
  return flyttaDag(dag, -((middag(dag).getUTCDay() + 6) % 7));
}

/** ISO-veckans nummer. */
export function veckonummer(dag: string): number {
  const torsdag = flyttaDag(mandag(dag), 3);
  return Math.floor(dagarMellan(`${torsdag.slice(0, 4)}-01-01`, torsdag) / 7) + 1;
}

function heltal(v: unknown): number | null {
  if (v === null || v === undefined) return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

const kr = (n: number) => `${Math.round(n).toLocaleString('sv-SE')} kr`;

// ---------------------------------------------------------------------------
// Period
// ---------------------------------------------------------------------------

export const PERIODER = [
  { nyckel: '1m', etikett: '1 mån', dagar: 30 },
  { nyckel: '3m', etikett: '3 mån', dagar: 90 },
  { nyckel: '1ar', etikett: '1 år', dagar: 365 },
] as const;

export type Period = (typeof PERIODER)[number];

/** Perioden ur adressen. Okända värden ger tre månader. */
export function periodFranSok(v: string | string[] | undefined): Period {
  const n = Array.isArray(v) ? v[0] : v;
  return PERIODER.find((p) => p.nyckel === n) ?? PERIODER[1];
}

// ---------------------------------------------------------------------------
// Uppsagt
// ---------------------------------------------------------------------------

export interface SlutSteg {
  /** Svensk dag då beloppet försvinner. */
  dag: string;
  kr: number;
}

/**
 * Meningen under intäkten. null som kvar betyder att Stripe inte svarade:
 * då står bara antalet, som kommer ur kundregistret.
 */
export function uppsagtText(antal: number, kvarKr: number | null, sista: string | null): string {
  if (antal <= 0) return 'Ingen har sagt upp. Allt förnyas som det ser ut nu.';
  const borjan = `${antalOrd(antal)} har sagt upp.`;
  if (kvarKr === null) return `${borjan} Stripe svarade inte, så beloppet saknas just nu.`;
  return `${borjan} Om ingen ny köper är det ${kr(kvarKr)} kvar${sista ? ` den ${datumUt(sista)}` : ''}.`;
}

/** "Fem kunder slutar i januari", eller "slutar snart" över flera månader. */
export function slutarRubrik(dagar: string[]): string {
  if (!dagar.length) return 'Ingen kund slutar just nu';
  const manader = new Set(dagar.map((d) => d.slice(0, 7)));
  const vem = `${antalOrd(dagar.length)} ${dagar.length === 1 ? 'kund' : 'kunder'}`;
  return manader.size === 1 ? `${vem} slutar i ${MANADER[middag(dagar[0]).getUTCMonth()]}` : `${vem} slutar snart`;
}

// ---------------------------------------------------------------------------
// Kurvan
// ---------------------------------------------------------------------------

export interface KurvPunkt {
  dag: string;
  kr: number;
}

/**
 * Intäkten per dag inom perioden, äldst först. Dagar före mätstarten är
 * efterfyllda med ett och samma värde och ritas aldrig. Dagar utan mätning
 * hoppas över.
 */
export function kurvSerie(
  rader: Array<Pick<DagligaMetrik, 'dag' | 'mrr_ore'>>,
  idag: string,
  dagar: number,
  idagKr: number | null
): KurvPunkt[] {
  const fran = flyttaDag(idag, -dagar);
  const ut = rader
    .map((r) => ({ dag: String(r.dag), ore: heltal(r.mrr_ore) }))
    .filter((r): r is { dag: string; ore: number } => r.ore !== null)
    .filter((r) => r.dag >= fran && r.dag >= MATSTART.mrr && r.dag < idag)
    .map((r) => ({ dag: r.dag, kr: Math.round(r.ore / 100) }))
    .sort((a, b) => a.dag.localeCompare(b.dag));
  if (idagKr !== null) ut.push({ dag: idag, kr: idagKr });
  return ut;
}

export interface KurvMatt {
  bredd: number;
  hojd: number;
  vanster: number;
  hoger: number;
  topp: number;
  botten: number;
}

export interface KurvForm {
  linje: string;
  yta: string;
  prognos: string | null;
  nu: { x: number; y: number };
  slut: { x: number; y: number; kr: number } | null;
  rutnat: Array<{ y: number; text: string }>;
  /** Läge i sidled för en dag. */
  x: (dag: string) => number;
}

/** 0, 500, "1 k", "1,5 k". */
export function axelText(v: number): string {
  return v < 1000 ? String(v) : `${(v / 1000).toLocaleString('sv-SE')} k`;
}

/** Ett jämnt steg som ger högst tre linjer över noll. */
export function axelSteg(max: number): number {
  for (let bas = 100; ; bas *= 10) {
    for (const f of [1, 2, 5]) if (max / (bas * f) <= 3) return bas * f;
  }
}

/**
 * Kurvans former. horisont är sista dagen på axeln: när den sista uppsagda
 * slutar. Skickas den med redan innan Stripe svarat står kurvan still när
 * prognosen kommer.
 */
export function kurvForm(
  serie: KurvPunkt[],
  steg: SlutSteg[],
  horisont: string | null,
  m: KurvMatt
): KurvForm | null {
  if (serie.length < 2) return null;
  const forst = serie[0].dag;
  const nuDag = serie[serie.length - 1];
  const framtid = horisont && horisont > nuDag.dag ? horisont : null;
  // Lite luft efter sista trappsteget, så att nivån den landar på syns.
  const spann = dagarMellan(forst, nuDag.dag);
  const sista = framtid ? flyttaDag(framtid, Math.max(1, Math.round(spann * 0.04))) : nuDag.dag;
  const total = Math.max(1, dagarMellan(forst, sista));
  const max = Math.max(1, ...serie.map((p) => p.kr));

  const r = (n: number) => Math.round(n * 10) / 10;
  const x = (dag: string) => r(m.vanster + (dagarMellan(forst, dag) / total) * (m.hoger - m.vanster));
  const y = (v: number) => r(m.botten - (v / max) * (m.botten - m.topp));

  const linje = serie.map((p, i) => `${i ? 'L' : 'M'}${x(p.dag)} ${y(p.kr)}`).join(' ');
  const yta = `${linje} L${x(nuDag.dag)} ${m.botten} L${x(forst)} ${m.botten}Z`;

  let prognos: string | null = null;
  let kvar = nuDag.kr;
  const kommande = steg.filter((s) => s.dag >= nuDag.dag).sort((a, b) => a.dag.localeCompare(b.dag));
  if (kommande.length && framtid) {
    prognos = `M${x(nuDag.dag)} ${y(kvar)}`;
    for (const s of kommande) {
      prognos += ` H${x(s.dag)}`;
      kvar = Math.max(0, kvar - s.kr);
      prognos += ` V${y(kvar)}`;
    }
    prognos += ` H${m.hoger}`;
  }

  const enhet = axelSteg(max);
  const rutnat: KurvForm['rutnat'] = [];
  for (let v = 0; v <= max; v += enhet) rutnat.push({ y: y(v), text: axelText(v) });

  return {
    linje,
    yta,
    prognos,
    nu: { x: x(nuDag.dag), y: y(nuDag.kr) },
    slut: prognos ? { x: m.hoger, y: y(kvar), kr: kvar } : null,
    rutnat,
    x,
  };
}

// ---------------------------------------------------------------------------
// I går
// ---------------------------------------------------------------------------

export interface GarTal {
  nu: number | null;
  da: number | null;
}

export interface Gar {
  dag: string;
  arIgar: boolean;
  jamfor: string;
  konton: GarTal;
  tester: GarTal;
  inne: GarTal;
}

/** Senaste hela dygnet med siffror, mot samma veckodag veckan före. */
export function garTal(rader: DagligaMetrik[], idag: string): Gar | null {
  const per = new Map(rader.map((r) => [String(r.dag), r]));
  const igar = flyttaDag(idag, -1);
  const dag = [...per.keys()]
    .filter((d) => d <= igar && heltal(per.get(d)?.new_accounts) !== null)
    .sort()
    .pop();
  if (!dag) return null;
  const forra = per.get(flyttaDag(dag, -7));
  const nu = per.get(dag);
  const t = (k: 'new_accounts' | 'tests_completed' | 'active_users'): GarTal => ({
    nu: heltal(nu?.[k]),
    da: heltal(forra?.[k]),
  });
  return {
    dag,
    arIgar: dag === igar,
    jamfor: `Jämfört med ${dag === igar ? 'förra ' : ''}${veckodagen(dag)}${dag === igar ? '' : ' veckan före'}`,
    konton: t('new_accounts'),
    tester: t('tests_completed'),
    inne: t('active_users'),
  };
}

export interface KopUnderlag {
  tid: string;
  beloppOre: number;
  typ: 'engangs' | 'lopande';
  ny: boolean;
  aterbetalning: boolean;
  internt: boolean;
}

export interface KopDag {
  antal: number;
  ore: number;
  fornyelser: number;
}

/**
 * Köpen en svensk dag. En förnyelse är inget köp och räknas för sig, annars
 * ser en dag med tre dragningar ut som en dag med tre nya kunder.
 */
export function kopDag(rader: KopUnderlag[], dag: string): KopDag {
  const ut: KopDag = { antal: 0, ore: 0, fornyelser: 0 };
  for (const r of rader) {
    if (r.internt || r.aterbetalning || svenskDag(r.tid) !== dag) continue;
    if (r.typ === 'lopande' && !r.ny) ut.fornyelser += 1;
    else {
      ut.antal += 1;
      ut.ore += r.beloppOre;
    }
  }
  return ut;
}

// ---------------------------------------------------------------------------
// Från besök till köp
// ---------------------------------------------------------------------------

export interface FunnelRad {
  vecka: string;
  steg: string;
  antal: number;
}

export interface TrattSteg {
  nyckel: 'besok' | 'konton' | 'kopsteg' | 'kop';
  etikett: string;
  nu: number | null;
  fore: number | null;
}

export interface TrattVecka {
  vecka: number;
  foreVecka: number;
  steg: TrattSteg[];
}

/**
 * Senaste hela veckan mot veckan före. Besökare och köpsteg kommer ur
 * PostHog, konton och köp ur dagsraderna, som räknar allt.
 */
export function trattVecka(funnel: FunnelRad[], rader: DagligaMetrik[], idag: string): TrattVecka {
  const v = flyttaDag(mandag(idag), -7);
  const f = flyttaDag(v, -7);
  const ur = (vecka: string, steg: string) =>
    heltal(funnel.find((r) => String(r.vecka) === vecka && r.steg === steg)?.antal);
  const sum = (vecka: string, k: 'new_accounts' | 'new_paying') => {
    const varden = rader
      .filter((r) => mandag(String(r.dag)) === vecka)
      .map((r) => heltal(r[k]))
      .filter((n): n is number => n !== null);
    return varden.length ? varden.reduce((a, b) => a + b, 0) : null;
  };
  return {
    vecka: veckonummer(v),
    foreVecka: veckonummer(f),
    steg: [
      { nyckel: 'besok', etikett: 'besökare', nu: ur(v, 'pageview'), fore: ur(f, 'pageview') },
      { nyckel: 'konton', etikett: 'nya konton', nu: sum(v, 'new_accounts'), fore: sum(f, 'new_accounts') },
      { nyckel: 'kopsteg', etikett: 'öppnade köpsteget', nu: ur(v, 'purchase_step_viewed'), fore: ur(f, 'purchase_step_viewed') },
      { nyckel: 'kop', etikett: 'köpte', nu: sum(v, 'new_paying'), fore: sum(f, 'new_paying') },
    ],
  };
}

/**
 * Trattens höjd per steg. Talen spänner över tre tiopotenser, så höjden är
 * dämpad: ett rakt mått hade gjort allt efter besökarna till ett hårstrå.
 */
export function trattHojder(varden: Array<number | null>, max = 140, min = 8): number[] {
  const storst = Math.max(1, ...varden.map((v) => v ?? 0));
  return varden.map((v) => (v ? Math.max(min, Math.round(max * Math.pow(v / storst, 0.4))) : min / 2));
}

/** Formen som en sluten bana, med ett steg per lika bred del. */
export function trattBana(hojder: number[], bredd: number, mitt: number): string {
  const e = [...hojder, hojder[hojder.length - 1]];
  const del = bredd / hojder.length;
  let upp = `M0 ${mitt - e[0] / 2}`;
  let ner = ` L${bredd} ${mitt + e[e.length - 1] / 2}`;
  for (let i = 0; i < hojder.length; i++) {
    const m = (i + 0.5) * del;
    upp += ` C${m} ${mitt - e[i] / 2} ${m} ${mitt - e[i + 1] / 2} ${(i + 1) * del} ${mitt - e[i + 1] / 2}`;
  }
  for (let i = hojder.length - 1; i >= 0; i--) {
    const m = (i + 0.5) * del;
    ner += ` C${m} ${mitt + e[i + 1] / 2} ${m} ${mitt + e[i] / 2} ${i * del} ${mitt + e[i] / 2}`;
  }
  return `${upp}${ner}Z`;
}

// ---------------------------------------------------------------------------
// Behöver dig
// ---------------------------------------------------------------------------

export interface GoogleVecka {
  vecka: number;
  foreVecka: number;
  klick: number;
  fore: number;
}

/** Senaste två hela veckorna där alla sju dagar har klick från Google. */
export function googleVeckor(rader: Array<Pick<DagligaMetrik, 'dag' | 'gsc_clicks'>>): GoogleVecka | null {
  const per = new Map<string, { n: number; s: number }>();
  for (const r of rader) {
    const k = heltal(r.gsc_clicks);
    if (k === null) continue;
    const m = mandag(String(r.dag));
    const v = per.get(m) ?? { n: 0, s: 0 };
    v.n += 1;
    v.s += k;
    per.set(m, v);
  }
  const senaste = [...per.keys()].filter((m) => per.get(m)!.n === 7).sort().pop();
  if (!senaste) return null;
  const f = flyttaDag(senaste, -7);
  const fore = per.get(f);
  if (!fore || fore.n !== 7) return null;
  return { vecka: veckonummer(senaste), foreVecka: veckonummer(f), klick: per.get(senaste)!.s, fore: fore.s };
}

/** Ett fall på en femtedel eller mer är värt att titta på. */
export const GOOGLE_FALL = 0.8;
/** Så här nära förnyelsen räknas en tyst kund. */
export const FORNYAS_DAGAR = 3;
/** Så länge utan besök är en tyst kund. */
export const TYST_DAGAR = 14;

export interface TystKund {
  id: string;
  /** Svensk dag för nästa förnyelse. */
  dag: string;
}

export interface BehoverUnderlag {
  idag: string;
  tysta: TystKund[];
  /** Kunder vars förnyelse Stripe inte fått betalt för. */
  obetalda: string[];
  /** Misslyckade betalningar på sju dagar. */
  misslyckade7: number;
  google: GoogleVecka | null;
  rapporter: { antal: number; felFacit: number };
  /** Kunder som skrivit varför de slutar. */
  svar: string[];
  fel24: number;
  timmarSedanInsamling: number | null;
}

export interface BehoverRad {
  nyckel: string;
  ikon: 'klocka' | 'trafik' | 'flagga' | 'penna' | 'mynt' | 'drift';
  rubrik: string;
  text: string;
  href: string;
}

const kundkort = (ids: string[], annars: string) => (ids.length === 1 ? `/admin/anvandare/${ids[0]}` : annars);

function nar(dagar: string[], idag: string): string {
  const olika = new Set(dagar);
  if (olika.size > 1) return `inom ${antalOrd(FORNYAS_DAGAR).toLowerCase()} dagar`;
  const d = dagarMellan(idag, dagar[0]);
  return d <= 0 ? 'i dag' : d === 1 ? 'i morgon' : `den ${datumUt(dagar[0])}`;
}

/** Raderna, det som kostar pengar eller stoppar något först. */
export function behoverRader(u: BehoverUnderlag): BehoverRad[] {
  const ut: BehoverRad[] = [];
  if (u.obetalda.length) {
    const n = u.obetalda.length;
    ut.push({
      nyckel: 'obetalda',
      ikon: 'mynt',
      rubrik: `${n} ${n === 1 ? 'förnyelse är obetald' : 'förnyelser är obetalda'}`,
      text: 'Stripe har inte fått igenom betalningen',
      href: kundkort(u.obetalda, '/admin/intakter'),
    });
  } else if (u.misslyckade7 > 0) {
    ut.push({
      nyckel: 'misslyckade',
      ikon: 'mynt',
      rubrik: `${u.misslyckade7} ${u.misslyckade7 === 1 ? 'betalning' : 'betalningar'} misslyckades`,
      text: 'Senaste sju dagarna',
      href: '/admin/intakter',
    });
  }
  if (u.timmarSedanInsamling === null || u.timmarSedanInsamling > 26) {
    ut.push({
      nyckel: 'insamling',
      ikon: 'drift',
      rubrik: 'Siffrorna är inte uppdaterade',
      text:
        u.timmarSedanInsamling === null
          ? 'Nattens insamling har aldrig kört'
          : `Senast för ${u.timmarSedanInsamling} timmar sedan`,
      href: '/admin/drift',
    });
  }
  if (u.fel24 > 0) {
    ut.push({ nyckel: 'fel', ikon: 'drift', rubrik: `${u.fel24} fel senaste dygnet`, text: 'Se vad som gick fel', href: '/admin/drift' });
  }
  if (u.tysta.length) {
    ut.push({
      nyckel: 'tysta',
      ikon: 'klocka',
      rubrik: `${u.tysta.length} förnyas ${nar(u.tysta.map((t) => t.dag), u.idag)}`,
      text: 'Har inte varit inne på två veckor',
      href: kundkort(u.tysta.map((t) => t.id), '/admin/anvandare?grupp=betalande'),
    });
  }
  if (u.google && u.google.fore > 0 && u.google.klick <= u.google.fore * GOOGLE_FALL) {
    const g = u.google;
    ut.push({
      nyckel: 'google',
      ikon: 'trafik',
      rubrik: `Google: ${g.fore.toLocaleString('sv-SE')} till ${g.klick.toLocaleString('sv-SE')} klick`,
      text: `Vecka ${g.vecka} mot vecka ${g.foreVecka}`,
      href: '/admin/trafik',
    });
  }
  if (u.rapporter.antal > 0) {
    const { antal, felFacit } = u.rapporter;
    ut.push({
      nyckel: 'rapporter',
      ikon: 'flagga',
      rubrik: `${antal} ${antal === 1 ? 'rapport' : 'rapporter'} om testfrågor`,
      text: felFacit > 0 ? `${antalOrd(felFacit)} säger att facit är fel` : 'Ingen säger att facit är fel',
      href: '/admin/fragor',
    });
  }
  if (u.svar.length) {
    const n = u.svar.length;
    ut.push({
      nyckel: 'svar',
      ikon: 'penna',
      rubrik: `${n} ${n === 1 ? 'kund' : 'kunder'} har skrivit varför`,
      text: n === 1 ? 'Läs svaret' : 'Läs vad de svarade',
      href: kundkort(u.svar, '/admin/intakter'),
    });
  }
  return ut;
}
