# Personlighetstestets nya resultat: byggspec

Datum 2026-12-15. Teknisk ledare: Opus 5.5. Gren `feat/personlighet-resultat` i arbetskopian `C:\Users\chris\cvbrev-personlighet`. Ingen produktkod är skriven i det här steget.

**Facit för vad som byggs:** `docs/design/skiss-personlighet-resultat-2026-12-15.html` (version 8, godkänd, sektionerna A till I, rutan "Beslutat" överst). Där skissen och textfacit skiljer sig gäller skissen. Ägaren har bytt "drag" mot "personlighetsdrag" i all användartext; facit säger fortfarande "drag" på många rader, och då gäller skissens ord.

**Underlag** (alla i `docs/design/personlighet-resultat-2026-12-15/`):

| Fil | Vad den bestämmer |
|---|---|
| `beslut-personlighet-2026-12-15.md` | Färgnamnen, jämförelsetexten, grund-v2 (20 + 30), delningen. Avsnittet "Ändrat av ägaren" sist ersätter beslut 1 och 4 där de krockar: ingen registersökning, inget förnamn, ingen tolvmånadersgräns, ingen sida i Inställningar, policymeningen godkänd. |
| `beslut-premium-personlighet-2026-12-15.md` | Gränsen publikt, gratis och Premium, Premiums fem löften, var Premium visas, mätningen, exempelrapporten, de fyra krockarna på publika sidan (5.1 till 5.4). |
| `copy-personlighet-2026-12-15.md` | Textfacit per yta (A1 till I3). |
| `research-big-five-resultat.md` | Normer, stanine, mätfel, svarsstil, delningsformat. |
| `research-farg-djur.md` | Färgkvadranterna, mittemellan, två färger. |
| `../../plan-personlighetstest-innehall-2026-12-14.md` | Vad funktionen gör i dag, publika sidans siffror. |

Regler från minnet som gäller hela svepet och som varje byggbrief ska citera: prestandabudget inloggat, riktig webbläsartest, testa en gång när klart, testsidor bara genom tillägg, prodmigreringar och säkerhetsspärrar, testdata städas per id, ingen testlast mot prod, datalagring och juridik, testerna ostört, aktivitetsspårning (personality_test_sessions är sanningskällan), PostHog-nycklar. Hänvisningarna står där de gäller nedan.

---

## 0. Arbetskopian och beroenden

- `node_modules` är en junction mot `C:\Users\chris\cvbrev\node_modules` (skapad 2026-12-15). Ingen `npm ci` i kopian.
- `package.json` i kopian är identisk med rotmappens HEAD, och alla beroenden i den finns installerade i rotmappens `node_modules` (kontrollerat med ett skript som läste varje paket). Inget behöver installeras.
- Det som behövs och finns: `puppeteer-core` 24 och `@sparticuz/chromium` 143 (PDF, samma kedja som CV:t), `next/og` (delningsbilder, samma som `ogBild.tsx`), `vitest`.
- Det som saknas och läggs till som filer, inte paket: typsnitten för rapporten, **Source Serif 4** (400, 600, 700) och **Inter** (400, 500, 600) som woff2 i `public/fonts/rapport/` med licensfil (båda OFL). Hämtas en gång från Google Fonts av P5 och committas. Delningsbilderna använder Schibsted Grotesk som redan finns i `src/assets/fonts`.

---

## 1. Mål och avgränsning

### Vad som byggs nu

Ett nytt resultat för personlighetstestet i tre steg som upplevs som en väg:

1. **Personlighetstest Snabbtest**, 20 påståenden, publikt utan konto. Tre lägen med "troligen", de tre som sticker ut, en rekryterarrad per personlighetsdrag, färg och djur framräknade men dolda, en tonad fråga och tre suddade yrkesområden, länk till exempelrapporten.
2. **Personlighetstest**, 50 påståenden, gratiskonto. Version 2 av grundtestet: snabbtestets 20 plus 30 av dagens. Den som hämtat ett snabbtest som är högst 90 dagar gammalt fortsätter på påstående 21. Fem lägen mot en norm, färg och djur, vad en rekryterare ser, tre frågor med två suddade till, sex yrkesområden med tre suddade till, Så svarade du, delning och Premiumkortet.
3. **Personlighetstest Fördjupat**, 120 påståenden, Premium. Allt i steg 2 med smalast band, 30 delar i tre lägen, det som skiljer dig från andra med samma resultat (högst tre), din arbetsstil, alla frågor (10 till 13) och alla yrkesområden med källa (högst 21), rapporten som PDF.

Därtill: dashboardkortet i tre lägen (H1 till H5), startskärmarna (H4, H4b), delning med länk, sida och bilder (G1 till G7), exempelrapporten publikt (I3 till I5), de beslutade ändringarna och tilläggen på `/verktyg/personlighetstest` (I1, I2), policymeningen och mätningen.

### Utanför, och därför "senare"

- **50 till 120 som fortsättning.** Det fördjupade testet har egna 120 påståenden (`itemsAvancerad.ts`) och börjar på påstående 1. Om de 50 ska kunna ingå i de 120 avgörs senare (skissen A1 och D1, "Senare fråga"). Inget i datamodellen nedan stänger den vägen: sessionerna bär testversion, och en framtida `avancerad-v2` kan återanvända id:n på samma sätt som grund-v2 återanvänder `s-01` till `s-20`.
- Instagram Stories-bilden 1080 × 1920 byggs i P6 med samma uppställning som 4:5 och mer luft, men skissen har inte ritat den; den granskas på riktig bild innan den läggs i dialogen.
- Sidan `/dashboard/arbetsstil` och dess intervjuträning rörs inte. Arbetsstilen bakas in i resultatet (D3) utan övningar.
- Rekryterarvyn, Bli upptäckt, `user_personality_profile`, `workStyle.ts` och kandidatsammanfattningen rörs inte. De läser råpoängen i `scores` och `facet_scores`, som står kvar exakt som i dag.
- Egen norm för kön och ålder, jämförelse över tid, rollmatchning mot annons.

---

## 2. Datamodell och migreringar

Allt är additivt. Inga drops, inga ändrade kolumner, inga ändrade policies. Nya tabeller har RLS på utan policies och skrivs och läses bara av servern med admin-klienten (regeln i reference_prod_migreringar_sakerhet). Inga nya SECURITY DEFINER-funktioner.

### 2.1 Migrering `20261216090000_personlighet_resultat.sql` (P1)

```sql
-- Personlighetstestets nya resultat (docs/plan-personlighet-resultat-2026-12.md avsnitt 2).
alter table public.personality_test_sessions
  add column if not exists test_version text,      -- null = v1 (grund-v1 eller avancerad-v1)
  add column if not exists norm_version text,      -- normen resultatet räknades mot, fryst
  add column if not exists resultat jsonb,          -- frysta nivåer, färg, svarsstil (2.3)
  add column if not exists snabbtest_token uuid;    -- provet som följde med in (grund-v2)

create index if not exists personality_sessions_version_completed_idx
  on public.personality_test_sessions (test_type, test_version, completed_at);

create table if not exists public.personality_norms (
  norm_version text primary key,                    -- t.ex. 'grund-v2-2027-02'
  test_version text not null,                       -- 'prov', 'grund-v1', 'grund-v2', 'avancerad-v1'
  params jsonb not null,                            -- per drag och del: m, sd, n_egen (2.4)
  n_egen integer not null,
  created_at timestamptz not null default now()
);
alter table public.personality_norms enable row level security;

create table if not exists public.personality_shares (
  token text primary key,                           -- 22 tecken base64url, 128 bitar slump
  user_id uuid not null references auth.users (id) on delete cascade,
  session_id uuid references public.personality_test_sessions (id) on delete cascade,
  kind text not null check (kind in ('words', 'color')),
  words text[],                                     -- polordsnycklar, t.ex. 'agreeableness:mer'
  color text check (color in ('rod', 'gul', 'gron', 'bla', 'mitt')),
  created_at timestamptz not null default now(),
  revoked_at timestamptz
);
create unique index if not exists personality_shares_en_aktiv
  on public.personality_shares (user_id) where revoked_at is null;
alter table public.personality_shares enable row level security;
```

Varför så här:

- `test_version` null betyder v1. Därmed behövs ingen uppdatering av befintliga rader; de 53 grund-v1-resultaten och de tre fördjupade står orörda. `test_type` behåller sin check (`personlighet-grund`, `personlighet-avancerad`), grund-v2 är `test_type = 'personlighet-grund'` med `test_version = 'grund-v2'`. Allt som räknar per `test_type` (admin_test_stats, getHubData, Kom igång, tratten) fortsätter att fungera.
- `snabbtest_token` är beslut 3:s mätpunkt i databasen: andelen hämtade prov som når påstående 50 är `count(*) filter (where completed_at is not null) / count(*)` bland sessioner med token. Ingen främmande nyckel mot `anon_personality_samples`, så att rensningen av ohämtade prov aldrig blockeras.
- **Delningen sparar bara det användaren valt** (policymeningen): polordsnycklar eller färg, aldrig text, aldrig namn, aldrig nivåer. Borttagning sätter `words = null, color = null, revoked_at = now()` och behåller token och tidpunkter, så att adressen kan visa G7. Raderat konto tar raderna genom `on delete cascade`. En aktiv länk per användare (G1b: finns en länk visas den, och där tas den bort).
- `personality_norms` håller de månadsvisa normversionerna med egen data. Den provisoriska normen ligger som konstant i koden (2.4), inte i tabellen, så att den versioneras med git.

**Körning i produktion:** additiv, så MCP:ns `apply_migration` tar den. Körs av P1 före deploy (kolumnerna är nullbara och gamla koden påverkas inte), med det stående jaet för prodmigreringar och ägarens mandat för svepet. Loggas i `docs/qa/personlighet-migreringar-2026-12.md` med tidpunkt och svar.

