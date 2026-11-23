## Utlåtande UX: säljytorna i ordinarie läge (skiss 2026-11-23)

**Kort:** Det gamla köpsteget är borta ur koden, och alla nya köp går genom det nya. Bygg förslaget, men rätta fem saker först. Den viktigaste gäller redan live: i telefon har gratisvägen i köpsteget hamnat utom synhåll för nya konton.

Underlaget: skissens bilder i 1440 och 412, testköpets tre telefonbilder och koden i arbetskopian. Inget är klicktestat, och 768 och 360 är inte renderade.

---

### 1. Köpsteget: är det gamla borta?

**Ja.** `ValjSparClient.tsx` har en enda rendering av steget `kop`. Kampanj eller inte byter bara innehållet på väggen. Dator och telefon är samma komponent med brytpunkt 1024 px i `kopsteg.css`. Den gamla markupen togs bort i `0039a451`, som ligger i `origin/main`. Bild 57 visar formen i ordinarie läge i telefon.

Bara köpsteget anropar `create-plan-session`. Ingen betalvägg öppnar kassan själv.

| Väg | Via nya köpsteget | Form |
|---|---|---|
| Betalväggarna: `PaywallCard` (17 varianter, även CV- och testspärrarna), `BrevSparr`, brevrummet, CV-mallarna, byggaren, CV-analysen, testrummets köpknappar, intervjuprovet, kampanjraden, `PremiumGateModal` | Ja, `kopstegHref` med plats | Rummens form |
| `/priser` och `/funktioner` (`PriserKopKnapp`), artikelns slutkort (`/register?paket=`) | Ja, utloggad via registreringen | Publik form |
| Mejlen (kampanj, dagen före provet) | Ja | |
| `/kassa?plan=` (gamla länkar) | Ja, skickar vidare | Gammal mellansida som påstår "Du skickas till Stripe om ett ögonblick" |
| **`/dashboard/profil/prenumeration`**, gratisläget. Hit leder sidomenyns rad med "149 kr/mån", Inställningar, avatarmenyn, `TestHubPage` och `PersonalityHubPage` | Ja, knappen går till köpsteget | **Gammal platt form** (`PaketKort`), samma klasser som det borttagna köpstegets kort |
| **Registreringens steg 3** (`ForslagSteg`, för den som valt område) | Ja | **Gammal platt form** (`SparKort`), "Köp Premium, 149 kr i månaden" i foten |
| Kund med gammalt veckopaket: betalvägg, prenumerationssidan, `create-upgrade-session` | Nej, priset byts på befintlig prenumeration | Avsiktligt, krympande grupp |
| Appen (Android): köpsteget skrivs om till `/app/premium` | Nej, Google Play | Egen vy |
| `api/stripe/create-checkout-session` | Nej | Ingen yta anropar den, men rutten svarar och skapar en kassa på valfritt pris-id utan ångerrättssamtycke. Bör stängas. |

- **Kvar i gammal form:** prenumerationssidans gratisläge och registreringens steg 3. Ser ägaren "det gamla köpsteget" någonstans efter 1 december är det där.
- **Startsidans knapp:** "Köp Premium, 149 kr i månaden" går till `/priser` (`Startsidan.tsx` rad 575), inte till köp. `/funktioner` har en riktig köpknapp.

### 2. Art directorns två justeringar

**Ja till båda.**
- **Prisraden** ("149 kr", "i månaden", pillen "Säg upp när du vill"): förbättring. Villkoret går från grå 15 px-mening till något man ser.
- **Rutan "Alla fyra delarna ingår" på dator:** förbättring. Den fyller högersidan som nedräkningen gör i kampanjläge och får plattorna att läsas som en förteckning. I telefon är det neutralt, cirka 25 px till.

**Bör ändras mer:**
- **"Börja gratis i stället" (måste).** Ett nytt konto från bara `/register` (menyns "Skapa konto") landar på köpsteget som första skärm (`intent.ts` `landningsgren`, `ValkommenClient.tsx`). Före i natt stod gratislänken i den fasta foten. Nu står den under två kort, cirka en och en halv skärm ned i telefon, och enda synliga vägen ut är krysset. Lägg tillbaka länken i foten i telefon när ankomsten saknar `plats` och `steg=kop`.
- **Knappen ser avstängd ut.** Den har 50 procents opacitet tills rutan kryssas. Låt den ha full färg och låt ett tryck utan kryss markera rutan. Samtycket är fortfarande krav och lydelsen orörd. Detta rör samtyckesflödet, så ägaren ska säga ja.
- **Samtyckets text** är 13 px. Höj till 14 px i telefon, det kostar ungefär en rad.
- **Ordning, textmängd och knappens läge:** inget att ändra. Foten är fast (cirka 240 px), så pris, samtycke och knapp syns utan rullning.

