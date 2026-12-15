# SEO-diff

Före: docs/qa/seo-diff/redaktionen-fore-live.json  
Efter: docs/qa/seo-diff/redaktionen-efter.json  
Sidor: 14  
Fel: 16

### /
- tillåten JSON-LD-skillnad 2026-10-12 och 2026-11-15 och 2026-11-19 och 2026-11-22 och 2026-11-22 och 2026-11-22: 2026-10-12: Publikt v2 våg 2: startsidan får Organization, WebSite och FAQPage (del A 5.1). Live saknar JSON-LD. 2026-11-22: Textbeslut publikt omgång 3 (docs/publikt-omgang3/textbeslut.md), GEM-1 till GEM-3: svaret på frågan om gratisnivån säger CV-analysens läsbarhetspoäng och genomgång i sju delar och Sökta tjänster. Frågan oförändrad. 2026-11-22: Beslut-agarpunkter D-1 (2026-11-22, efter S-1): svaret på "Är mina uppgifter säkra?" säger lagring i EU, i Irland, Googles AI-tjänst utan namn, e-post och telefon, och kvitton hos Stripe i sju år. Frågan oförändrad. 2026-11-22: ägarens besked 2026-11-22: Facebook-sidan är facebook.com/jobbcoachai 2026-11-15: Punkt 1 i svepet 2026-11-15: produkttexter som inte stämde med koden rättade (docs/qa/produkttexter-2026-11-15.md). FAQ-svaret om dataskydd lovade EU-lagring och radering med ett klick, och jobbmatchningen "varje natt". Frågorna oförändrade. 2026-11-19: Textdäcket 2026-11-19 (T1): GRATIS_FAQ med dagsgränsen, ett grundnivåtest om dagen. Startsidans graf är ett block. Frågorna oförändrade.
- ok: ord i main 1349 → 1351 (+0.1 %)
- ok: ramen (header och footer, omritad enligt analysen): borta [], nya ["/redaktionen"]
- ok: JSON-LD ändrad i tillåten typ (2026-10-12 och 2026-11-15 och 2026-11-19 och 2026-11-22 och 2026-11-22 och 2026-11-22): Organization+WebSite+FAQPage