### 2.2 Följdändringar i kod utan migrering

- `src/lib/konto/avslut.server.ts`: lägg till `personality_shares` i räkningen före radering (raderna går med kontot genom cascade, räkningen är för loggen). Uppdatera `raderaKonto.test.ts`.
- `cleanupExpiredSmakprov` ändras inte. Ohämtade prov raderas fortfarande efter sju dygn, som sidan lovar.

### 2.3 `resultat` (jsonb), formen

Skrivs i samma uppdatering som `completed_at` i `/api/personalityTest/complete`. Texter sparas inte, bara det som räknats; texterna renderas ur innehållsfilerna.

```ts
interface PersonlighetResultat {
  schema: 1
  testVersion: 'grund-v1' | 'grund-v2' | 'avancerad-v1'
  normVersion: string
  antal: 50 | 120
  drag: Record<Faktor, { z: number; niva: Niva5; nara: boolean }>
  stickerUt: Faktor[]                      // 0 till 3, störst |z| först (3.5)
  narGrans: Faktor[]                       // 0 till 2, bara antal 50 (3.4)
  farg: { typ: 'ren' | 'tva' | 'mittemellan'; farg: Farg | null; inslag: Farg | null; zE: number; zA: number; nara: boolean }
  fargFranSnabbtest?: Farg | 'mittemellan' // när färgen bytt sedan provet (B3)
  svarsstil: { holl: Niva3Stil; ytter: Niva3Stil; konsekventa: number /* 0-5 */; normOk: boolean }
  delar?: Partial<Record<Facet, { z: number; niva: Niva3 }>>         // bara 120
  skiljer?: Array<{ del: Facet; faktor: Faktor; riktning: 'mer' | 'mindre' }> // 0 till 3
  avgjort?: Partial<Record<Faktor, Niva5>> // 120: där senaste 50 låg nära en gräns
}
type Faktor = 'conscientiousness' | 'extraversion' | 'stability' | 'agreeableness' | 'openness'
type Niva5 = 'tydligtMindre' | 'nagotMindre' | 'somDeFlesta' | 'nagotMer' | 'tydligtMer'
type Niva3 = 'mindre' | 'somDeFlesta' | 'mer'
type Farg = 'rod' | 'gul' | 'gron' | 'bla'
```

`Faktor` är samma typ som i `smakprov-tolkning.ts` (Stabilitet = 100 minus neuroticism). Snabbtestets resultat sparas inte på det här sättet: det räknas om vid varje visning ur `anon_personality_samples.scores` med provnormens version i koden, eftersom raden försvinner efter sju dygn och resultatet bara är en första bild. När provet hämtats och personlighetstestet görs, fryses provets färg i `fargFranSnabbtest`.

**Grund-v1 och avancerad-v1 utan `resultat`:** räknas och fryses vid första visningen i den nya vyn (läsfunktionen skriver `resultat` och `norm_version` en gång med admin-klienten, villkorat på `resultat is null`). Därefter byter resultatet aldrig nivå. Rådata i `scores` rörs aldrig. Ingen engångskörning mot hela tabellen.

### 2.4 Normen i koden

`src/lib/personlighet/norm.ts` exporterar `NORM_PRIOR` (version `prior-2026-12a`) och `hamtaNorm(testVersion)` (senaste raden i `personality_norms` för versionen, annars priorn). Se avsnitt 3.1 för talen.

---

## 3. Poängsättning

All logik bor i rena, klientsäkra moduler under `src/lib/personlighet/` (inga Supabase-anrop), så att den går att testa fullt ut i vitest. Serverdelarna (läsning, frysning, normberäkning) ligger i `*.server.ts`.

### 3.1 Normering

**Råpoäng** räknas som i dag (`computeScores`, 0 till 100 per drag och del). Stabilitet = 100 minus neuroticism.

**Den provisoriska normen** (`prior-2026-12a`), per drag i 0–100-skala:

| Drag | Kajonius 2017, Sverige M / SD | Sökandejustering (Birkeland m.fl. 2006, d) | Prior M | SD (24 påståenden) | α (24) |
|---|---|---|---|---|---|
| Stabilitet | 59,2 / 15,6 | +0,44 | 66,1 | 15,6 | 0,89 |
| Utåtriktning | 57,7 / 15,7 | +0,11 | 59,4 | 15,7 | 0,90 |
| Öppenhet | 67,9 / 11,9 | +0,13 | 69,4 | 11,9 | 0,81 |
| Vänlighet | 68,7 / 13,3 | 0 (ej signifikant) | 68,7 | 13,3 | 0,88 |
| Samvetsgrannhet | 64,5 / 14,4 | +0,45 | 71,0 | 14,4 | 0,89 |

Källor: `research-big-five-resultat.md` avsnitt 1.2 (tabell, omräknat med (x − 4)/16 × 100) och rekommendation A punkt 2.

**Korta skalor sprider mer.** Kajonius SD gäller 24 påståenden per drag. Med färre påståenden blir den uppmätta spridningen större av mätfelet, så SD skalas med `f = √(α24 / αk)`, med αk = 0,80 för tio påståenden och 0,60 för fyra (research 3.3, samma antaganden som osäkerhetsbanden). Det ger f ≈ 1,05 för 50 och ≈ 1,21 för snabbtestet; 120 har f = 1. Utan det blir för många "tydligt" i de korta testen. Det här är mitt tillägg till beslutet, en följd av samma mätfelsantagande som banden redan bygger på.

**Delarna i 120:** Kajonius & Johnson 2019 tabell A1 (amerikansk, saknas för Sverige), omräknat × 6,25 efter (x − 4). Sökandejusteringen för delarna: samma d som draget, i delens SD. Talen skrivs in som konstant i `norm.ts` med källrad.

**Egen norm vägs in** per testversion: `M = (200·M_prior + n·M_egen) / (200 + n)`, SD på samma sätt (research 1.6). n = antal giltiga observationer i den versionen:

- första avslutade sessionen per konto och testversion,
- konton i `admin_undantagna_konton()` bort,
- svarsstilens normfilter (3.8) bort.

**Provets egen norm** räknas ur grund-v2-sessionernas 20 snabbtestpåståenden, poängsatta som provet. Så behöver vi aldrig spara ohämtade prov längre än sju dygn (sidan lovar det, och den texten ändras inte).

**Ny normversion** räknas den första i varje månad i cronens midnattsslot (`/api/cron/pricing-sync` kl. 00, samma plats som provrensningen, inget nytt cron-jobb; vi har två och får inte fler) av `uppdateraNormer()` i `norm.server.ts`. Versionen heter `<testVersion>-ÅÅÅÅ-MM`, skrivs en gång och ändras aldrig. Varje resultat bär sin `norm_version`.

**Kalibreringsgrind före live** (P1, en gång): `scripts/personlighet/kalibrera.ts` poängsätter de 42 första grund-v1-genomförandena (med bara de 30 g-påståenden som ingår i v2, skalat till 0–100) och de prov som finns mot priorn och skriver andelen per läge och per färg till `docs/qa/personlighet-kalibrering-2026-12.md`. Mina siffror från 2026-12-15 (v1, n = 42, testkonton borta): Utåtriktning 65,5 / 15,0, Vänlighet 77,3 / 9,3, Samvetsgrannhet 80,8 / 11,3, Stabilitet 73,3 / 12,3, Öppenhet 64,2 / 13,0. Mot priorn blir medel-z ungefär +0,4, +0,6, +0,6, +0,4 och −0,4. Grinden: inget läge får rymma mer än 55 procent på något personlighetsdrag och ingen färg mer än 50 procent. Faller ett drag: priorns medel för just det draget byts mot vårt eget v1-medel (de 30 påståendena), SD står kvar, och versionen blir `prior-2026-12b`. Texten i Om testet ("justerade för att jobbsökare beskriver sig mer positivt") är fortfarande sann, eftersom det är en sökandejustering. Utfallet redovisas i kalibreringsfilen och i slutrapporten.

### 3.2 Från poäng till läge

`z = (x − M) / SD` med normen för testversionen. Stanine = avrundat (2z + 5), begränsat till 1–9 (research 1.4).

| Läge | Stanine | z | Ord (exempel Vänlighet) |
|---|---|---|---|
| `tydligtMindre` | 1–2 | z < −1,25 | Tydligt mer rak |
| `nagotMindre` | 3–4 | −1,25 ≤ z < −0,25 | Något mer rak |
| `somDeFlesta` | 5 | −0,25 ≤ z ≤ 0,25 | Som de flesta |
| `nagotMer` | 6–7 | 0,25 < z ≤ 1,25 | Något mer omtänksam |
| `tydligtMer` | 8–9 | z > 1,25 | Tydligt mer omtänksam |

Gränserna är stanine-gränserna uttryckta i z, så tabellen och stanine kan aldrig skilja sig.

**Snabbtestet: tre lägen** med bredare mitt, ±0,5 (skissen B1): `troligenMindre` (z < −0,5), `troligenSomDeFlesta`, `troligenMer` (z > 0,5).

**Delarna (120): tre lägen**, 23/54/23 procent (Assessio MAP, research 1.4 och B): z < −0,74, mitt, z > 0,74.

Inget tal visas någonstans för användaren: ingen poäng, ingen percentil, inget "av 100", inte i resultatet, rapporten, delningen eller bilderna.

### 3.3 Osäkerhetsband

90-procentsintervall = 1,645 × SEM, SEM = √(1 − α) i SD-enheter (research 3.3):

