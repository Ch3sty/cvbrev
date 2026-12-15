# Plan: redaktionen i stället för påhittade skribenter

Datum: 2026-12-15. Ägare av planen: saas-lead (Opus 5.5). SEO- och övergångsdelen: SEO-agenten, general-purpose på Opus 5.5 enligt `.claude/agents/seo-content-strategist-se.md`. Läst på origin/main efter fetch samma dag. Ingen kod är ändrad, inget pushat.

Ägarens beslut som planen bygger på:
- De tre påhittade personerna (Helena Andersson, Johan Lindberg, Linda Eriksson) försvinner helt, ur text, schema, bilder och adresser.
- Inget namn och inget foto på ägaren. Avsändaren är "redaktionen på jobbcoach.ai".
- Policyn säger ingenting om AI i skrivarbetet och artiklarna får ingen AI-märkning (sajten heter jobbcoach.ai och är tydlig med AI i funktionerna).
- Policyn får säga rakt ut att varje artikel läses och gås igenom mening för mening av redaktionen innan den publiceras.
- Inga falska meriter, inga påståenden om en stor redaktion eller expertis vi inte har.

Grundläge att känna till: `src/lib/authors.ts` rad 2 säger själv "Alla författare är fiktiva personer skapade för E-E-A-T SEO-optimering". Yrkessidorna och rekryterarinsikterna har redan Organization som author via `src/lib/seo/granskare.ts` (avstämningen 2026-12-14, 5.6). Det är bara artikelmallen och författarsidorna som bär personerna.

---

## 1. Inventering

| Yta | Fil (origin/main) | I dag | Vad som händer |
|---|---|---|---|
| Författarregistret | `src/lib/authors.ts` | tre personer med namn, foto, titel, bio, specialistområden; `getAuthorForArticle` fördelar på taggar; `generateAuthorSchema` ger Person med jobTitle, image, knowsAbout, sameAs | Filen raderas. Ersätts av en redaktionskonstant i `src/lib/seo/granskare.ts` (en källa för artiklar, yrkessidor och insikter) |
| Artikelns schema | `src/app/(public)/artiklar/[slug]/page.tsx` rad 104, 188-224 | `author` = Person per artikel, publisher med logo `/images/logo-cvbrev-600x60.png` | `author` och `publisher` = samma Organization med `@id` `https://www.jobbcoach.ai/#organization`, `author.url` till `/redaktionen` |
| Artikelns metadata | samma fil rad ~160 (`authors` ur frontmatter "Teamet på jobbcoach.ai") | metataggen author | Sätts i koden till "Redaktionen på jobbcoach.ai". De 187 frontmatter-raderna (155 artiklar plus övrigt) rörs inte; fältet blir oläst |
| Hjälten överst i artikeln | `src/components/publikt/innehall/ArtikelHjalte.tsx` rad 78-92 | porträtt 40 px med `priority`, namnet i en `h3`, "{titel}. Granskad av HR-experter." | Porträttet bort, raden blir "Redaktionen på jobbcoach.ai" som länk till /redaktionen, ingen rubriktagg (h3 bort ur rubrikträdet, se SEO-diff) |
| Signaturen före FAQ | `src/components/publikt/innehall/Signatur.tsx` rad 27-54 | porträtt, namn, titel, "Specialistområden", "Granskad: av HR-experter" | Ny signatur enligt avsnitt 4 |
| Artikelramen | `src/components/artiklar/ArtikelRam.tsx` rad 25 | typen Author | Byts till redaktionstypen |
| Författarsidorna | `src/app/(public)/authors/[slug]/` (page.tsx, authors.css) | /authors/helena, /authors/johan, /authors/linda, statiska, Person-schema | Katalogen raderas, 308 till /redaktionen (avsnitt 5) |
| Sajtkartan | `src/app/sitemap.ts` rad 8, 234-239, 293 | de tre författarsidorna | Bort; /redaktionen in |
| Bilder | `public/images/jobbcoach/` Helena.webp, Johan.webp, Linda.webp, Helena-og.jpg, Johan-og.jpg, Linda-og.jpg | porträtt och delningsbilder | Raderas, blir 404 |
| Delningsbildskriptet | `scripts/artikelbild/delningsbild.ts` rad 33, 63; `src/lib/__tests__/delningsbild.test.ts` rad 12 | läser AUTHORS för författarnas OG-bilder | Författardelen tas bort, testet skrivs om |
| Förhandsvisning | `src/app/forhandsvisning-publikt/innehall/page.tsx` rad 24, 47 (noindex) | importerar AUTHORS | Byts till redaktionen |
| Färgtestet | `src/components/publikt/v3/__tests__/farg.test.ts` rad 17 | listar `/authors/helena` | Byts till `/redaktionen` |
| Arkivet | `src/components/artiklar/lista/Arkiv.tsx` rad 58-59, `ArtikelLista.tsx` rad 38 | "granskas av HR-experter och uppdateras varje vecka" | Ny mening (avsnitt 3, kortrad) |
| Meta descriptions | `src/lib/seo/titel-undantag.ts` rad 156, 192, 194, 212, 216, 220; `src/app/(public)/personligt-brev-exempel/[yrke]/exempel-data.ts` rad 415, 1532, 2018, 6660, 6827 | "Skrivet av rekryteringsexperter" | Saklig formulering, längden 110-158 tecken behålls |
| Interna länkar | content/ och src | 0 länkar till /authors/ | Inget att göra |
| llms.txt | finns inte | | Inget att göra |
| Exempelbrev | `src/components/mdx/PersonligtBrevExampleButikssaljare.tsx` rad 6, 33 | "Linda Eriksson" som avsändare av ett exempelbrev | Fiktiv exempelperson, inte skribenten. Byts ändå till ett annat namn så att vaktestet kan vara strikt och ingen läsare kopplar ihop dem |

