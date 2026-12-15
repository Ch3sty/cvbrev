/**
 * Prestandabudget för det inloggade läget.
 *
 * Loggar in med ett riktigt konto, mäter LCP, CLS och antal rundturer före
 * första innehåll på varje route under /dashboard, och skriver en tabell.
 * Kör den före och efter varje större ändring.
 *
 *   npx tsx scripts/perf-inloggat.ts                     # alla routes, 3 körningar
 *   npx tsx scripts/perf-inloggat.ts --korningar 1       # snabbare
 *   npx tsx scripts/perf-inloggat.ts --port 5200         # mot en server som redan kör
 *   npx tsx scripts/perf-inloggat.ts --filter tester     # bara routes som matchar
 *   npx tsx scripts/perf-inloggat.ts --filter =dashboard # exakt ett namn
 *   npx tsx scripts/perf-inloggat.ts --json ut.json      # spara resultatet
 *   npx tsx scripts/perf-inloggat.ts --samtycke          # som en inloggad som redan svarat på cookies
 *
 * Utan --samtycke mäts en ny webbläsare: cookie-bannern klonas in när sidan
 * är ledig och blir på glesa vyer (provet: en matris i svg, lite text)
 * själva LCP-elementet, och tiden blir då bannerns. Med flaggan sätts
 * samtyckescookien (cvBrevCookieConsent=true) före sidan, som för den som
 * svarade vid registreringen. Kör båda och redovisa båda.
 *
 * Kräver att `npx next build` har körts och att en produktionsserver kör på
 * porten (`npx next start -p 5200`). Mätningen emulerar Pixel 7 med 3x
 * CPU-strypning och LTE, alltså ungefär en vanlig mobil på mobilnät.
 *
 * Budget (docs/rapporter/perf-inloggat-2026-09-12.md):
 *   dashboard och profil      under 1000 ms
 *   listor och hubbar         under 1500 ms
 *   flödessidor               under 2000 ms
 *   CLS                       0 överallt
 */

import { laddaEnv } from './_env';
import { createClient } from '@supabase/supabase-js';
import puppeteer, { type Browser } from 'puppeteer-core';
import fs from 'node:fs';

laddaEnv();

const CHROME_KANDIDATER = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
];

type Budget = 'kritisk' | 'lista' | 'flode';

/**
 * CLS under detta värde är sub-pixelavrundning i mätningen, inte ett skifte
 * någon kan se. Ett verkligt skifte i den här kodbasen har legat på 0,05 till
 * 0,17. Googles egen gräns är 0,1, så 0,002 är med bred marginal brus.
 */
const CLS_BRUS = 0.002;

const BUDGET_MS: Record<Budget, number> = {
  kritisk: 1000,
  lista: 1500,
  flode: 2000,
};

interface RouteDef {
  path: string;
  namn: string;
  budget: Budget;
  /** Slås upp i databasen först, till exempel ett brev-id. */
  dynamisk?: 'letter' | 'application' | 'testSession' | 'testResult' | 'serieSession' | 'serieResult' | 'figurpass' | 'figurprov' | 'dedSession' | 'dedResult' | 'deduktivpass' | 'deduktivprov' | 'nivakoll' | 'verbalSession' | 'numSession' | 'talSession' | 'talResult' | 'steg2pass' | 'iprov' | 'personlighet' | 'personlighetResultat' | 'fordjupatResultat';
  /**
   * Våg 3b:s förhandsvisning (fixturer, ingen databas). Finns bara när
   * servern startats med TRANING_FORHANDSVISNING=1; mäts bara med
   * --forhandsvisning.
   */
  forhandsvisning?: boolean;
}