### /om-oss
- FEL: h1: ["Vi hjälper dig att nå dina karriärmål"] → ["Verktygen vi själva hade velat ha när vi sökte jobb"]
- FEL: rubriker borta (text och nivå): ["h3 Användarna ville ha mer","h3 cvbrev.se blev Jobbcoach.ai","h3 En plattform med fler verktyg","h2 Tre saker vi lovar","h3 Svenska källor i botten","h3 Du betalar bara när du behöver mer"]
- ok: nya rubriker: ["h2 Fyra delar i samma konto","h3 Rekryteringstester","h3 CV","h3 Personliga brev","h3 Jobbsöket","h2 Så mycket har gjorts hos oss","h2 Artiklarna läses mening för mening","h2 Svenska källor, utskrivna i texten","h3 Ingen betalar för att synas","h3 Dina uppgifter ligger i EU","h3 cvbrev.se blev jobbcoach.ai","h3 Fler verktyg","h3 Rekryteringstesterna"]
- ok: ord i main 309 → 524 (+69.6 %)
- ok: ankarlänkar inom sidan borta: ["#vart-team"]
- ok: nya interna länkar i innehållet: ["/integritetspolicy","/kontakt","/redaktionen"]
- ok: ramen (header och footer, omritad enligt analysen): borta [], nya ["/redaktionen"]
- FEL: JSON-LD ändrad: 2 block borta, 2 nya
    före: {"@context":"https://schema.org","@type":"AboutPage","breadcrumb":{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","item":"https://www.jobbcoach.ai","name":"Hem","position":1},{"@type":"ListItem","item":"https://www.jobbcoach.ai/om-oss","name":"Om oss","position":2}]},"description":"
    före: {"@context":"https://schema.org","@type":"Organization","areaServed":{"@type":"Country","name":"Sweden"},"contactPoint":{"@type":"ContactPoint","areaServed":"SE","availableLanguage":["Swedish","English"],"contactType":"customer support","email":"support@jobbcoach.ai"},"description":"Svenska jobbverk
    efter: {"@context":"https://schema.org","@id":"https://www.jobbcoach.ai/#organization","@type":"Organization","areaServed":{"@type":"Country","name":"Sweden"},"contactPoint":{"@type":"ContactPoint","areaServed":"SE","availableLanguage":["Swedish","English"],"contactType":"customer support","email":"support
    efter: {"@context":"https://schema.org","@type":"AboutPage","about":{"@id":"https://www.jobbcoach.ai/#organization"},"breadcrumb":{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","item":"https://www.jobbcoach.ai","name":"Hem","position":1},{"@type":"ListItem","item":"https://www.jobbcoach.a

### /verktyg/personlighetstest
- baslinjen omtagen 2026-11-21: Omgång 3, publika proven (skissen godkänd av ägaren 2026-11-20, SEO-godkänd 2026-11-21): personlighetsprovet står direkt under h1 och ingressen. Hjältens knappar Gör testet och Så fungerar det, telefonbildens exempelprofil och provpanelens eget huvud, en andra ingress som upprepade sidans, är borta. Redaktionell text 592 till 589 ord. Title, description, canonical, h1, rubrikträd, JSON-LD, ingress, steg, De fem faktorerna, slutkortet och FAQ:n oförändrade. Panelens huvud står kvar i artiklarna map-test-personlighetstest och personlighetstest-jobb-guide. Undantaget gäller bara ordantalet i main och ankarlänkarna till #provet och #sa-funkar-det.
- tillåten JSON-LD-skillnad 2026-12-15 och 2026-12-15: 2026-12-15: FAQPage: svaret på 'Vad är skillnaden mellan provet och hela testet?' får bisatsen 'visar fem nivåer per faktor, från tydligt mindre till tydligt mer än de flesta' i stället för 'visar ett tal av 100 per faktor' (beslut 5.2), och två frågor läggs till sist: 'Hur många påståenden behöver jag svara på?' och 'Vad är min färg och mitt djur?' (skissen I1). Övriga svar ordagrant. 2026-12-15: WebApplication: description följer den nya descriptionen, featureList med fyra rader och image (sidans OG-bild) läggs till (planen 4.7). FAQPage: rättelserna F12 till F15, R4 och R5 i svaren och sex nya frågor sist (planen 4.5), byggd ur samma lista som FAQ:n på sidan.
- ok: ny rubrik (2026-12-15): "h2#exempelresultat-rubrik Så kan resultatet se ut efter snabbtestet". Tillägg I1: exempelresultatet efter snabbtestet, efter avsnittet Vad resultatet säger om dig.
- ok: ord i main 3588 → 3588 (+0.0 %)
- ok: ramen (header och footer, omritad enligt analysen): borta [], nya ["/redaktionen"]

### /artiklar
- tillåten JSON-LD-skillnad 2026-11-08: Analys 2026-11-08: nya länkar eller nya artiklar i listan ändrar wordCount, innehållsförteckning eller listans poster.
- ok: ord i main 550 → 552 (+0.4 %)
- ok: ramen (header och footer, omritad enligt analysen): borta [], nya ["/redaktionen"]

### /artiklar/hur-langt-ska-personligt-brev-vara
- tillåten JSON-LD-skillnad 2026-11-15: Faktagranskningen 2026-11-15 (ägarens uppdrag): felaktiga, obelagda och påhittade uppgifter rättade eller strukna, granskade i tre led. Underlag: docs/qa/faktagranskning-2026-11/hur-langt-ska-personligt-brev-vara.md.
- FEL: rubrikträdet ändrat. Borta: ["h3# Johan Lindberg"] Nya: []
- ok: ord i main 3295 → 3306 (+0.3 %)
- ok: nya interna länkar i innehållet: ["/redaktionen"]
- ok: ramen (header och footer, omritad enligt analysen): borta [], nya ["/redaktionen"]
- ok: JSON-LD ändrad i tillåten typ (2026-11-15): BlogPosting
- FEL: första bilden: {"src":"/images/jobbcoach/Johan.webp","alt":"Johan Lindberg - AI & HR-teknikspecialist"} → {"src":"/images/artiklar/hur-langt-ska-personligt-brev-vara-v2.webp","alt":"Kort personligt brev till en kundansvarig, inledningen inringad, med lagom längd i ord och sidor"}
- ok: artikelbilden syns med imageAlt: /images/artiklar/hur-langt-ska-personligt-brev-vara-v2.webp

### /artiklar/bild-i-cv-ja-eller-nej
- tillåten JSON-LD-skillnad 2026-11-15 och 2026-11-17: 2026-11-15: Faktagranskningen 2026-11-15 (ägarens uppdrag): felaktiga, obelagda och påhittade uppgifter rättade eller strukna, granskade i tre led. Underlag: docs/qa/faktagranskning-2026-11/bild-i-cv-ja-eller-nej.md. 2026-11-17: SEO-strategens plan, docs/plan-seo-cv-kluster-2026-11-17.md, spår A: BlogPostings wordCount och description följer de nya meningarna och den nya metadatan.
- FEL: rubrikträdet ändrat. Borta: ["h3# Helena Andersson"] Nya: []
- ok: ord i main 3049 → 3056 (+0.2 %)
- ok: nya interna länkar i innehållet: ["/redaktionen"]
- ok: ramen (header och footer, omritad enligt analysen): borta [], nya ["/redaktionen"]
- ok: BlogPosting wordCount 3078 → 3074 (alt-texten i första CustomImage)
- ok: JSON-LD ändrad i tillåten typ (2026-11-15 och 2026-11-17): BlogPosting
- FEL: första bilden: {"src":"/images/jobbcoach/Helena.webp","alt":"Helena Andersson - Senior Karriärcoach"} → {"src":"/images/artiklar/bild-i-cv-ja-eller-nej-v2.webp","alt":"Svaret nej på bild på CV i Sverige, med undantagen och skälen bredvid"}
- ok: artikelbilden syns med imageAlt: /images/artiklar/bild-i-cv-ja-eller-nej-v2.webp

### /artiklar/cv-och-personligt-brev-samma-mall
- FEL: rubrikträdet ändrat. Borta: ["h3# Helena Andersson"] Nya: []
- ok: ord i main 2774 → 2776 (+0.1 %)
- ok: nya interna länkar i innehållet: ["/redaktionen"]
- ok: ramen (header och footer, omritad enligt analysen): borta [], nya ["/redaktionen"]
- FEL: JSON-LD ändrad: 1 block borta, 1 nya
    före: {"@context":"https://schema.org","@type":"BlogPosting","articleSection":"Career Advice","author":{"@id":"https://www.jobbcoach.ai/authors/helena","@type":"Person","description":"Certifierad karriärcoach med mångårig erfarenhet från ledande rekryteringsföretag. Specialiserar sig på att vägleda kandid
    efter: {"@context":"https://schema.org","@type":"BlogPosting","articleSection":"Career Advice","author":{"@id":"https://www.jobbcoach.ai/#organization","@type":"Organization","name":"Jobbcoach.ai","url":"https://www.jobbcoach.ai/redaktionen"},"datePublished":"2026-11-22T00:00:00.000Z","description":"CV och
- ok: första bilden blir artikelbilden (2026-10-12, del B 4.4): {"src":"/images/jobbcoach/Helena.webp","alt":"Helena Andersson - Senior Karriärcoach"} → {"src":"/images/artiklar/cv-och-personligt-brev-samma-mall-v2.webp","alt":"CV och personligt brev i samma mall bredvid varandra, med samma huvud, typsnitt och accentfärg"}

### /artiklar/loneforhandling
- FEL: rubrikträdet ändrat. Borta: ["h3# Linda Eriksson"] Nya: []
- ok: ord i main 2414 → 2418 (+0.2 %)
- ok: nya interna länkar i innehållet: ["/redaktionen"]
- ok: ramen (header och footer, omritad enligt analysen): borta [], nya ["/redaktionen"]
- FEL: JSON-LD ändrad: 1 block borta, 1 nya
    före: {"@context":"https://schema.org","@type":"BlogPosting","articleSection":"Career Advice","author":{"@id":"https://www.jobbcoach.ai/authors/linda","@type":"Person","description":"Senior rekryteringskonsult med omfattande erfarenhet från executive search och talangförvärv. Inriktad på kompetensbaserad 
    efter: {"@context":"https://schema.org","@type":"BlogPosting","articleSection":"Career Advice","author":{"@id":"https://www.jobbcoach.ai/#organization","@type":"Organization","name":"Jobbcoach.ai","url":"https://www.jobbcoach.ai/redaktionen"},"datePublished":"2026-07-19T00:00:00.000Z","description":"Så för
- FEL: första bilden: {"src":"/images/jobbcoach/Linda.webp","alt":"Linda Eriksson - Chefsrekryterare & Employer Branding Expert"} → {"src":"/images/artiklar/loneforhandling-v2.webp","alt":"Löneförhandling där två och fyra procents ökning på 35 000 kronor jämförs per år"}
- ok: artikelbilden syns med imageAlt: /images/artiklar/loneforhandling-v2.webp

### /artiklar/styrkor-svagheter-intervju
- tillåten JSON-LD-skillnad 2026-11-08 och 2026-11-15: 2026-11-08: analys 2026-11-08, CTR och position: BlogPostings description, keywords, wordCount eller innehållsförteckning följer den nya metadatan och de nya avsnitten. 2026-11-15: Faktagranskningen 2026-11-15 (ägarens uppdrag): felaktiga, obelagda och påhittade uppgifter rättade eller strukna, granskade i tre led. Underlag: docs/qa/faktagranskning-2026-11/styrkor-svagheter-intervju.md.
- ok: ny rubrik (2026-11-15): "h2#vilka-ar-dina-styrkor-10-exempel-med-fardiga-svar "Vilka är dina styrkor?" 10 exempel med färdiga svar". Ny eller omskriven rubrik. Faktagranskningen 2026-11-15 (ägarens uppdrag): felaktiga, obelagda och påhittade uppgifter rättade eller strukna, granskade i tre led. Underlag: docs/qa/faktagranskning-2026-11/styrkor-svagheter-intervju.md.
- ok: ny rubrik (2026-11-15): "h3#kundfokus-och-servicekansla Kundfokus och servicekänsla". Ny eller omskriven rubrik. Faktagranskningen 2026-11-15 (ägarens uppdrag): felaktiga, obelagda och påhittade uppgifter rättade eller strukna, granskade i tre led. Underlag: docs/qa/faktagranskning-2026-11/styrkor-svagheter-intervju.md.
- ok: ny rubrik (2026-11-15): "h3#stresstalighet Stresstålighet". Ny eller omskriven rubrik. Faktagranskningen 2026-11-15 (ägarens uppdrag): felaktiga, obelagda och påhittade uppgifter rättade eller strukna, granskade i tre led. Underlag: docs/qa/faktagranskning-2026-11/styrkor-svagheter-intervju.md.
- ok: ny rubrik (2026-11-15): "h2#vilka-ar-dina-svagheter-10-exempel-med-fardiga-svar "Vilka är dina svagheter?" 10 exempel med färdiga svar". Ny eller omskriven rubrik. Faktagranskningen 2026-11-15 (ägarens uppdrag): felaktiga, obelagda och påhittade uppgifter rättade eller strukna, granskade i tre led. Underlag: docs/qa/faktagranskning-2026-11/styrkor-svagheter-intervju.md.
- ok: ny rubrik (2026-11-15): "h3#svart-att-be-om-hjalp Svårt att be om hjälp". Ny eller omskriven rubrik. Faktagranskningen 2026-11-15 (ägarens uppdrag): felaktiga, obelagda och påhittade uppgifter rättade eller strukna, granskade i tre led. Underlag: docs/qa/faktagranskning-2026-11/styrkor-svagheter-intervju.md.
- ok: ny rubrik (2026-11-15): "h3#skriver-for-langa-mejl Skriver för långa mejl". Ny eller omskriven rubrik. Faktagranskningen 2026-11-15 (ägarens uppdrag): felaktiga, obelagda och påhittade uppgifter rättade eller strukna, granskade i tre led. Underlag: docs/qa/faktagranskning-2026-11/styrkor-svagheter-intervju.md.
- FEL: rubrikträdet ändrat. Borta: ["h3# Helena Andersson"] Nya: []
- ok: ord i main 5287 → 5298 (+0.2 %)
- ok: nya interna länkar i innehållet: ["/redaktionen"]
- ok: ramen (header och footer, omritad enligt analysen): borta [], nya ["/redaktionen"]
- ok: JSON-LD ändrad i tillåten typ (2026-11-08 och 2026-11-15): BlogPosting
- FEL: första bilden: {"src":"/images/jobbcoach/Helena.webp","alt":"Helena Andersson - Senior Karriärcoach"} → {"src":"/images/artiklar/styrkor-svagheter-intervju-v2.webp","alt":"Svar om styrkor och svagheter på intervjun i tre delar, riktningen markerad"}
- ok: artikelbilden syns med imageAlt: /images/artiklar/styrkor-svagheter-intervju-v2.webp

### /artiklar/personlighet-farg
- FEL: rubrikträdet ändrat. Borta: ["h3# Helena Andersson"] Nya: []
- ok: ord i main 3390 → 3401 (+0.3 %)
- ok: nya interna länkar i innehållet: ["/redaktionen"]
- ok: ramen (header och footer, omritad enligt analysen): borta [], nya ["/redaktionen"]
- FEL: JSON-LD ändrad: 1 block borta, 1 nya
    före: {"@context":"https://schema.org","@type":"BlogPosting","articleSection":"Career Advice","author":{"@id":"https://www.jobbcoach.ai/authors/helena","@type":"Person","description":"Certifierad karriärcoach med mångårig erfarenhet från ledande rekryteringsföretag. Specialiserar sig på att vägleda kandid
    efter: {"@context":"https://schema.org","@type":"BlogPosting","articleSection":"Career Advice","author":{"@id":"https://www.jobbcoach.ai/#organization","@type":"Organization","name":"Jobbcoach.ai","url":"https://www.jobbcoach.ai/redaktionen"},"datePublished":"2026-12-15T00:00:00.000Z","description":"Vilken
- ok: första bilden blir artikelbilden (2026-10-12, del B 4.4): {"src":"/images/jobbcoach/Helena.webp","alt":"Helena Andersson - Senior Karriärcoach"} → {"src":"/images/artiklar/personlighet-farg-v2.webp","alt":"De fyra färgerna röd, gul, grön och blå med typnamn, ur ett personlighetstest"}

### /cv-exempel/underskoterska
- tillåten JSON-LD-skillnad 2026-10-12: Publikt v2 våg B3: datePublished är yrkets publiceringsdatum (publicerad.ts) och dateModified fast, i stället för byggdagen. Talstreck och pilar i exempeldatan ersatta med svenska skiljetecken (FAQ-svar, tipsens text och CV:ts text i articleBody). Frågor och rubriker oförändrade.
- ok: ord i main 3061 → 3061 (+0.0 %)
- ok: ramen (header och footer, omritad enligt analysen): borta [], nya ["/redaktionen"]
- ok: JSON-LD ändrad i tillåten typ (2026-10-12): Article

### /personligt-brev-exempel/underskoterska
- tillåten JSON-LD-skillnad 2026-10-12 och 2026-11-14: 2026-10-12: Publikt v2 våg B3: datePublished är yrkets publiceringsdatum (publicerad.ts) och dateModified fast, i stället för byggdagen. Talstreck och pilar i exempeldatan ersatta med svenska skiljetecken. Frågor och rubriker oförändrade. 2026-11-14: K4 till K6 (docs/qa/seo-tester-omgang2/seo-forslag-k4-k6.md): yrkessidornas BreadcrumbList följer den synliga smulan via /exempel.
- ok: ord i main 1547 → 1547 (+0.0 %)
- ok: ramen (header och footer, omritad enligt analysen): borta [], nya ["/redaktionen"]
- ok: JSON-LD ändrad i tillåten typ (2026-10-12 och 2026-11-14): Article

### /for-rekryterare/insikter/ai-forordningen-rekrytering
- tillåten JSON-LD-skillnad 2026-11-15: Faktagranskningen 2026-11-15 (ägarens uppdrag): felaktiga, obelagda och påhittade uppgifter rättade eller strukna, granskade i tre led. Underlag: docs/qa/faktagranskning-2026-11/rekryterare-ai-forordningen-rekrytering.md.
- ok: ord i main 1057 → 1057 (+0.0 %)
- ok: ramen (header och footer, omritad enligt analysen): borta [], nya ["/redaktionen"]
- ok: JSON-LD ändrad i tillåten typ (2026-11-15): Article

### /kontakt
- ok: ord i main 67 → 67 (+0.0 %)
- ok: ramen (header och footer, omritad enligt analysen): borta [], nya ["/redaktionen"]
