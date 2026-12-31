# Övningarna i testartiklarna: byggplan

Skriven 2026-12-31. Bygger på `plan-ovningar-i-artiklarna-seo-2026-12-31.md` (SEO-planen) och skissen `.tarn-tmp/ex/ov5.html`, vars form ägaren gillat.
**Status 2026-12-31: godkänd av ägaren och byggd i ett svep, alla 20 sidor. Allt ligger lokalt på feat/matriser-v8. Pushas bara när ägaren säger till.**
Där planerna skiljer sig gäller den här. Allt annat i SEO-planen gäller som det står.

## 1. Rättelser av SEO-planen

| # | SEO-planen | Gäller i stället | Varför |
|---|---|---|---|
| R1 | 2.4 spatial: vänster är ett kvarts varv moturs, uppåt ett halvt | **Uppåt = ett kvarts varv moturs. Åt vänster = ett halvt varv. Åt höger = utgångsläget** | Sakfel, foten börjar åt höger |
| R2 | 2.4 talserie: A 116, "skillnaden har inte fördubblats" | **A 118: skillnaden 40 har använts en gång till.** B 156: plus 2 har glömts. D 160: 2 har lagts till före dubbleringen | 78 + 40 är 118. (78 + 2) × 2 är 160 |
| R3 | 2.4 matris: otydliga felförklaringar | A 5: samma antal som rutan till vänster. C 7: ökat med två i stället för en. D 8: ökat med tre | Raden är 4, 5, ? |
| R4 | 2.1 exemplet med undersköterskorna i kortet Syllogism | "Ett exempel: alla projektledare på företaget har gått ledarskapsutbildningen, och Stina är projektledare. Då har Stina gått utbildningen. Att en del av dem som gått utbildningen arbetar i Göteborg säger däremot inget om var Stina arbetar." | Exemplet avslöjade svaret på övning 1. Den här texten finns på sidan i dag |
| R5 | 2.1 kortet Syllogism sist under sin H2, med H2:ns ord i rubriken | H3 **Syllogism** `[#syllogism-1]`, första kortet i samma rutnät som de andra fem | Samma ord två gånger i rad, och skissen har sex kort ihop |
| R6 | 2.2 stycket "De svåraste uppgifterna…" i två kort | Bara i kortet Flera steg | Handlar inte om medelvärde |
| R7 | 3: rad med alla övningars namn som knappar | Skissens huvud: namnet, "Övning 3 av 6", framstegsraden och två pilar | Ägaren har underkänt flikar |
| R8 | 3 p. 5: ytan har fast höjd | Höjden följer övningen. `#ovning-N` väljs med CSS (`:target`) redan vid första ritningen | Fast höjd ger stora tomrum, mest på telefon |
| R9 | 1.3 provets frågor kan bytas | Provets riktiga första uppgift behålls på alla sidor. Skissens provuppgifter används inte | En sak i taget |
| R10 | 2.10 nej till "meningskomplettering" för att typen saknas | Vi har den: 162 uppgifter "Meningen med lucka" i ordförråd. Lägg efter ytan: "Ska ordet passa i en mening med lucka kallas det meningskomplettering. Den typen hör till [ordförståelse](/artiklar/ordforstaelse-test)." | Räknat i `ordforradV1/v5` |
| R11 | 2.1 f "i fem former" | Skriv inget antal former | Banken har tio sorter |
| R12 | Bara aon rad 71 säger fel om tid | Också `broText()` i `src/lib/artiklar/ovning.ts:38`: "Gör fem nya på tid i provet ovanför". Ta bort "på tid" på alla sidor | Provet har ingen klocka |
| R13 | `hidden="until-found"` | React 19.0.0 skriver bara `hidden=""`. Vi döljer med CSS-klass | Provkört |
| R14 | Datum 7 och 14 januari | Det är senaste datum. Steg 1 går så snart listan är grön, steg 2 efter 48 timmar utan fel | Ägaren vill ha bort listorna |

## 2. Innehåll som läggs till

Utöver SEO-planens texter (facit, med svar, numerisk förmåga, verbal förmåga, bankens storlek):