| Steg | α per drag (antagande) | Band, ± z | Skissen |
|---|---|---|---|
| Snabbtest, 4 per drag | 0,60 | 1,05 | ±1,05 (A1) |
| Personlighetstest, 10 per drag | 0,80 | 0,74 | ±0,74 |
| Fördjupat, 24 per drag | 0,90 | 0,52, ritas som 0,5 | ±0,5 |
| Del i 120, 4 per del | 0,75 | 0,82 | (tre lägen räcker) |

Mätaren ritar punkten på z (klämd till ±2,5) och bandet ±b. Det grå området "där de flesta jobbsökare hamnar" är normalfördelningens kurva som ljus bakgrund, med markerat spann z ∈ [−1, 1]. Konstanterna bor i `src/lib/personlighet/band.ts`.

### 3.4 "Nära gräns"

Gäller resultatet efter 50 (C1, C6 löfte 4, H3 Fördjupat-raden). Ett personlighetsdrag är nära en gräns när avståndet från z till närmaste lägesgräns (−1,25, −0,25, 0,25, 1,25) är under 0,25 (skissen C1). Högst två drag visas, kortast avstånd först. Raden visas bara när det är sant; finns inget drag och ingen färg nära en gräns visas fyra Premiumlöften i stället för fem.

Efter 120: om kontots senaste 50-resultat hade ett drag i `narGrans`, sparas 120-läget för det draget i `avgjort`, och resultatet säger på en rad vilken sida hon hamnade på (beslut-premium avsnitt 1, tabellraden "Fem drag med nivå").

### 3.5 De tre som sticker ut, och rubriken

Sortera de fem dragen på |z|, störst först, och ta högst tre med |z| > 0,25 (utanför "som de flesta"). Snabbtestet kräver |z| > 0,5. Lika |z|: fast ordning Vänlighet, Utåtriktning, Samvetsgrannhet, Öppenhet, Stabilitet. Rubriken är polorden för den sida varje drag ligger åt ("Omtänksam, eftertänksam och strukturerad"), snabbtestet med "Troligen". Sticker inget ut, eller bara ett eller två, används rubrikvarianterna i innehållet (avsnitt 5, `innehall-rubriker`).

Stabilitet låg åt vänster blir alltid "Känslig för stämningar", aldrig "låg stabilitet" (research F).

### 3.6 Färg och djur

Samma z som lägena, samma norm, samma version. Axlar: zE (Utåtriktning) och zA (Vänlighet). Inga andra drag avgör färgen (research-farg, Mappningen steg 1 till 4, och skissen E).

1. `r = √(zE² + zA²)`. **Mittemellan** när r < 0,5 (snabbtestet r < 0,6). Ingen huvudfärg, "lite av alla fyra", inget femte djur.
2. Annars kvadrant: **Röd, Pådrivaren, lejon** zE ≥ 0, zA < 0. **Gul, Kontaktskaparen, utter** zE ≥ 0, zA ≥ 0. **Grön, Lyssnaren, golden retriever** zE < 0, zA ≥ 0. **Blå, Iakttagaren, bäver** zE < 0, zA < 0.
3. **Två färger** när |zE| < 0,35 eller |zA| < 0,35: grannfärgen är den på andra sidan om den närmaste axeln. Färgmärke och djur följer huvudfärgen, inget blandat djur. `farg.nara = true` (E2, C6 löfte 4 färgvarianten).
4. Snabbtestet räknar färgen men skickar den aldrig till webbläsaren före kontot: svaret innehåller bara att den finns. Suddningen är en generisk bild där djuret inte går att känna igen (skissen B2, v7).
5. Byter färgen mellan provet och 50 visas en rad ("Med alla 50 svar blev det blå", skissen B3) ur `fargFranSnabbtest`.

Den skeva fördelningen (E och A samvarierar, r 0,33–0,41 hos oss) är verklig och döljs inte. Kalibreringsgrinden 3.1 gäller också färgerna.

Ordregeln gäller i kod och innehåll: noggrann, strukturerad och pålitlig bara ur Samvetsgrannhet, lugn och stadig bara ur Stabilitet, aldrig ur färgen eller djuret.

### 3.7 Delarna och "det som skiljer dig" (120)

- Varje del får z mot delnormen och tre lägen (3.2).
- **Det som skiljer dig:** en del kvalificerar när dragets läge inte är "som de flesta" (|zD| > 0,25), delens z har motsatt tecken mot draget, och |zD − zF| ≥ 1,0. Sortera på |zD − zF|, ta högst tre. Ord, aldrig tal (skissen D1).
- **Känsliga delar tas aldrig med** i "det som skiljer dig", i frågorna, i delningen eller i arbetsstilen: `n3_depression`, `a2_morality`, `o6_liberalism`, `n5_immoderation` (samma skyddsräcke som `workStyle.ts`). De visas bara för användaren själv i listan över delar (D2), med de vända namnen (Trygghet, Tålamod, Grundstämning, Social trygghet, Måttfullhet, Tålighet under press).

### 3.8 Så svarade du (svarsstil)

Ur svaren vi redan sparar, före omvändningen (research 5.1). Referenserna är egna beräkningar på IPIP-FFM, Sverige:

| Mått | Beräkning | Referens | Lägen |
|---|---|---|---|
| Hur ofta du höll med | medel av råsvaren | M 3,09, SD 0,22 | |z| < 1 Som de flesta; 1–2 Något oftare / Något mer sällan; > 2 Mycket oftare / Mycket mer sällan |
| De starkaste svaren | andel svar 1 eller 5 | M 0,34, SD 0,19 | samma |
| Svaren hänger ihop | per drag: `faktorKonsekvent` på snitten av raka och vända (finns) | | Ja ≥ 4 av 5, Delvis 3, Nej ≤ 2 |

Aldrig "6 av 10" eller annat tal i texten (skissen C3, minnesregeln om data som bild).

**Normfiltret** (`normOk = false`, sessionen räknas inte in i normen): höll med z > 2,5, andel ytterlägen > 0,85, konsekventa ≤ 2, `time_spent` under 2 sekunder per påstående, eller samma svar 15 gånger i följd. Slår något till erbjuder Så svarade du en ny omgång (C3, research 5.2).

### 3.9 Frågorna

- Banken (avsnitt 5) har två frågor per personlighetsdrag och riktning (mer, mindre) och en per del och riktning för "det som skiljer dig" (bara icke-känsliga delar). Varje fråga: text, varför (räknas ur läget: "du är tydligt mer omtänksam"), vad rekryteraren lyssnar efter, exempel att ha redo.
- Riktningen är tecknet på z, också när läget är "som de flesta", så att Premium alltid får två per drag.
- **Gratis efter 50:** fråga 1 för vart och ett av de tre som sticker ut (färre om färre sticker ut; då fylls upp med största |z| bland resten). **Suddade (C3b):** fråga 2 för de två dragen med störst |z|. **Premium efter 120:** fråga 1 och 2 för alla fem i |z|-ordning (tio), sedan en per "det som skiljer dig" (0–3). Antalet visas som tal bara efter 120; efter 50 säger texten "tio till tretton".
- **Snabbtestet (B2):** fråga 1 för det drag som sticker ut mest.
- **Det som inte är upplåst lämnar aldrig servern.** Suddade och tonade frågor skickas som de fyra första orden plus antalet ord; resten ritas som grå linjer (skissen C3b, B2). Ett vitest-test kontrollerar att serverns svar för ett gratiskonto inte innehåller någon hel låst fråga.

### 3.10 Yrkesområden

- Innehållet ger varje yrkesområde krav per personlighetsdrag (`hog` = läge minst Något mer, `mittPlus` = minst Som de flesta), med källa per krav, vardagsord för kravet och ett verb för "ha ett svar redo om hur du …" (ta plats, hålla lugnet, säga ifrån, hålla ordning, pröva nytt; skissen C4).
- Utfall: **En styrka här** när alla krav möts, annars **Ha ett svar redo om hur du {verb}** för det ouppfyllda kravet med störst avstånd. Aldrig procent, aldrig "passar".
- **Gratis:** dagens sex kravprofiler (`KRAVPROFILER`, namnen står på den rankande sidan och får inte bytas) utvärderade på lägena i stället för de gamla banden. **C4b:** tre yrkesområden ur AF-listan som inte täcks av de sex (mappningen finns i innehållet), valda som de tre med störst styrka för personen; namnen skickas, utfallet inte. **Premium:** alla AF-områden med källa, sorterade: styrkor först (summan av marginalerna), sedan efter antal ouppfyllda krav, med skäl per personlighetsdrag och, efter 120, per del där innehållet säger att delen avgör.
- Färre än 21 med källa: talet {21} byts överallt mot det verkliga antalet, ur en konstant (`ANTAL_YRKESOMRADEN`), aldrig skrivet för hand. Färre än 15: Premiumlöfte 2 visas inte (beslut-premium avsnitt 2 och 7).

---

## 4. Personlighetstest version 2

### 4.1 Påståendena

`src/lib/personalityTest/itemsGrundV2.ts`: provets 20 (`s-01` till `s-20`, samma id och text, faktor och omvändning ur `smakprov-facit.ts`, som förblir serverfil) plus 30 ur dagens 50 med sina `g-`id. Samma id gör att provets svar kan kopieras in i sessionen som de är, och att svarsrutten känner igen dem.

**Urvalet** (beslut 3 punkt 2, gjort 2026-12-15 av mig på aggregerade svar: 42 första genomföranden av grund-v1, testkonton borta, korrigerad korrelation med den egna faktorn och medel i önskvärd riktning):

