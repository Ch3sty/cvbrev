import 'server-only';

/**
 * En rapport med allt som behövs för att avgöra den: svaret i testet där den
 * skickades, hur alla andra har svarat och övriga rapporter på frågan.
 */

import { med, tal } from '@/lib/numeriskV6/rita';
import { getSupabaseAdmin } from '@/lib/supabase/admin';
import { ALLA_MATRISFRAGOR } from '@/lib/logicTestV7/selectQuestions.v7';
import type { LayeredQuestion } from '@/lib/logicTestV7/layered.v7';
import { hittaFigurFraga } from '@/lib/figurserierV1/fragor.server';
import type { SerieFraga } from '@/lib/figurserierV1/types';
import { hittaDeduktivFraga } from '@/lib/deduktivV1/fragor.server';
import type { DeduktivFraga } from '@/lib/deduktivV1/types';
import { arBrade } from '@/lib/deduktivV1/d6/typer';
import { hittaTalserie, talserieMisstag } from '@/lib/talserierV1/fragor.server';
import { arV6 } from '@/lib/talserierV1/select';
import { m, talUrSvar } from '@/lib/talserierV1/m6/rita';
import { hittaSpatial } from '@/lib/spatialV1/fragor.server';
import { hittaOrd } from '@/lib/ordforradV1/fragor.server';
import { hittaUnderlagsfraga } from '@/lib/fragor/visning.server';
import { UNDERLAG_TESTTYPER, underlagStatistik } from '@/lib/tests/klassiskStatistik';
import { arUuid } from '@/components/admin/tester/berakning';
import { visaKind, type VisaKind } from './visaKind';

const BOKSTAV = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
const bokstaver = (n: number) => BOKSTAV.slice(0, n);

export interface FragaFakta {
  /** Alternativens etiketter i bankens ordning. */
  etiketter: string[];
  /** Svaret byggs eller läggs ut: inga alternativ. */
  bygg?: boolean;
  /** Facits plats. */
  ratt: number;
  /** Vad som är fel med varje alternativ, tomt för facit. */
  misstag: string[];
}

/** Alternativen och facit för en fråga, null när den inte finns i banken. */
export function fragaFakta(kind: VisaKind, id: string): FragaFakta | null {
  if (kind === 'verbal' || kind === 'numerisk') {
    const u = hittaUnderlagsfraga(kind, id);
    if (!u) return null;
    if (u.num6) {
      const q = u.num6.fraga;
      if (q.options.length) return { etiketter: q.options.map((o) => o.text), ratt: q.options.findIndex((o) => o.id === q.correctAnswerId), misstag: q.facit6.fel.map((x) => x?.text ?? '') };
      // Fria svar: statistiken räknar det rätta, upp till åtta kända fel och övriga (numeriskV6/bank.ts plats6).
      const kanda = q.facit6.form === 'r' ? [] : q.facit6.fel.slice(0, 8);
      const luckor = Array.from({ length: 8 - kanda.length }, () => null);
      return {
        etiketter: [q.facit6.facittext, ...kanda.map((x) => med(tal(x?.v ?? 0), q.facit6.enhet)), ...luckor.map(() => ''), 'Annat svar'],
        ratt: 0,
        misstag: ['', ...kanda.map((x) => x?.text ?? ''), ...luckor.map(() => ''), ''],
      };
    }
    // Platserna är desamma som i klassiskStatistik: Sant 0, Falskt 1, Går inte att avgöra 2.
    if (!u.alternativ) return { etiketter: ['Sant', 'Falskt', 'Går inte att avgöra'], ratt: ['true', 'false', 'cannot_say'].indexOf(u.facit ?? ''), misstag: [] };
    return { etiketter: u.alternativ.map((a) => a.text), ratt: u.alternativ.findIndex((a) => a.ratt), misstag: [] };
  }
  if (kind === 'ordforrad') {
    const q = hittaOrd(id);
    return q ? { etiketter: q.options, ratt: q.correctAnswer, misstag: q.misstag } : null;
  }
  if (kind === 'talserie') {
    const t = hittaTalserie(id);
    if (!t) return null;
    if (!arV6(t)) return { etiketter: bokstaver(t.options.length), ratt: t.correctAnswer, misstag: t.misstag };
    // Två tal: varje svar är 5 × första platsen + andra platsen.
    const tal = (kod: number) => talUrSvar(t, kod);
    const koder = Array.from({ length: t.form === 'par' ? 25 : 5 }, (_, i) => i);
    return { etiketter: koder.map((i) => tal(i)?.map(m).join(' och ') ?? ''), ratt: koder.findIndex((i) => tal(i)?.every((v, j) => v === t.facit[j])), misstag: koder.map((i) => talserieMisstag(t, i) ?? '') };
  }
  const q =
    kind === 'matris'
      ? (ALLA_MATRISFRAGOR as LayeredQuestion[]).find((x) => x.id === id)
      : kind === 'figurserie'
        ? hittaFigurFraga(id)
        : kind === 'deduktiv'
          ? hittaDeduktivFraga(id)
          : hittaSpatial(id);
  if (!q) return null;
  if ('fraga6' in q && q.fraga6) {
    const f = q as SerieFraga;
    // Bygg själv: svaret är en egen figur, så det finns inga alternativ att räkna, bara den rätta.
    if (f.form === 'bygg') {
      const etiketter: string[] = [];
      etiketter[f.correctAnswer] = 'den rätta figuren';
      return { etiketter, ratt: f.correctAnswer, misstag: [], bygg: true };
    }
    if (f.form === 'bryter') return { etiketter: f.rad.map((_, i) => `Figur ${i + 1}`), ratt: f.correctAnswer, misstag: f.misstag ?? [] };
  }
  if (kind === 'deduktiv') {
    const f = (q as DeduktivFraga).fraga6;
    // Svaret är en placering, så det finns inga alternativ att räkna, bara den rätta.
    if (f && arBrade(f.sort)) {
      const etiketter: string[] = [];
      etiketter[q.correctAnswer] = 'den rätta lösningen';
      return { etiketter, ratt: q.correctAnswer, misstag: [], bygg: true };
    }
  }
  const antal = 'form' in q && q.form === 'bryter' && 'rad' in q ? q.rad.length : q.options.length;
  return { etiketter: bokstaver(antal), ratt: q.correctAnswer, misstag: q.misstag ?? [] };
}

