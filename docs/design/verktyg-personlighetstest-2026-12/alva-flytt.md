# Alva: ska personlighetsstycket flyttas från logiktestets sida?

Datum 2026-12-15. SEO-agenten (Opus 5.5). Underlag: `origin/main:content/artiklar/alva-labs-logiktest.mdx` och `alva-labs-personlighetstest.mdx`, Search Console 2026-09-15 till 2026-12-13 per sida, fråga och hopplänk (`#...`). Ingen kod ändrad.

## Kort svar

Ja, gör det nu, men räkna inte med att flytten ensam byter sida i Google. Stycket är inte skälet till att logiksidan visas på Alvas personlighetsord. Gör flytten tillsammans med två andra saker (punkt 4), så har vi gjort allt som går att göra före avläsningen.

## 1. Vad på logiksidan handlar om personlighetstestet, och vad landar där

**Text om personlighetstestet på `alva-labs-logiktest`:**

| Var | Text |
|---|---|
| Ingressen, rad 30 | "Två tester väntar: ett personlighetstest och ett logiktest. Personlighetsdelen går att ta med ro..." (en bisats, sätter scenen) |
| "Vad är Alva Labs logiktest?", rad 38 | "...ett rekryteringssystem med två tester i centrum: ett personlighetstest och ett logiktest." (en bisats) |
| **H2 "Personlighetstestet i samma utskick"**, rad 247 till 255 | Fyra korta stycken, cirka 110 ord: 15 minuter, femgradig skala, adaptivt, inget rätt svar, första instinkten, länk till guiden, länk till verktyget och länk till Alva-personlighetsartikeln (sist) |

**Personlighetsfrågorna på logiksidan, 90 dagar:**

| Fråga | Visn | Klick | Pos |
|---|---|---|---|
| alva personlighetstest | 170 | 0 | 7,6 |
| alva labs personlighetstest | 139 | 2 | 9,8 |
| alva personlighetstest tips | 54 | 1 | 5,7 |
| personlighetstest alva labs | 43 | 0 | 8,6 |
| **Summa** | **407** | **3** | klickfrekvens 0,7 % |

**Det avgörande:** Google visar logiksidan på de här frågorna med hopplänkar till **logikavsnitten** ("Så är testet uppbyggt", "Vad är Alva Labs logiktest?", "Kan man göra om", "Kan man öva gratis", "Skalan 1 till 10"). Hopplänken till "Personlighetstestet i samma utskick" förekommer inte en enda gång. Google rankar alltså sidan för att den är vår starka Alva-sida (9 631 visningar, 363 klick, position 7), inte för att stycket svarar på frågan. Och sökarna ser att det är fel sida: 3 klick på 407 visningar.

**Logiksidans egna ord, som inte får skadas** (klick på frågenivå, 106 av sidans 363; resten döljer Search Console): alva labs logiktest öva 14, alva labs test gratis 12, alva logiktest öva 10, alva labs logiktest 8, alva labs 6, alva logiktest 5, logiktest alva 5, alva labs logiktest resultat 5, alva test gratis 4, alva labs logiktest gratis 4. Inget av dem har med personlighetsstycket att göra. Att korta stycket rör inte de orden.

**Varför personlighetsartikeln inte syns:** den publicerades 14 december och indexering begärdes 15 december. Search Console har inga data efter 13 december, så den har inte haft en chans än. Det är huvudskälet, och det löser sig med indexering och tid, inte med text.

## 2. Förslaget

### 2a. Vad som redan finns i personlighetsartikeln

Allt i logiksidans stycke finns redan, utförligare, i `alva-labs-personlighetstest.mdx`: tiden ("Alva anger 12 till 15 minuter", rad 61), femgradiga skalan (rad 51), adaptivt (rad 59), första instinkten (rad 77), länken till verktyget (rad 80) och provet. Artikeln länkar också redan tillbaka till logiksidan i ingressen. **Inget behöver flyttas in.** Flytten består i att logiksidan slutar beskriva testet och i stället lämnar över.

Ett sakfel följer med: logiksidan säger "ungefär 15 minuter", personlighetsartikeln (och Alva) "12 till 15 minuter". Det rättas i 2b.

### 2b. Logiksidans avsnitt, ny text ordagrant

Rubriken **"Personlighetstestet i samma utskick" står kvar**. Den ska inte få orden "Alva Labs personlighetstest": då stärker vi logiksidan på just de ord vi vill flytta härifrån. Ankarlänken `#personlighetstestet-i-samma-utskick` ändras inte.