| Drag | Raka (3) | Omvända (3) | Bortvalda och varför |
|---|---|---|---|
| Utåtriktning | g-01 (r .75), g-09 (.50), g-03 (.49) | g-02 (.77), g-04 (.73), g-10 (.72) | g-05 mot s-05; g-07 (.48), g-06 (.67) lägre r; g-08 (.03) |
| Vänlighet | g-11 (.71, 4,24), g-15 (.18, 4,24), g-19 (.11, 4,33) | g-12 (.57), g-18 (.64), g-20 (.24) | g-14 mot s-16; g-13 (4,38), g-17 (4,45), g-16 (4,57) takeffekt. Alla raka ligger nära taket; g-17 (r .57) är reserv om g-19 drar isär vid 100-kontrollen |
| Samvetsgrannhet | g-23 (.46, 4,14), g-25 (.34, 4,26), g-21 (.36, 4,48) | g-24 (.62), g-30 (.59), g-22 (.68, 4,31) | g-29 mot s-01; g-27 (4,52) och g-26 (4,36) takeffekt. Undantag: g-21 tas trots 4,48, eftersom alla tre kvarvarande raka ligger nära taket och g-21 står som exempel på den rankande sidan |
| Stabilitet | g-33 (.74), g-39 (.68), g-31 (.47) (oro, stress, irritation: omvända i stabilitetens riktning) | g-32 (.56), g-40 (.48), g-34 (.42) | g-38 mot s-20; g-35 (.50) mot g-31 (.47) inom bruset, g-31 vald för att den står som exempel på sidan; g-36 (nedstämdhet) bort ur ett test om jobbet, skillnaden mot g-34 är inom bruset |
| Öppenhet | g-43 (.65), g-47 (.65, 4,31), g-41 (.31) | g-42 (.77), g-46 (.53), g-48 (.47) | g-44 mot s-10; g-45 (.60) reserv; g-41 vald för att den står som exempel på sidan |

Varför exemplen på sidan styr tre av valen: `/verktyg/personlighetstest` visar g-21, g-01, g-31, g-11 och g-41 som "exempel ur hela testet" (`page.tsx` rad 139–143). Med det här urvalet står alla fem kvar i testet och sidan behöver inte röras. Med n = 42 är standardfelet för r ungefär 0,15, så de valen kostar nästan ingenting.

Balansen blir 5 raka och 5 omvända per personlighetsdrag. Instruktionen och skalan är provets i hela testet: "Tänk på hur du är på jobbet, och svara med första rimliga svaret." och Stämmer inte alls, Stämmer dåligt, Varken eller, Stämmer ganska bra, Stämmer helt. Grund-v1 behåller "stämmer perfekt" för sina gamla sessioner.

**Kontroll vid 100 avslutade grund-v2** (beslut 3): skiljer medlet för provdelen och IPIP-delen mer än 0,5 SD inom ett drag, byts påståendena som drar isär (reserverna ovan). Påminnelse i P1:s slutnot och i svepets avläsningslista.

### 4.2 Ordningen

`blandaOrdningV2(seed, forbesvarade)` i `itemsGrundV2.ts`, samma metod som `blandaOrdning` (seedad Fisher–Yates, aldrig två ur samma drag intill varandra), seed = sessionens id. Ingen lagrad ordning behövs, samma session ger samma ordning vid omladdning.

- **Från snabbtestet:** de 20 besvarade först (i provets ordning), sedan de 30 i blandad ordning. Vyn startar på index 20. Man kan gå tillbaka och ändra även provets svar (H4 lovar det).
- **Utan snabbtest:** alla 50 blandade.

### 4.3 Hämtning och fortsättning från 21

1. **Claim** (`/api/public/personlighetsprov/claim` och sidan `/dashboard/intervju/profil/[token]`) gör anspråket som i dag, men redirect går nu till startskärmen `/dashboard/tester/personlighet-grund?fran=<token>` (B3). Den gamla tolkningssidan blir en serverredirect dit efter anspråket; proxyns 404-kontroll för okänd token står kvar. Hämtkedjan på `/dashboard/valkommen` följer claim-svarets redirect och behöver ingen ändring, men dess test uppdateras.
2. **Startskärmen** läser på servern det senaste hämtade provet för kontot och avgör läget: `fran_snabbtest` (högst 90 dagar, ingen grund-v2 påbörjad efter provet), `snabbtest_gammal` (äldre än 90 dagar: den grå rutan, start på 1), `pagaende`, `ny`, `klar`.
3. **"Fortsätt på påstående 21"** anropar `POST /api/personalityTest/session` med `{ testType: 'personlighet-grund', franSnabbtest: token }`. Rutten kontrollerar att provet tillhör kontot (`arTillganglig`), att `created_at` är högst 90 dagar före nu, och skapar sessionen med `test_version = 'grund-v2'`, `snabbtest_token = token` och provets 20 svar kopierade till `answers` (`{ questionId: 's-xx', value }`). Begäran är idempotent: finns redan en påbörjad v2-session med samma token returneras den.
4. 90 dagar räknas mot tidpunkten då sessionen skapas, inte när provet hämtades (beslut 3 punkt 5).
5. Svars- och avslutsrutterna väljer påståendebank efter `test_version` (`grund-v2` → `ITEMS_GRUND_V2`, annars som i dag). Testsidan läser versionen tillsammans med svaren (`lasPersonlighetSvar` utökas) och skickar rätt `items` till `TestSessionView`.
6. Alla nya grundsessioner skapas som `grund-v2`. Pågående v1-sessioner (högst en vecka gamla) avslutas på v1.

---

## 5. Innehåll som behövs, och formatet

En innehållsagent tar fram texterna parallellt i `docs/design/personlighet-resultat-2026-12-15/innehall-*.md`. Den första filen, `innehall-niva-texter.md`, skriver texterna som markdowntabeller med nycklarna i första kolumnen (`agreeableness`, `tydligtMindre` och så vidare) och skiljer **Användartext** från **Anteckning**. Det formatet gäller för alla innehållsfiler: en tabell per datamängd, en rad per nyckel, kolumnnamnen lika med fältnamnen nedan, anteckningar utanför tabellerna. Ett json-block per datamängd går också bra där en tabell blir för bred. Filnamnen är fria så länge de börjar med `innehall-`; tabellen nedan säger vilka datamängder som måste finnas, inte vilken fil de ligger i.

P1 skriver `scripts/personlighet/importera-innehall.ts`, som läser tabellerna (och eventuella json-block) och genererar `src/lib/personlighet/innehall/*.ts` (genererade filer med en rubrikkommentar om källfilen; de redigeras aldrig för hand). Ett vitest-test validerar de genererade filerna: alla nycklar finns, inga tomma strängar, inget tankstreck (U+2014), inget "kommer att" i frågor och läsningar, inget "passar", inget "Lås upp", inga tal om personen, inga förbjudna färgord (noggrann, strukturerad, pålitlig, stabil, lojal, flitig, detaljorienterad, klok) i färg- och djurtexter. Hittar importen andra fältnamn än nedan (till exempel `lagPol` och `hogPol` i stället för `polord.mindre` och `polord.mer`) mappar skriptet dem, och innehållsfilen lämnas som den är.

Nycklar: `Faktor` och `Niva5` som i 2.3, riktning `'mer' | 'mindre'`, `Facet` som i `types.ts`, färg `'rod' | 'gul' | 'gron' | 'bla'`.

| Fil | Datamängd | Form | Mängd |
|---|---|---|---|
| `innehall-nivaer.md` | `nivaer` | `{ [faktor]: { namn, undertext, polord: { mindre, mer }, nivaord: { [niva5]: string }, troligen: { mindre, somDeFlesta, mer }, iJobbet: { [niva5]: string }, styrkan: { [niva5]: string }, baksidan: { [niva5]: string }, andraSidan: { mindre, mer }, rekryterare: { [niva5]: string } } }` | 5 × 5 av varje; `rekryterare` i formen "Kan läsas som … Var beredd på en fråga om …", för somDeFlesta raden "väcker sällan följdfrågor" |
| `innehall-rubriker.md` | `rubriker` | `{ ingenStickerUt, enStickerUt, tvaStickerUt, sammanfattning: { [faktor]: { mindre, mer } } }` | sammanfattningens bisatser bygger rapportens mening ("Du märker hur andra har det, tänker innan du talar och gör klart det du lovat") |
| `innehall-fragebank.md` | `fragor` | `{ drag: { [faktor]: { mindre: [Fraga, Fraga], mer: [Fraga, Fraga] } }, delar: { [facet]: { mindre?: Fraga, mer?: Fraga } } }`, `Fraga = { text, lyssnarEfter, exempel, kortExempel }` | 20 + högst 52 (26 icke-känsliga delar × 2). `kortExempel` är rapportens rad under "Ha de här exemplen redo" |
| `innehall-delar.md` | `delar` | `{ [facet]: { namn, rad, kanslig: boolean, skiljer?: { mer?: { rubrik, text }, mindre?: { rubrik, text } } } }` | 30 namn och rader (de vända Stabilitetsnamnen); `skiljer` för de 26 icke-känsliga |
| `innehall-yrkesomraden.md` | `yrkesomraden` | `[{ id, namn, kravText, krav: [{ faktor, niva: 'hog' \| 'mittPlus', kalla, del?: Facet }], svarRedo: { [faktor]: string }, tackerAvGratis?: string }]` plus `gratisMappning: { [kravprofilNamn]: string[] }` | högst 21 AF-yrkesområden; ett område utan källa tas inte med |
| `innehall-farger.md` | `farger` | `{ [farg]: { namn, djur, djurBestamd, kort, lang, iJobbet, baksidan, inslag: { [grannfarg]: string } }, mittemellan: { rubrik, djurtext, text }, naraGrans: string, bilder: string[] }` | 4 färger, 8 inslagstexter, mittemellan |
| `innehall-svarsstil.md` | `svarsstil` | `{ holl: { [lage]: { kort, text } }, ytter: {…}, konsekvens: { ja, delvis, nej }, nyOmgang }` | |
| `innehall-yrkesord.md` | `verb` | `{ [faktor]: { mindre, mer } }` | verben i "ha ett svar redo om hur du …" |

