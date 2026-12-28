# Omtaget v3: saas-leads förslag till beslut 1 och 4 (2026-12-28)

Underlag: plan v3 (docs/plan-omtag-tester-v3-2026-12-28.md) avsnitt 1, 3.2, 5.1, 5.3, 6 och 9, rapporterna omtag-v3-a, -b och -c, koden på origin/main och fyra aggregerade SELECT mot produktionen (ägaren och testkontona undantagna via `admin_undantagna_konton()`, senaste 60 dagarna). Inget är ändrat på sajten eller i planen. SEO-agenterna A, B och C tar ställning.

---

## Vad datan säger om konto och facit (mätt)

| Mätt, 60 dagar | Antal |
|---|---|
| Nya konton med landningssida i /artiklar/ | 124 av 215 |
| Varav matrigma-test, alva-labs-logiktest, logiska-tester | 34, 17, 15 |
| logiktest-exempel-med-losningar (facit fritt i HTML i dag) | 4 |
| Gratisprov i prov_utfall | 1 389 |
| Gratisprov som hämtats till ett konto (anon_test_sessions, claimade) | 119 |

Tre slutsatser:

1. **Facit är redan fritt i dag, och det har inte kostat konton.** matrigma-exempel-med-facit (live 22 dec) och logiktest-exempel-med-losningar har lösningen bakom en knapp utan konto. Frontmatter i matrigma-exempel-med-facit säger att "inget rutnät finns i någon av våra testbanker" (mätt i koden). Beslut 1 gäller alltså i praktiken bara om vi fortsätter så när uppgifterna flyttar in i matrigma-test, plus D4.
2. **Kontot säljs av provet, inte av facit.** Konton kommer från sidorna med provet (matrigma-test 34, alva 17, logiska-tester 15). Ungefär 9 av 100 gratisprov hämtas till ett konto. Skälet att registrera sig är att spara resultatet, se nivån, lägga in provdatum (43 av 89 planer gäller Matrigma) och göra hela simuleringen på tid. Inget av det ger en löst exempeluppgift.
3. **Facit är sidans unika innehåll.** "Tio Matrigma-exempel med facit" är H2:n som ska ta emot 301:an från matrigma-exempel-med-facit (cirka 420 sökningar i månaden, villkoret i avsnitt 4). Spärras lösningen faller villkoret: sidan lovar facit i title, description och H1 utan att visa det.

---

## Beslut 1: facit utan konto

**Förslag: ja, med mellanvägen.**

- **Fritt, i serverns HTML bakom "Visa lösning":** lösningen till varje fast exempeluppgift på sidorna, med regel, fälla och steg för steg. Uppgifterna är byggda utanför de rättade bankerna, som i dag.
- **Bakom konto, oförändrat:** rättat prov med resultat och nivå, historik, provdatum och hela simuleringen på tid. Det är uppmaning 1 och 2 i 3.2, och de står kvar.
- **Ingen uppgift ur en rättad bank publiceras med facit så länge den ligger kvar i banken.**

**D4, svåraste uppgiften: tas ur banken och visas med facit.** Skäl:
- Den är det enda på matrigma-test som bara vi har, både uppgift och siffra. Utan facit blir den en bild som läsaren inte kan lära sig något av, och ett påstående som varken Google eller AI kan citera i sin helhet.
- En uppgift utan facit på en sida som lovar facit i titeln skaver mot löftet.
- Att byta mot en uppgift som redan är ute fungerar inte, eftersom siffran (andel rätt) hör till just den uppgiften.
- Kostnaden är en uppgift mindre i banken. Analysskriptet anger hur många uppgifter som finns kvar i samma mönsterfamilj. Är det färre än tio stryks D4-avsnittet i stället, enligt den regel som redan gäller när D4 inte klarar dataregeln.
- Siffran publiceras som historisk ("av de N test där uppgiften ingick fram till …") eftersom uppgiften inte längre visas i provet.

**Formulering till planen, ersätter punkt 1 i avsnitt 9 och tillägget "med facit bara enligt ägarbeslut 1" i 5.1 och 6:**

