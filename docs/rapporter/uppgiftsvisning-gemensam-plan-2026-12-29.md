# Övningskortet: gemensam byggplan (2026-12-29)

Underlag: saas-leads brief (uppgiftsvisning-saaslead-2026-12-29.md), SEO-granskningen med V1 till V9 och kontroll 1 till 11 (uppgiftsvisning-seo-granskning-2026-12-29.md), och planagenternas villkor 2026-12-29. A (struktur), B (innehåll och data) och C (sökord och mätning) har godkänt med villkor. Villkoren nedan är omnumrerade till en lista. Bygget följer briefen, utom där ett villkor säger annat.

## Omfattning

- **Våg A, kort som går att svara på:** matrigma-test (10 uppgifter och D4), alva-labs-logiktest (3), logiktest-exempel-med-losningar (20), matrislogik-test-guide (3), logiskt-test-figurer (5), rotation-test-guide (1).
- **Våg B, bara ny lösningsknapp och lösningsyta, MDX orörd:** aon-cut-e-test, cubiks-logiks-test, deduktivt-induktivt-test, logiska-tester, numeriskt-test-guide, shl-test, verbalt-test-guide.
- Inga kontrollsidor berörs. Provrutan (ArtikelProv) ändras inte.

## Villkor

**Från SEO-granskningen**
- **V1.** En deploy, helst före 5 jan och senast 8 jan. Annars väntar den till efter avläsningen 2 feb. Avläsningarna följer plan v3: 2 feb och 16 feb.
- **V2.** Varje MDX-mening står ordagrant en gång i serverns HTML utanför aria-hidden. Det gäller även svarsalternativ som är hela meningar (logiktest-exempel uppgift 10 till 12 och de verbala uppgifterna, B). De ska stå som knapptext med skiljetecken och utan förkortning.
- **V3.** Talserier behåller kommatecknen ("4, 9, 14, 19").
- **V4.** Domplatsen är tom i serverns HTML. "Lös först, öppna sedan." står bara på matrigma-test, där den står i dag.
- **V5.** OvningSvar får bara skalära props. HTML får växa högst 5 % per sida.
- **V6.** Texten i summary är exakt "Visa lösning". "Dölj lösning" visas bara i öppet läge via klienten.
- **V7.** Bron står bara där provets typ matchar uppgiften. På logiktest-exempel gäller det bara matrisuppgifterna, och på rotation-test-guide står ingen bro om provet inte är spatialt. "Fem" ska stämma med provet.
- **V8.** Knappar har tillgängligt namn, fokusringen syns, domen ligger i aria-live, och CLS är 0.
- **V9.** Uppgiftsdata, facit och lösningstexter ändras inte. Provrutan ändras inte.

**Från A (struktur)**
- **V10.** Inga h-element i korten. Kortens id får inte krocka med rubrik-id. Planens stabila id ska finnas kvar exakt en gång: #adaptive-matrigma, #assessio-test, #matrigma-exempel-med-facit, #logiskt-tankande, #logiktest-vid-rekrytering, #infor-provet, #adept-15, #testet-for-lokforare, samt alla gamla ankar-id enligt plan 4.2.
- **V11.** Inga nya JSON-LD-typer. Ingen Quiz- eller Question-markering.
- **V12.** Provet ändras inte. MatrisUppgift och klasserna .sess-* delas med provets session/typer/Matris.tsx. Ändringar görs därför bara i nya komponenter och under .ov, aldrig i delade klasser eller i MatrisUppgift. MatrisUppgift och MatrisFacit behålls för andra användningar.
- **V13.** Bron använder ett enda ankare, id="prova" på provrutans aside. Inga fler länkar.

**Från B (innehåll och data)**
- **V14.** Facit i luckan och domen är exakt facit i datan. För figuruppgifter gäller correctAnswer/ratt i JSON. För textuppgifter gäller MDX-attributet ratt, som är datan där, och undantaget från briefens regel "läs aldrig facit ur MDX" skrivs in. Ett skript jämför före push på alla 13 sidor: bokstaven i datan, bokstaven i lösningens rad "Rätt svar: X" och alternativens ordning. Vid avvikelse stoppas pushen och testansvarig avgör.
- **V15.** Svar på korten går bara till PostHog (example_task_answered), aldrig till prov_utfall eller sessionstabeller.
- **V16.** Nivån (Lätt, Medel, Svår) visas bara där MDX redan anger den och med samma ord: per uppgift på logiktest-exempel och per H3-grupp på matrigma. Inte på alva, matrislogik, figurer eller rotation. Nivån kopplas aldrig till andel rätt. "Uppgift N av M" och "Regeln" godkänns.
- **V17a.** D4 på matrigma-test: meningen med n, slutdatum och metodrad står oförändrad utanför kortet. Facit i D4-kortet kommer ur uttagsdatan (UttagenUppgift v7g-q25-poly-rotate-walk). D2, D3 och D5 påverkas inte.
- **V17.** Inga uppgifter flyttas mellan sidor. En grep på uppgifts-id före push ska visa att ingen uppgift står på två sidor.

**Från C (sökord och mätning)**
- **V18.** Frågeraden "Vilken figur passar i den tomma rutan?" står bara där MDX saknar egen fråga. Ingen kortfras förekommer oftare än sidans huvudord i textinnehållet.
- **V19.** Lösningarna kontrolleras, men ändras inte (V9 gäller). Med ett stickprov på tre lösningar per sida prövas att varje lösning går att läsa fristående, med svaret som bokstav och beskrivning. En lösning som bara hänvisar till bilden noteras i rapporten som förslag till efter nästa kärnuppdatering. Den ändras inte i detta bygge.
- **V20.** En PostHog-baslinje per sida sparas före push: visningar, sample_started per visning och autocapture-klick på "Visa lösning" de senaste 30 dagarna. Efter deploy kontrolleras att de tre nya händelserna kommer från alla 13 sidor med rätt slug.

## Kontroller före push

Kontroll 1 till 11 enligt SEO-granskningen, plus:
- **K12.** SEO-diffen körs mot alla artiklar plus /verktyg/rekryteringstester och /verktyg/rekryteringstester/prova. Målet är Fel 0.
- **K13.** Grep i efter-HTML: varje id i V10 finns exakt en gång på sin sida.
- **K14.** Skärmdump av provrutan på matrigma-test före och efter. Provet ska se likadant ut.
- **K15.** Facitskriptet enligt V14 ger 0 avvikelser.
- **K16.** Textjämförelsen i kontroll 4 omfattar också alternativtexter (V2) och fraskvoten (V18).
- **K17.** Grep enligt V17.

Godkännande efter bygget görs av tre SEO-agenter mot denna plan.