Texter som redan finns i textfacit (A1 till I3) läggs som copyfiler i komponenternas mappar, som i resten av repot, inte i innehållsfilerna. LASNING (de 15 läsningarna) står kvar i `smakprov-tolkning.ts` och används i snabbtestets resultat och på publika sidan; beslut-premium avsnitt 1 säger att de 15 befintliga läsningarna är snabbtestets rekryterarrader.

Om innehållet inte är klart när P1:s motor är klar: P1 levererar motorn med testdata och schemat, och importen körs som P1:s sista steg när filerna finns. P3 och P5 kan inte bli klara utan innehållet. Färre än 21 yrkesområden är inget hinder (3.10).

---

## 6. Arbetspaket i byggordning

Sex paket, ett i taget, varje paket av en Opus 5.5-agent i arbetskopian på grenen. Under arbetet: dev-server, `tsc --noEmit` och bara berörda vitest-filer. Inget fullt bygge, ingen perf, inget klicktest per paket (feedback_testa_en_gang_nar_klart). Varje paket slutar med en commit och en kort not i `docs/qa/personlighet-paket-<n>.md`: vad som byggts, vad som står kvar, vad nästa paket behöver veta. Ingen push förrän QA (avsnitt 7) är gjord.

Brief till varje paket ska innehålla: den här specen, skissens sektion, facit, "rör inte uppgifter om datalagring, GDPR eller juridiska löften; rapportera avvikelser som fråga" (feedback_datalagring_och_juridik), regeln om testsidor bara genom tillägg, att användartexten säger "personlighetsdrag", inga em-dash, aldrig Sparkles-ikonen, illustrationerna ritas av ur skissens SVG (inte nyritade, inte förenklade).

### P1. Motor, data och version 2

**Filer**

- `supabase/migrations/20261216090000_personlighet_resultat.sql` (2.1), körd i prod.
- `src/lib/personlighet/norm.ts`, `norm.server.ts` (priorn, skalfaktorn, blandningen, `uppdateraNormer`), anrop i `src/app/api/cron/pricing-sync/route.ts` första dagen i månaden.
- `src/lib/personlighet/niva.ts` (z, stanine, fem och tre lägen, delarnas tre lägen), `band.ts`, `nara.ts`, `sticker-ut.ts`, `farg.ts`, `svarsstil.ts`, `skiljer.ts`, `fragor.ts` (urval och trunkering), `yrken.ts` (utfall och sortering), `resultat.ts` (`raknaResultat(items, answers, testVersion, norm, tidigare?) → PersonlighetResultat`), `resultat.server.ts` (läs och frys, 2.3).
- `src/lib/personalityTest/itemsGrundV2.ts` (4.1, 4.2).
- `src/app/api/personalityTest/session/route.ts` (`franSnabbtest`, version), `answer/route.ts` och `complete/route.ts` (bank efter version, `resultat` och `norm_version` skrivs vid avslut, `fargFranSnabbtest`, `avgjort`).
- `src/lib/personalityTest/sparade.server.ts` (version och startläge med snabbtestets läge), `src/app/dashboard/tester/personlighet-grund/test/[sessionId]/page.tsx` (rätt items).
- `src/app/dashboard/tester/testConfig.ts`: `minutes` 7 → 6 och 15 → 12, titlarna "Personlighetstest" och "Personlighetstest Fördjupat" (beslut-premium 5.1). TESTTAL följer automatiskt. Snabbtestets tre minuter läggs som `PERSONLIGHET_PROV_MINUTER = 3` i `testtal.ts`.
- `src/lib/konto/avslut.server.ts` (2.2).
- `scripts/personlighet/kalibrera.ts`, `scripts/personlighet/importera-innehall.ts`, genererade `src/lib/personlighet/innehall/*.ts`.

**Acceptans**

- Migreringen finns i prod; `select` på de nya kolumnerna och tabellerna svarar; gamla sessioner oförändrade (`count(*) where test_version is not null` = 0 före första nya sessionen).
- Kalibreringsrapporten finns och grinden är uppfylld, eventuellt med `prior-2026-12b`.
- En grund-v2-session kan skapas med och utan prov, besvaras och avslutas; `resultat` och `norm_version` skrivs; råpoängen i `scores` räknas som förut; triggern mot `user_personality_profile` gör som förut.
- Ett grund-v1-resultat fryses vid första läsningen och ändras inte vid nästa, även när normversionen byts.

**Tester (vitest)**

- `niva.test.ts`: lägesgränserna exakt vid −1,25, −0,25, 0,25, 1,25 och stanine-ekvivalensen; snabbtestets ±0,5; delarnas ±0,74.
- `norm.test.ts`: blandningen vid n = 0, 50, 200, 800 (andel prior 1, 0,8, 0,5, 0,2); skalfaktorn per testlängd; normfiltret utesluter.
- `farg.test.ts`: alla fyra kvadranter, mittemellan vid r 0,49 och 0,51 (0,59/0,61 för provet), två färger vid |zE| 0,34, grannfärgen på rätt sida, Saras (grön), Amirs (gul med inslag av röd) och Elins (mittemellan) värden ur skissen.
- `nara.test.ts`, `sticker-ut.test.ts` (inget, ett, tre; lika |z|), `svarsstil.test.ts`, `skiljer.test.ts` (känsliga delar aldrig med, högst tre).
- `itemsGrundV2.test.ts`: 50 unika id, 5 + 5 per drag, provets 20 med facitets omvändning, de fem exemplen på publika sidan finns med, ordningen deterministisk per seed och aldrig två ur samma drag intill varandra, fortsättningen startar på index 20.
- `session-fran-snabbtest.test.ts`: annans prov 404, 91 dagar gammalt ger inga svar, idempotens.
- `innehall.test.ts`: valideringen i avsnitt 5.
- `smakprov.test.ts` står kvar: facit importeras aldrig av klientkod.

### P2. Snabbtestet och vägen in

Skissen B0, B1, B2, B3 och H4. Facit B0 till B3 och H4.

**Filer**

- `src/app/api/public/personlighetsprov/route.ts`: svaret får tre lägen (`troligen…`), z-läget för mätaren och bandet, stickerUt, LASNING per drag, frågan som fyra ord, tre yrkesområdesnamn (de tre av de sex med störst styrka, utan utfall), `fargDold: true`. Ingen färg, inget djur, ingen hel fråga, inga utfall. Kvoten och idempotensen som i dag.
- `src/components/artiklar/personlighetsprov/Personlighetsprov.tsx` och copyfilen: B0 (ingångsraden före påstående 1, bilden med fyra djur bakom frågetecken, instruktionen), B1, B2 med kontoknappen "Skapa gratiskonto och se din färg och ditt djur", raden "Dina 20 svar följer med. Du fortsätter på påstående 21 av 50." och den sekundära länken till exempelrapporten (öppnar visningen från P5; fram till dess en länk till publika sidans ankare). Komponenten används i artiklarna och på publika sidan; samma ändring gäller båda.
- `src/app/api/public/personlighetsprov/claim/route.ts` och `src/app/dashboard/intervju/profil/[token]/page.tsx` (4.3 punkt 1); `src/lib/intervju/lankar.ts` får `fortsattHref(token)`.
- Startskärmen: `src/components/tests/shared/PersonalityHubPage.tsx` får lägena ur 4.3 punkt 2, B3 (färgen "troligen", 20 av 50, "Fortsätt på påstående 21", den grå rutan efter 90 dagar) och H4/H6 i sessionsramens mall.
- Djuren och färgkortet som komponenter i `src/components/personlighet/` (`Fargkort.tsx`, `Djur.tsx` med fyra SVG ur skissen, `FargkortSuddat.tsx`), som P3 återanvänder.

**Acceptans**

- Det publika svarets JSON innehåller ingen färg, inget djur, ingen fråga längre än fyra ord och inga yrkesutfall (test).
- Ny användare: prov → konto → B3 med rätt färg → påstående 21 → 50 → resultat. Gammalt prov: grå rutan och start på 1.
- `sample_started` och `sample_completed` mäts som i dag; `signup_gate_shown` och `signup_started` som i dag.
- `/verktyg/personlighetstest` och artiklarna har ingen ändrad text utanför provets komponent.

**Tester**

- `personlighetsprov-kontrakt.test.tsx` och `prov-server-kontrakt.test.ts` uppdateras: inga låsta fält i svaret, B0-raden före påstående 1, kontoknappens text.
- `personlighetsprov-resultat.test.tsx` står kvar som vakt för det som inte får stå publikt (INTERVJU, `vagerTungt`, omvända id).
- `hamtkedjan.test.ts`: claim leder till startskärmen.
- `startlage.test.ts`: lägena `fran_snabbtest`, `snabbtest_gammal` (89 och 91 dagar), `pagaende`, `ny`, `klar`.

### P3. Resultatet efter 50 och 120

Skissen A3 till A5, C1 till C7, D1 till D3, E1 till E4. Facit A4, A5, C1 till C6, D1 till D3, E1 till E4.

**Filer**