### 3. Papperslappen per yta

Jag har inga mätvärden. Bedömningen bygger på bilderna och på vanlig praxis.

| Yta | Besked | Skäl |
|---|---|---|
| Start | Ja på dator, ändra i telefon | Dator: pris och knapp samlas i en tydlig köpdel. Telefon: ön blir cirka 290 px högre och knappen hamnar cirka 260 px längre ned. |
| Priser, toppen | Ja | Lappen fanns redan. Prisraden blir tydligare och h1 bryts inte mitt i "149 kr". |
| Priser, sista ön | Ändra | Dator: vänster halva är nästan tom. Samma löfte står tre gånger (texten, pillen, lappens topp). Ge ön bocklistan till vänster eller behåll dagens korta form. |
| Funktioner | Ja, samma telefonändring som start | |
| Verktyg | Nej i den här formen | Se fråga 4. |
| Artikelns slutkort | Ja | Bara prisraden ändras, ingen lapp. |

**Svagheter som går igen:**
- **Delarna mellan pris och knapp.** På prissidans lapp står knappen direkt under priset, på öarna ligger fyra plattor och en textrad emellan. Lägg delarna efter knappen under 1000 px. Det kräver att de bryts ut ur prisraden i markupen.
- **Plattorna ser tryckbara ut.** De har klack och knappstorlek men saknar text och är inga länkar. Gör dem lägre och utan klack, eller ge varje platta sitt namn.
- **Dubbla budskap.** "Jobbcoach Premium" står både som etikett över rubriken och i lappens topp. Stryk etiketten där lappen finns.
- **Kontrast och tryckytor:** utan anmärkning. Kopparetiketten, pillen och lappens topp ligger på ungefär 5,8:1 till 7,6:1. Knappar är 56 px och länkar 44 px.
- **Kampanj mot vardag:** skiljer sig tydligt. Papper mot natt med platta och klocka.

### 4. Verktygssidorna

**Lyft gratisknappen ur lappen.** I bilden står "149 kr" i 88 px rakt över "Hitta jobb gratis". Det kan läsas som att verktyget kostar 149 kr.

- **Regeln:** knappen i lappen köper alltid. Är ytans huvudhandling gratis står den utanför.
- **Så här:** kopparknappen och länken till vänster under texten. Lappen blir en ren prislapp till höger, med pris, delar och "Se vad som ingår", utan knapp. I telefon: rubrik, text, gratisknapp, prislapp, lista.
- **Varför inte köpknapp i lappen:** besökaren från Google kom för ett gratisverktyg. Jag antar att köpen kommer vid betalväggen efter att verktyget provats, inte kallt från sidan. Saas-lead bör kontrollera det mot köpens `source`.
- **Omfattning:** fem av sex verktygssidor har gratisknapp. LinkedIn-optimeringen kräver Premium och ska ha köplapp.
- **Samma krock finns live nu:** 99 kr över "Hitta jobb gratis" i kampanjläget (bilden `verktyg-bw-412`).

### 5. Prissidan i telefon

**Ja, men flytta inte lappen. Lägg en köpknapp i full bredd direkt under värdemeningen, bara under 1000 px.**

- **Läget i dag:** köpknappen ligger cirka 885 px ned. Den fasta knappraden visas först när hela hjälten rullats förbi (`FastKnapprad.tsx`). Första skärmens enda kopparknapp är "Skapa konto".
- **Varför inte flytta lappen:** h1 säger redan namn och pris, så lappen direkt under vore samma sak två gånger. Flytten kräver också ombyggd hjälte eller att bildordning och DOM-ordning går isär.
- **Kostnad för knappen:** en till instans av `PriserKopKnapp`, dold på dator. Mätningens `data-primar` måste sitta på den synliga. Inga rubriker eller länkar ändras, men SEO bör bekräfta det.
- **Avfärdat:** fast knapprad från start. Den krockar med kakrutan i botten vid första besöket.

### 6. Saknas i skissen