Rekryterarinsikterna (`content/rekryterare`, `for-rekryterare/insikter/[slug]/page.tsx` rad 97-98) har redan Organization och berörs bara av att de läser den gemensamma konstanten.

## 2. Ny författarmodell

**Byline:** "Redaktionen på jobbcoach.ai", alltid som länk till /redaktionen. Ingen bild, ingen titel, inga specialistområden. Överst i artikeln står bylinen bredvid datum och lästid. Ingen ikon som ser ut som ett porträtt.

**Schema (BlogPosting, oförändrad typ):**

```json
"author":    { "@type": "Organization", "@id": "https://www.jobbcoach.ai/#organization", "name": "jobbcoach.ai", "url": "https://www.jobbcoach.ai/redaktionen" },
"publisher": { "@type": "Organization", "@id": "https://www.jobbcoach.ai/#organization", "name": "jobbcoach.ai", "logo": { "@type": "ImageObject", "url": "https://www.jobbcoach.ai/logo.png" }, "sameAs": SOCIALA_KONTON }
```

Googles riktlinjer för Article-schema tillåter Organization som author och vill att `author.url` pekar på en sida som identifierar avsändaren; det är policysidan. Ingen `reviewedBy`: vi har ingen namngiven granskare och det vore ett nytt påstående. Namnet och logotypen samordnas i `granskare.ts` (i dag skiljer "jobbcoach.ai" mot "Jobbcoach.ai" och två olika logotyper). `GRANSKARE_RAD` på yrkessidorna ("Granskad av redaktionen på jobbcoach.ai") ligger kvar; den är nu sann och samma ord som artiklarna.

**Granskad av, framtida frivilligt steg (byggs inte nu):** en riktig granskare får stå med namn bara om allt detta finns: personen finns och har sagt ja skriftligt; meriten går att belägga (t.ex. legitimation, anställning som rekryterare, examen i psykologi) och står med källa på en egen sida; personen har faktiskt läst just den artikeln och datumet loggas per artikel (fält `granskadAv` plus `granskadDatum` i frontmatter); ersättning och relation redovisas på policysidan. Då och bara då läggs `reviewedBy` med Person till på de artiklarna. Ägarens beslut, inte saas-leads.

## 3. Redaktionell policy-sida

