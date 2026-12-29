# Validering 2 av 3: innehåll, facit och data (2026-12-29)

Gren feat/ovningskort-2026-12-29 i C:\Users\chris\cvbrev-omtag, okommitterat, diffat mot HEAD. HTML hämtad en gång per sida från http://localhost:8300. Plan: docs/rapporter/uppgiftsvisning-gemensam-plan-2026-12-29.md.

## Slutsats

Godkänd för push: **ja**. Inga blockerande fel inom mitt område. Fyra icke-blockerande punkter nedan.

## BLOCKERANDE fel

Inga.

## Vad som är prövat

**K15 och V14, facit (mätt).** `node scripts/ovningskort/facit.mjs`: 66 uppgifter på 13 sidor, 0 avvikelser, exit 0. Egen kontroll i serverns HTML: på alla 46 kort i våg A har exakt en knapp `data-ratt`, och dess bokstav är densamma som "Rätt svar: X" eller "Svar: X" i lösningen. Domen i klienten: OvningSvar får `ratt` som tal från servern, samma index som sätter `data-ratt` och väljer figuren i luckan (`fig.alternativ[fig.ratt]`). Figuruppgifter läser `correctAnswer` ur datan via `figurdata()` (SVG_UPPGIFTER eller `hamta`), textuppgifter läser MDX-attributet `ratt`. `tillstandFor` och `PROV3.dom.duValde` ger rätt markering och rätt bokstav.

Fem kort lösta för hand:
- matrigma-x2 (matris, SVG): pilen vrids 90 grader per steg, rad tre 180, 270, nästa 0. Alternativ B är rotate(0). Kortet: B. Stämmer.
- logik-u7 (matris, lager): facit A enligt matriser.json, kortet A, lösningen A. Stämmer.
- logik-u20 (text): 400 gånger 1,1 är 440, gånger 0,9 är 396. Alternativ B. Kortet: B. Stämmer.
- logik-u14 (verbalt): texten anger samband i tid, inte orsak. Går inte att avgöra, C. Kortet: C. Stämmer. (u13 B, u15 A och u16 B också prövade mot texten. Stämmer.)
- D4, v7g-q25-poly-rotate-walk: banken har facit först (index 0, femhörning 0 grader). `uttagen()` blandar med fast frö `artikel:<id>`, oförändrad logik sedan HEAD. Efter blandningen ligger femhörningen med 0 grader på D, och kortet markerar D. Lösningen: "Rätt svar: D." Stämmer.

**K16, V2 och V3, text (mätt).** `node scripts/ovningskort/text.mjs --bas http://localhost:8300`: 0 avvikelser på de sex sidorna i våg A, 4 avvikelser på våg B (se icke-blockerande 1), exit 1. Egen räkning i HTML utan script och utan aria-hidden på logiktest-exempel: varje alternativ i uppgift 10 till 12 och varje påstående i 13 till 16 står exakt en gång, med punkt och oförkortat. "Vilket tal kommer härnäst?" 3 gånger (som i MDX), "Vilken ruta saknas?" 2 gånger (som i MDX). Talserierna står som "4, 9, 14, 19, ?", "2, 6, 12, 20, 30, ?" och "3, 20, 6, 17, 12, 14, 24, ?", alltså med kommatecken (sr-only-avgränsare i `<li>`).

MDX-diffen på de sex sidorna: varje borttagen rad som inte är en tagg (frågor, talserier, påståenden) står ordagrant i ett attribut på `<Ovning>`. Ingen ny textrad är tillagd. Inga lösningstexter är ändrade. Det enda som försvunnit ur lösningarna är taggen `<MatrisFacit>`, eftersom facit nu visas i luckan.

**K17 och V17 (mätt).** `node scripts/ovningskort/dubbletter.mjs`: 82 uppgifts-id i alla artiklar, 46 på de 13 sidorna, 0 dubbletter.

**V16, nivå och nummer (mätt).** I HTML finns `data-niva` bara på matrigma-test (3 Lätt, 4 Medel, 3 Svår, enligt H3-grupperna 1 till 3, 4 till 7 och 8 till 10). På logiktest-exempel står bara piparna (`steg`), och steg 1/2/3 stämmer för alla 20 uppgifter med den kursiva raden "*Lätt.*", "*Medel.*" eller "*Svår.*" i MDX. Alva, matrislogik, figurer och rotation har varken `data-niva` eller pipar. "Uppgift N av M" finns på alva (3), logiktest (20), figurer (5), matrigma (10) och matrislogik (3), inte på rotation eller D4.

**V17a, D4 (mätt).** Meningen "63 procent löste uppgiften ... 29 av 46 test, gjorda av 42 personer mellan 22 juni och 9 oktober 2026 ..." och metodraden står oförändrade direkt efter kortet, utanför `<figure>`. Facit och regeltexten kommer ur `uttagen()`, alltså uttagsdatan. D2, D3 och D5 finns inte i MDX-diffen.