- **deduktivt**, stycke efter korten: "Tre format till kan dyka upp. I ett schema passar du in uppgifter i en dag. I en sorteringsuppgift får du regler, till exempel att tunga paket går med tåg, och bestämmer vad som gäller för varje sak. I en tidsuppgift räknar du ut när något tidigast eller senast kan börja. Metoden är densamma: börja med villkoret som lämnar minst val. Alla tre finns i vårt deduktiva test." (Sorterna schema, sortera och tid i `bank6.json`.)
- **Kortet "Vill du öva mer?"** på alla tio, en gång, efter korten. Säljpunkterna: egna uppgifter, antal ur `BANK_PER_TYP`, lösning steg för steg, Nivåkollen, träning som följer nivån, övningsprov. Gratis och Premium står i var sin lista. Aldrig "bäst", "flest", "enda" eller "ur riktiga prov". arbetspsykologiska-tester använder `BANK_TEXT`. aon-cut-e-test säger inget om att man kan öva switchChallenge eller gapChallenge hos oss, för det kan man inte.
- Kortet ersätter en befintlig säljyta där det blir fler än i dag. Antalet konto-, pris- och Premiumlänkar per sida ökar inte.

## 3. Bygget

### 3.1 Nya filer, `src/components/artiklar/ovningar/`

| Fil | Uppgift |
|---|---|
| `Ovningar.tsx` | Server. `<Ovningar uppgifter="id,id,…">inledning</Ovningar>`. Skriver `section#ovningar` och `div#ovning-1…n` med alla övningar. Okänt id stoppar bygget |
| `OvningarKlient.tsx` | Vilken övning som visas, pilar, framsteg, Svara, Visa lösningen, Nästa övning, Försök igen, länkar till `#ovning-N` |
| `kort/Deduktiv, Numerisk, Tal, Ord, Spatial, Kropp, Figur.tsx` | Skissens `yta.tsx` uppdelad, med testernas egna komponenter |
| `kort/Enkel.tsx` | Text, tabell eller ritad figur till vänster och svaren till höger |
| `TypKort.tsx` | `<TypKort ovning="2">`: bild, H3 ur MDX med id, brödtext, tre steg, vanligaste fällan, länken "Gör övningen" |
| `OvaMer.tsx` | Kortet "Vill du öva mer?" |
| `ovningar.css` | Ur `yta.css`. Laddas bara på sidor med övningar. Skissens verktygsrad (`.vx`) följer inte med |
| `src/lib/artikelfigurer/ovningar.server.ts` | All data: fråga, svar, rätt svar, felförklaringar, steg |

### 3.2 Regler som inte får brytas

1. Allt skrivs av servern. Inget `createRoot`, ingen `matchMedia` vid första ritningen, inget `document` i render.
2. Lösningen står också som text i ett `details` i varje övning, så att den finns utan JavaScript. Den är stängd och öppnas bara av läsaren eller efter eget svar.
3. Utan JavaScript syns alla övningar under varandra och länkarna fungerar.
4. En knapp visar aldrig lösningen på en annan övning. Första trycket markerar, Svara bekräftar.
5. Brädenas rörelser laddas när ytan närmar sig skärmen. Texten väntar aldrig på dem.
6. Inga aktiva bankuppgifter. Testet jämför varje fråga och figur med bankerna.
7. Ingen rubrik (h1 till h6) inne i ytan. Ingen ny strukturerad data.
8. Dator: ytan är 1 120 px och går över innehållsförteckningen, som döljs med `visibility` medan ytan passerar. Telefon: en spalt, inget fast element.

### 3.3 Ändrade filer

- `src/app/(public)/artiklar/[slug]/page.tsx`: registrera de tre komponenterna.
- `ArtikelProv.tsx` och `ArtikelProvKlient.tsx`: prop `form="bred"`. Utan prop är allt som i dag. Kontraktstestet ska vara grönt i båda formerna. Google-knappen med logotyp och villkorsraden följer med oförändrade.
- `src/lib/analytics/events.ts`: `example_opened { slug, uppgift_id, kalla: 'kort' | 'pil' | 'nasta' }`. De gamla händelserna behåller namn och fält.
- `src/lib/artiklar/ovning.ts` och dess test (R12).
- De tio MDX-filerna, `updated` till dagen de går ut.