- Ny resultatvy `src/components/personlighet/resultat/` ersätter `ResultsView.tsx` för båda testtyperna och alla versioner: `Topp.tsx` (rubrik, jämförelseraden, färgkortet, de tre), `Matare.tsx` (punkt, band, grå kurva), `DragLista.tsx` och `DragOppnat.tsx` (I jobbet, styrkan och baksidan som ljus och skugga med två bilder per drag ur skissen), `Rekryterare.tsx` (C2), `Fragor.tsx` och `FragorSuddade.tsx` (C3, C3b), `SaSvaradeDu.tsx`, `Yrken.tsx` och `YrkenSuddade.tsx` (C4, C4b), `OmTestet.tsx` (C5), `FargAvsnitt.tsx` (E1 till E4), `Premiumkort.tsx` (C6, C7, löfte 4 villkorat, fem illustrationer ur skissen, knapp via `PaywallCard`-mönstret med `paketMedPris`, länk till exempelrapporten), `Skiljer.tsx` (D1, klockan med punkt, ring och band), `Delar.tsx` (D2), `Arbetsstil.tsx` (D3 ur `deriveCandidateOwnReport`, utan övningar och STAR-fält, energibudgeten delas aldrig), `Dela.tsx` (knappen som öppnar P6:s dialog; fram till P6 dold).
- `src/app/dashboard/tester/personlighet-grund/test/[sessionId]/results/page.tsx` och `personlighet-avancerad/...`: serverrenderade med `resultat` ur `resultat.server.ts` (fryser v1 vid första visning). Tvillingarna under `src/app/app/tester/` omexporterar som i dag.
- `src/lib/analytics/events.ts`: händelserna i avsnitt 6.7 som rör resultatet.
- Ordningen i resultatet följer skissen: topp med färgkortet, där du skiljer dig mest, dina fem personlighetsdrag (nära gräns-raderna), Din färg, vad en rekryterare ser, frågor, Så svarade du, jobb, Om testet, Premiumkortet, Dela, Vidare. Efter 120 kommer det som skiljer dig direkt efter topp och delar och arbetsstil efter dragen (skissen D). Inga länkar till andra rum (testerna ostört).
- Premiumanvändare efter 50 ser Premiumkortet som en ingång till det fördjupade testet utan pris och utan betalväggsmätning. PDF-knappen visas bara efter 120 för Premium (beslut: gratiskontot har ingen Spara PDF-knapp).

**Acceptans**

- Inga tal av 100, inga percentiler i HTML:en (test som söker efter "av 100" och `%` i resultatets markup).
- Låsta frågor och yrkesutfall finns inte i HTML eller RSC-data för ett gratiskonto (test på serverkomponentens props).
- Löfte 4 syns bara när `narGrans` eller `farg.nara` är satt; löfte 1 och 2 bara när frågebanken respektive minst 15 yrkesområden finns.
- Sidan serverrenderas med initial data, inga klientanrop i serie före första innehåll, bilder under vecket lazy, reserverade höjder (CLS 0).

**Tester**

- `resultatvy.test.tsx` med Sara, Amir och Elin: rubrik, de tre, lägen, färgvarianten, Premiumkortets fyra eller fem löften, inga låsta texter.
- `premiumkort.test.tsx`: pris och paketnamn ur `PLANS`, aldrig hårdkodade; Premiumanvändaren utan pris.
- `fryst-resultat.test.ts`: v1 utan resultat fryses en gång.

### P4. Dashboardkortet och de låsta startskärmarna

Skissen H1 till H6 och H4b. Facit H1 till H6.

**Filer**

- `src/components/tester-v4/omgang3/TypKort3.tsx` (personlighetskortet i rutnätet, `TesterVy` rad 266) och `src/components/tester-v4/hem/TesterIngang.tsx`: brett kort med minitrappan, tre lägen: inget gjort (H1), prov hämtat (H2, färgen "troligen", 20 av 50, "Fortsätt på påstående 21"), klart (H3/H5, Om dig, Så ser en rekryterare dig, Här är din profil en styrka, Fördjupat-raden med tre illustrationer och Premium). Rutnätet på desktop ger kortet en hel rad (H5).
- `src/lib/tester/v4/hamta.server.ts`: `lasPersonlighet` returnerar läget och, för klart, de tre svaren ur det frysta `resultat` (orden, färgen, djuret, rekryterarläsningen för det tydligaste draget, de två av sex yrkesområden med styrka eller varianten). En fråga, ingen räkning, inom budgeten.
- `src/app/dashboard/tester/personlighet-avancerad/page.tsx` med `PersonalityHubPage`: H4b, `PaywallCard` med ny copy (löfte 1, 2, 5, illustrationerna), `matYta="personlighet_start"`, länk till exempelrapporten.
- `src/components/tester-v4/tester/copy.ts`: kortets texter.

**Acceptans**

- Kortet säger rätt läge för ett nytt konto, ett med hämtat prov, ett med 50 klart och ett Premiumkonto med 120 klart.
- Hubbens LCP inom 1,5 s (Pixel 7), CLS 0.
- Ingen länk från kortet till andra rum.

**Tester**

- `testkort.test.tsx` utökas med fyra lägen; `hamta.server` mot fejkad klient: en fråga mot `personality_test_sessions`.

### P5. Rapporten, exempelrapporten och publika sidan

Skissen F1 till F3, I1 till I5. Facit F1 till F3, I1 till I3. Beslut-premium avsnitt 4 och 5.

**Filer**

- `src/lib/personlighet/rapport/` : `mall.ts` (ren funktion `rapportHtml(resultat, profil, { exempel })` → HTML för alla sidor, A4, Source Serif 4 och Inter inbäddade som data-url ur `public/fonts/rapport`, ett diagram per sida som SVG), `sidor.ts` (sidindelningen: omslag, innehåll, sammanfattning, dina fem personlighetsdrag, det som gör profilen din, delar, färg och djur, rekryteringstest, arbetsstil, frågor (två eller tre sidor), yrkesområden (två sidor), om testet; `/ {sidor}` räknas), `exempel.ts` (Saras fasta profil som `PersonlighetResultat` med facetter, märkt påhittad).
- `src/app/api/personlighet/rapport/[sessionId]/route.ts`: PDF via `puppeteer-core` och `@sparticuz/chromium` som CV-kedjan, bara ägaren, bara `personlighet-avancerad`, bara scope med `tests_above_base`; `Content-Disposition` med filnamnet "Personlighetsrapport-<datum>.pdf" (inget namn i filnamnet). `next.config.ts` `outputFileTracingIncludes` för rutten: chromium och `public/fonts/rapport/**`. Händelsen `report_downloaded`.
- Exempelrapporten: `src/app/(public)/personlighet/exempelrapport/page.tsx` renderar Saras rapport sida för sida (`?sida=n`), `noindex` i metadata och `X-Robots-Tag`, inte i sajtkartan. Bläddringen `src/components/personlighet/Exempelrapport.tsx`: ark på mobil (I4), dialog på desktop (I5), en sida i taget, svep och pilar, prickar, bandet "Exempel. Sara är påhittad." i arket och på varje sida, ingen spara-knapp, lazy-laddad. Öppnas från publika sidan, snabbtestets resultat (P2), Premiumkortet (P3) och H4b (P4).
- Fyra uppslag som webp-bilder för publika sidan, genererade av `scripts/personlighet/exempelbilder.ts` ur samma mall och committade i `public/personlighet/`.
- `src/app/(public)/verktyg/personlighetstest/page.tsx`: **bara** ändringarna i beslut-premium 5.1 till 5.4 ordagrant (tiden till tre minuter i hjälten och faktaraden, "Tre minuter." i trappan, 7 → 6 och 15 → 12 via TESTTAL, trappans tre stegrubriker, bisatsen "visar ett tal av 100 per faktor" i "I hela testet får du också" och i FAQ-svaret med FAQPage-schemat, meningen om rekryterarens intervjuguide på två ställen) plus tilläggen i I1 och I3 (raden om färg och djur, exempelresultatet, "Vad du ser i varje steg", exempelrapporten direkt efter trappan, de två FAQ-raderna sist). H1, title, description och övrig text orörda. Trappans kort får plattformsformen (I2) utan textändring.

**Acceptans**

- PDF:en för Premiumkontot har alla avsnitt, inga tal av 100, "Personligt dokument" i sidfoten, rätt sidnummer; genereras under 20 s i lambdan.
- Gratiskonto och annans session får 403 respektive 404.
- Exempelrapporten är samma mall: en ändring i mallen syns i båda (test som renderar båda).
- SEO-diffen för `/verktyg/personlighetstest` visar exakt de beslutade ändringarna och tilläggen, inget annat (avsnitt 7.5).

**Tester**

- `rapport-mall.test.ts`: Saras rapport har bandet på varje sida och omslagstexten; en riktig rapport har det inte; inga "av 100".
- `rapport-route.test.ts`: åtkomst.
- `publik-sida-krockar.test.tsx`: de beslutade ersättningarna finns och de gamla meningarna inte.

### P6. Delning, delningsbilder och policymeningen

Skissen G1 till G7. Facit G1 till G7. Beslut 4 med ägarens ändringar.

**Filer**