**URL:** `/redaktionen`. Rubrik (h1): "Så arbetar redaktionen". Metatitel: "Så arbetar redaktionen på jobbcoach.ai" (38 tecken). Beskrivning: "Vem som skriver artiklarna på jobbcoach.ai, vilka källor vi använder, hur vi granskar varje text och hur du når oss när något är fel." (128 tecken). Sidan i det publika skalet som /kontakt, ingen säljknapp, i sajtkartan, länkad från foten, Om oss och varje artikel. Schema: `AboutPage` med `about` = organisationens `@id`.

**Struktur (h2 i ordning):** Vilka vi är · Hur vi tar fram en artikel · Källorna vi använder · Så granskar vi · Uppdateringar och rättelser · Har du hittat ett fel? · Vi säljer egna tjänster · Det här är inte rådgivning.

Förslag till text. Lydelsen läggs fram för ägarens ja och går före det genom `svensk-ux-copywriter` (Opus 5.5) för en sista läsning, utan att sakinnehållet ändras.

> **Så arbetar redaktionen**
>
> Artiklarna på jobbcoach.ai skrivs av en liten redaktion. Här berättar vi hur en text kommer till, vilka källor vi litar på och vad du kan göra om du hittar något som inte stämmer.
>
> **Vilka vi är**
>
> Redaktionen är liten. Vi är inte rekryterare, psykologer eller jurister, och vi låtsas inte vara det. Det vi kan erbjuda är noggrannhet: vi läser källorna själva, vi kontrollerar varje uppgift och vi skriver för dig som söker jobb, inte för att låta klokare än vi är.
>
> Därför står det "Redaktionen på jobbcoach.ai" över artiklarna och inget namn. Om en person med egen sakkunskap granskar en text i framtiden kommer det att stå med namn, med vad personen kan och med vad den har granskat.
>
> **Hur vi tar fram en artikel**
>
> Vi börjar med frågan du ställer när du söker jobb: hur långt ett personligt brev ska vara, hur ett logiktest är uppbyggt, vad som gäller vid en bakgrundskontroll. Sedan letar vi upp de källor som faktiskt vet svaret och skriver utifrån dem. Där källorna är oeniga eller underlaget är tunt säger vi det, i stället för att välja det svar som låter bäst.
>
> **Källorna vi använder**
>
> - Myndigheter och lagtext, till exempel Arbetsförmedlingen, SCB, Skatteverket, Polisen, Integritetsskyddsmyndigheten och svensk lag.
> - Forskning, helst publicerade studier och översikter, och vi skriver vad studien faktiskt visade och inte mer.
> - Testleverantörernas egna uppgifter när vi skriver om rekryteringstester, alltså hur de själva beskriver sina prov.
> - Fackförbund och branschorganisationer när det gäller löner, avtal och yrkeskrav.
>
> Källorna står i artikeln, oftast i en lista längst ned, så att du kan läsa vidare och kontrollera oss.
>
> **Så granskar vi**
>
> Varje artikel läses och gås igenom mening för mening av redaktionen innan den publiceras. Varje siffra, regel och påstående ska gå att hitta i en källa. Det som inte går att belägga stryker vi.
>
> När vi skriver om våra egna verktyg kontrollerar vi mot hur tjänsten faktiskt fungerar i dag, så att vi inte lovar något den inte gör.
>
> Exempel i artiklarna, som ett CV eller ett personligt brev, är påhittade för att visa hur något kan se ut. Personerna i dem finns inte. Vi hittar aldrig på citat, kunder eller fallbeskrivningar och presenterar dem som verkliga.
>
> **Uppdateringar och rättelser**
>
> Regler, löner och tester ändras, så vi går igenom artiklarna igen. Varje artikel visar när den publicerades, när den senast ändrades och när den senast granskades.
>
> Hittar vi eller du ett sakfel rättar vi det så snart vi kan. Om rättelsen ändrar vad artikeln säger skriver vi en rad om det i artikeln, med datum och vad som ändrades. Stavfel och omformuleringar rättar vi utan att skriva ut det.
>
> **Har du hittat ett fel?**
>
> Skriv till oss på info@jobbcoach.ai eller via formuläret på kontaktsidan. Berätta vilken artikel det gäller och vad som är fel, gärna med en källa. Vi läser allt och svarar.
>
> **Vi säljer egna tjänster**
>
> jobbcoach.ai är ett företag som säljer verktyg för jobbsökare, och i artiklarna finns länkar till dem. Ingen annan betalar för att synas i våra texter, och vi tar inte betalt för att nämna en arbetsgivare, en testleverantör eller en tjänst.
>
> Att vi säljer något får inte påverka vad vi skriver. Råden ska gälla oavsett om du använder våra verktyg eller inte, och där en gratis väg räcker säger vi det.
>
> **Det här är inte rådgivning**
>
> Artiklarna är allmän information. När vi skriver om lagar, avtal eller anställningsvillkor ersätter det inte råd från ditt fackförbund eller en jurist som känner till ditt fall. När vi skriver om personlighetstester och psykologi beskriver vi hur testerna används i rekrytering, inte hur du mår eller vem du är.