### 3.4 Övningarna, i ordning

Fet = frågan eller alternativen är nya eller kompletterade och måste blindlösas.

| Sida | Övningar (kort) |
|---|---|
| deduktivt-induktivt-test, 6 | **dt-slutsats**, **dt-kedja**, ded-ordna, **dt-ljug**, ded-para, **dt-mote** (Deduktiv) |
| numeriskt-test-guide, 5 | **nt-1 till nt-5** (Numerisk) |
| i-prov, 6 | **ot-syn** (Ord), sp-art-iprov-ihop (Spatial), **tt-serie** (Tal), **ot-ant** (Ord), sp-art-iprov-kub2 med svaren lika eller olika, i stället för skissens sp-art-iprov-kub (Spatial), sp-art-iprov-klipp (Spatial) |
| arbetspsykologiska-tester, 7 | **Matris med ritade prickar** (Enkel), **Jonas** (Enkel), **Nord och Syd med tabell** (Enkel), Återvinningscentralen (Enkel), **3, 8, 18, 38, 78** (Enkel), **L som vrids, ritat** (Enkel), GRUNDLIG (Ord) |
| rotation-test-guide, 7 | sp-art-u1-vik, sp-art-u1-ihop, sp-art-u1-kub (Spatial), motstående sidor med tärningen som vänds (Enkel), kropp-fran-framsidan, kropp-vriden (Kropp), väderstrecken (Enkel) |
| aon-cut-e-test, 4 | Centrum och Hamnen med tabell (Enkel), aon-u1 (Figur), **koden med ritade figurer** (Enkel), rutnätet (Enkel) |
| cubiks-logiks-test, 3 | Elin (Enkel), orderna (Enkel), **pricken, ritad** (Enkel) |
| logiska-tester, 3 | **81, 27, 9, 3** (Enkel), **Omar** (Enkel), tulpanerna (Enkel) |
| shl-test, 4 | B3 D6 G12 K24 (Enkel), kvinnor i IT med tabell (Enkel), Farid (Enkel), ded-schema (Deduktiv) |
| verbalt-test-guide, 3 | Starka ord, Åsikt och fakta, **Samband och orsak** (Enkel) |

Varje felaktigt svar får en egen förklaring. Saknas i dag och skrivs: koden 3-4-1-2 på aon ("plats 2 och 3 har bytts: stjärnan och cirkeln står i fel ordning").

## 4. Ordning

**Steg 1: deduktivt, numeriskt, i-prov**
1. `git fetch`, kontrollera att radnumren i SEO-planen stämmer. Spara dagens HTML av de tio sidorna, en hämtning var.
2. Skript som plockar ut alla "ordagrant kvar" ur dagens MDX till en fil. Det är facit för punkt K3.
3. Data, komponenter och test. Inget i MDX än.
4. Blindlösning: en granskare utan facit löser varje övning på alla tio sidor. Skiljer sig ett svar, eller tycker granskaren att fler svar kan stämma, skrivs övningen om.
5. MDX för de tre, provets breda form på de tre, R12.
6. Kontrollerna K1 till K10. Commit, push till main.
7. När sidorna är ute: K11 och K12.

**Steg 2: de sju**, efter 48 timmar utan fel. Samma punkter 5 till 7. Provets breda form på de sex som har prov.

**Steg 3: 3 februari**, provets breda form i de nio artiklarna utanför och på /verktyg/rekryteringstester.

Efter varje steg: rad i `andringar-i-fonstret.md`, nya vikter i baslinjen, undantag i `scripts/seo-baslinje/`.

## 5. Kontroller

