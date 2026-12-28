# Omtaget v3: mallen och MDX-komponenterna (för copywriters)

Datum: 2026-12-28. Byggt i arbetskopian `feat/omtag-tester-v3`. Plan: docs/plan-omtag-tester-v3-2026-12-28.md, avsnitt 3.1 och 3.2.

## 1. Mallen i frontmatter

```yaml
mall: omtag        # omskrivna sidor
mall: omtag-ram    # bara ramen (map-test-personlighetstest, alva-labs-personlighetstest)
```

Båda värdena ger samma ram. Kontrollsidorna får aldrig fältet, och sidor utan fältet är helt oförändrade.

Vad ramen gör automatiskt:
- **Inget säljkort före första H2.** Inline-kortet som annars läggs in efter andra stycket (provkortet med prisraden) läggs inte in. Paketkortet med pris i sidospalten visas inte. Innehållsförteckningen står kvar.
- **Hjältens knapp** leder till provet på sidan (`#provet`) när sidan har `<ArtikelProv>`, eller till personlighetsprovet (`#personlighetsprov`) när sidan har `<Personlighetsprov />`. Annars har hjälten ingen knapp. Knappens text är densamma som i dag.
- **Uppmaning 2 är slutkortet** efter texten (Premium med pris och kampanjmärkning). Det kommer automatiskt. **Skriv ingen egen Premium-uppmaning i MDX**, då blir det tre.
- Menyns Premium-kort och mobilens fasta rad står kvar (planen 3.2).

Det här måste copywritern själv sköta:
- Använd inte `<TestKort />`, `<TypProvKort />`, `<PremiumPris />`, `<BroadConversionBanner />` eller `<ProvUtfall />` på omtagssidorna. ProvUtfall ersätts av `<Fordelning>` (D1 på logiska-tester).
- Premium nämns inte i löptext som svarar på en sakfråga.
- Tabeller skrivs alltid som JSX (`<table className="w-full">` eller `<FaktaTabell>`), aldrig som markdown-tabeller.
- Inga tankstreck (—).

## 2. Uttryckligt id på en rubrik

Skriv id:t sist i rubriken inom hakparenteser med brädgård:

```mdx
## Adaptive Matrigma: så fungerar testet på 12 minuter [#adaptive-matrigma]
```

Suffixet syns inte på sidan eller i innehållsförteckningen. Id:t får bara ha a–z, 0–9 och bindestreck. Använd inte `{#id}`, klamrar fäller MDX-bygget. Rubriker utan suffix får id ur texten som förut, så en H2 som byter text men ska behålla sitt gamla id (plan 4.2) får det gamla id:t som suffix, till exempel `[#kan-man-ova-pa-matrigma-gratis]`.

**Id:n som andra sidor redan länkar till (måste finnas, annars landar länken högst upp):**

| Sida | H2 | Id |
|---|---|---|
| matrigma-test | Adaptive Matrigma: så fungerar testet på 12 minuter | `adaptive-matrigma` |
| matrigma-test | Tio Matrigma-exempel med facit, från lätt till svår | `matrigma-exempel-med-facit` |
| matrigma-test | Assessio test: Matrigma och MAP i samma inbjudan | `assessio-test` |
| logiska-tester | Logiskt tänkande: … | `logiskt-tankande` |
| logiska-tester | Logiktest vid rekrytering: när det kommer och hur det går till | `logiktest-vid-rekrytering` |
| logiska-tester | Inför logiktestet: veckan före och testdagen | `infor-provet` |
| aon-cut-e-test | ADEPT-15: Aons personlighetstest | `adept-15` |

Länkbytena i de 14 filerna som inte skrivs om, hubben och a1 pekar på exakt dessa id:n.

## 3. Provet

```mdx
<ArtikelProv typ="matris" />
<ArtikelProv typ="matris" uppmaning="provdatum" />
```

