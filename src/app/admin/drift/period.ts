/**
 * Rena funktioner bakom Drifts period, rutor och logg (skissen 2026-12-29).
 * Ingen databas, så att testerna kör dem rakt av.
 */

import { antalOrd, dagarMellan, datumSmal, datumUt, flyttaDag } from '@/app/api/admin/oversikt/vy';
import { svenskDag } from '@/app/api/admin/oversikt/sedanIgar';
import { klockslag } from '@/lib/admin/tomt';
import type { IkonNamn } from '@/components/admin/ny/Ikoner';
import type { DelstegStatus } from './status';

export const PERIODER = [7, 30, 90] as const;

export function periodFranSok(v: string | string[] | undefined): number {
  const n = Number(Array.isArray(v) ? v[0] : v);
  return (PERIODER as readonly number[]).includes(n) ? n : 30;
}

// ---------------------------------------------------------------------------
// Felen
// ---------------------------------------------------------------------------

export interface FelPost {
  kalla: string;
  rutt: string | null;
  meddelande: string;
  antal: number;
  tid: string;
}

export interface FelDag {
  dag: string;
  antal: number;
  kallor: string[];
}

/** En ruta per svensk dag, äldst först, med i dag sist. */
export function felPerDag(fel: FelPost[], idag: string, dagar: number): FelDag[] {
  const per = new Map<string, FelDag>();
  for (let i = dagar - 1; i >= 0; i--) {
    const dag = flyttaDag(idag, -i);
    per.set(dag, { dag, antal: 0, kallor: [] });
  }
  for (const f of fel) {
    const d = per.get(svenskDag(f.tid));
    if (!d) continue;
    d.antal += f.antal;
    if (!d.kallor.includes(f.kalla)) d.kallor.push(f.kalla);
  }
  return [...per.values()];
}

/** "Ett fel på 30 dagar", "Inga fel på 7 dagar". */
export function felRubrik(antal: number, dagar: number): string {
  if (antal === 0) return `Inga fel på ${dagar} dagar`;
  return `${antal === 1 ? 'Ett' : antalOrd(antal)} fel på ${dagar} dagar`;
}

const VAD: Record<string, string> = {
  cron: 'nattjobb misslyckades',
  route: 'anrop misslyckades',
  edge: 'bakgrundsjobb misslyckades',
  auth: 'inloggning misslyckades',
};

/** "1 dec: ett nattjobb misslyckades", eller "1 dec: 3 fel". */
export function felDagText(d: FelDag): string {
  if (d.antal === 0) return `${datumSmal(d.dag)}: inga fel`;
  const vad = d.kallor.length === 1 ? VAD[d.kallor[0]] : undefined;
  if (d.antal === 1) {
    return `${datumSmal(d.dag)}: ${vad ? `${d.kallor[0] === 'auth' ? 'en' : 'ett'} ${vad}` : 'ett fel'}`;
  }
  return `${datumSmal(d.dag)}: ${d.antal} fel`;
}

export interface FelGrupp {
  plats: string;
  kalla: string;
  antal: number;
  senaste: string;
  meddelande: string;
}

/** Felen under perioden per plats, flest först. Senaste meddelandet visas. */
export function felPerPlats(fel: FelPost[]): FelGrupp[] {
  const per = new Map<string, FelGrupp>();
  for (const f of fel) {
    const plats = f.rutt ?? (f.kalla === 'cron' ? 'Nattjobbet' : 'Okänd plats');
    const nyckel = `${plats}|${f.kalla}`;
    const g = per.get(nyckel);
    if (!g) per.set(nyckel, { plats, kalla: f.kalla, antal: f.antal, senaste: f.tid, meddelande: f.meddelande });
    else {
      g.antal += f.antal;
      if (f.tid > g.senaste) {
        g.senaste = f.tid;
        g.meddelande = f.meddelande;
      }
    }
  }
  return [...per.values()].sort((a, b) => b.antal - a.antal || b.senaste.localeCompare(a.senaste));
}

// ---------------------------------------------------------------------------
// Rutorna
// ---------------------------------------------------------------------------

export interface Statusruta {
  namn: string;
  text: string;
  lage: 'ok' | 'fel' | 'saknas';
}

/** "I natt kl. 02.32", "I dag kl. 14.10" eller "28 dec kl. 02.21". */
export function insamladText(iso: string | null, idag: string): string {
  if (!iso) return 'Aldrig hämtat';
  const kl = klockslag(iso);
  const dag = svenskDag(iso);
  if (dag !== idag) return `${datumSmal(dag)} kl. ${kl}`;
  return `${Number(kl.slice(0, 2)) < 6 ? 'I natt' : 'I dag'} kl. ${kl}`;
}

/**
 * Sex rutor: de fyra källorna, och de två delar som ännu inte skriver sina
 * fel till loggen. De två sista är sanna så länge kassan, CV och brev inte
 * anropar loggaFel; när de gör det ska de räknas ur loggen i stället.
 */