- **Verktygsön** enligt fråga 4, och LinkedIn-sidan som köplapp.
- **Lappen i telefon** med knappen före delarna, plus 768 och 360 px. Ön är enkolumnig upp till 1000 px, så lappen blir mycket bred vid 768.
- **Artiklarnas sidokort** i ordinarie läge.
- **Ensamma prisrader utan Premium-ö:** `/cv-mallar` med stilsidorna och Word-sidan, `/verktyg/jobbcoachen`, `/verktyg/personlighetstest`.
- **Mörkt läge i köpsteget.** Specen bad om en kontroll, byggnoterna nämner ingen.
- **Köpsteget i telefon** med gratislänken i foten.
- **Prenumerationssidans gratisläge och registreringens steg 3:** rita om eller uttryckligen lämna.
- **För rekryterare behöver inte ritas.** Ön där har `pris={false}` och får aldrig lappen.
- **Skissens "-idag"-bilder visar ett band som inte finns live** ("Jobbcoach PremiumSäg upp när du vill"). Det är skissens tillägg som läcker i det läget. Jag har läst det ur skissens CSS och inte jämfört mot live. Dagens läge ser alltså sämre ut i jämförelsen än det är.

---

### Måste ändras före bygge
1. Köpsteget, telefon: "Börja gratis i stället" synlig utan rullning för den som inte bett om köp. Gäller redan live.
2. Verktygssidorna: gratisknappen ur lappen.
3. Lappen i telefon: knappen direkt efter priset, delarna efter.
4. Startsidans knapp: riktig köpknapp som på `/funktioner`, med textlänk till `/priser` kvar (stäm av med SEO), eller en knapptext som säger vart den leder.
5. Beslut om prenumerationssidans gratisläge och registreringens steg 3. Annars finns den gamla formen kvar på två ställen.
6. Rita det som saknas: sidokortet, ensamma prisrader, mörkt läge, 768 och 360.

### Kan vänta
- Prissidans extra köpknapp i telefon (bör göras, blockerar inte).
- Sista ön på prissidan.
- Plattornas utseende och den dubbla etiketten.
- Köpknappen med full färg, efter ägarens ja, och samtycket i 14 px.
- "Första steget: ladda upp CV:t" i köpsteget passar dåligt för den som kom från en testspärr. Fråga för copy och saas-lead.
- `/kassa`: mellansidans text och form.
- `create-checkout-session`: stäng rutten. Det är en säkerhets- och juridikfråga, ingen UX-fråga.
- Avläsning: `paywall_cta_clicked` per yta mot perioden före 23 november, och `purchase_step_viewed`, `consent_checked`, `checkout_started` i köpsteget.

### Filer (arbetskopian `C:\Users\chris\cvbrev-publikt3`)
- `C:\Users\chris\cvbrev-publikt3\src\app\dashboard\valj-spar\ValjSparClient.tsx`
- `C:\Users\chris\cvbrev-publikt3\src\app\dashboard\valj-spar\kopsteg.css`
- `C:\Users\chris\cvbrev-publikt3\src\app\dashboard\valj-spar\page.tsx`
- `C:\Users\chris\cvbrev-publikt3\src\components\registrering\intent.ts`
- `C:\Users\chris\cvbrev-publikt3\src\app\dashboard\valkommen\ValkommenClient.tsx`
- `C:\Users\chris\cvbrev-publikt3\src\app\dashboard\valkommen\ForslagSteg.tsx`
- `C:\Users\chris\cvbrev-publikt3\src\components\pricing\SparKort.tsx`
- `C:\Users\chris\cvbrev-publikt3\src\components\pricing\PaketKort.tsx`
- `C:\Users\chris\cvbrev-publikt3\src\app\dashboard\profil\prenumeration\PrenumerationClient.tsx`
- `C:\Users\chris\cvbrev-publikt3\src\components\paywall\PaywallCard.tsx`
- `C:\Users\chris\cvbrev-publikt3\src\lib\onboarding\steps.ts`
- `C:\Users\chris\cvbrev-publikt3\src\components\publikt\start\Startsidan.tsx`
- `C:\Users\chris\cvbrev-publikt3\src\app\(public)\priser\page.tsx`
- `C:\Users\chris\cvbrev-publikt3\src\components\publikt\FastKnapprad.tsx`
- `C:\Users\chris\cvbrev-publikt3\src\components\publikt\v3\Premium.tsx`
- `C:\Users\chris\cvbrev-publikt3\src\app\(public)\verktyg\jobbmatchning\page.tsx`
- `C:\Users\chris\cvbrev-publikt3\src\app\kassa\page.tsx`
- `C:\Users\chris\cvbrev-publikt3\src\app\api\stripe\create-checkout-session\route.ts`
- `C:\Users\chris\cvbrev-publikt3\src\lib\mobilapp\appvag.ts`
- `C:\Users\chris\cvbrev-publikt3\docs\design\skiss-ordinarie-premium-2026-11-23.html` (förslagets CSS från rad 1566)