| # | Kontroll | Krav |
|---|---|---|
| K1 | Vitest: varje övnings fråga, alla svar, rätt svar och lösning finns i serverns HTML | 100 % |
| K2 | Vitest: rätt svar räknas ut på nytt där det går (tal, procent, ordning, vikning, tärning) | Lika med datan |
| K3 | Alla "ordagrant kvar"-meningar finns kvar | 100 % |
| K4 | H2 och id före och efter, H3 enligt planen, inga dubbla id | Lika |
| K5 | Ord i artikeln, dold text medräknad, mot före | Minst 95 %, de tre första minst 85 % |
| K6 | Strukturerad data och interna länkar | Lika, inga borttagna länkar |
| K7 | Fråga ur bank i artikel | 0 |
| K8 | "på tid", "tidsgräns", inskrivna bankantal, långa tankstreck i nya texter | 0 |
| K9 | tsc, berörda vitest, `seo-diff-artiklar` | Inga fel |
| K10 | Klickprov av varje övning i 360, 375, 1280 och 1440 px: rätt, fel, Visa lösningen, Försök igen, Nästa, tangentbord, `#ovning-3`, utan JavaScript | Allt fungerar, inget sticker ut i sidled |
| K11 | Live: gzip under taket i SEO-planen 2.0, CLS högst 0,01, LCP högst 100 ms sämre och under 2,5 s | Alla sidor |
| K12 | Live: sista övningens lösning i HTML:en, ett klickat prov till och med resultatet, händelserna kommer fram | Alla sidor |

Hela bygget lokalt kräver 3 GB ledigt minne (1,0 GB den 31 december). Finns det inte byggs sidorna av Vercel, och K11 och K12 görs direkt efter att de gått ut. Fel rättas samma dag, vi backar inte.

## 6. Avläsning

21 januari tekniskt, 2 och 16 februari placeringar. De tio jämförs med de nio artiklarna med prov som inte ändras. R12 ändrar två ord även på några av dem och skrivs in i loggen.

## 7. Det ägaren avgör

1. Ja till bygget enligt planen, med push till main i steg 1 och 2.
2. Att provets nya utseende väntar till 3 februari på de nio artiklarna utanför, så att vi har något att jämföra med.

## Tillägg efter skissen av två hela sidor (2026-12-31)

Ägaren har bett om skissen och ska godkänna den innan något byggs. Där skissen och planen skiljer sig gäller skissen.

- Källfiler: `.tarn-tmp/ex/` (genbygg6.cjs, bygg6.cjs, andr6.cjs, andr6.css, yta6.css, klient6.js, yta.tsx).
- På telefon är lösningsstegen i textkorten hopfällda bakom knappen "Visa hur du löser den". På dator syns de direkt.
- Övningsrutan har ingen egen inledning på deduktivt-induktivt-test. De omskrivna styckena i andr6.cjs leder in i den.
- I-provets sex textkort ligger i två spalter på dator: 1 till 3 till vänster, 4 till 6 till höger.
- "Så funkar tärningarna" har en spalt inne i korten. Bildtexterna "Tärning 1/2" ska få plats i sin ruta.
- Omskrivna meningar tas ordagrant ur andr6.cjs.

## Ägarens synpunkter på skissen, omgång 2 (2026-12-31). Gäller före allt ovan

- Övningsrutan, provet och korten håller sig i textspalten (748 px) och får ALDRIG nå innehållsförteckningen. Ingen `--yt-ut`-breddning. Kontroll: luft mellan rutans högerkant och `.ib-sido` ska vara över 0 vid 1024, 1100, 1195, 1280, 1440 och 1920 px (skissen: 72 till 91).
- Rutan är staplad i alla bredder: uppgift, svar, Svara. Korta textsvar i två spalter på dator, figursvar på en rad. Ersätter tvåspaltslayouten.
- Korten ligger ett per rad med bilden uppe till höger och rubriken "Så löser du den" över stegen. Ersätter kort i två spalter.
- Lösningen syns tydligare: knappen "Visa lösningen" bredvid Svara, rutan "Så börjar du" med första steget, "med lösning" efter övningens nummer på dator. Efter svaret kommer omdömet överst och lösningen direkt under.
- Provets resultat: poäng, sedan "Så här löser du uppgift N", sedan kontorutan. Kontorutan har samma text som i dag.
- Telefonens klistrade knapp "Prova ... uppgifter gratis" ska inte ligga över övningsrutan: göm den medan rutan syns.
