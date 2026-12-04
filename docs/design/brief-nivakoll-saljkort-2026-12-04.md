Slutlig 2026-12-04, alternativ 2 valt av ägaren

# Brief: säljkortet under Nivåkollens resultat, ärliga lås och köpstegets besked

Byggspec. Skissen: `docs/design/skiss-nivakoll-saljkort-2026-12-04.html` (publicerad som privat artefakt https://claude.ai/artifact/NthTHYtKLXr6xnKWbxKBYz), renderade ramar i `docs/design/nivakoll-saljkort-2026-12-04/`. Utredningen: `docs/rapporter/utredning-vagen-till-betalvaggen-2026-12-04.md` (åtgärd 1 och 2, och köpsteget från den andra genomgången). Ägaren har godkänt skissen och valt nivåbilden "trappan" (2026-12-04). Den här briefen gäller före skissen där de skiljer sig.

## 1. Kort

- Ett nytt kort, **Säljkortet**, ersätter de passiva prisraderna i fem resultatvyer. Det står direkt under nivån och före genomgången, också på telefon.
- För den som inte har Premium flyttar nivån från väggen in i kortet, ritad som **trappan**: en sammanhängande trappa i tre steg med en kopparnål där hon står, en flagga där provets nivå börjar och en prickad båge med avståndet dit. Samma bild i alla lägen, också på grundnivåtestet. Betalande ser allt som i dag.
- Premiumraden säger att träningen är obegränsad ("så mycket du vill"), vilket är kontrollerat i koden (avsnitt 4.1).
- Målgången efter gratispasset får raden med svarsrutor.
- Kortet säljer bara testernas egen del av Premium. Inga brev, ingen coach, inga jobb (ägarens regel om testrummet).
- Fyra texter som lovar låst träning skrivs om (åtgärd 2), och efter gratispasset byts kopparknappen "En omgång till", som leder in i väggen.
- Köpsteget får ett besked vid knappen när någon trycker utan kryss. Samtyckets lydelse och villkoren rörs inte.

## 2. Komponenten och var den ersätter vad

Ny komponent: `src/components/session/delat/Saljkort.tsx` (klient), och bilden i en egen ren ritfunktion `src/components/session/delat/Trappan.tsx` (inga hooks, ren SVG), så att den går att enhetstesta och rita i alla lägen. Kortet ersätter `NivakollKop.tsx` och `StatusKop` i `TestResultsPage.tsx`; båda tas bort när alla vyer bytt.

Förslag på props (bygg om du ser en enklare form, men behåll lägena):

```ts
type SaljkortProps = {
  lage: 'nivakoll' | 'nivatest' | 'trana_klar'
  testKind: string                 // matris, figurserie, talserie ...
  typNamn: string                  // "figurserier", gemener, ur KIND_GEMEN/typNamnSmall
  variant: 'gratispass' | 'nasta'  // se avsnitt 3
  niva?: number | null             // 1 till 10 med decimal (nivakoll, trana_klar)
  fore?: number | null             // trana_klar: nivån före passet
  dagarKvar?: number | null        // bara matrisen, status.dagarKvar
  nivatest?: { sitter: boolean; ratt: number; antal: number } | null
  plats: 'matning' | 'testresultat' | 'trana_klar'
  layout?: 'staende' | 'liggande'  // liggande från 1024 px i vänsterspalten
}

type TrappanProps =
  | { lage: 'niva'; niva: number; fore?: number | null; idPrefix: string }
  | { lage: 'nivatest'; ratt: number; antal: number; sitter: boolean; regler: [string, string, string?]; idPrefix: string }
```

Kampanjen läses i kortet med `useKampanjPris()`. Pris, namn och knapptext läses alltid via `paketNamn(SALD_PLAN)`, `prisPeriod`, `kopKnapp()`, `premiumPrisrad(k)` och `premiumKnapp(k)`, aldrig som fasta strängar. Knappen leder till `kopstegHref(SALD_PLAN, plats)`.

De fem vyerna:

| # | Vy | Fil | I dag | Nytt |
|---|---|---|---|---|
| 1 | Nivåkollen i matrisen | `src/components/session/matris/MatrisNivakoll.tsx`, `KollResultat` | `NivakollKop` i `status`, efter genomgången på telefon | `Saljkort lage=nivakoll`, `variant` enligt avsnitt 3. Ommätningens milstolpe (`vmO.milstolpe`) står kvar i `status` som i dag |
| 2 | Nivåkollen i de sju andra typerna | `steg2/Steg2Nivakoll.tsx`, `vn/VnNivakoll.tsx`, `deduktiv/DeduktivNivakoll.tsx`, `figurserie/FigurserieNivakoll.tsx`, alla `NivakollResultat` | `NivakollKop` i `status`; `nastaSteg.knapp` "Träna på grundnivå/avancerad nivå" leder in i väggen | `Saljkort lage=nivakoll variant=nasta`. `nastaSteg` för gratis byts enligt avsnitt 4.3. Raden `gjordIdag` byts enligt avsnitt 6 |
| 3 | Grundnivåtestets resultat i sessionsramen | `TestResultsPage.tsx` som skickar `status` till `Steg2NivatestResultat`, `VnNivatestResultat`, `FigurserieNivatestResultat`, `KlassiskNivatestResultat` | Raden med `rytm` och `StatusKop` när `rytmLast` är sann | `Saljkort lage=nivatest variant=nasta` när `rytmLast` är sann. CV-raden (`utanCv`) står kvar som i dag när kortet inte visas |
| 4 | Grundnivåtestets resultat i den gamla vyn (reservvägen utan serverns genomgång) | `TestResultsPage.tsx`, statusraden runt rad 385 | Samma rad med `StatusKop` | Samma kort, stående, under resultatet |
| 5 | Målgången efter gratispasset i matrisen | `src/components/session/matris/MatrisTrana.tsx`, `TranaResultat` | `nastaSteg.extra` med prisraden utan knapp; kopparknappen "En omgång till" | `Saljkort lage=trana_klar variant=nasta` för gratis. Kopparknappen är kortets köpknapp; "Klar för i dag" står kvar som tyst val |

Ändringar i `src/components/session/Resultatskarm.tsx`:

- Ny prop `saljkort?: ReactNode`.
- `TestResultat`: när `saljkort` finns ritas `NivaMatare` inte på väggen, och kortet står först i vänsterspalten i det nedre rutnätet (samma `-mt-11`-överlapp som genomgången har i dag), före `Genomgangen`, med `gap-4`/`lg:gap-5`. Från 1024 px får kortet `layout="liggande"`.
- `TestResultat`, variant `nasta`: `NastaKort` i högerspalten ritas inte på dator (kortet är nästa steg). `NastaFot` på telefon visar kortets erbjudande och syns först när kortets överkant har lämnat bilden uppåt (IntersectionObserver på kortet). Dold fot har `inert` och `aria-hidden`.
- `TestResultat`, variant `gratispass`: `NastaKort` och `NastaFot` som i dag med Träna. Kortets köpknapp är sekundär.
- `Malgang`: när `saljkort` finns ritas `NivaMatare` inte. Telefon: kortet står direkt efter meningen och svarsraden, före panelen "Uppgifterna följde dig". Dator: kortet står i vänsterkolumnen där mätaren stod. Remsan `res-rem` ritas inte för gratis; dess två handlingar finns i kortet.
- `Malgang`, svarsraden (ny på skärmen): `Brickremsa` med `tat` under meningen, samma rad som Nivåkollens och nivåtestets resultat (bockar och numrerade fel). I dag ritar målgången utfallen bara som prickar i diagrammet, och `Brickremsa` bara när nivåerna saknas (`kandaNivaer < 2`). Raden visas för alla, med eller utan Premium.
- Regeln "exakt en kopparknapp per vy" gäller: i `gratispass` är Träna kopparknappen, i `nasta` är kortets köpknapp det. På telefon syns aldrig två kopparknappar samtidigt: foten visas bara när kortet är ur bild.

Testklar (appen, `data-mobilapp`): kontrollera hur dagens betalväggar beter sig i appen och följ samma regel för kortet. Skissen tar inte ställning till köp i appen.

## 3. Lägen och regler

| Villkor | Läge |
|---|---|
| Kontot har `tests_above_base` (Premium) | Inget kort. Allt som i dag, mätaren på väggen |
| Matrisen, Nivåkollen, dagens gratispass inte gjort och grundkvoten inte förbrukad | `variant=gratispass`. Samma kontroll som passets spärr använder (`status.dagensPassGjort` och grundkvoten i `quotaService`), så att kortet aldrig lovar ett pass som spärren sedan nekar |
| Matrisen, Nivåkollen, gratispasset redan gjort eller kvoten slut | `variant=nasta` |
| De sju andra typerna, Nivåkollen | `variant=nasta` |
| Grundnivåtest, `rytmLast` sann | `lage=nivatest`, `variant=nasta`, underläge `sitter` om `pct >= SITTER_PROCENT` (85) |
| Målgången i matrisen, gratis, `harNiva || riktat` | `lage=trana_klar`, `variant=nasta` |
| `useKampanjPris()` ger en kampanj | Prisraden byts mot kampanjbiljetten (avsnitt 4.4), knappen mot `premiumKnapp(k)` |
| Ingen kampanj | Ordinarie pris, 149 kr i månaden |
| Bredd under 1024 px | Stående kort. Foten enligt avsnitt 2 |
| Från 1024 px | Liggande kort i vänsterspalten: vänster halva trappan, rubrik och brödtext; höger halva rader eller vad som ingår, pris och knapp, med prickad linje emellan |

## 4. Bilden: trappan

En och samma bild i alla lägen. Ren inline-SVG i `Trappan.tsx`, ingen bild, inget bibliotek, inga animationer utöver kortets intoning. Skissens generator (värdena nedan) är facit; bygg efter måtten här.

### 4.1 Koordinater och form

Alla mått i SVG-enheter. `viewBox`-bredden är alltid 340. Bilden ritas med `width: 100%; height: auto`.

| Del | Mått |
|---|---|
| Botten (trappans underkant) | y = 196 |
| Steg 1, Grund | x 8 till 118, ovansida y = 132 |
| Steg 2, Provets nivå (på grundnivåtestet: Avancerad) | x 118 till 228, ovansida y = 100 |
| Steg 3, Expert | x 228 till 332, ovansida y = 68 |
| Kroppen | En `clipPath` med en enda bana runt hela trappan; rundade yttre hörn med radie 12 (stegens övre vänstra hörn, steg 3:s övre högra hörn och båda nedre hörnen). Inre hörn är raka. `clipPath`-id måste vara unikt per instans (`useId` eller `idPrefix`), eftersom flera kort kan stå på samma sida i tester |
| Stegens yta | Rektangel från ovansidan till botten, en ton per steg |
| Trappsteget | Ett 10 enheter högt band överst på varje steg, ljusare ton |
| Klacken | 7 enheter hög remsa längs botten (y 189 till 196), över alla steg |
| Flaggan | Stång vid x = 128, 3 enheter bred, rundade ändar, från steg 2:s ovansida (y 100) upp 42 enheter. Flaggduken 24 × 14 med en skåra (bana `h24 l-6 7 6 7 h-24 z` från stångens topp, x + 1,5), kantlinje 1,5 |
| Nålen | Droppform 24 bred, 30 hög, spetsen på stegets ovansida; kantlinje 2; vit prick r = 4,6 i huvudet (y = ovansida − 23). Skugga: ellips rx 10, ry 3 under spetsen, opacitet 0,28 |
| Nålens plats | `lo = stegets x0 + 24` (steg 2: `x0 + 44`, så att nålen går fri från flaggan), `hi = stegets x1 − 18`, `x = lo + andel × (hi − lo)`. Andel: Grund `(n − 1) / 3`, Provets nivå `(n − 4) / 3`, Expert `(n − 7) / 3`, klämd till 0 till 1 |
| Bågen | Kvadratisk Bézier från (nålens x + 4, steg 1:s ovansida − 44) till (121, 70), kontrollpunkt i mitten mellan dem i x (− 2) och 34 enheter ovanför den högsta ändpunkten. Linje 3,5 i koppar, `stroke-dasharray="0.1 7.5"` med runda ändar (prickar). Pilspets i slutet: bana `l8 3 -1.5-8.5`, linje 3,2 |
| Kvar-talet | Text vid (x = 160, y = 70), vänsterställd, intill flaggduken |
| Huvudtalet, steg 1 | Högerställt med högerkant 20 enheter till vänster om den vänstraste nålen (dagens eller förra), baslinje 10 över stegets ovansida; med raden "från …": baslinje 30 över, raden "från …" vid 10 över, samma högerkant |
| Huvudtalet, steg 2 och 3 | Centrerat över nålen, baslinje 50 över stegets ovansida |
| Förra nivån (målgången) | En blek nål på förra nivåns plats, ritad före dagens nål. Ligger den närmare än 16 enheter flyttas den till 16 enheter vänster om dagens, så att båda syns; talen bär exaktheten |
| Beskärning | Bildens överkant följer läget: `viewBox` y börjar vid 40 när hon står på steg 1, vid 10 på steg 2 och vid −16 på steg 3; höjden är `198 − start`. Kortets höjd är därmed känd från första målningen i varje läge |

### 4.2 Färger

| Del | Värde | Token |
|---|---|---|
| Steg 1 yta / trappsteg | `#5864B4` / `#8E99EE` | nya: `--trappa-1`, `--trappa-1-steg` |
| Steg 2 yta / trappsteg | `#3B4790` / `#6F7BD6` | `--sess-indigo`; ny: `--trappa-2-steg` |
| Steg 3 yta / trappsteg | `#2B3470` / `#5561BE` | `--vagg-2` i Testrummet; ny: `--trappa-3-steg` |
| Klacken | `#1B2246` | `--vagg` i Testrummet |
| Stegens namn | `#FFFFFF` | |
| Stegens spann | `#EEF0FB` på steg 1, `#C9CFF3` på steg 2 och 3 | `--sess-indigo-mjuk`; ny: `--trappa-text-mjuk` |
| Nålen / kant | `#E07A2F` / `#A8491A` | `--koppar` / `--koppar-ink` |
| Förra nålen / kant | `#AEB4DA` / `#6F78B0` | `--vagg-mjuk` / `--vagg-svag` i Testrummet |
| Flaggduken / kant, stången | `#E07A2F` / `#A8491A`, `#1A1A1F` | `--koppar`, `--koppar-ink`, `--ink-1` |
| Bågen och pilspetsen | `#E07A2F` | `--koppar` |
| Kvar-talet | `#A8491A` med vit kontur 5 (`paint-order: stroke`) | `--koppar-ink` |
| Huvudtalet | `#1B2246` | `--vagg` i Testrummet |
| Raden "från 3,4" | `#5A5F78` | `--sess-res-sub` |

Lägg de nya tokens i Testrummets block i `globals.css` med mörka värden; i mörkt läge står kortet på mörkt papper, så trappans toner får ett steg ljusare där (förslag: `--trappa-1 #6E79C6`, `--trappa-1-steg #9FA9F2`) och huvudtalet blir `--ink-1`. Kontrollera kontrasten med `scripts/kontrast-rummen.mjs`.

### 4.3 Text och storlekar

| Text | Storlek (SVG-enheter) | Vikt och typsnitt |
|---|---|---|
| Stegens namn | 14,5 | 800, Schibsted Grotesk (`--font-sess-display`), centrerat på steget, baslinje 189 − 24 = 165 |
| Stegens spann | 14,5 | 500, Inter, centrerat, baslinje 189 − 8 = 181 |
| Huvudtalet | 32 (nivån), 26 ("7 av 8") | 800, Schibsted Grotesk, spärrning −1 |
| Raden "från 3,4" | 14,5 | 600, Inter |
| Kvar-talet | 15 | 800, Schibsted Grotesk |

Minsta text är 14,5 enheter. Skalning: på en 360 px telefon är kortets innerbredd 288 px, alltså faktor 0,85 och minsta text 12,3 px (uppmätt i skissen). Pixel 7 (412 px): 340 px, faktor 1,0. Dator, liggande kort i vänsterspalten (720 px): bildens bredd är cirka 300 till 316 px, faktor cirka 0,9, minsta text cirka 13 px. Kortet får aldrig bli smalare än 288 px innerbredd; under 360 px (sällsynt) får texten gå under 12 px hellre än att trappan bryts.

### 4.4 Lägena

| Läge | Steg | Nål | Huvudtal | Båge och kvar | Etiketter |
|---|---|---|---|---|---|
| Nivå under 4 | 1 | Andel `(n − 1) / 3` på Grund | `nivaText(n)`, till vänster om nålen | Ja, `nivaText(4 − n)` + " kvar", till exempel "0,8 kvar" | Grund · under 4, Provets nivå · från 4, Expert · från 7 |
| Nivå 4 till under 7 | 2 | Andel `(n − 4) / 3` på Provets nivå | Över nålen | Nej. Målet är nått; flaggan står kvar | Som ovan |
| Nivå 7 och uppåt | 3 | Andel `(n − 7) / 3` på Expert | Över nålen | Nej | Som ovan |
| Målgången efter passet | Efter dagens nivå | Dagens nål, och förra nivån som blek nål (4.1) | Dagens nivå, med "från 3,4" (`nivaText(fore)`) under | Som för dagens nivå | Som ovan |
| Grundnivåtestet, grunden sitter | 1 | Andel 0,87 på Grund | "7 av 8" (`${ratt} av ${antal}`), 26 | Ja, med texten "nästa" | Grund · en regel, Avancerad · två regler, Expert · tre regler (`NIVA_GOR`) |
| Grundnivåtestet, grunden sitter inte | 1 | Andel 0,5 på Grund | "5 av 8", 26 | Nej | Som ovan |
| Grundnivåtestet i verbal (saknar expert i `NIVA_GOR`) | 1 | Som ovan | Som ovan | Som ovan | Bara två steg, Grund och Avancerad: rita steg 1 och 2 och sätt `viewBox`-bredden till 236 (steg 2 får rundat övre högra hörn), samma höjd |

Inga lås i bilden. Kortets text säger vad som ingår i Premium.

### 4.5 Skärmläsartext

SVG:n har `role="img"` och `aria-label`:

- Under 4: "Trappa i tre steg. Du står på grundnivån, nivå 3,2 av 10. Provets nivå börjar vid 4, det är 0,8 kvar. Expert från 7."
- 4 till under 7: "Trappa i tre steg. Du står på provets nivå, 5,2 av 10. Expert från 7."
- 7 och uppåt: "Trappa i tre steg. Du står på expertnivån, 7,8 av 10, över provets nivå."
- Målgången: "Trappa i tre steg. Du steg från 3,4 till 3,6 av 10 på grundnivån. Provets nivå börjar vid 4, det är 0,4 kvar. Expert från 7." (Gick nivån ner: "Du gick från 3,6 till 3,4 …".)
- Grundnivåtestet, sitter: "Trappa i tre nivåer. Du klarade grundnivån, en regel, med 7 av 8 rätt. Nästa är avancerad nivå, två regler, provets nivå. Överst expertnivå, tre regler."
- Grundnivåtestet, sitter inte: "Trappa i tre nivåer. Du har 5 av 8 rätt på grundnivån, en regel. Nästa är avancerad nivå, två regler, provets nivå. Överst expertnivå, tre regler."

Texterna i SVG:n får `aria-hidden` via att hela SVG:n är `role="img"`; inget annat i bilden läses upp.

## 5. Texterna, ordagrant

### 5.1 Kortet, Nivåkollen och målgången

| Del | Text |
|---|---|
| Etikett | Träningen på din nivå |
| Rubrik, nivå under 4 | Träna mot provets nivå |
| Rubrik, 4 till under 7 | Du är på provets nivå |
| Rubrik, 7 och uppåt | Du ligger över provets nivå |
| Rubrik med provdatum (matrisen, `dagarKvar > 0`) | `{n} dagar kvar till provet`; vid 1: En dag kvar till provet |
| Brödtext, under 7 | Uppgifterna väljs efter din nivå, och varje svar får en förklaring. En ny nivåkoll visar sedan om nivån har rört sig. |
| Brödtext, 7 och uppåt | Det som skiljer nu är tempot. Övningsproven går på provets tid, och en ny nivåkoll visar om nivån håller. |
| Vad som ingår (`variant=nasta`, också på målgången) | **Träningen ingår i Premium,** så mycket du vill och på alla nivåer i de åtta testtyperna, med nya nivåkoller och övningsprov mot klockan. |
| Rad 1 (`variant=gratispass`) | I dag: träning på grundnivå · Nio uppgifter, cirka tio minuter · bricka: Gratis |
| Rad 2 (`variant=gratispass`) | Från i morgon: på din nivå · Så mycket du vill, på alla nivåer · bricka med lås: Premium. Med provdatum: Så mycket du vill fram till provet |
| Pris, vänster | Jobbcoach Premium · Säg upp när du vill. |
| Pris, höger | 149 kr · i månaden |
| Pris för skärmläsare (sr-only, ersätter den visuella raden) | `premiumPrisrad(null)`: Jobbcoach Premium, 149 kr i månaden. Säg upp när du vill. |
| Knapp | `kopKnapp()`: Köp Premium, 149 kr i månaden |
| Knappens form | Koppar, 56 px hög, 16 px text, halvfet till fet, `whitespace-nowrap`, pil efter texten. Under 380 px viewport döljs pilen, så att texten ryms i ett 288 px brett kort på en 360 px telefon (uppmätt i skissen). `variant=gratispass`: sekundär, 48 px, 15 px |
| Knapp under kampanj | `premiumKnapp(k)`, till exempel "Köp Premium, 99 kr första månaden". Under 380 px viewport kampanjens korta text `k.copy.kortKnapp` ("Köp Premium, 99 kr"), eftersom den långa inte ryms och kopparknappen aldrig bryts |
| Rad under knappen (`variant=nasta`, `lage=nivakoll`) | Nivåkollen och genomgången är dina ändå. |
| Bildens texter | Se avsnitt 4.4 |
| Målgången, rubrik | Nästa pass ingår i Premium |
| Målgången, brödtext | Det börjar nära 3,6, där du slutade i dag, och uppgifterna följer dina svar precis som nu. (`nivaText(efter)`) |
| Målgången, tyst val | Klar för i dag |

"Nio uppgifter, cirka tio minuter" är matrisens grundpass (`PASS_COPY.matning.plan.grundIdagMeta`); läs den därifrån.

"Så mycket du vill" gäller bara träningen och är kontrollerat i koden: med `tests_above_base` är matrisens pass obegränsat (`beslutaTillgang` i `src/lib/traning/tillgang.ts`), och deduktiv-, figur-, talserie-, spatial-, ordförråds- och textpassen skapar ett nytt pass efter varje avslutat (bara ett påbörjat från i dag återupptas; enda gränsen är 422 när banken saknar osedda uppgifter). Övningsprovet är högst ett per testtyp och dag också med Premium (`ett_per_dag` i `src/lib/ovningsprov/motor.server.ts`), och Nivåkollen en per typ och dag. Därför står "så mycket du vill" aldrig vid övningsprov eller nivåkoller.

### 5.2 Kortet, grundnivåtestet

| Del | Text |
|---|---|
| Etikett | `Nivåerna i ${typNamn}`, till exempel Nivåerna i figurserier |
| Rubrik, grunden sitter | Grundnivån sitter. Nästa steg är provets nivå. |
| Brödtext, grunden sitter | `På avancerad nivå ${regel}. Den nivån och expertnivån ingår i Premium, och där tränar du så mycket du vill.` Regeln per typ, skriven som en sats: figurserie "följer serien två regler samtidigt", deduktiv "gäller fem villkor", verbal "står två ståndpunkter mot varandra" (och "Den nivån ingår i Premium, och där tränar du så mycket du vill." eftersom verbal saknar expert), numerisk "krävs flera räknesteg", talserie "har serien två luckor", spatial "viks figuren två gånger", ordförråd "är orden formella". Låt copywritern se över satserna när de står i koden |
| Rubrik, grunden sitter inte | Dagens gratis test är gjort |
| Brödtext, grunden sitter inte | Med Premium tränar du vidare i dag, på alla tre nivåerna. (verbal: på båda nivåerna) |
| Vad som ingår | Som 5.1 |
| Pris och knapp | Som 5.1 |
| Rad under knappen | `RESULTAT.status.rytm.gratisGrund`: Ett gratis test om dagen, valfri typ. Nästa gratis test i morgon. |

### 5.3 Foten och Nästa steg, sju typer utan gratispass (gratis)

| Del | I dag | Nytt |
|---|---|---|
| Fotens rad | Nästa steg: Träning i talserier på grundnivå | Nästa steg: `träning i ${typNamn}, ingår i Premium` |
| Fotens knapp | Träna på grundnivå | `kopKnapp()`, under kampanj `premiumKnapp(k)` |
| `NastaKort` på dator | Träna på grundnivå | Ritas inte; kortet är nästa steg |

### 5.4 Kampanjbiljetten

Ingen kampanj pågår 2026-12-04 (Black Week och Cyber Monday är slut, `kampanjerKvar()` är tom). Biljetten byggs ändå så att nästa kampanj följer regeln om märkt kampanjpris utan nytt arbete.

- `KampanjPris` ur `src/components/kampanj/KampanjMarke.tsx` i storlek `mellan`, temat ur kampanjen (`km-tema-svart` eller `km-tema-indigo`), i en mörk biljett i kortet (som `.kop-tid` i köpsteget).
- Ovanför beloppet en rad med fulla namnet: Jobbcoach Premium.
- Plattan med namnet, Första månaden, beloppet, det ordinarie överstruket (med sr-only "Ordinarie pris"), Du sparar 50 kr, Sedan 149 kr i månaden. Säg upp när du vill., och nedräkningen. Allt är kampanjmärkets egna ord (`KAMPANJ_ORD`).
- Knappen: `premiumKnapp(k)`, för Black Week "Köp Premium, 99 kr första månaden".
- Nedräkningen fylls av `KLOCKA_KOD` på `data-kn` som i dag; reservtexten "Gäller till och med ..." står i samma ruta, så inget flyttar sig.

## 6. Ärliga lås (åtgärd 2)

| Plats | Fil | I dag | Nytt | Visas för |
|---|---|---|---|---|
| Kom igång, brickan Nivåkollen | `src/lib/onboarding/komigang.ts` rad 349 (`text` utan paket) och rad 434 (`GRATIS_TEXT.matris_grund`) | Gratis, cirka åtta minuter, sedan träning på din nivå | Gratis, cirka åtta minuter och ett pass samma dag. Sedan ingår träningen i Premium. | Gratis. Betalande har sin text oförändrad |
| Testernas Hem, steg 2 | `src/components/tester-v4/omgang3/HemGolv.tsx` rad 48 | Träna på din nivå, utan lås | Låsraden (`.t3-dag-las`, finns redan i globals.css) med låsikon: Ingår i Premium, 149 kr i månaden (`Ingår i ${paketKort()}, ${prisPeriod(SALD_PLAN)}`) | Gratis |
| Testernas Hem, steg 3 | Samma fil, rad 49 | Mät igen och se kurvan, utan lås | Låsrad: Ingår i Premium | Gratis. En ny nivåkoll är Premium (`ommatningGratis: false`) |
| Nivåkollens knapp i sju typer | De fyra Nivåkoll-filerna i avsnitt 2 | Träna på grundnivå / Träna på avancerad nivå | Enligt 5.3 | Gratis |
| Raden när Nivåkollen öppnas igen samma dag | Samma fyra filer, `const raden = gjordIdag ? ...` | Du gjorde Nivåkollen i dag. Nästa kan du göra i morgon. | Du gjorde Nivåkollen i dag. En ny nivåkoll ingår i Premium. | Gratis. Betalande har dagens text |
| Efter gratispasset (följer med åtgärd 1) | `MatrisTrana.tsx` rad 306 till 316 | Prisraden som text; kopparknapp "En omgång till" | Kortet enligt 5.1 | Gratis |

Lägg texterna i respektive copy-fil, inte i komponenterna. Låsraderna på Hem är textrader med ikon och hör inte till nivåbilden.

## 7. Mätning

Åtgärd 3 i utredningen (mätningen) byggs samtidigt av en annan agent: "köpraden mäts när den syns i bild". Kortet följer samma mekanik och samma händelsenamn så att serierna går att läsa över bytet.

| Händelse | När | Egenskaper |
|---|---|---|
| `betalvagg_visad` | Första gången minst halva kortet är i bild (IntersectionObserver, tröskel 0,5), en gång per montering | `plats` (matning, testresultat, trana_klar), `lage` (nivakoll, nivatest, trana), `test_kind`, `variant` (gratispass, nasta), `yta: 'kort'`, `bredd` (mobil under 1024, annars dator), `kampanj` (nyckel eller null), `dagar_kvar`, `niva_heltal`, `trappsteg` (1, 2 eller 3), `i_bild: true` |
| `betalvagg_visad` | Första gången foten med erbjudandet glider upp | Samma, med `yta: 'fot'` |
| `paywall_cta_clicked` | Tryck på kortets eller fotens köpknapp | Samma som i dag (`variant: 'testniva'`, `cta`, `plan`, `plats`, `kampanj`, `test_kind`, `lage`) plus `yta`, `trappsteg` och `variant` som `kort_variant` |
| `saljkort_trana` | Tryck på Träna i `variant=gratispass` | `test_kind`, `bredd`. Så ser vi om kortet tränger undan gratispasset |

`trana_klar` är en ny plats. Lägg den i platslistan i `src/lib/analytics/events.ts` och i `kopSource` (den blir `betalvagg:trana_klar`). Stäm av namnet med agenten som bygger åtgärd 3 innan det checkas in.

Avläsning enligt utredningen: tryck per konto som sett kortet, per `lage`, `variant` och `bredd`; köp med source `betalvagg:matning`. Mål: från 2 till minst 8 procent tryck per visning och telefon i nivå med dator.

## 8. Layouten flyttar sig inte

- Kortet ritas i samma rendering som resultatet. Allt det behöver (nivå, status, kvot, kampanj) finns redan i resultatets data eller i kampanjkontexten från servern. Inget hämtas efteråt; inget skelett som byts.
- Trappan har fast `viewBox` per läge (4.1, beskärning) och `width: 100%; height: auto`, så höjden är känd från första målningen.
- Nedräkningen använder kampanjmärkets markup, där nedräkningen och reservtexten delar ruta.
- Foten är `position: fixed` och glider in med `transform`; den tar ingen plats i flödet.
- Kortets intoning följer resultatskärmens `steg s3` (opacitet och transform).
- När mätaren flyttar från väggen in i kortet blir väggen lägre. Det är en annan ritning, inte en förskjutning, men kontrollera med `scripts/perf-inloggat.ts` att CLS är 0 på resultatet, telefon och dator.

## 9. Tillgänglighet

- Kortet är `<section aria-labelledby>` med rubriken. Rubriken är `h2` som de andra korten på resultatet.
- Trappan: `role="img"` och `aria-label` enligt 4.5.
- Prisblocket har prisraden som sr-only-text och den visuella uppdelningen `aria-hidden`. Överstruket pris har sr-only "Ordinarie pris".
- Kontrast: vit text på stegen 5,4:1 (steg 1), 8,9:1 (steg 2) och högre på steg 3; spannets ljusa text på steg 1 cirka 4,8:1; huvudtalet `#1B2246` mot vitt cirka 15:1; kvar-talet `#A8491A` 5,8:1 med vit kontur. Nålen har en mörkare kopparkant och skugga; flaggan har kant och svart stång. Etiketten `#8A3A12`, grå text `#5A5F78` (6,3:1), Gratis-brickan `#1F5C42` mot `#DCEFE5` (6,6:1), knappens text mot koppar 6,2:1.
- Tangentbord: ordningen följer bilden: väggen, kortets knapp, genomgången. Dold fot är `inert`. Fokusringen är rummets (`--fokus`).
- Träffytor: knapparna är 48 och 56 px.
- Reducerad rörelse: foten byts in utan glidning; köpstegets ryck på rutan uteblir.

## 10. Köpsteget: beskedet utan kryss

Fil: `src/app/dashboard/valj-spar/ValjSparClient.tsx` och `kopsteg.css`.

Ändras:

- När `pamind && !samtycke`: ett besked står mellan samtyckesrutan och knappen. Telefon: "Kryssa i rutan ovanför först. Sedan öppnar vi kassan." Dator (från 1024 px, där rutan står till vänster): "Kryssa i rutan till vänster först. Sedan öppnar vi kassan." Ikonen är en pil i en kopparruta som pekar mot rutan (upp på telefon, vänster på dator). Bakgrund `--koppar-mjuk`, kant `#F0C29F`, text `--ink-1` 15 px halvfet. Lägg texterna i `KOPSTEG` som `samtyckeBeskedTel` och `samtyckeBeskedDator`.
- Hjälpraden "Kryssa i rutan för att fortsätta." under knappen visas inte medan beskedet syns; den kommer tillbaka när beskedet försvinner.
- Rutan får en tjockare markering i påminnelseläget (kanten `--koppar-ink`, ringen `--koppar-mjuk`, kryssrutans kontur 3 px) och ett kort ryck i sidled en gång per tryck (två svängningar, 300 ms, bara `transform`), inte vid `prefers-reduced-motion`.
- Beskedet ligger i en `aria-live="assertive"`-region som finns från början och fylls vid trycket, så att skärmläsare läser det. Fokus flyttas till rutan som i dag.
- Beskedet försvinner när rutan kryssas (`setPamind(false)` finns redan).
- Ny händelse `kop_utan_samtycke` vid varje sådant tryck: `plan`, `plats`, `gang` (1, 2, 3 ...), `kampanj`. `consent_checked` får `efter_besked: true` och `ms_efter_besked` när rutan kryssas efter ett besked.

Ändras inte:

- Samtyckets lydelse (`KOPSTEG.samtycke`, `samtyckeVidKop`), villkorsraderna (Förnyas, Uppsägning, Ångerrätt och deras värden), knappens text "Till betalning, 149 kr", att knappen ser aktiv ut, att ett tryck utan kryss aldrig kryssar rutan och aldrig öppnar kassan, och fältet `consent` i kroppen till `create-plan-session`.

Beskedet växer foten med cirka 30 px efter ett tryck. Förskjutningar inom 500 ms efter användarens tryck räknas inte i CLS.

## 11. Prov och släpp

- Under arbetet: tsc och berörda vitest: `src/components/session/__tests__/betalvaggar.test.tsx`, `handelser.test.ts`, `kontrakt-steg2-nivakoll.test.ts`, `src/lib/plans/__tests__/paketnamn.test.ts`, `src/lib/quota/__tests__/grundkvot.test.ts` (den läser `gratisGrund`-texten, som står kvar). Nytt enhetstest för `Trappan`: rätt steg och nålplats för 1,0, 3,2, 3,99, 4,0, 5,2, 7,0, 7,8 och 10; båge bara under 4; förra nålen minst 16 enheter från dagens; `aria-label` per läge.
- En gång före push: build, full vitest, klicktest som nytt gratiskonto i Pixel 7 och 1440 (Nivåkollen i matrisen och i en av de sju typerna, ett grundnivåtest, gratispasset i matrisen, köpsteget med och utan kryss), skärmdump per steg, och perf med `scripts/perf-inloggat.ts`. Jämför trappan i skärmdumparna med skissens ramar (`r1`, `r2`, `r4`, `r5`, `r7`). Kampanjläget prövas med `localStorage.kampanj_nu` inom en gammal kampanjs fönster bara på lokal server.
- Släpp: utredningen säger att köpraden inte byggs om före avläsningen 18 december, och att åtgärd 1 och 2 släpps tillsammans efter den. Köpstegets besked rör inte den avläsningen och kan gå ut direkt. Ägaren har sagt "fixa resten i ett svep"; om saas-lead släpper kortet före 18 december går tryck per visning för den gamla raden inte att läsa då. Det beslutet är saas-leads.