**V15, mätning (mätt).** OvningSvar anropar bara `capture()` med `example_task_answered`, `example_solution_opened` och `example_bridge_clicked`. `capture()` i events.ts skickar till PostHog-klienten eller dess kö. Inget `fetch`, ingen Supabase-klient, ingen `/api/`-rutt och ingen `prov_utfall` i Ovning.tsx, OvningSvar.tsx eller ovning.ts.

**V9, data (mätt).** `git diff HEAD -- src/lib/artikelfigurer src/lib/logicTestV7 src/lib/tests` är tom. Ingen JSON-fil under src är ändrad. MatrisUppgift.tsx har bara fått `export` på fyra befintliga namn, utan ändrad logik.

## Ställningstagande: CSS content för "Uppgift N av M", nivåordet, "Regeln" och "Lös först, öppna sedan."

Acceptabelt för detta innehåll (bedömning).

För:
- Orden blir inte text i DOM. Google indexerar sidans text, och genererat innehåll från `::before` räknas i praktiken inte dit (etablerat). Fraser som annars skulle stå 10 till 20 gånger per sida ändrar därför inte sidornas termbild (V18).
- Nivåordet och numret har en enda källa, attributet i MDX. Det kan inte glida isär från texten.
- Etiketterna är navigering och dekor. Informationen finns redan i texten: nivån i den kursiva raden på logiktest-exempel och i H2/H3 på matrigma, numret i H3:orna "Uppgift N".

Emot:
- WCAG-tekniken F87 räknar informativt innehåll i `::before` som brist. Moderna skärmläsare läser det, men stödet är inte helt enhetligt, och texten går inte att markera eller kopiera.
- Webbläsarens översättning översätter inte CSS content, och orden är hårdkodade på svenska i globals.css. Det spelar roll när sajten får norska och danska (ägarbeslut 2026-12-14).
- På matrigma står ordet "Medel" inte i MDX. Graderingen följer H3-grupperna och H2:an "från lätt till svår", vilket planen uttryckligen godkänner. Ordet är alltså planens, inte sidans egen text.

## Icke-blockerande fel

1. **RÄTTAT 2026-12-29:** text.mjs avkodar nu `&nbsp;` och läser `mening`, `metod` och `text` ur flerradiga JSX-taggar. Ny körning: 13 sidor, 0 avvikelser, exit 0. Nya varningar på logiska-tester: Fordelnings mening står två gånger i HTML. Det är komponentens egen återgivning och fanns före bygget. **Ursprungligt fynd: text.mjs gav exit 1 på fyra falska avvikelser i våg B.** aon-cut-e-test: raden "A ● &nbsp; B ■ ..." jämförs med `&nbsp;` okodat, medan HTML har tecknet. logiska-tester: tre "meningar" är attributvärden i `<Fordelning ... />` som skriptet läser som löptext. Texten finns i HTML (kontrollerat: "I snitt löste man 3,47 av 5." och "Siffrorna gäller våra uppgifter, ..." står där). MDX på dessa sidor är orörd. Åtgärd: lär scripts/ovningskort/text.mjs att avkoda `&nbsp;` och hoppa över rader som börjar inne i en JSX-tagg, så att kontrollen ger exit 0 och förblir en användbar spärr. Varningarna om alva ("Alva Labs hjälpcenter:" 8 gånger, länktexter på samma källrad), cubiks och verbalt är också falska och fanns före bygget.
2. **Facit står som text bredvid talseriens frågetecken.** I `Brade` (Ovning.tsx, talgrenen) ligger `<span class="ov-facit" aria-hidden="true">24</span>` i samma `<li>` som "?". Läsare utan CSS och textutdrag kan få "19, ?24". Svaret står ändå i lösningen, så det är ingen innehållsrisk, men det är dold text bredvid frågan. Förslag efter push: rita facit i talluckan med `content: attr(data-facit)` i stället för textnod.
3. **Formellt mot V9 och V12:** ArtikelProv.tsx har fått propen `id` och MatrisUppgift.tsx fyra `export`. Båda är beteendeneutrala, och `id="prova"` krävs av V13 (finns exakt en gång på alla nio hämtade sidor). Noteras för validerare 1, som har strukturen.
4. **"Påstående" och frågeraden har bytt plats mot MDX.** I kortet står brädet (talserien) före "Vilket tal kommer härnäst?", medan MDX hade frågan först. Texten är ordagrann, bara ordningen i HTML är ny. Ingen åtgärd.

## Godkänd för push

Ja, inom mitt område (innehåll, facit och data). Punkt 1 är rättad i skriptet, och K16 ger nu exit 0.