- `src/app/api/personlighet/delning/route.ts`: `POST` skapar (kind, words eller color; servern kontrollerar att orden är personens egna polord åt rätt sida och högst tre, och att färgen är personens; en aktiv länk per konto), `DELETE` tar bort (nollar `words` och `color`, sätter `revoked_at`). `GET` ger kontots aktiva länk (G1b).
- `src/components/personlighet/delning/Delningsdialog.tsx` (G1, flikarna "Ord som beskriver mig" och "Min färg och mitt djur", förhandsbild, "Spara bild" och "Kopiera länk", raden "Bara det du valt syns. Du kan ta bort länken när du vill."), G1b, G6 (bekräftelsen utan brödtext).
- `src/app/(public)/personlighet/delat/[token]/page.tsx`: G4 (rubriken "Någon delade sina styrkor i jobbet" eller "Någon delade sin färg och sitt djur", orden eller färgkortet, förklaringen, "Gör testet själv, gratis" till publika sidan), G7 för borttagen eller okänd token (status 404 för okänd, 410 för borttagen, samma vy). `robots: { index: false }`, `X-Robots-Tag: noindex` via `headers` i rutten, `dynamic = 'force-dynamic'` och `Cache-Control: private, no-store` så att borttagningen slår igenom direkt (publika sidor CDN-cacheas annars ett dygn). Inte i sajtkartan, ingen robots.txt-spärr. Kontrollera att proxyn släpper sökvägen utan inloggning och inte sätter attributionscookie på den.
- `src/app/api/og/personlighet/[token]/route.tsx`: `?format=link` 1200 × 630 (og:image), `4x5` 1080 × 1350, `9x16` 1080 × 1920; `ogBild`-mönstret, Schibsted Grotesk; 404 när länken är borttagen; `Cache-Control: public, max-age=300, s-maxage=300` och `X-Robots-Tag: noindex`. "Spara bild" laddar ner `4x5`.
- `src/app/(public)/integritetspolicy/page.tsx`: **bara** den godkända meningen, ordagrant: "Delar du ditt resultat sparar vi bara det du valt att visa, tills du tar bort länken eller ditt konto." som eget stycke sist i avsnitt 4, Delning av personuppgifter. Inget annat i policyn eller villkoren ändras. Har sidan en rad om när den senast uppdaterades sätts den till deploydagen.
- Delningen går aldrig till AI-tjänster, rekryterarvyn, Bli upptäckt eller matchningen; ingen spårning av vem som öppnat länken (inga personuppgifter i `share_page_viewed`).

**Acceptans**

- Skapad länk visar bara valda ord eller färg; borttagen länk visar G7 direkt (ingen cache), bilden ger 404.
- Raderat konto: raderna borta (cascade), länken visar G7.
- `curl -I` mot delningssidan och bilden visar `X-Robots-Tag: noindex` och ingen `Set-Cookie`.
- LinkedIn-förhandsvisningen hämtar 1200 × 630 (kontrolleras lokalt med og-taggarna och en gång i produktion med LinkedIn Post Inspector av ägaren eller agenten).

**Tester**

- `delning-route.test.ts`: andras polord avvisas, fyra ord avvisas, ord åt fel sida avvisas, en aktiv per konto, borttagning nollar.
- `delad-sida.test.tsx`: inga nivåer, mätare eller tal; G7-texterna.
- `token.test.ts`: 22 tecken base64url, inget konto-id.

### 6.7 Mätningen (fördelad på paketen)

Alla händelser läggs i `src/lib/analytics/events.ts` med typ. Inga personuppgifter, inga ord ur delningen. Skissen och beslut-premium 3.2.

| Händelse | Egenskaper | Paket |
|---|---|---|
| `paywall_shown`, `paywall_cta_clicked` | `surface`: `personlighet_resultat_fragor`, `personlighet_resultat_jobb`, `personlighet_resultat_kort`, `personlighet_dashboard`, `personlighet_start` (via `matYta`; `matNarRitad` för korten längre ned) | P3, P4 |
| `checkout_started`, `subscription_paid` | `plats` förs vidare till kassan som i dag (`kopstegHref(plan, plats)`); nya `BetalvaggPlats`-värden för de fem ytorna | P3, P4 |
| `report_example_opened` (ny) | `surface`: `publik_sida`, `snabbtest_resultat`, `premiumkort`, `personlighet_start` | P5 |
| `report_example_pages` (ny) | `surface`, `pages_viewed` (när visningen stängs) | P5 |
| `report_downloaded` (ny) | | P5 |
| `personality_result_viewed` (ny) | `antal` 20, 50 eller 120, `version`, `farg_typ` (ren, tva, mittemellan), `nara_grans` (antal) | P2, P3 |
| `personality_start_viewed` (ny) | `lage`: ny, fran_snabbtest, snabbtest_gammal, pagaende, klar, last | P2, P4 |
| `share_created` | `kind` words eller color | P6 |
| `share_revoked`, `share_image_saved` (`format`) | `kind` | P6 |
| `share_page_viewed`, `share_cta_clicked` | `kind` | P6 |
| `sample_started`, `sample_completed`, `signup_gate_shown`, `signup_started`, `draft_claimed` | som i dag, `kind: 'personality'` | P2 |

Beslut 3:s mätpunkt (hämtade prov som når påstående 50) läses i databasen ur `snabbtest_token` och `completed_at`, inte i PostHog. Målet efter fyra veckor och minst 30 hämtade prov: 8 av 10. Premium: `paywall_shown` hos minst 80 procent av dem med `personality_result_viewed` (antal 50), klick hos minst 1 av 10, avläsning tidigast fyra veckor efter deploy och vid minst 30 lästa 50-resultat.

---

## 7. QA-plan (en gång, när alla sex paket är klara)

Före allt: `node scripts/arbetsyta.mjs`. Visar den en annan sessions server igång startas inget klicktest och ingen perf mot prod. Under 3 GB ledigt minne: inget bygge, ingen server, säg till ägaren. En server åt gången, stängd när testet är klart; byggmappen `.next` i arbetskopian.

### 7.1 Bygge och tester

`npx tsc --noEmit`, hela `npx vitest run`, `npm run build` en gång. Rättar något, körs bara det berörda om.

### 7.2 Testanvändare

Unika adresser per körning: `qa-personlighet-<roll>-<tidsstämpel>@jobbcoach-qa.test`, roller `ny`, `gratis`, `premium`. Premium via `premium_grants` för klicktestet och via köp i Stripe testläge för köptestet (7.4). Varje skapad rad (konto, prov-token, sessioner, delningar, premium_grants) loggas med id i `docs/qa/personlighet-qa-2026-12.md`. Adresserna fångas av `admin_undantagna_konton()` (mönstren `%.test`, `%jobbcoach-qa%`, `qa-%`), så QA-sessionerna räknas aldrig in i normen eller i admin.

### 7.3 Klicktest i riktig webbläsare (Pixel 7 och 1440 × 900)

Puppeteer med systemets Chrome. Krav i skriptet, inte "om det går": avbryt varje förfrågan med huvudet `Next-Router-Prefetch` före första sidladdningen, tak på 40 sidladdningar per pass och räkna dem, fyra sekunder mellan laddningar, en fråga mot `edge_logs` efter de första fem laddningarna för att se takten, avbryt direkt vid svar över 5 s eller 504. Skärmdumpar bara vid fel och utanför git; resultatet som md i `docs/qa/`.

Vägen som ny användare, Pixel 7, hela vägen genom de tre stegen:

1. `/verktyg/personlighetstest` utan konto: B0-raden syns före påstående 1, 20 svar, B1 och B2 (färgen dold, frågan fyra ord, tre namn), exempelrapporten öppnas och bläddras.
2. Skapa konto från B2: landar på B3 med färgen "troligen", fortsätter på 21, svarar 30, ser resultatet efter 50 med C1 till C6, öppnar ett personlighetsdrag, delar ord, öppnar delningslänken i ett nytt inkognitofönster, tar bort länken, ser G7.
3. Testsidan: kortet i läge klart (H3).
4. Premium (premium_grants på samma konto): startskärmen för Fördjupat, startar och svarar. För att hålla lasten nere besvaras påstående 1 till 110 med skriptade anrop mot `/api/personalityTest/answer` för samma session (inga sidrenderingar), de sista tio i webbläsaren. Resultatet efter 120 med D1 till D3, PDF:en laddas ner och öppnas.

Desktop 1440 × 900: samma konton, bara vyerna (snabbtestets resultat via en ny prov-token, resultatet efter 50 och 120, testsidan H5, Premiumkortet C7, delningsdialogen, exempelrapportens dialog I5, publika sidan). Inga nya testflöden på desktop.

Per vy: primär handling inom viewport utan scroll, header och nav syns, inga konsolfel, inga 4xx/5xx utom de avsedda (G7), en hård omladdning, emulerat adressfält (scroll på body) på mobil, ett simulerat nätverksfel på ett svar (felet syns, inget "sparat" som inte sparats). Ett konto med mycket data (flera v1-resultat, ett 120) öppnar sina gamla resultat och ser dem frysta.

### 7.4 Köp i Stripe testläge

Enligt reference_stripe_testlage: bygg och starta med `.env.test.local` inläst i processen, egen `NEXT_DIST_DIR` (tas bort efteråt), PostHog av, ogiltig Resend-nyckel. Gratiskontot klickar köpknappen i Premiumkortet (C6), betalar med testkort, `scripts/stripe-testlage-webhook.mjs` postar händelserna, Fördjupat låses upp, `checkout_started` bär platsen. Ett köp, inte en matris. Supabase är produktion även här: städa per id.

### 7.5 SEO-diff och prestanda

- SEO-diff för `/verktyg/personlighetstest` och de artiklar som bäddar in provet (minst `map-test-personlighetstest`, `personlighetstest-jobb-guide`) med samma verktyg och baslinje som tidigare omgångar (`scripts/seo-baslinje/`, `docs/qa/seo-diff/`). Undantagsfilen `scripts/seo-baslinje/personlighet-2026-12-undantag.json` listar exakt de beslutade ersättningarna (5.1 till 5.4) och tilläggen. Grind: Fel 0 utan andra undantag. Titel, description, H1 och kanonisk adress oförändrade.
- `npm run perf:inloggat` för de ändrade rutterna, tre körningar, median: testsidan och resultatsidorna under 1,5 s LCP, startskärmarna under 1,5 s, testsidan med påståendena under 2,0 s, CLS 0. `npm run perf:publikt` för publika sidan och delningssidan: ingen försämring mot baslinjen.

### 7.6 Städning