const ROUTES: RouteDef[] = [
  // Kritiska: det första användaren möter.
  { path: '/dashboard', namn: 'dashboard', budget: 'kritisk' },
  { path: '/dashboard/profil', namn: 'profil', budget: 'kritisk' },

  // Listor och hubbar.
  { path: '/dashboard/profil/cv', namn: 'profil/cv', budget: 'lista' },
  { path: '/dashboard/profil/prenumeration', namn: 'prenumeration', budget: 'lista' },
  // Köpsteget från prenumerationssidans lapp (släpp 2): ett flöde, 2,0 s.
  { path: '/dashboard/valj-spar?paket=all_month&plats=prenumeration', namn: 'valj-spar (köpsteget)', budget: 'flode' },
  { path: '/dashboard/sokta-tjanster', namn: 'sokta-tjanster', budget: 'lista' },
  { path: '/dashboard/sokta-tjanster/ID', namn: 'sokta-tjanster/[id]', budget: 'lista', dynamisk: 'application' },
  { path: '/dashboard/mina-brev', namn: 'mina-brev', budget: 'lista' },
  { path: '/dashboard/mina-brev/mallar', namn: 'mina-brev/mallar', budget: 'flode' },
  // Brevet är arbetsläget (brevrummet 2026-11-21): flödesbudgeten, 2,0 s.
  { path: '/dashboard/mina-brev/ID', namn: 'mina-brev/[id]', budget: 'flode', dynamisk: 'letter' },
  { path: '/dashboard/cv-mallar', namn: 'cv-mallar', budget: 'lista' },
  { path: '/dashboard/cv-mallar?mall=modern', namn: 'cv-mallar (vald mall)', budget: 'lista' },
  // Rekryteringstesters hemvy är en hemvy från våg 2 (spec 1.3: under 1,0 s).
  { path: '/dashboard/tester', namn: 'tester', budget: 'kritisk' },
  // Hemvyn med fixturdata (1b): bara mot en server med TRANING_FORHANDSVISNING=1.
  { path: '/dashboard/tester/forhandsvisning?tillstand=1b', namn: 'tester hemvy 1b', budget: 'kritisk' },
  { path: '/dashboard/tester/alla', namn: 'tester/alla', budget: 'lista' },
  { path: '/dashboard/tester/kurvan', namn: 'tester/kurvan', budget: 'lista' },
  { path: '/dashboard/tester/installningar', namn: 'tester/installningar', budget: 'flode' },
  { path: '/dashboard/tester/matrislogik-grund', namn: 'tester/[slug]', budget: 'lista' },
  { path: '/dashboard/tester/verbal-resonemang', namn: 'tester/[slug] verbalt', budget: 'lista' },
  { path: '/dashboard/tester/numeriskt-test', namn: 'tester/[slug] numeriskt', budget: 'lista' },
  { path: '/dashboard/tester/personlighet-grund', namn: 'tester/personlighet', budget: 'lista' },
  // Övningsprovets startark (Testerna v2): ett flöde, målat ur första HTML.
  { path: '/dashboard/tester/ovningsprov/logik', namn: 'tester/ovningsprov logik', budget: 'flode' },
  { path: '/dashboard/tester/ovningsprov/verbal', namn: 'tester/ovningsprov verbalt', budget: 'flode' },
  { path: '/dashboard/intervju', namn: 'intervju', budget: 'lista' },
  { path: '/dashboard/bli-upptackt', namn: 'bli-upptackt', budget: 'lista' },
  { path: '/dashboard/meddelanden', namn: 'meddelanden', budget: 'lista' },
  { path: '/dashboard/kontakt', namn: 'kontakt', budget: 'lista' },

  // Testflödet: själva provet och resultatsidan.
  { path: '/dashboard/tester/matrislogik-grund/test/ID', namn: 'tester prov', budget: 'flode', dynamisk: 'testSession' },
  { path: '/dashboard/tester/matrislogik-grund/test/ID/results', namn: 'tester resultat', budget: 'flode', dynamisk: 'testResult' },
  // Figurserier (omgång 2): testsidan, en uppgift och resultatet. Kontot
  // behöver figurseriesessioner; mät med --epost <qa-konto>.
  { path: '/dashboard/tester/figurserier-grund', namn: 'figurserier testsida', budget: 'lista' },
  { path: '/dashboard/tester/figurserier-grund/test/ID', namn: 'figurserier uppgift', budget: 'flode', dynamisk: 'serieSession' },
  { path: '/dashboard/tester/figurserier-grund/test/ID/results', namn: 'figurserier resultat', budget: 'flode', dynamisk: 'serieResult' },
  // Omgång 3: figurpasset (pågående: frågesidan), övningsprovets startark och provet.
  { path: '/dashboard/tester/pass/ID', namn: 'figurpass uppgift', budget: 'flode', dynamisk: 'figurpass' },
  // Sessionsramen (plan-testflode-2026-11-20, etapp 1): startskärmarna för Träna och Nivåkollen i figurserier.
  { path: '/dashboard/tester/pass?typ=figurpass', namn: 'figurserier träna startskärm', budget: 'flode' },
  { path: '/dashboard/tester/pass?typ=nivakoll&kind=figurserie', namn: 'figurserier nivakoll startskärm', budget: 'flode' },
  // Etapp 2: ord och text, siffror och tabeller i ramen. Uppgiften mäts med --epost <qa-konto> som har en pågående session.
  { path: '/dashboard/tester/verbal-resonemang/test/ID', namn: 'verbalt uppgift', budget: 'flode', dynamisk: 'verbalSession' },
  { path: '/dashboard/tester/numeriskt-test/test/ID', namn: 'numeriskt uppgift', budget: 'flode', dynamisk: 'numSession' },
  { path: '/dashboard/tester/pass?typ=textpass', namn: 'ord och text träna startskärm', budget: 'flode' },
  { path: '/dashboard/tester/pass?typ=nivakoll&kind=numerisk', namn: 'siffror nivakoll startskärm', budget: 'flode' },
  { path: '/dashboard/tester/ovningsprov/numerisk', namn: 'tester/ovningsprov numeriskt', budget: 'flode' },
  // Etapp 3: Figurer och mönster och Deduktiv slutledning.
  { path: '/dashboard/tester/pass?typ=pass&nivakoll=sen', namn: 'figurer och mönster träna startskärm', budget: 'flode' },
  { path: '/dashboard/tester/pass?typ=matning', namn: 'figurer och mönster nivakoll startskärm', budget: 'flode' },
  { path: '/dashboard/tester/pass?typ=deduktivpass', namn: 'deduktiv träna startskärm', budget: 'flode' },
  { path: '/dashboard/tester/pass?typ=nivakoll&kind=deduktiv', namn: 'deduktiv nivakoll startskärm', budget: 'flode' },
  // Deduktiv slutledning (omgång 3, B1): mät med --epost <qa-konto> som har deduktivsessioner.
  { path: '/dashboard/tester/deduktiv-grund', namn: 'deduktiv testsida', budget: 'lista' },
  // Testplanen steg 2: nivåtestens startsidor och I-prov-provets startark.
  { path: '/dashboard/tester/talserier-grund', namn: 'talserier testsida', budget: 'lista' },
  { path: '/dashboard/tester/spatial-grund', namn: 'spatial testsida', budget: 'lista' },
  { path: '/dashboard/tester/deduktiv-grund/test/ID', namn: 'deduktiv uppgift', budget: 'flode', dynamisk: 'dedSession' },
  { path: '/dashboard/tester/deduktiv-grund/test/ID/results', namn: 'deduktiv resultat', budget: 'flode', dynamisk: 'dedResult' },
  { path: '/dashboard/tester/ovningsprov/figurer', namn: 'tester/ovningsprov figurer', budget: 'flode' },
  { path: '/dashboard/tester/ovningsprov/figurer/ID', namn: 'figurprov uppgift', budget: 'flode', dynamisk: 'figurprov' },
  // Testplanen steg 1: deduktivpasset, deduktivens övningsprov och Nivåkollen för de andra typerna.
  { path: '/dashboard/tester/pass/ID', namn: 'deduktivpass uppgift', budget: 'flode', dynamisk: 'deduktivpass' },
  { path: '/dashboard/tester/ovningsprov/deduktiv', namn: 'tester/ovningsprov deduktivt', budget: 'flode' },
  { path: '/dashboard/tester/ovningsprov/deduktiv/ID', namn: 'deduktivprov uppgift', budget: 'flode', dynamisk: 'deduktivprov' },
  { path: '/dashboard/tester/pass/ID', namn: 'nivakoll uppgift eller resultat', budget: 'flode', dynamisk: 'nivakoll' },
  // Sessionsramen etapp 4: talserier, spatial, ordförråd, I-provet och personlighetstestet.
  { path: '/dashboard/tester/ordforrad-grund', namn: 'ordförråd testsida', budget: 'lista' },
  { path: '/dashboard/tester/talserier-grund/test/ID', namn: 'talserier uppgift', budget: 'flode', dynamisk: 'talSession' },
  { path: '/dashboard/tester/talserier-grund/test/ID/results', namn: 'talserier resultat', budget: 'flode', dynamisk: 'talResult' },
  { path: '/dashboard/tester/pass?typ=steg2pass&kind=spatial', namn: 'spatial träna startskärm', budget: 'flode' },
  { path: '/dashboard/tester/pass/ID', namn: 'steg2 träna uppgift', budget: 'flode', dynamisk: 'steg2pass' },
  { path: '/dashboard/tester/iprov', namn: 'iprov startskärm', budget: 'flode' },
  { path: '/dashboard/tester/iprov/ID', namn: 'iprov deltest', budget: 'flode', dynamisk: 'iprov' },
  { path: '/dashboard/tester/personlighet-grund/test/ID', namn: 'personlighet påstående', budget: 'flode', dynamisk: 'personlighet' },
  // Personlighetens nya resultat (plan-personlighet-resultat-2026-12 avsnitt 7.5).
  { path: '/dashboard/tester/personlighet-avancerad', namn: 'personlighet fördjupat start', budget: 'lista' },
  { path: '/dashboard/tester/personlighet-grund/test/ID/results', namn: 'personlighet resultat 50', budget: 'lista', dynamisk: 'personlighetResultat' },
  { path: '/dashboard/tester/personlighet-avancerad/test/ID/results', namn: 'personlighet resultat 120', budget: 'lista', dynamisk: 'fordjupatResultat' },

  // Flödessidor och deras steg. Stegen bär tyngst innehåll och mäts var för sig.
  { path: '/dashboard/skapa-brev', namn: 'skapa-brev', budget: 'flode' },
  { path: '/dashboard/skapa-cv', namn: 'skapa-cv', budget: 'flode' },
  // CV-byggaren 'Direkt på arket' (2026-11-16): startbladet över arket, och en annan mall ur ?mall=.
  { path: '/dashboard/skapa-cv?mall=bjork', namn: 'skapa-cv mall', budget: 'flode' },
  { path: '/dashboard/cv-analys', namn: 'cv-analys', budget: 'flode' },
  { path: '/dashboard/cv-analys?steg=2', namn: 'cv-analys steg 2', budget: 'flode' },
  { path: '/dashboard/cv-analys?steg=3', namn: 'cv-analys steg 3', budget: 'flode' },
  { path: '/dashboard/jobbmatchning', namn: 'jobbmatchning', budget: 'flode' },
  { path: '/dashboard/jobbcoachen', namn: 'jobbcoachen', budget: 'flode' },
  { path: '/dashboard/linkedin-optimizer', namn: 'linkedin-optimizer', budget: 'flode' },
  { path: '/dashboard/linkedin-optimizer?steg=2', namn: 'linkedin steg 2', budget: 'flode' },
  { path: '/dashboard/linkedin-optimizer?steg=3', namn: 'linkedin steg 3', budget: 'flode' },
  { path: '/dashboard/arbetsstil', namn: 'arbetsstil', budget: 'flode' },
];