Kontrollpunkter före ägarens ja (saas-lead kör dem, inte ägaren):
- "Ingen annan betalar för att synas": kontrollera att inga affiliate- eller sponsrade länkar finns i content/ (grep efter utm, ref=, partner). Hittas något stryks meningen eller ändras.
- "Svarar": stämmer bara om info@ läses. Ägaren bekräftar.
- "Skriver en rad om det i artikeln": blir sant först när rättelseraden i avsnitt 4 är byggd. Policyn publiceras i samma svep.
- Myndighetslistan: varje namn ska förekomma som källa i minst en artikel (grep).
- Datalagring, GDPR och villkor nämns inte på sidan, med avsikt (feedback_datalagring_och_juridik).

## 4. Synligt i varje artikel

| Del | Finns i dag | Efter svepet |
|---|---|---|
| Byline överst | påhittad person med porträtt och "Granskad av HR-experter" | "Redaktionen på jobbcoach.ai", länk till /redaktionen, datum och lästid som i dag |
| Publicerad | ja (Signatur, `frontmatter.date`) | oförändrat |
| Uppdaterad | ja när `updated` finns (147 av 155 har fältet) | oförändrat |
| Senast granskad | "Granskad: av HR-experter", utan datum | "Granskad: {datum}" ur ny funktion `granskadDatum(post)`: frontmatter `granskad` om den finns, annars det senaste av publiceringsdatum och 2026-11-15 för de artiklar som har underlag i `docs/qa/faktagranskning-2026-11/<slug>.md` (183 filer), annars publiceringsdatum. Faktagranskningen 2026-11-15 och läsningen före publicering är båda verkliga granskningar |
| Källor | en källsektion i 112 av 155 artiklar (grep "Källor") | oförändrat i svepet. De 43 utan källsektion listas och tas i innehållsplanens ordinarie omgångar (artikelflödet: research och källverifiering), inte i det här svepet |
| Länk till policyn | saknas | i bylinen och i signaturen: "Så arbetar redaktionen" |
| Rättelser | saknas | valfritt frontmatter-fält `rattelser: [{ datum, text }]`; signaturen visar "Rättat {datum}: {text}" ovanför datumraden när fältet finns. Ingen artikel har fältet vid svepet |
| AI-märkning | saknas | läggs inte till (ägarens beslut) |

Signaturen efter svepet (samma ställe, före FAQ, inga rubriktaggar): "Redaktionen på jobbcoach.ai" som länk, en mening ur policyn ("Varje artikel läses mening för mening och kontrolleras mot källorna innan den publiceras."), sedan Publicerad, Uppdaterad, Granskad. Strängarna går genom `svensk-ux-copywriter` (Opus 5.5) i byggsvepet; designen följer befintlig `ib-signatur` utan porträttplats (art-director behövs inte, det är borttagning).

Arkivets kortrad (Arkiv.tsx, ArtikelLista.tsx) blir i sak: "Artiklarna skrivs och granskas av redaktionen mot källorna." Exakt lydelse från copywritern.