Räkna först med samma villkor, rapportera antalet, radera sedan exakt de raderna: `where id in (...)` för sessioner, `where token in (...)` för prov och delningar, kontona med QA-skriptens radera-funktion per id. Aldrig tidsfönster, aldrig hela scopes. PostHog-händelser från QA filtreras med `scripts/posthog-filtrera-interna.ts`.

### 7.7 Push och prodkontroll

Allt i ett: migreringen (redan körd i P1), koden, publika sidans ändringar och policymeningen samma deploy (beslut-premium 5: krockarna går live samtidigt som resultatet, inte före). Vänta på deploy via GitHub-status, inte täta anrop mot live (Vercels säkerhetskontroll). Prodkontroll: publika sidan svarar, ett prov ger resultat, en delningssida svarar med noindex. Avläsningsdatum skrivs i minnet: fyra veckor efter deploy (Premiumkortet, hämtade prov till 50), 100 avslutade grund-v2 (provdelen mot IPIP-delen), 20 avslutade fördjupade (tiden), och backningsregeln för publika sidan (minus 30 procent klick på 14 dagar).

---

## 8. Risker och öppna frågor

Ägaren har gett mandat för hela svepet inklusive push. Det jag har löst står som beslut; det som återstår står sist.

| # | Risk eller fråga | Hantering |
|---|---|---|
| 1 | Priorn ger fortfarande skeva lägen. Våra användare ligger ungefär +0,6 z på Vänlighet och Samvetsgrannhet mot priorn, och Vänlighetens raka påståenden har takeffekt. Risk att nästan alla blir "något mer omtänksam", den Barnum-text vi vill bort ifrån. | Kalibreringsgrinden i 3.1 med en bestämd reservväg (`prior-2026-12b`). Egen norm vägs in från första månaden. Vänlighetens takeffekt följs vid 100-kontrollen, reserv g-17. |
| 2 | Färgerna klumpar sig i gul och grön (E och A samvarierar). | Samma grind (ingen färg över 50 procent). Fördelningen redovisas; den döljs inte. |
| 3 | Snabbtestets resultat byts också i artiklarna. MAP-artikeln ger flest hämtade prov, och färgen hamnar nu bakom kontot. | Ingången säger det före första påståendet (B0). `sample_completed` och `draft_claimed` per `slug` följs från deploy; faller hämtningen från MAP-artikeln mer än en tredjedel på 14 dagar jämfört med de 14 före, tar saas-lead upp det. |
| 4 | Publika sidan rankar och bär konton. | Bara de beslutade ersättningarna och tilläggen, SEO-diff Fel 0, backningsregeln. Exemplen på sidan (g-21, g-01, g-31, g-11, g-41) står kvar i v2 genom urvalet i 4.1, så sidan behöver inte röras där. |
| 5 | Delningssidan cacheas av CDN:et ett dygn och borttagningen slår inte igenom. | `force-dynamic` och `no-store`, verifieras med `curl -I` i QA. |
| 6 | Låst innehåll läcker till webbläsaren (hela frågor, yrkesutfall, snabbtestets färg). | Servern trunkerar och utelämnar; tester på serverns svar och på RSC-props. |
| 7 | Gamla v1-resultat ser annorlunda ut än förut (nya lägen i stället för Hög, Mitt emellan, Låg). | Avsiktligt: de gamla banden var fel för nästan alla. Fryses vid första visning, råpoängen orörda. |
| 8 | Färre än 21 yrkesområden får källa. | Talet ur en konstant; under 15 visas inte löfte 2 (3.10). |
| 9 | Innehållet blir inte klart i tid. | P1 och P2 kan byggas utan det; P3 och P5 väntar. Inget löfte visas för innehåll som saknas. |
| 10 | Last mot prod vid QA. | Avsnitt 7.3: prefetch av, tak på laddningar, 120 svar skriptade mot svarsrutten, en server, bevakning av gatewayens logg. |
| 11 | PDF:en i lambdan är tung (15 sidor, typsnitt, chromium). | Samma kedja som CV:t, typsnitt från disk, mål under 20 s av 60. Faller den: färre diagram som SVG per sida, inte bilder. |
| 12 | Grund-v2 blandar två slags påståenden (jobbformulerade och allmänna). | Kontrollen vid 100 avslutade, reserverna i 4.1. |
| 13 | Snabbtestets egen norm kan inte byggas ur ohämtade prov (de raderas efter sju dygn, och sidan lovar det). | Provnormen byggs ur grund-v2-sessionernas 20 provpåståenden. Ingen ändring av vad som sparas. |
| 14 | Två personlighetskort finns i koden (`app/dashboard/tester/components/PersonlighetKort.tsx` för den gamla hubben och `tester-v4`). | Bara de som syns live ändras (`TypKort3`, `TesterIngang`). Den gamla hubben lämnas. |

**Löst av mig i specen** (utöver besluten): skalfaktorn för korta skalor (3.1), provnormen ur v2-sessionerna (3.1), urvalet av de 30 med hänsyn till sidans exempel (4.1), att v1 fryses vid första visning i stället för en engångskörning (2.3), en aktiv delningslänk per konto (2.1), statuskoder 404 och 410 för G7, att PDF-knappen bara finns efter 120 för Premium, att de känsliga delarna hålls utanför "det som skiljer dig" och frågorna, mätpunkten för beslut 3 i databasen.

**Kvar till ägaren:** inget som hindrar bygget. Policymeningen är godkänd och är det enda som läggs i policyn. Skulle grinden i 3.1 kräva `prior-2026-12b` rapporteras det i slutrapporten, eftersom det betyder att jämförelsen i dag lutar mer på våra egna svar än texten i Om testet antyder.

---

## Logg

- **2026-12-15, P1 (Opus 5.5):** motorn, innehållsimporten, grund-v2, rutterna, cronens månadsnorm, testConfig och kontoraderingens räkning byggda och committade på grenen. tsc grönt, berörda vitest grönt (15 filer i personlighet och personalityTest, plus konto, publikt, tester, plans och session). Kalibreringen körd: grinden föll på färgen (gul 67 %), prior-2026-12b för grund-v1 och grund-v2 med eget medel för Utåtriktning (67,4) och Vänlighet (75,9); därefter uppfylld. Migreringen `20261216090000_personlighet_resultat` körd i prod via MCP `apply_migration` ca 15:35 UTC, strikt additiv, 71 sessioner orörda. Detaljer och avvikelser: `docs/qa/personlighet-paket-1.md`, `docs/qa/personlighet-migreringar-2026-12.md`, `docs/qa/personlighet-kalibrering-2026-12.md`.
- **2026-12-15, P2 (Opus 5.5):** snabbtestets svar (`prov-svar.ts`) utan färg, djur, hel fråga eller utfall; provets komponent med B0, B1 och B2; djuren, färgkorten, mätaren och spannbilden i `src/components/personlighet/`; claim och gamla tolkningssidan till startskärmen; startskärmens lägen med B3, H4 och den grå rutan. Yrkesnamnen ur innehållet (de tre utanför de sex). Jämförelsetexten rättad till svenska svar på ett liknande test och egna användares svar; samma rättelse väntar i Om testet (P3) och på publika sidan (P5). Sara med Vänlighet 1,4 är fortfarande nära gränsen 1,25; se `docs/qa/personlighet-paket-2.md`.
- **2026-12-15, P3 (Opus 5.5):** resultatet efter 50 och 120 som serverkomponent (`src/components/personlighet/resultat/`, `resultat-sida.server.ts`), ersätter ResultsView. Inget låst i vyns data eller HTML för den som saknar Premium (testat). Premiumkortet med paketMedPris och kopstegHref, löfte 4 villkorat. Jämförelsetexten ur normversionen (`jamforelse.ts`), också i snabbtestet. Intervjuträningen borta från /dashboard/arbetsstil. Sara med Vänlighet 1,6 i skissen och testerna. Bildparen finns bara för Vänlighet och grön; se `docs/qa/personlighet-paket-3.md`.
- **2026-12-15, P4 (Opus 5.5):** personlighetskortet på testsidan i lägena H1, H2, pågående och H3/H5 med minitrappan och Fördjupat-raden (personlighet_dashboard), läst i en fråga ur det frysta resultatet; Hems ruta i samma lägen; H4b med PaywallCard i personlighetens utseende (personlighet_start); startskärmen klar utan tal. Bildparen för ljus och skugga ritade för alla fem personlighetsdrag per sida och för alla färger. Se `docs/qa/personlighet-paket-4.md`.
- **2026-12-15, P5 (Opus 5.5):** rapportmotorn (`src/lib/personlighet/rapport/`, mallen som text med Source Serif 4 och Inter inbäddade), PDF-rutten med behörighet på servern (401, 404, 403), PDF-knappen för Premium efter 120, exempelrapporten som publik noindex-visning med Saras rapport (16 sidor, bandet på varje sida), länkarna från fyra ytor, publika sidans beslutade ersättningar och tillägg. Varje sida renderad och kontrollerad för fyra profiler, inga fel. SEO-baslinje tagen mot live; jämförelsen körs i QA. Se `docs/qa/personlighet-paket-5.md`.
- **2026-12-15, P6 (Opus 5.5):** delningen enligt ägarens förenkling (ord ur profilen eller färg och djur, inget namn): dialogen G1, G1b och G6, sidan G4 och G7 (noindex, dynamisk, 410 och 404 ur proxyn, ingen cookie), bilderna 1200 × 630, 1080 × 1350 och 1080 × 1920, raderingen med kontot bland de lösa raderna, policymeningen ordagrant sist i avsnitt 4. Dessutom snabbtestet för inloggade i appens sessionsram: de 20 första i grund-v2 är alltid snabbtestets (avvikelse från 4.2), delresultatet efter 20 med färgen troligen och Fortsätt på påstående 21. Se `docs/qa/personlighet-paket-6.md`.