export function statusrutor(delsteg: DelstegStatus[], insamlad: string | null, idag: string): Statusruta[] {
  const per = new Map(delsteg.map((d) => [d.namn, d]));
  const kalla = (namn: DelstegStatus['namn'], visat: string, text: (d: DelstegStatus) => string): Statusruta => {
    const d = per.get(namn);
    if (!d) return { namn: visat, text: 'Gick inte att läsa', lage: 'fel' };
    if (d.ok) return { namn: visat, text: text(d), lage: 'ok' };
    return { namn: visat, text: d.dag ? `Senast ${datumUt(d.dag)}` : 'Inga siffror', lage: 'fel' };
  };
  return [
    kalla('Stripe', 'Stripe', () => insamladText(insamlad, idag)),
    kalla('Supabase', 'Konton och tester', () => insamladText(insamlad, idag)),
    kalla('PostHog', 'Besök', (d) => datumUt(d.dag!)),
    kalla('GSC', 'Google', (d) => {
      const n = Math.max(0, dagarMellan(d.dag!, idag));
      return `${datumUt(d.dag!)}${n ? `, ${antalOrd(n).toLowerCase()} ${n === 1 ? 'dag' : 'dagar'} efter` : ''}`;
    }),
    { namn: 'Kassan', text: 'Rapporterar inte fel än', lage: 'saknas' },
    { namn: 'CV och brev', text: 'Rapporterar inte fel än', lage: 'saknas' },
  ];
}

export function statusRubrik(rutor: Statusruta[], timmarSedan: number | null): string {
  if (timmarSedan === null) return 'Siffrorna har aldrig hämtats';
  if (timmarSedan > 26) return 'Siffrorna är inte uppdaterade';
  const fel = rutor.filter((r) => r.lage === 'fel');
  if (!fel.length) return 'Siffrorna är uppdaterade';
  if (fel.length === 1) return `Siffror saknas från ${fel[0].namn === 'Stripe' || fel[0].namn === 'Google' ? fel[0].namn : fel[0].namn.toLowerCase()}`;
  return 'Siffror saknas från flera håll';
}

// ---------------------------------------------------------------------------
// Vad du har gjort
// ---------------------------------------------------------------------------

export interface LoggRad {
  id: string;
  typ: string;
  beskrivning: string;
  userId: string | null;
  tid: string;
  /** Saknas före migreringen. Då skrevs raden först när allt var klart. */
  status: string;
}

/** Raden ur databasen, med eller utan migreringens kolumner. */
export function loggRad(r: Record<string, unknown>): LoggRad {
  const typ = String(r.action_type ?? '');
  return {
    id: String(r.id),
    typ,
    beskrivning: String(r.description ?? '').trim() || TYPNAMN[typ] || 'Ändring utan beskrivning',
    userId: typeof r.target_user_id === 'string' ? r.target_user_id : null,
    tid: String(r.created_at),
    status: typeof r.status === 'string' ? r.status : 'klar',
  };
}

const TYPNAMN: Record<string, string> = {
  aterbetalning: 'Återbetalning',
  avsluta: 'Avslutade en prenumeration',
  angra_uppsagning: 'Tog tillbaka en uppsägning',
  fler_dagar: 'Gav fler dagar',
  mejl: 'Skickade mejl',
  erbjudande: 'Skickade ett erbjudande',
  losenordslank: 'Skickade en ny lösenordslänk',
  hamta_uppgifter: 'Hämtade uppgifter',
  anteckning: 'Skrev en anteckning',
  radera: 'Raderade ett konto',
  rapport_hanterad: 'Hanterade en rapport',
};

const IKON: Record<string, IkonNamn> = {
  aterbetalning: 'mynt',
  avsluta: 'kryss',
  angra_uppsagning: 'ater',
  fler_dagar: 'plus',
  mejl: 'mejl',
  erbjudande: 'mejl',
  losenordslank: 'las',
  hamta_uppgifter: 'ner',
  anteckning: 'penna',
  radera: 'kryss',
  rapport_hanterad: 'flagga',
};

export function loggIkon(typ: string): IkonNamn {
  return IKON[typ] ?? 'penna';
}

export function loggUtfall(status: string): { text: string; ton: 'klar' | 'fel' | 'vantar' } {
  if (status === 'misslyckad') return { text: 'Misslyckades', ton: 'fel' };
  if (status === 'paborjad') return { text: 'Påbörjad', ton: 'vantar' };
  return { text: 'Klar', ton: 'klar' };
}

/**
 * Loggen som fil för Excel: semikolon, och ett citattecken framför celler
 * som annars hade tolkats som en formel. Bara konto-id, aldrig namn.
 */
export function loggCsv(rader: LoggRad[]): string {
  const cell = (v: string) => `"${(/^[=+\-@\t\r]/.test(v) ? `'${v}` : v).replace(/"/g, '""')}"`;
  const alla = [
    ['Tid', 'Åtgärd', 'Konto', 'Utfall'],
    ...rader.map((r) => [
      `${svenskDag(r.tid)} ${klockslag(r.tid)}`,
      r.beskrivning,
      r.userId ?? '',
      loggUtfall(r.status).text,
    ]),
  ];
  return `\uFEFF${alla.map((r) => r.map(cell).join(';')).join('\r\n')}\r\n`;
}