## 5. SEO och övergång (SEO-agentens del, Opus 5.5)

**Adresser:** id:n är `helena`, `johan`, `linda`. Alltså /authors/helena, /authors/johan, /authors/linda (inga `-andersson`-varianter finns). `next.config.ts` har inga redirects för /authors i dag. Alla tre plus `/authors` och `/authors/:slug*` får `permanent: true` (308, behandlas som 301) till /redaktionen. Om policysidan mot förmodan inte hinner med samma deploy går de till /om-oss, men planen är ett svep där båda kommer samtidigt.

**Sajtkartan:** bort tre författarsidor, in /redaktionen. Inga andra adresser ändras.

**Schemat:** byts på alla 155 artiklar på en gång, eftersom det är en mallkomponent och en schemafunktion, inget innehåll. Stegvis övergång skulle hålla kvar falska personer längre och går inte att mäta, effekten är nära noll.

**Rankning, ärligt:** bylinens namn är ingen direkt rankningsfaktor och E-E-A-T är ingen rankningsfaktor i sig. Risken ligger åt andra hållet: kvalitetsriktlinjerna ger lägsta betyg för vilseledande uppgifter om vem som skapat innehållet, och påhittade personer med påhittade titlar ("Chefsrekryterare", "Senior Karriärcoach") faller där. En namnlös redaktion är något svagare än en verklig meriterad person, men den kompenseras av synliga källor, riktiga datum och en policy som beskriver arbetet. Förväntad effekt på klick: ingen mätbar.

**Search Console i dag (90 dagar, 15 sep till 13 dec):** /authors/linda 16 visningar och 0 klick, helena och johan noll. I bildsökningen /authors/linda 81 visningar, 1 klick. Inga sökfraser med namnen. Artiklarna: 3 182 klick och 293 000 visningar på 90 dagar, 1 532 klick och 146 608 visningar de senaste 28 dagarna.

**Uppföljning:** klick, visningar, CTR och snittposition för /artiklar/ totalt och för topp 20 artiklar, mot kontrollgruppen yrkessidor och /cv-exempel (julen sänker allt, jämför aldrig rakt mot perioden före). Avläsning 4 januari, 18 januari och 15 februari 2027 (deploy antas vecka 51). Backningsregel: tappar artiklarna 30 procent mer klick än kontrollgruppen på 14 dagar felsöks schemat och datumraden; personerna återinförs aldrig.

**Bilder:** de sex filerna raderas och blir 404. 410 kräver kod i proxyn och är inte värt det för 40 px-porträtt.

**Om oss** (`src/app/(public)/om-oss/`):
- `layout.tsx`: OG "Möt teamet och se vad plattformen gör", Twitter "Möt teamet bakom plattformen", nyckelord `jobbcoach grundare`, `jobbcoach team`. Sidan visar inget team. Byts.
- `page.tsx`: AboutPage "Lär känna teamet och plattformen". Byts.
- `OmOssSida.tsx` rad 125: "Svaren bygger på Arbetsförmedlingen, SCB, fackförbunden ... Vi gissar inte." Ett AI-svar kan inte lova det. Skrivs om till hur källorna används.
- `OmOssSida.tsx` rad 172-173: "Verktygen vi själva hade velat ha när vi sökte jobb." Står kvar bara om ägaren bekräftar att det är sant.
- Nytt kort stycke "Redaktionen" med länk till /redaktionen (stärker redirectmålet).

**Andra påhittade eller överdrivna uppgifter som hittades:**

Osanna, rättas i svepet:
- "Granskad av HR-experter" i ArtikelHjalte.tsx rad 87 och Signatur.tsx rad 51-54.
- "granskas av HR-experter och uppdateras varje vecka" i Arkiv.tsx rad 58-59 och ArtikelLista.tsx rad 38 (båda leden fel).
- "Skrivet av rekryteringsexperter" i elva meta descriptions (titel-undantag.ts, exempel-data.ts, se inventeringen).
- `content/artiklar/cv-och-personligt-brev-samma-mall.mdx` rad 56 "Vår erfarenhet från rekrytering" och `bild-i-cv-ja-eller-nej.mdx` rad 180 "Vår erfarenhet är att". Den erfarenheten finns inte; skrivs om till vad källan säger (två meningar, enligt "testsidor bara tillägg" gäller inte, det är inga testsidor, men ingen rubrik eller ordmängd ändras).
- `src/app/(public)/press/page.tsx` rad 19 "Grundat 2024" mot Om oss och schemats `foundingDate` 2023. Ägaren säger vilket år som stämmer; tills dess tas raden bort på presssidan.