function arg(namn: string, fallback?: string): string | undefined {
  const i = process.argv.indexOf('--' + namn);
  return i >= 0 ? process.argv[i + 1] : fallback;
}

interface Matning {
  lcp: number;
  cls: number;
  fcp: number;
  rundturer: number;
  textLangd: number;
  forfragningar: number;
}

function median(v: number[]): number {
  const s = [...v].sort((a, b) => a - b);
  return s[Math.floor(s.length / 2)];
}

async function main() {
  const port = arg('port', '5200')!;
  const bas = `http://localhost:${port}`;
  const korningar = Number(arg('korningar', '3'));
  const filter = arg('filter');
  const jsonUt = arg('json');

  const chrome = CHROME_KANDIDATER.find((p) => fs.existsSync(p));
  if (!chrome) throw new Error('Hittade ingen Chrome eller Edge. Installera en, eller ange sökvägen i skriptet.');

  const res = await fetch(bas + '/login').catch(() => null);
  if (!res) {
    throw new Error(
      `Ingen server på ${bas}. Kör först:\n` +
        `  NEXT_TURBOPACK_EXPERIMENTAL_USE_SYSTEM_TLS_CERTS=1 npx next build\n` +
        `  NEXT_TURBOPACK_EXPERIMENTAL_USE_SYSTEM_TLS_CERTS=1 npx next start -p ${port}`
    );
  }

  const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);

  // Kontot med MEST data. Ett tomt konto ger tomma listor, och då mäter vi
  // ett skelett i stället för en verklig vy. Vi kan inte sortera profiles på
  // relaterade räkningar direkt, så vi hämtar ägarna till de rader som finns
  // och räknar förekomster: den som äger flest rader vinner.
  const [{ data: appRader }, { data: sessRader }, { data: brevRader }] = await Promise.all([
    sb.from('job_applications').select('user_id').limit(4000),
    sb.from('logic_test_v4_sessions').select('user_id').limit(4000),
    sb.from('letters').select('user_id').limit(4000),
  ]);

  const poang = new Map<string, number>();
  const rakna = (rader: Array<{ user_id: string | null }> | null, vikt: number) => {
    for (const r of rader ?? []) {
      if (!r.user_id) continue;
      poang.set(r.user_id, (poang.get(r.user_id) ?? 0) + vikt);
    }
  };
  // Ansökningar och testsessioner väger tyngst: de öppnar flest detaljsidor.
  rakna(appRader, 3);
  rakna(sessRader, 3);
  rakna(brevRader, 1);

  const rankade = [...poang.entries()].sort((x, y) => y[1] - x[1]);

  let epost: string | null = arg('epost') ?? null;
  let userId: string | null = null;
  if (epost) {
    const { data } = await sb.from('profiles').select('id').eq('email', epost).maybeSingle();
    userId = (data as { id: string } | null)?.id ?? null;
  }
  for (const [id] of epost ? [] : rankade.slice(0, 10)) {
    const { data } = await sb.auth.admin.getUserById(id);
    if (!data?.user?.email) continue;
    epost = data.user.email;
    userId = id;
    break;
  }

  if (!epost || !userId) throw new Error('Hittade inget konto att mäta med.');

  // Slå upp riktiga id:n för de dynamiska routerna. En avslutad testsession
  // krävs för resultatsidan, en pågående (eller vilken som helst) för provet.
  const [{ data: brev }, { data: ansokningar }, { data: session }, { data: klarSession }] =
    await Promise.all([
      sb.from('letters').select('id').eq('user_id', userId).limit(1),
      sb.from('job_applications').select('id').eq('user_id', userId).limit(1),
      sb
        .from('logic_test_v4_sessions')
        .select('id')
        .eq('user_id', userId)
        .eq('test_type', 'matrislogik')
        .limit(1),
      sb
        .from('logic_test_v4_sessions')
        .select('id')
        .eq('user_id', userId)
        .eq('test_type', 'matrislogik')
        .not('completed_at', 'is', null)
        .limit(1),
    ]);

  const [{ data: figurpass }, { data: figurprov }] = await Promise.all([
    sb.from('logic_test_v4_sessions').select('id').eq('user_id', userId).eq('test_type', 'figurserie-pass').is('completed_at', null).limit(1),
    sb.from('logic_test_v4_sessions').select('id').eq('user_id', userId).eq('test_type', 'figurserie-prov').limit(1),
  ]);
  const [{ data: serie }, { data: serieKlar }] = await Promise.all([
    sb.from('logic_test_v4_sessions').select('id').eq('user_id', userId).eq('test_type', 'figurserier-grund').is('completed_at', null).limit(1),
    sb.from('logic_test_v4_sessions').select('id').eq('user_id', userId).eq('test_type', 'figurserier-grund').not('completed_at', 'is', null).limit(1),
  ]);
  const [{ data: ded }, { data: dedKlar }] = await Promise.all([
    sb.from('logic_test_v4_sessions').select('id').eq('user_id', userId).eq('test_type', 'deduktiv-grund').is('completed_at', null).limit(1),
    sb.from('logic_test_v4_sessions').select('id').eq('user_id', userId).eq('test_type', 'deduktiv-grund').not('completed_at', 'is', null).limit(1),
  ]);
  const [{ data: dedPass }, { data: dedProv }, { data: koll }] = await Promise.all([
    sb.from('logic_test_v4_sessions').select('id').eq('user_id', userId).eq('test_type', 'deduktiv-pass').limit(1),
    sb.from('logic_test_v4_sessions').select('id').eq('user_id', userId).eq('test_type', 'deduktiv-prov').limit(1),
    sb.from('logic_test_v4_sessions').select('id').eq('user_id', userId).in('test_type', ['deduktiv-nivakoll', 'figurserie-nivakoll', 'verbal-nivakoll', 'numerisk-nivakoll', 'talserie-nivakoll', 'spatial-nivakoll', 'ordforrad-nivakoll']).limit(1),
  ]);
  const [{ data: vSess }, { data: nSess }] = await Promise.all([
    sb.from('logic_test_v4_sessions').select('id').eq('user_id', userId).eq('test_type', 'verbal-resonemang').is('completed_at', null).limit(1),
    sb.from('logic_test_v4_sessions').select('id').eq('user_id', userId).eq('test_type', 'numerical-reasoning').is('completed_at', null).limit(1),
  ]);
  const [{ data: tal }, { data: talKlar }, { data: s2pass }, { data: iprov }, { data: pers }, { data: persKlar }, { data: fordKlar }] = await Promise.all([
    sb.from('logic_test_v4_sessions').select('id').eq('user_id', userId).eq('test_type', 'talserier-grund').is('completed_at', null).limit(1),
    sb.from('logic_test_v4_sessions').select('id').eq('user_id', userId).eq('test_type', 'talserier-grund').not('completed_at', 'is', null).limit(1),
    sb.from('logic_test_v4_sessions').select('id').eq('user_id', userId).in('test_type', ['talserie-pass', 'spatial-pass', 'ordforrad-pass']).limit(1),
    sb.from('logic_test_v4_sessions').select('id').eq('user_id', userId).eq('test_type', 'iprov-prov').limit(1),
    sb.from('personality_test_sessions').select('id').eq('user_id', userId).eq('test_type', 'personlighet-grund').is('completed_at', null).limit(1),
    sb.from('personality_test_sessions').select('id').eq('user_id', userId).eq('test_type', 'personlighet-grund').not('completed_at', 'is', null).limit(1),
    sb.from('personality_test_sessions').select('id').eq('user_id', userId).eq('test_type', 'personlighet-avancerad').not('completed_at', 'is', null).limit(1),
  ]);
  const idPerTyp: Record<string, string | null> = {
    talSession: tal?.[0]?.id ?? null,
    talResult: talKlar?.[0]?.id ?? null,
    steg2pass: s2pass?.[0]?.id ?? null,
    iprov: iprov?.[0]?.id ?? null,
    personlighet: pers?.[0]?.id ?? null,
    personlighetResultat: persKlar?.[0]?.id ?? null,
    fordjupatResultat: fordKlar?.[0]?.id ?? null,
    verbalSession: vSess?.[0]?.id ?? null,
    numSession: nSess?.[0]?.id ?? null,
    deduktivpass: dedPass?.[0]?.id ?? null,
    deduktivprov: dedProv?.[0]?.id ?? null,
    nivakoll: koll?.[0]?.id ?? null,
    dedSession: ded?.[0]?.id ?? null,
    dedResult: dedKlar?.[0]?.id ?? null,
    serieSession: serie?.[0]?.id ?? null,
    figurpass: figurpass?.[0]?.id ?? null,
    figurprov: figurprov?.[0]?.id ?? null,
    serieResult: serieKlar?.[0]?.id ?? null,
    letter: brev?.[0]?.id ?? null,
    application: ansokningar?.[0]?.id ?? null,
    testSession: session?.[0]?.id ?? null,
    testResult: klarSession?.[0]?.id ?? null,
  };

  // Skapa en session och plantera cookien direkt. Magic link-redirect pekar
  // mot produktion och fungerar inte lokalt.
  const { data: link } = await sb.auth.admin.generateLink({ type: 'magiclink', email: epost });
  const { data: sess, error: sessFel } = await sb.auth.verifyOtp({
    type: 'magiclink',
    token_hash: link!.properties.hashed_token,
  });
  if (sessFel || !sess?.session) throw new Error('Kunde inte skapa session: ' + sessFel?.message);

  const projektRef = process.env.NEXT_PUBLIC_SUPABASE_URL!.split('//')[1].split('.')[0];
  const cookieNamn = `sb-${projektRef}-auth-token`;
  const payload =
    'base64-' +
    Buffer.from(
      JSON.stringify({
        access_token: sess.session.access_token,
        refresh_token: sess.session.refresh_token,
        expires_at: sess.session.expires_at,
        expires_in: sess.session.expires_in,
        token_type: 'bearer',
        user: sess.session.user,
      })
    ).toString('base64');

  const browser: Browser = await puppeteer.launch({
    executablePath: chrome,
    headless: true,
    args: ['--no-sandbox', '--disable-dev-shm-usage'],
  });

  async function nySida() {
    const page = await browser.newPage();
    await page.emulate({
      viewport: { width: 412, height: 915, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
      userAgent:
        'Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Mobile Safari/537.36',
    });
    const cdp = await page.createCDPSession();
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 3 });
    await cdp.send('Network.enable');
    await cdp.send('Network.emulateNetworkConditions', {
      offline: false,
      latency: 70,
      downloadThroughput: (12 * 1024 * 1024) / 8,
      uploadThroughput: (3 * 1024 * 1024) / 8,
    });

    const CHUNK = 3200;
    if (payload.length <= CHUNK) {
      await page.setCookie({ name: cookieNamn, value: payload, url: bas, path: '/' });
    } else {
      for (let i = 0, n = 0; i < payload.length; i += CHUNK, n++) {
        await page.setCookie({ name: `${cookieNamn}.${n}`, value: payload.slice(i, i + CHUNK), url: bas, path: '/' });
      }
    }

    if (process.argv.includes('--samtycke')) {
      await page.setCookie({ name: 'cvBrevCookieConsent', value: 'true', url: bas, path: '/' });
    }

    await page.evaluateOnNewDocument(() => {
      (window as any).__lcp = 0;
      (window as any).__cls = 0;
      new PerformanceObserver((l) => {
        for (const e of l.getEntries()) (window as any).__lcp = e.startTime;
      }).observe({ type: 'largest-contentful-paint', buffered: true });
      new PerformanceObserver((l) => {
        for (const e of l.getEntries()) {
          const s = e as PerformanceEntry & { hadRecentInput?: boolean; value?: number };
          if (!s.hadRecentInput) (window as any).__cls += s.value ?? 0;
        }
      }).observe({ type: 'layout-shift', buffered: true });
    });

    return page;
  }

  async function mat(url: string): Promise<Matning> {
    const page = await nySida();
    try {
      // Referensen inne i appen: /dashboard landar annars i kontots senaste
      // rum (spec-rummen våg 4) och mätningen hade gällt en annan vy.
      await page.goto(url, { waitUntil: 'networkidle0', timeout: 60000, referer: `${bas}/dashboard/profil` });
      await new Promise((r) => setTimeout(r, 2000));
      return await page.evaluate(() => {
        const lcp = (window as any).__lcp || 0;
        const resurser = performance.getEntriesByType('resource');
        const api = resurser.filter(
          (r) =>
            r.name.indexOf('/api/') >= 0 || r.name.indexOf('/rest/v1') >= 0 || r.name.indexOf('/auth/v1') >= 0
        );
        const fcp = performance.getEntriesByName('first-contentful-paint')[0];
        return {
          lcp: Math.round(lcp),
          cls: Number(((window as any).__cls || 0).toFixed(3)),
          fcp: Math.round(fcp?.startTime ?? 0),
          rundturer: api.filter((r) => r.startTime <= lcp).length,
          textLangd: document.body.innerText.length,
          forfragningar: resurser.length,
        };
      });
    } finally {
      await page.close();
    }
  }

  const medForhandsvisning = process.argv.includes('--forhandsvisning');
  const valda = ROUTES.filter((r) => (!r.forhandsvisning || medForhandsvisning) && (!filter || (filter.startsWith('=') ? r.namn === filter.slice(1) : r.namn.includes(filter) || r.path.includes(filter))));
  console.log(`Konto: ${epost}`);
  console.log(`Server: ${bas}   Körningar per route: ${korningar}   Routes: ${valda.length}`);
  console.log('Emulering: Pixel 7, 3x CPU-strypning, LTE (70 ms latens)\n');

  const resultat: Array<{ namn: string; budget: Budget; m: Matning | null; hoppat?: string }> = [];

  for (const route of valda) {
    let path = route.path;
    if (route.dynamisk) {
      const id = idPerTyp[route.dynamisk];
      if (!id) {
        console.log(`${route.namn.padEnd(24)} hoppas över (ingen ${route.dynamisk} för kontot)`);
        resultat.push({ namn: route.namn, budget: route.budget, m: null, hoppat: `ingen ${route.dynamisk}` });
        continue;
      }
      path = path.replace('ID', id);
    }

    const korda: Matning[] = [];
    for (let i = 0; i < korningar; i++) {
      try {
        korda.push(await mat(bas + path));
      } catch (e) {
        console.log(`${route.namn.padEnd(24)} FEL: ${(e as Error).message.slice(0, 60)}`);
      }
    }
    if (!korda.length) {
      resultat.push({ namn: route.namn, budget: route.budget, m: null, hoppat: 'mätning misslyckades' });
      continue;
    }

    const m: Matning = {
      lcp: median(korda.map((k) => k.lcp)),
      cls: median(korda.map((k) => k.cls)),
      fcp: median(korda.map((k) => k.fcp)),
      rundturer: median(korda.map((k) => k.rundturer)),
      textLangd: median(korda.map((k) => k.textLangd)),
      forfragningar: median(korda.map((k) => k.forfragningar)),
    };
    resultat.push({ namn: route.namn, budget: route.budget, m });

    const tak = BUDGET_MS[route.budget];
    const status = m.lcp <= tak && m.cls <= CLS_BRUS ? 'OK ' : 'ÖVER';
    console.log(
      `${status} ${route.namn.padEnd(24)} LCP ${String(m.lcp).padStart(5)} ms (budget ${tak})` +
        `  CLS ${String(m.cls).padStart(5)}  rundturer ${String(m.rundturer).padStart(2)}  text ${m.textLangd}`
    );
  }

  await browser.close();

  console.log('\n\nSAMMANFATTNING');
  console.log('sida'.padEnd(24) + 'budget'.padEnd(9) + 'LCP'.padStart(8) + 'FCP'.padStart(8) + 'CLS'.padStart(8) + 'rundt.'.padStart(8) + 'förfr.'.padStart(8) + '  status');
  console.log('-'.repeat(80));
  let over = 0;
  for (const r of resultat) {
    if (!r.m) {
      console.log(r.namn.padEnd(24) + r.budget.padEnd(9) + '  (' + r.hoppat + ')');
      continue;
    }
    const tak = BUDGET_MS[r.budget];
    const klar = r.m.lcp <= tak && r.m.cls <= CLS_BRUS;
    if (!klar) over++;
    console.log(
      r.namn.padEnd(24) +
        r.budget.padEnd(9) +
        String(r.m.lcp).padStart(8) +
        String(r.m.fcp).padStart(8) +
        String(r.m.cls).padStart(8) +
        String(r.m.rundturer).padStart(8) +
        String(r.m.forfragningar).padStart(8) +
        (klar ? '  OK' : '  ÖVER BUDGET')
    );
  }
  const matta = resultat.filter((r) => r.m).length;
  console.log('-'.repeat(80));
  console.log(`${matta - over} av ${matta} inom budget.`);

  if (jsonUt) {
    fs.writeFileSync(jsonUt, JSON.stringify({ tid: new Date().toISOString(), bas, korningar, resultat }, null, 2));
    console.log(`Sparat till ${jsonUt}`);
  }

  // Grindvakt för CI och för körning före merge.
  //
  // Att fälla bygget på minsta överdrag vore fel: mätningen svänger 300 till
  // 600 ms mellan körningar beroende på maskinens belastning, och då skulle
  // grinden larma om brus. Tröskeln ligger därför på 20 procent över budget,
  // vilket är större än bruset men mindre än en verklig regression.
  const TOLERANS = Number(arg('tolerans', '20')) / 100;
  const spruckna = resultat.filter(
    (r) => r.m && r.m.lcp > BUDGET_MS[r.budget] * (1 + TOLERANS)
  );

  if (spruckna.length > 0) {
    console.log('');
    console.log(`FEL: ${spruckna.length} sida(or) over budget med mer an ${Math.round(TOLERANS * 100)} procent:`);
    for (const r of spruckna) {
      const tak = BUDGET_MS[r.budget];
      const overPct = Math.round(((r.m!.lcp - tak) / tak) * 100);
      console.log(`  ${r.namn.padEnd(26)} ${r.m!.lcp} ms mot budget ${tak} (plus ${overPct} procent)`);
    }
    console.log('');
    console.log('Kor om pa en tyst maskin innan du drar slutsatser. Enskilda');
    console.log('korningar svanger, medianen av minst tre ar det som raknas.');
    process.exitCode = 1;
    return;
  }

  // CLS har ingen tolerans. Ett layoutskifte ar alltid en bugg, aldrig brus.
  const skiftande = resultat.filter((r) => r.m && r.m.cls > CLS_BRUS);
  if (skiftande.length > 0) {
    console.log('');
    console.log(`FEL: ${skiftande.length} sida(or) med layoutskifte (CLS ska vara 0):`);
    for (const r of skiftande) console.log(`  ${r.namn.padEnd(26)} CLS ${r.m!.cls}`);
    process.exitCode = 1;
  }
}

main().catch((e) => {
  console.error(e?.message ?? e);
  process.exit(1);
});