- `typ`: matris, figurserie, verbal, numerisk, deduktiv, spatial, talserie, ordforrad eller iprov.
- `uppmaning="provdatum"` (nytt, bara på leverantörssidorna Matrigma, Alva och Aon): spärrens rubrik i provets resultat blir "Spara resultatet och lägg in ditt provdatum". Resten av resultatet är som i dag. Provvalet (mitt_test) läses som förut ur artikelns slug.
- På omtagssidor får provet ankaret `#provet`, som hjältens knapp leder till. Ha bara ett `<ArtikelProv>` per sida.
- **Provrutan visar aldrig facit före svaren.** Uppgift 1 dras ur den rättade banken med artikelns fasta frö och står utan facit i HTML. Skriv aldrig "Visa lösning" eller en lösning i anslutning till provrutan, och beskriv inte provets uppgift 1 i texten. Efter provet visar rutan rätt och fel och, som i dag, förklaringen till en uppgift (omgång 3, beslut A). Den texten ("Efteråt ser du vilka du hade rätt och fel på, och hela förklaringen till en av uppgifterna") står i rutan och ska inte upprepas.

## 4. Visa lösning

```mdx
<MatrisUppgift id="matrigma-x2" />

<VisaLosning>

**Svar: B.** Pilen vrids ett kvarts varv medurs i varje ruta ...

<MatrisFacit id="matrigma-x2" />

</VisaLosning>
```

- Renderas som `<details>` med "Visa lösning" i serverns HTML. Valfritt attribut `knapp="Visa svaret"`.
- Bara för fasta exempeluppgifter byggda utanför de rättade bankerna (ägarbeslut 1). Lämna tomrad efter `<VisaLosning>` och före `</VisaLosning>`, annars läses markdown inuti inte.
- Den äldre formen med `<details className="...">` direkt i MDX fungerar som förut.

**Ritade uppgifter:** matriser, serier och analogier ritas med de befintliga komponenterna `<MatrisUppgift id>` och `<MatrisFacit id>`. Talserier, spatialt och ord med `<TalserieUppgift id>`, `<SpatialUppgift id>`, `<SpatialFacit id>` och `<OrdUppgift id>`. En ny uppgift läggs i `src/lib/artikelfigurer/matriser.json` (serier.json, analogier.json) och kontrolleras med:

```
node scripts/v7-facit-check.mjs src/lib/artikelfigurer/matriser.json
node scripts/v7-geometri-check.mjs src/lib/artikelfigurer/matriser.json
```

Testansvarigs krav gäller: inget exempel får ha samma rader och facit som en aktiv bankuppgift (fynd 3, matrigma-f5 flyttas inte).

## 5. Faktatabell med källa per rad

```mdx
<FaktaTabell kolumner="Uppgift|Klassisk Matrigma|Adaptive Matrigma" beskrivning="Matrigma test i siffror">
<FaktaRad varden="Tid|40 minuter|12 minuter" kalla="Assessio" href="https://assessio.com/aptitude/" />
<FaktaRad varden="Skala|C-skala 0 till 10|C-skala 0 till 10" kalla="Assessio, teknisk manual" />
</FaktaTabell>
```

- `kolumner`: kolumnrubrikerna med `|` emellan. Kolumnen **Källa** läggs till sist automatiskt.
- `FaktaRad varden`: cellerna med `|`, lika många som kolumnerna. Första cellen blir radens rubrik.
- `kalla` krävs, `href` länkar källan (öppnas i ny flik).
- `beskrivning` blir tabellens caption för skärmläsare. Valfri.
- Inga JavaScript-uttryck i attribut (MDX tar bort dem), bara text.

## 6. Egen data som figur

```mdx
<Fordelning
  etiketter="0 rätt|1 rätt|2 rätt|3 rätt|4 rätt|5 rätt"
  varden="42|48|172|231|355|288"
  enhet="prov"
  mening="Av 1 136 gratisprov i matrislogik på jobbcoach.ai fick 25,4 procent alla fem rätt (14 oktober till 27 december 2026)."
  metod="Gratisprov utan konto, bankversion 3. Gratisprovet sparar inget konto, så samma person kan ha gjort provet flera gånger. Självvalda jobbsökande, inget normurval. Ägarens konto och testkontona är borträknade."
/>
```

- Staplar på servern, varje rad med antal och andel som text. `mening` står under figuren och ska gå att citera fristående. `metod` är metodraden (planen 3.3).
- Siffrorna ska komma ur docs/rapporter/data/omtag-datablock-2026-12-28.md, inte ur exemplet ovan.
- Rubriken (H2) skrivs i MDX ovanför, som vanligt.

## 7. Övrigt som rör texten