Kan vara sant, ägaren svarar ja eller nej:
- `hur-langt-ska-personligt-brev-vara.mdx` rad 214 "Felen vi ser oftast" och `cv-och-personligt-brev.mdx` rad 175 "fallgropar vi ser oftast". Håller om det bygger på produktens analyser, annars "de vanligaste felen".
- `src/app/(public)/karriar/page.tsx`: "Vi bygger ett fantastiskt team", "Hjälp tusentals svenskar", "Följ oss på LinkedIn för lediga tjänster". Med en ensam ägare och inga tjänster föreslås noindex och bort ur foten och sajtkartan, alternativt 308 till /om-oss.
- `Startsidan.tsx` rad 489-491: etiketten "Bekräftat av medierna" över riktiga medieartiklar (rad 79-103) som bekräftar trenden, inte jobbcoach.ai. Ny etikett i stil med "Vad medierna skriver om jobbsök".
- `SOCIALA_KONTON` innehåller twitter.com/jobbcoach_ai i sameAs. Finns kontot? Annars bort.

Godkända som de är: exempelpersoner och exempelbetyg i exempel-CV och exempelbrev, källhänvisat citat från TNG, insikternas Organization-schema, Om oss användartal (räknas ur databasen), prissidans schema utan aggregateRating.

## 6. Byggpaket (ett svep)

Agent: en general-purpose på Opus 5.5 med hela svepet (en agent åt gången mot prod, liten arbetsyta enligt `scripts/arbetsyta.mjs`), copy för policy och strängar från `svensk-ux-copywriter` på Opus 5.5 efter ägarens ja. Gren `fix/redaktionen`.

Ordning:
1. `src/lib/seo/granskare.ts`: `REDAKTIONEN` (namn, url /redaktionen, byline-text), `ORGANISATION` med `@id`, en logotyp. Artiklar, yrkessidor och insikter läser härifrån.
2. `src/lib/artiklar/granskadDatum.ts` (ny) med test, samt valfria frontmatter-fält `granskad` och `rattelser` i typen för Post.
3. `artiklar/[slug]/page.tsx`: schemat, metadata `authors`, props till hjälte och signatur.
4. `ArtikelHjalte.tsx`, `Signatur.tsx`, `ArtikelRam.tsx`: utan porträtt och utan h3, med länk, Granskad-datum och rättelserad.
5. `src/app/(public)/redaktionen/page.tsx` (+ css i skalets mönster), i sajtkartan och i foten.
6. Radera `src/lib/authors.ts`, `src/app/(public)/authors/`, de sex bilderna; rätta `scripts/artikelbild/delningsbild.ts`, `delningsbild.test.ts`, `forhandsvisning-publikt/innehall/page.tsx`, `farg.test.ts`.
7. `next.config.ts`: 308 för `/authors` och `/authors/:slug*` till /redaktionen. Obs: `next.config.ts` har lokala oincheckade ändringar i ägarens arbetskopia; svepet arbetar i egen arbetskopia från origin/main och rör inte ägarens.
8. Osanna strängar i avsnitt 5 (Arkiv, ArtikelLista, meta descriptions, två artikelmeningar, press, Om oss) och exempelbrevets avsändarnamn.
9. De punkter ägaren svarat ja på (karriär, startsidans etikett, sameAs, "vi ser oftast").