**Ersätter rad 249 till 255 (fyra stycken) med:**

> Oftast skickar arbetsgivaren båda Alvas tester samtidigt. Hur personlighetstestet fungerar, vad det mäter och hur du förbereder dig går vi igenom i guiden om [Alva Labs personlighetstest](/artiklar/alva-labs-personlighetstest).
>
> Det korta svaret: testet tar enligt Alva 12 till 15 minuter, du svarar på en femgradig skala, och det finns inga rätta svar att öva fram. Formatet kan du prova i vårt [gratis personlighetstest](/verktyg/personlighetstest).

Skillnaden: länken till Alva-personlighetsartikeln går från sista meningen till första, med sökordet som ankare, och resten krymper till en sammanfattning. Länken till `personlighetstest-jobb-guide` tas bort härifrån. Guiden får redan länkar från tolv andra sidor, och här ska läsaren till Alvas sida, inte till en tredje.

### 2c. Ett tillägg högt upp på logiksidan

**Ny mening sist i första stycket under "Vad är Alva Labs logiktest?"** (efter "...inlärningstakt och anpassningsförmåga."):

> Personlighetstestet har en egen genomgång i guiden om [Alva Labs personlighetstest](/artiklar/alva-labs-personlighetstest).

En länk högt upp på sidan väger tyngre än en längst ned, och "Vad är Alva Labs logiktest?" är det avsnitt som Google oftast visar som hopplänk på personlighetsfrågorna (24 visningar på "alva personlighetstest").

### 2d. Det som står orört

Title, seoTitle, description, H1, alla H2 och H3, snabbsvaret, FAQ, ingressen och bisatsen på rad 38. Ingressens "Personlighetsdelen går att ta med ro" är scenen, inte ett svar på frågan.

## 3. Risker

| Risk | Bedömning | Hantering |
|---|---|---|
| Logiksidan tappar på logikorden | Låg. Ändringen gäller ett avsnitt som aldrig visats som hopplänk och cirka 110 ord på en sida med cirka 2 500. Inga rubriker, ingen title eller FAQ ändras | Backning om logiksidans klick faller mer än 30 % på 14 dagar jämfört med logikklustrets orörda sidor (logiska-tester, matrigma-test). Avläsning 2027-01-02 |
| Det bryter mot "Alva-sidorna ingår inte i svep" och "bara tillägg" | Ja, det är en textändring på en undantagen sida | Kräver ägarens uttryckliga ja, som frågan nu är. En sida, inget svep. Den gamla texten sparas i commit-meddelandet så att den går att lägga tillbaka |
| Google visar logiksidan på frågorna ändå | Trolig de första veckorna. Det som styr är indexeringen och sidornas styrka | Punkt 4 nedan. Om personlighetsartikeln är indexerad men logiksidan fortfarande ensam tar frågorna 2027-01-25 är nästa steg fler länkar in till artikeln, inte mer text bort |
| Logiksidan tappar personlighetsvisningarna innan artikeln tagit över | Ofarligt. De ger 3 klick på 90 dagar | |
| Logiksidan säger nu 12 till 15 minuter, ingressen och snabbsvaret talar om logiktestets 15 till 20 | Två olika test, två olika tider | Meningen säger "testet tar enligt Alva" i ett avsnitt om personlighetstestet |
| Fönster | Logikklustret avläses 18 till 22 dec (logiska-tester). alva-labs-logiktest ingår inte i den avläsningen | Deploy tidigast nu; ingen annan ändring på logiksidan före 2027-01-02 |

## 4. Gör samtidigt

1. **Ägaren:** URL-inspektion i Search Console för `/artiklar/alva-labs-personlighetstest`. Står den som "Upptäckt, inte indexerad", begär indexering igen. Det är det enda som kan få artikeln i resultaten före jul.
2. **Samma deploy som 2b och 2c:** inget annat. En ändring, så att avläsningen går att lita på.
3. **Redan planerat, står kvar:** verktygets Alva-kort (deploy A, 18 dec) och arbetspsykologiska-testers länk (omgång 4, 26 jan). MAP-artikeln får ingen Alva-länk före 29 dec (P2-fönstret).

**Avläsning:** 2027-01-02 (logiksidans klick, backning), 2027-01-11 (artikelplanens avläsning: syns personlighetsartikeln på frågorna), 2027-01-25 (har frågorna bytt sida; annars fler länkar in).