- **personlighetstest-jobb-guide:** "Big Five" ska bort ur `seoTitle` (plan 5.10). Föreslagen title: "Personlighetstest vid rekrytering: exempel och hur du svarar". Det görs av copywritern som skriver om filen.
- **Ankarregeln 3.4** gäller länktexterna. Exakt huvudord som ankare bara mot sidans ägare.
- 301-källorna (adaptive-matrigma, matrigma-exempel-med-facit, assessio-test, logiktest-tips, logiktest-arbetsintervju, aon-personlighetstest) är borttagna. Länka aldrig till dem, länka till slutadressen med id:t i tabellen ovan.

## 8. D18, databasmigrering som huvudsessionen kör

D18 loggar vilken sida provet startades från. Den kräver en migrering, som **inte** är körd. Filen är `supabase/migrations/20261228120000_prov_utfall_meta.sql`:

```sql
alter table public.prov_utfall
  add column if not exists meta jsonb not null default '{}'::jsonb;
```

plus en ny version av `spara_prov_utfall(uuid)` som skriver `meta = {"artikel": <slug>}` när provet startades från en artikel eller verktygssida (`anon_test_sessions.meta.artikel`). Additiv: ny kolumn med standardvärde, inga rader skrivs om, rättigheterna oförändrade. Ingen personuppgift: bara sidans slug.

- Koden för de nya typerna (`sparaProvUtfallTyp`) skriver `meta.artikel` och försöker igen utan `meta` om kolumnen saknas, så ordningen deploy och migrering kan inte tappa utfall.
- Matrisens rader skrivs av databasfunktionen och får `meta.artikel` först när migreringen är körd.
- Hubbens prov loggas som `rekryteringstester-hubb` (hubbens fasta frö), artiklarnas med sin slug. Prov från /verktyg/rekryteringstester/prova får `{}`.
- Kontroll efter migreringen: `select meta->>'artikel', count(*) from prov_utfall where skapad >= current_date group by 1;`

## 9. D4: uppgiften flest missar, med facit

```mdx
## Uppgiften flest missar på våra matriser [#uppgiften-flest-missar]

<UttagenUppgift id="v7g-q25-poly-rotate-walk" />
```

- Ritar bankuppgiften v7g-q25-poly-rotate-walk (den svarta femhörningen som vrider sig 30 grader per ruta) med sex alternativ A till F i fast ordning, och "Visa lösning" som `<details>` i serverns HTML med rätt bokstav, uppgiftens regeltext ur banken och luckan ifylld.
- Bara id:n i `UTTAGNA_MED_FACIT` (src/components/artiklar/MatrisUppgift.tsx) går att rita. Komponenten fäller bygget om uppgiften går att dra i en aktuell bankversion, så en aktiv bankuppgift kan aldrig visas med facit.
- **Kontroll av uttaget (2026-12-28):**
  - Uppgiften har redan `pensionerad_fran: 3` i questionBankGrund.v7.json sedan 12 okt 2026 (commit 65d8521b, bankversion 3 påslagen d4917eb7). Den dras alltså inte i något nytt prov: inte i klassiska test och smakprov (BANK_VERSION 3), inte i passen, dagspassen, Nivåkollen och övningsproven (TRANINGSVERSION 7). Ingen bankfil behövde ändras.
  - Familjen vridning har 43 valbara uppgifter i bankversion 3 och 49 i träningsversion 7, alltså långt över tio.
  - Historiken: uppgiften ligger kvar i bankfilen (ALLA_MATRISFRAGOR, HELA_BANKEN), så sessioner i bankversion 1 och 2 i logic_test_v4_sessions slår upp den som förut. Pensionerade frågor hoppas redan över i motorns beräkningar (motor.server.ts, arValbarTraningsfraga) men visas i gamla resultat. Inget ändras för befintliga användare.
- **Siffran som historisk:** uppdraget föreslår "63 % rätt i 46 test av 42 personer, 14 okt–27 dec 2026, innan uppgiften togs ur vårt prov". **Perioden stämmer inte med koden:** uppgiften har inte kunnat dras sedan 12 okt 2026, så de 46 testen är gjorda före det. Datablockets period för D4 ska räknas om (första och sista testdag) och skrivas in, till exempel "63 procent rätt i 46 test av 42 personer, [första dag] till 12 oktober 2026, innan uppgiften togs ur vårt prov". Skriv inget tankstreck i datumspannet.