Acceptanskriterier:
- Ingen förekomst av "Helena Andersson", "Johan Lindberg", "Linda Eriksson", "HR-expert", "rekryteringsexpert", "Senior Karriärcoach", "Chefsrekryterare", `/authors/`, `images/jobbcoach/` i `src/`, `content/`, `public/` (utom redirectraden i next.config.ts).
- Varje artikel: JSON-LD BlogPosting med author och publisher Organization, samma `@id`, `author.url` /redaktionen; ingen Person i någon artikels JSON-LD.
- /authors/helena, /authors/johan, /authors/linda, /authors svarar 308 till /redaktionen; /redaktionen 200, i sajtkartan, indexerbar, en h1.
- Signaturen visar Publicerad, Uppdaterad (när fältet finns) och Granskad med datum på alla 155; ingen visar "HR-experter".
- Rubrikträdet i varje artikel är oförändrat utom att hjältens h3 med personnamnet försvinner.
- Inga em-dash, inga engelska gränssnittsord, ingen Sparkles i nya strängar.

Tester (vitest):
- `src/lib/__tests__/inga-pahittade-personer.test.ts`: läser alla filer under src/, content/ och public/ (text) och faller på namnen och meritorden ovan; lista över tillåtna undantag tom från start.
- Schematest: renderar `generateEnhancedArticleSchema` för tre artiklar och kräver Organization som author, ingen Person, rätt `@id`.
- `granskadDatum`: frontmatter vinner, faktagranskningsdatumet används bara för slugs med underlag, aldrig byggdagen.
- Redirecttest mot `next.config.ts` redirects-listan för de fyra adresserna.
- Befintliga: `delningsbild.test.ts` och `farg.test.ts` uppdaterade, paketnamn- och copytester gröna.

Verifiering (en gång när allt är klart, enligt "testa en gång när klart"):
- tsc, full vitest, `npm run build`.
- SEO-diff mot före-avtrycket på alla 155 artiklar plus yrkessidor och insikter: förväntade ändringar är JSON-LD author/publisher, hjältens h3 och första bild (porträttet var `priority`). Lägg ett undantag i `scripts/seo-baslinje/redaktionen-undantag.json` för just de nycklarna (`scripts/seo-diff-artiklar.ts` rad 355-361); allt annat ska vara Fel 0.
- Rich Results Test-motsvarighet lokalt (schemavalidering) på tre artiklar.
- Rendering i riktig webbläsare, Pixel 7 och desktop: en topprankad artikel, en utan `updated`, /redaktionen, /om-oss, en redirect. Skärmdump av hjälte och signatur.
- `npm run perf:publikt` på två artiklar: LCP får inte bli sämre (porträttet med priority försvinner, troligen bättre).
- Efter push och deploy: glesa prodkontroller (Vercels säkerhetskontroll), curl av de tre redirecterna, IndexNow med /redaktionen och de tre gamla adresserna.

Ägarens steg efter deploy: URL-inspektion av de tre /authors-adresserna ("Sida med omdirigering"), Rich Results Test på två artiklar, skicka in sajtkartan på nytt.

Insats: M (en dag för en agent, mest verifiering). Beroenden: ägarens ja på policytexten och Om oss före punkt 5 och 8. Förväntad effekt: inga falska personer kvar, ingen mätbar klickförändring, lägre risk vid kvalitetsbedömning, en sida som förklarar varför man kan lita på texterna.

## 7. Kräver ägarens ja

1. Policytextens ordalydelse i avsnitt 3, inklusive att info@jobbcoach.ai är adressen för felrapporter och att den läses.
2. Om oss: nytt stycke om redaktionen, de omskrivna meta- och schematexterna, omskrivningen av rad 125, och om "Verktygen vi själva hade velat ha när vi sökte jobb" är sant.
3. Grundåret: 2023 eller 2024.
4. Karriärsidan: noindex och bort ur foten, eller 308 till /om-oss.
5. "Vi ser oftast" i två artiklar: bygger det på produktens data?
6. twitter.com/jobbcoach_ai: finns kontot?
7. (Senare, frivilligt) om en namngiven granskare ska tas in och på vilka villkor.

Allt annat i planen är beslutat av saas-lead och genomförs i svepet när punkt 1 och 2 är besvarade.