export interface GivetSvar {
  /** Plats i banken, -1 för Vet inte. */
  valt: number;
  /** Platsen användaren såg, null när alternativen inte blandades. */
  visat: number | null;
  ratt: boolean;
  sekunder: number | null;
}

/** Svaret på frågan i en sessions answers, null när det inte finns där. */
export function hittaSvar(answers: unknown, qId: string, testType: string | null): GivetSvar | null {
  if (!Array.isArray(answers)) return null;
  const rad = answers.find((a) => a && typeof a === 'object' && (a as { q_id?: unknown }).q_id === qId) as Record<string, unknown> | undefined;
  if (rad) {
    return {
      valt: typeof rad.selected === 'number' && rad.selected >= 0 ? rad.selected : -1,
      visat: typeof rad.visat === 'number' ? rad.visat : null,
      ratt: rad.correct === true,
      sekunder: typeof rad.time_spent === 'number' ? rad.time_spent : null,
    };
  }
  // De äldre verbala och numeriska testen sparar svaren på ett annat sätt.
  const kind = testType ? UNDERLAG_TESTTYPER[testType] : undefined;
  const s = kind ? underlagStatistik(answers, kind).find((x) => x.fraga_id === qId) : undefined;
  return s ? { valt: s.selected, visat: null, ratt: s.correct, sekunder: s.tid_s } : null;
}

export interface EnRapport {
  id: string;
  user_id: string;
  q_id: string;
  kind: VisaKind;
  orsak: string;
  kommentar: string | null;
  created_at: string;
  hanterad_at: string | null;
  hanterad_utfall: string | null;
}

export interface RapportData {
  rapport: EnRapport;
  /** Övriga rapporter på samma fråga, nyast först. */
  andra: EnRapport[];
  harSession: boolean;
  svar: GivetSvar | null;
  statistik: { antal: number; ratt: number; val: Record<string, unknown> } | null;
  /** Delar som databasen inte svarade på. De får inte se ut som tomma. */
  lasfel: { andra: boolean; svar: boolean; statistik: boolean };
}

const FALT = 'id, user_id, q_id, session_id, test_kind, orsak, kommentar, created_at, hanterad_at, hanterad_utfall';

function tillRapport(r: Record<string, unknown>): EnRapport {
  const s = (v: unknown) => (typeof v === 'string' && v.trim() ? v : null);
  return {
    id: String(r.id),
    user_id: String(r.user_id),
    q_id: String(r.q_id),
    kind: visaKind(r.test_kind, String(r.q_id)),
    orsak: String(r.orsak),
    kommentar: s(r.kommentar),
    created_at: String(r.created_at),
    hanterad_at: s(r.hanterad_at),
    hanterad_utfall: s(r.hanterad_utfall),
  };
}

/** 'saknas' när rapporten inte finns, 'fel' när databasen inte svarade. */
export async function hamtaRapport(id: string): Promise<RapportData | 'saknas' | 'fel'> {
  if (!arUuid(id)) return 'saknas';
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const admin = getSupabaseAdmin() as any;
  const { data, error } = await admin.from('fraga_rapporter').select(FALT).eq('id', id).maybeSingle();
  if (error) {
    console.error('[admin/fragor] rapporten gick inte att läsa:', error.message);
    return 'fel';
  }
  if (!data) return 'saknas';
  const rapport = tillRapport(data);
  const [andra, session, stat] = await Promise.all([
    admin.from('fraga_rapporter').select(FALT).eq('q_id', rapport.q_id).neq('id', id).order('created_at', { ascending: false }).limit(49),
    data.session_id
      ? admin.from('logic_test_v4_sessions').select('test_type, answers').eq('id', data.session_id).eq('user_id', rapport.user_id).maybeSingle()
      : Promise.resolve({ data: null, error: null }),
    admin.from('fraga_statistik').select('antal, ratt, valfordelning').eq('fraga_id', rapport.q_id).maybeSingle(),
  ]);
  for (const x of [andra, session, stat]) if (x.error) console.error('[admin/fragor] en del av rapporten gick inte att läsa:', x.error.message);
  return {
    rapport,
    lasfel: { andra: Boolean(andra.error), svar: Boolean(session.error), statistik: Boolean(stat.error) },
    andra: ((andra.data ?? []) as Record<string, unknown>[]).map(tillRapport),
    harSession: Boolean(data.session_id),
    svar: session.data ? hittaSvar(session.data.answers, rapport.q_id, session.data.test_type ?? null) : null,
    statistik: stat.data ? { antal: Number(stat.data.antal) || 0, ratt: Number(stat.data.ratt) || 0, val: stat.data.valfordelning ?? {} } : null,
  };
}
