/**
 * Räknar om datablocket "Så gick det på provet" (ProvUtfall, innehållsplanen
 * P3) och skriver src/data/prov-utfall.json. Körs för hand en gång i kvartalet;
 * sidorna läser filen vid bygget och aldrig databasen.
 *
 *   npx tsx scripts/prov-utfall-uppdatera.ts                  (till och med i dag)
 *   npx tsx scripts/prov-utfall-uppdatera.ts --till 2026-12-03
 *   npx tsx scripts/prov-utfall-uppdatera.ts --torr           (skriver inte filen)
 *
 * En enda aggregerad fråga mot prov_utfall via Supabase Management API
 * (SUPABASE_TOKEN_JOBBCOACH, samma som övriga skript mot jobbcoachens
 * projekt). Ingen rad läses ut, bara antal per antal rätt.
 *
 * Urvalet är detsamma som percentilradens: testtyp matris-prova, fem frågor,
 * och bara dagens bankversion (v3, sedan 2026-10-14). Äldre versioner hade
 * andra uppgifter och räknas inte. Byts versionen ska VERSION ändras här och
 * texten i ProvUtfall läsas igen.
 */

import fs from 'node:fs';
import path from 'node:path';

const PROJEKT = 'mnlrpfidyzuaxxlftruf';
const TESTTYP = 'matris-prova';
const VERSION = 'v3';
const ANTAL_FRAGOR = 5;
const UT = path.resolve(process.cwd(), 'src/data/prov-utfall.json');

const args = process.argv.slice(2);
const TORR = args.includes('--torr');
const tillIdx = args.indexOf('--till');
const TILL = tillIdx >= 0 ? args[tillIdx + 1] : null;
if (TILL !== null && !/^\d{4}-\d{2}-\d{2}$/.test(TILL ?? '')) throw new Error('--till ska vara ett datum, ÅÅÅÅ-MM-DD');

async function sql<T>(query: string): Promise<T[]> {
  const token = process.env.SUPABASE_TOKEN_JOBBCOACH;
  if (!token) throw new Error('Saknar SUPABASE_TOKEN_JOBBCOACH');
  const res = await fetch(`https://api.supabase.com/v1/projects/${PROJEKT}/database/query`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ query }),
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`Supabase ${res.status}: ${text.slice(0, 300)}`);
  return JSON.parse(text) as T[];
}

type Rad = { ratt: number; prov: number; fran: string; till: string };

async function main() {
  const rader = await sql<Rad>(`
    select ratt::int as ratt,
           count(*)::int as prov,
           min(min(skapad)) over ()::text as fran,
           max(max(skapad)) over ()::text as till
      from public.prov_utfall
     where testtyp = '${TESTTYP}'
       and version = '${VERSION}'
       and totalt = ${ANTAL_FRAGOR}
       ${TILL ? `and skapad <= date '${TILL}'` : ''}
     group by ratt
     order by ratt`);

  if (rader.length === 0) throw new Error('Inga prov i urvalet');
  const fordelning = Array.from({ length: ANTAL_FRAGOR + 1 }, (_, ratt) => ({
    ratt,
    prov: rader.find((r) => r.ratt === ratt)?.prov ?? 0,
  }));
  const antal = fordelning.reduce((s, r) => s + r.prov, 0);
  const data = {
    _om: 'Datablocket Så gick det på provet (ProvUtfall). Skrivs av scripts/prov-utfall-uppdatera.ts, ändras inte för hand.',
    testtyp: TESTTYP,
    version: VERSION,
    antalFragor: ANTAL_FRAGOR,
    fran: rader[0].fran,
    till: rader[0].till,
    antal,
    fordelning,
  };

  for (const r of fordelning) {
    console.log(`${r.ratt} rätt  ${String(r.prov).padStart(5)}  ${((r.prov / antal) * 100).toFixed(1).replace('.', ',')} %`);
  }
  console.log(`Totalt ${antal} prov, ${data.fran} till ${data.till}`);
  if (TORR) return;
  fs.writeFileSync(UT, JSON.stringify(data, null, 2) + '\n');
  console.log(`Skrev ${path.relative(process.cwd(), UT)}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