> 1. **Facit utan konto: ja (avgjort av saas-lead med A, B och C).** Lösningen till varje fast exempeluppgift ligger i serverns HTML bakom "Visa lösning", utan konto. Exempeluppgifterna byggs utanför de rättade bankerna. Bakom konto står, som i dag, det rättade provet med resultat och nivå, historiken, provdatumet och hela simuleringen på tid. Ingen uppgift publiceras med facit medan den ligger i en rättad bank. D4-uppgiften tas ur banken i samma commit som den publiceras, och visas då med facit och siffran som historisk (n och slutdatum anges). Har mönsterfamiljen färre än tio uppgifter kvar efter uttaget stryks D4-avsnittet, som när D4 inte klarar dataregeln. Mät: andelen gratisprov som hämtas till konto (i dag cirka 9 av 100, 60 dagar till 28 dec) och konton med landningssida matrigma-test, före och fyra veckor efter försteget.

---

## Beslut 4: Big Five i title och H1 på /verktyg/personlighetstest

**Förslag: ja till Big Five, men med justerad titel och H1.** SEO-målet i 5.3 står sig: sidan är ett Big Five-test och syns inte på orden (mätt av C och A). Två saker i formuleringen kostar klick eller förtroende:

1. **"vad rekryteraren ser" krockar med sidans egen FAQ.** Sidans fråga "Vad ser rekryteraren av mitt resultat?" svarar "Ingenting. Resultatet är ditt." (page.tsx rad 161 och 162). Den som läser titeln i SERP kan tro att resultatet syns för arbetsgivaren, och den oron är just det som får någon att avstå från ett personlighetstest inför en rekrytering. Dessutom används "vad en rekryterare ser" på sidan om innehållet i det fördjupade testet i Premium (rad 115 och 1046). Gratisprovet ger "en rad per faktor om hur en rekryterare läser den" (rad 636). Titeln ska lova det gratisprovet ger, alltså "läser", som ägaren valde 15 dec.
2. **"på Big Five" är inte idiomatisk svenska.** Ett test görs inte "på" en modell. "Big Five personlighetstest" matchar dessutom sökordet exakt (260 i månaden) och står först, där den som söker Big Five ser det, och "personlighetstest gratis" (320) står kvar i följd.

| | Förslag i 5.3 | Justerat |
|---|---|---|
| title | Personlighetstest gratis på Big Five: vad rekryteraren ser (58) | **Big Five personlighetstest gratis: så läser rekryteraren dig (60)** |
| H1 | Personlighetstest på Big Five, gratis och utan konto | **Personlighetstest enligt Big Five, gratis och utan konto** |

Båda löftena backas av koden: 20 påståenden utan konto och en rad per faktor om hur en rekryterare läser profilen (rad 190, 434 och 636). Huvudordet "personlighetstest" ligger kvar i båda. Det står inte först i titeln, men vi syns i praktiken inte på det i dag (1 och 3 visningar, mätt av A), så vi tappar inget mätbart.

**Formulering till planen, ersätter punkt 4 i avsnitt 9 och title- och H1-raderna i 5.3:**

> - **title (60):** Big Five personlighetstest gratis: så läser rekryteraren dig. I dag: "Personlighetstest gratis: vad rekryteraren läser ut av dig".
> - **H1:** Personlighetstest enligt Big Five, gratis och utan konto. Ändringen är att ord läggs till.
>
> 4. **Titel och H1 på /verktyg/personlighetstest: ja, om A, B och C är eniga om att det är en förbättring (ägarens villkor 28 dec).** Saas-lead justerade 5.3:s förslag av två skäl: "vad rekryteraren ser" krockar med sidans FAQ ("Vad ser rekryteraren av mitt resultat? Ingenting.") och lovar det som ligger i Premium, och "på Big Five" är inte idiomatiskt. Mät: visningar och klickfrekvens på big five test, big five personlighetstest, femfaktormodellen och personlighetstest gratis, och sample_started med kind personality, fyra veckor före och efter 13 jan.
