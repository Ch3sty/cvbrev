# SEO-diff

Före: docs/qa/seo-diff/omtag-v3-fore.json  
Efter: docs/qa/seo-diff/omtag-v3-efter.json  
Sidor: 48  
Fel: 39

### /artiklar/logiska-tester
- tillåten JSON-LD-skillnad 2026-11-08 och 2026-11-09 och 2026-11-10 och 2026-11-15 och 2026-11-19: 2026-11-08: analys 2026-11-08, CTR och position: BlogPostings description, keywords, wordCount eller innehållsförteckning följer den nya metadatan och de nya avsnitten. 2026-11-09: riktiga figurer i stället för tecken: BlogPostings wordCount följer den nya texten. 2026-11-15: Faktagranskningen 2026-11-15 (ägarens uppdrag): felaktiga, obelagda och påhittade uppgifter rättade eller strukna, granskade i tre led. Underlag: docs/qa/faktagranskning-2026-11/logiska-tester.md. 2026-11-10: SEO-plan nya tester (U3, U5): länken med ankartexten deduktivt test i avsnittet om testtyperna. BlogPostings wordCount följer texten. 2026-11-19: Textdäcket 2026-11-19 (T4, T5, T10): brödtext ändrad, BlogPostings wordCount följer.
- tillåtet tillagt JSON-LD-fält BlogPosting.citation 2026-12-21: Ägarens godkända undantag 2026-12-21: granskningskällorna i frontmatter granskning.kallor (granskningsrutan, commit 567fc578) läggs i BlogPosting som citation, en lista med schema.org CreativeWork (name, url, publisher som Organization). citation är en egenskap på CreativeWork och ärvs av BlogPosting (schema.org/citation, värde CreativeWork eller Text). Bara fältet citation får tillkomma; resten av BlogPosting och alla andra block ska vara oförändrade.
- FEL: title: "Logiska tester vid rekrytering: logiktest och gratis övning" → "Logiktest: öva gratis på logiska tester vid rekrytering" (META_BYTT finns för sidan, 2026-11-08, men ingen rad har den här texten som efter)
- FEL: description: "Så fungerar logiska tester vid rekrytering: testtyperna, Matrigma, Aon och Alva, exempel på logiska frågor med facit och var du övar gratis inför logiktestet." → "Logiktest vid rekrytering: gör fem uppgifter gratis utan konto, se testtyperna och leverantörerna, skillnaden mot IQ-test och hur du tränar logiskt tänkande." (META_BYTT finns för sidan, 2026-11-08, men ingen rad har den här texten som efter)
- FEL: h1: ["Logiska tester vid rekrytering: så fungerar de och så övar du gratis"] → ["Logiktest: så fungerar logiska tester vid rekrytering, och så övar du gratis"]
- FEL: rubrikträdet ändrat. Borta: ["h2# Snabbsvar: vad är logiska tester?","h2#vad-ar-ett-logiskt-test Vad är ett logiskt test?","h2#darfor-anvander-arbetsgivare-logiska-tester Därför använder arbetsgivare logiska tester","h2#typerna-av-logiska-tester Typerna av logiska tester","h2#testleverantorerna-du-moter-i-sverige Testleverantörerna du möter i Sverige","h2#sa-tolkas-ditt-resultat Så tolkas ditt resultat","h2#kan-man-ova-sig-till-ett-battre-resultat Kan man öva sig till ett bättre resultat?","h2#sa-forbereder-du-dig-infor-ett-logiskt-test Så förbereder du dig inför ett logiskt test","h2#ova-gratis-hos-oss Öva gratis hos oss","h2#ovningsguider-per-testtyp Övningsguider per testtyp"] Nya: ["h2#gratis-logiktest-har-kan-du-ova Gör ett logiktest gratis: fem uppgifter utan konto","h2#sa-gick-det-pa-provet Så gick det på provet: fördelningen av rätt svar","h2#typerna-av-logiska-tester Typerna av logiska tester och vem som använder dem","h2#logiktest-begavningstest-och-intelligenstest-ar-det-samma-sak Logiktest, begåvningstest och IQ-test: vad skiljer dem?","h2#logiskt-tankande Logiskt tänkande: vad testet mäter och om det går att träna","h3#vad-forskningen-sager-om-ovning Vad forskningen säger om övning","h2#logiktest-vid-rekrytering Logiktest vid rekrytering: när det kommer och hur det går till","h3#testet-pa-plats-och-omtest Testet på plats och omtest","h3#fragor-du-kan-stalla-om-resultatet Frågor du kan ställa om resultatet","h2#infor-provet Inför logiktestet: veckan före och testdagen","h3#veckan-fore Veckan före","h3#pa-testdagen På testdagen","h3#om-du-har-dyslexi-eller-svenska-som-andrasprak Om du har dyslexi eller svenska som andraspråk","h2#vanliga-fragor Vanliga frågor"]
- FEL: FAQ-frågor borta: ["Vad mäter ett logiskt test egentligen?","Kan man öva inför ett logiskt test och blir man bättre?","Vad är skillnaden mellan induktiva och deduktiva logiktest?","Vilket logiskt test är vanligast i Sverige?","Hur tolkas resultatet på ett logiskt test?","Är logiska tester rättvisa?","ld: Vad mäter ett logiskt test egentligen?","ld: Kan man öva inför ett logiskt test och blir man bättre?","ld: Vad är skillnaden mellan induktiva och deduktiva logiktest?","ld: Vilket logiskt test är vanligast i Sverige?","ld: Hur tolkas resultatet på ett logiskt test?","ld: Är logiska tester rättvisa?"]
- ok: nya FAQ-frågor: ["Visa lösning","Hur många rätt behöver man på ett logiktest?","Är ett problemlösningstest samma sak som ett logiktest?","Går det att fuska på ett logiktest?","Vad händer om jag inte hinner alla uppgifter?","ld: Hur många rätt behöver man på ett logiktest?","ld: Är ett problemlösningstest samma sak som ett logiktest?","ld: Går det att fuska på ett logiktest?","ld: Vad händer om jag inte hinner alla uppgifter?"]
- FEL: ord i main 4587 → 2977 (-35.1 %)
- FEL: interna länkar borta ur innehållet: ["#darfor-anvander-arbetsgivare-logiska-tester","#en-uppgift-till-verbal-logik-med-tre-pastaenden","#exempel-pa-logiska-fragor-med-facit","#kan-man-ova-sig-till-ett-battre-resultat","#logiktest-vid-rekrytering-nar-kommer-det-och-hur-gar-det-till","#ova-gratis-hos-oss","#ovningsguider-per-testtyp","#sa-forbereder-du-dig-infor-ett-logiskt-test","#sa-tolkas-ditt-resultat","#testleverantorerna-du-moter-i-sverige","#vad-ar-ett-logiskt-test","/artiklar/arbetspsykologiska-tester","/artiklar/assessio-test","/artiklar/logiktest-arbetsintervju","/artiklar/map-test-personlighetstest","/artiklar/personlighetstest-jobb-guide","/artiklar?tag=begåvningstest jobb","/artiklar?tag=logiktest rekrytering","/artiklar?tag=matrigma","/verktyg/personlighetstest","/verktyg/rekryteringstester/prova"]
- ok: nya interna länkar i innehållet: ["#infor-provet","#logiktest-vid-rekrytering","#logiskt-tankande","#provet","#vanliga-fragor","/artiklar/cubiks-logiks-test","/artiklar/logiskt-test-figurer","/artiklar/ordforstaelse-test","/artiklar/shl-test","/artiklar/stanine-testresultat","/artiklar?tag=logiktest gratis","/artiklar?tag=logiktest övning","/artiklar?tag=logiskt tänkande","/artiklar?tag=problemlösningstest"]
- FEL: JSON-LD: BlogPosting.citation fanns redan före, undantaget 2026-12-21 gäller bara tillägg
- ok: JSON-LD ändrad i tillåten typ (2026-11-08 och 2026-11-09 och 2026-11-10 och 2026-11-15 och 2026-11-19): BlogPosting, FAQPage
- FEL: JSON-LD borta: {"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","item":"https://www.jobbcoach.ai","name":"Hem","position":1},{"@type":"ListItem","item":"https://www.jobbcoach.ai/artiklar","name":"Artiklar","position":2},{"@type":"ListItem","item":"https://www.jobbcoa
- FEL: nya JSON-LD-block: {"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","item":"https://www.jobbcoach.ai","name":"Hem","position":1},{"@type":"ListItem","item":"https://www.jobbcoach.ai/artiklar","name":"Artiklar","position":2},{"@type":"ListItem","item":"https://www.jobbcoa
- ok: artikelbilden syns med imageAlt: /images/artiklar/logiska-tester-v2.webp

### /artiklar/styrkor-svagheter-intervju
- tillåten JSON-LD-skillnad 2026-11-08 och 2026-11-15: 2026-11-08: analys 2026-11-08, CTR och position: BlogPostings description, keywords, wordCount eller innehållsförteckning följer den nya metadatan och de nya avsnitten. 2026-11-15: Faktagranskningen 2026-11-15 (ägarens uppdrag): felaktiga, obelagda och påhittade uppgifter rättade eller strukna, granskade i tre led. Underlag: docs/qa/faktagranskning-2026-11/styrkor-svagheter-intervju.md.
- ok: ny rubrik (2026-11-15): "h2#vilka-ar-dina-styrkor-10-exempel-med-fardiga-svar "Vilka är dina styrkor?" 10 exempel med färdiga svar". Ny eller omskriven rubrik. Faktagranskningen 2026-11-15 (ägarens uppdrag): felaktiga, obelagda och påhittade uppgifter rättade eller strukna, granskade i tre led. Underlag: docs/qa/faktagranskning-2026-11/styrkor-svagheter-intervju.md.
- ok: ny rubrik (2026-11-15): "h3#kundfokus-och-servicekansla Kundfokus och servicekänsla". Ny eller omskriven rubrik. Faktagranskningen 2026-11-15 (ägarens uppdrag): felaktiga, obelagda och påhittade uppgifter rättade eller strukna, granskade i tre led. Underlag: docs/qa/faktagranskning-2026-11/styrkor-svagheter-intervju.md.
- ok: ny rubrik (2026-11-15): "h3#stresstalighet Stresstålighet". Ny eller omskriven rubrik. Faktagranskningen 2026-11-15 (ägarens uppdrag): felaktiga, obelagda och påhittade uppgifter rättade eller strukna, granskade i tre led. Underlag: docs/qa/faktagranskning-2026-11/styrkor-svagheter-intervju.md.
- ok: ny rubrik (2026-11-15): "h2#vilka-ar-dina-svagheter-10-exempel-med-fardiga-svar "Vilka är dina svagheter?" 10 exempel med färdiga svar". Ny eller omskriven rubrik. Faktagranskningen 2026-11-15 (ägarens uppdrag): felaktiga, obelagda och påhittade uppgifter rättade eller strukna, granskade i tre led. Underlag: docs/qa/faktagranskning-2026-11/styrkor-svagheter-intervju.md.
- ok: ny rubrik (2026-11-15): "h3#svart-att-be-om-hjalp Svårt att be om hjälp". Ny eller omskriven rubrik. Faktagranskningen 2026-11-15 (ägarens uppdrag): felaktiga, obelagda och påhittade uppgifter rättade eller strukna, granskade i tre led. Underlag: docs/qa/faktagranskning-2026-11/styrkor-svagheter-intervju.md.
- ok: ny rubrik (2026-11-15): "h3#skriver-for-langa-mejl Skriver för långa mejl". Ny eller omskriven rubrik. Faktagranskningen 2026-11-15 (ägarens uppdrag): felaktiga, obelagda och påhittade uppgifter rättade eller strukna, granskade i tre led. Underlag: docs/qa/faktagranskning-2026-11/styrkor-svagheter-intervju.md.
- ok: ord i main 5298 → 5298 (+0.0 %)
- ok: JSON-LD ändrad i tillåten typ (2026-11-08 och 2026-11-15): BlogPosting
- ok: artikelbilden syns med imageAlt: /images/artiklar/styrkor-svagheter-intervju-v2.webp

### /artiklar/kompetensbaserad-intervju-star-metoden
- tillåten JSON-LD-skillnad 2026-11-08 och 2026-11-15: 2026-11-08: analys 2026-11-08, CTR och position: BlogPostings description, keywords, wordCount eller innehållsförteckning följer den nya metadatan och de nya avsnitten. 2026-11-15: Faktagranskningen 2026-11-15 (ägarens uppdrag): felaktiga, obelagda och påhittade uppgifter rättade eller strukna, granskade i tre led. Underlag: docs/qa/faktagranskning-2026-11/kompetensbaserad-intervju-star-metoden.md.
- ok: ord i main 2312 → 2312 (+0.0 %)
- ok: JSON-LD ändrad i tillåten typ (2026-11-08 och 2026-11-15): BlogPosting
- ok: artikelbilden syns med imageAlt: /images/artiklar/kompetensbaserad-intervju-star-metoden-v2.webp

### /artiklar/motivationsbrev-exempel
- tillåten JSON-LD-skillnad 2026-11-15: Faktagranskningen 2026-11-15 (ägarens uppdrag): felaktiga, obelagda och påhittade uppgifter rättade eller strukna, granskade i tre led. Underlag: docs/qa/faktagranskning-2026-11/motivationsbrev-exempel.md.
- ok: ord i main 2383 → 2383 (+0.0 %)
- ok: JSON-LD ändrad i tillåten typ (2026-11-15): BlogPosting
- ok: artikelbilden syns med imageAlt: /images/artiklar/motivationsbrev-exempel-v2.webp

### /artiklar/kompetensbaserade-intervjufragor
- tillåten JSON-LD-skillnad 2026-11-15: Faktagranskningen 2026-11-15 (ägarens uppdrag): felaktiga, obelagda och påhittade uppgifter rättade eller strukna, granskade i tre led. Underlag: docs/qa/faktagranskning-2026-11/kompetensbaserade-intervjufragor.md.
- ok: ord i main 2858 → 2858 (+0.0 %)
- ok: JSON-LD ändrad i tillåten typ (2026-11-15): BlogPosting
- ok: artikelbilden syns med imageAlt: /images/artiklar/kompetensbaserade-intervjufragor-v2.webp

### /artiklar/angest-infor-nytt-jobb
- tillåten JSON-LD-skillnad 2026-11-15: Faktagranskningen 2026-11-15 (ägarens uppdrag): felaktiga, obelagda och påhittade uppgifter rättade eller strukna, granskade i tre led. Underlag: docs/qa/faktagranskning-2026-11/angest-infor-nytt-jobb.md.
- ok: ord i main 2663 → 2663 (+0.0 %)
- ok: JSON-LD ändrad i tillåten typ (2026-11-15): BlogPosting
- ok: artikelbilden syns med imageAlt: /images/artiklar/angest-infor-nytt-jobb-v2.webp

### /artiklar/hur-ofta-byta-jobb
- tillåten JSON-LD-skillnad 2026-11-15: Faktagranskningen 2026-11-15 (ägarens uppdrag): felaktiga, obelagda och påhittade uppgifter rättade eller strukna, granskade i tre led. Underlag: docs/qa/faktagranskning-2026-11/hur-ofta-byta-jobb.md.
- ok: ord i main 1885 → 1885 (+0.0 %)
- ok: JSON-LD ändrad i tillåten typ (2026-11-15): BlogPosting
- ok: artikelbilden syns med imageAlt: /images/artiklar/hur-ofta-byta-jobb-v2.webp

### /artiklar/ljuga-i-cv
- tillåten JSON-LD-skillnad 2026-11-08 och 2026-11-15 och 2026-11-17: 2026-11-08: analys 2026-11-08, CTR och position: BlogPostings description, keywords, wordCount eller innehållsförteckning följer den nya metadatan och de nya avsnitten. 2026-11-15: Faktagranskningen 2026-11-15 (ägarens uppdrag): felaktiga, obelagda och påhittade uppgifter rättade eller strukna, granskade i tre led. Underlag: docs/qa/faktagranskning-2026-11/ljuga-i-cv.md. 2026-11-17: SEO-strategens plan, docs/plan-seo-cv-kluster-2026-11-17.md, spår A: BlogPostings wordCount och description följer de nya meningarna och den nya metadatan.
- ok: ord i main 2029 → 2029 (+0.0 %)
- ok: JSON-LD ändrad i tillåten typ (2026-11-08 och 2026-11-15 och 2026-11-17): BlogPosting
- ok: artikelbilden syns med imageAlt: /images/artiklar/ljuga-i-cv-v2.webp

### /artiklar/personligt-brev-butik
- tillåten JSON-LD-skillnad 2026-11-15: Faktagranskningen 2026-11-15 (ägarens uppdrag): felaktiga, obelagda och påhittade uppgifter rättade eller strukna, granskade i tre led. Underlag: docs/qa/faktagranskning-2026-11/personligt-brev-butik.md.
- ok: ord i main 2202 → 2202 (+0.0 %)
- ok: JSON-LD ändrad i tillåten typ (2026-11-15): BlogPosting
- ok: artikelbilden syns med imageAlt: /images/artiklar/personligt-brev-butik-v2.webp

### /artiklar/rotation-test-guide
- tillåten JSON-LD-skillnad 2026-11-08 och 2026-11-09 och 2026-11-10 och 2026-11-10 och 2026-11-15 och 2026-11-19 och 2026-11-22: 2026-11-08: analys 2026-11-08, CTR och position: BlogPostings description, keywords, wordCount eller innehållsförteckning följer den nya metadatan och de nya avsnitten. 2026-11-09: felaktigt löfte om rotationstest: FAQ-svaret om var man kan öva gratis lovade ett rotationstest i verktyget. Svaret pekar nu på matrislogiken och provet utan konto. Frågan är densamma. BlogPosting följer den nya texten och uppgiften med vridning mot spegling. 2026-11-15: Faktagranskningen 2026-11-15 (ägarens uppdrag): felaktiga, obelagda och påhittade uppgifter rättade eller strukna, granskade i tre led. Underlag: docs/qa/faktagranskning-2026-11/rotation-test-guide.md. 2026-11-10: SEO-plan nya tester (U1): spatial förmåga finns som test. FAQ-svaret om var man övar gratis säger att testet finns, med nivåer. Frågan är densamma. BlogPosting följer ny description, taggar och de två nya avsnitten. 2026-11-22: BlogPosting följer ny headline, description, wordCount och nya avsnitt; BreadcrumbList följer ny title; FAQPage får ett nytt svar på fråga 5 (provet utan konto, ett grundnivåtest om dagen i valfri testtyp) och en ny sjunde fråga. Frågorna 1 till 6 oförändrade. 2026-11-19: Textdäcket 2026-11-19 (T4, T5, T7): FAQ-svar om gratisnivån ändrat i frontmatter och FAQItem, brödtext och wordCount följer. 2026-11-10: pappersvikning i I-provets riktning: avsnittet om pappersvikning beskriver båda riktningarna och har en andra löst uppgift där arket viks ihop. BlogPosting följer texten.
- FEL: h1: ["Spatial förmåga: vad det är, hur rotationstest mäter den och hur du tränar upp den"] → ["Spatial förmåga: vad det är, exempel och gratis test"]
- FEL: rubrikträdet ändrat. Borta: ["h2#vad-rotationstest-mater Vad rotationstest mäter","h2#sa-fungerar-uppgifterna Så fungerar uppgifterna","h2#vanliga-uppgiftstyper-du-kan-mota Vanliga uppgiftstyper du kan möta","h2#den-vanligaste-fallan-rotation-mot-spegling Den vanligaste fällan: rotation mot spegling","h2#2d-mot-3d-tva-svarighetsnivaer 2D mot 3D: två svårighetsnivåer","h2#tekniken-som-loser-uppgifterna-snabbt Tekniken som löser uppgifterna snabbt","h2#sa-tranar-du Så tränar du","h2#vanliga-misstag Vanliga misstag","h2#vilka-yrken-kraver-spatial-formaga Vilka yrken kräver spatial förmåga?","h2#testet-ar-en-del-av-helheten Testet är en del av helheten"] Nya: ["h2#vad-innebar-hog-spatial-formaga Vad betyder hög spatial förmåga?","h2#prova-fem-spatiala-uppgifter Prova fem spatiala uppgifter","h2#vanliga-uppgiftstyper-du-kan-mota Uppgiftstyperna: rotation, spegling, vikning, tärningar och kuber","h3#tarningen Tärningen","h3#vridningen Vridningen","h2#den-vanligaste-fallan-rotation-mot-spegling Fällan: rotation mot spegling","h2#sa-tranar-du Så tränar du spatialt tänkande","h2#vilka-yrken-kraver-spatial-formaga Yrken som kräver spatial förmåga","h3#trana-spatial-formaga-varje-dag Träna spatial förmåga varje dag","h3#kallor Källor"]
- FEL: FAQ-frågor borta: ["Vad är ett rotationstest?","Vad mäter spatial förmåga och varför testas den?","Kan man träna upp sin spatiala förmåga?","Hur skiljer jag en roterad figur från en spegelvänd?","Var kan jag öva på rotationstest gratis?","Är rumsuppfattning och spatial förmåga samma sak?","Vad innebär det att ha hög spatial förmåga?","ld: Vad är ett rotationstest?","ld: Vad mäter spatial förmåga och varför testas den?","ld: Kan man träna upp sin spatiala förmåga?","ld: Hur skiljer jag en roterad figur från en spegelvänd?","ld: Var kan jag öva på rotationstest gratis?","ld: Är rumsuppfattning och spatial förmåga samma sak?","ld: Vad innebär det att ha hög spatial förmåga?"]
- ok: nya FAQ-frågor: ["Kan man träna upp spatial förmåga?","Vad är skillnaden mellan spatial och visuospatial förmåga?","Är ett rotationstest samma sak som ett IQ-test?","ld: Kan man träna upp spatial förmåga?","ld: Vad är skillnaden mellan spatial och visuospatial förmåga?","ld: Är ett rotationstest samma sak som ett IQ-test?"]
- FEL: ord i main 6302 → 2673 (-57.6 %)
- FEL: interna länkar borta ur innehållet: ["#2d-mot-3d-tva-svarighetsnivaer","#kroppar-av-kuber-vyn-fran-pilen-och-snittet","#pappersvikning-med-hal-och-klipp","#sa-fungerar-uppgifterna","#spegling-i-tva-linjer","#tarningar-samma-tarning-eller-inte","#tekniken-som-loser-uppgifterna-snabbt","#testet-ar-en-del-av-helheten","#vad-ar-spatial-formaga","#vad-rotationstest-mater","#vanliga-misstag","/artiklar/arbetsintervju-guide","/artiklar/logiska-tester","/artiklar/matrislogik-test-guide","/artiklar/numeriskt-test-guide","/artiklar/verbalt-test-guide","/artiklar?tag=figurtest rekrytering","/artiklar?tag=rymduppfattning test","/artiklar?tag=spatialt test","/verktyg/rekryteringstester/prova","/verktyg/rekryteringstester/prova?typ=spatial"]
- ok: nya interna länkar i innehållet: ["#prova-fem-spatiala-uppgifter","#provet","/artiklar?tag=spatialt tänkande"]
- ok: JSON-LD ändrad i tillåten typ (2026-11-08 och 2026-11-09 och 2026-11-10 och 2026-11-10 och 2026-11-15 och 2026-11-19 och 2026-11-22): BlogPosting, BreadcrumbList, FAQPage
- ok: artikelbilden syns med imageAlt: /images/artiklar/rotation-test-guide-v2.webp

### /artiklar/arbetsgivarintyg-tjanstgoringsbetyg
- tillåten JSON-LD-skillnad 2026-11-15 och 2026-11-22: 2026-11-15: Faktagranskningen 2026-11-15 (ägarens uppdrag): felaktiga, obelagda och påhittade uppgifter rättade eller strukna, granskade i tre led. Underlag: docs/qa/faktagranskning-2026-11/arbetsgivarintyg-tjanstgoringsbetyg.md. 2026-11-22: En mening med länk till /artiklar/aktivitetsrapport-arbetsformedlingen i steg 1 under Så begär du ditt arbetsgivarintyg. BlogPostings wordCount och dateModified följer (updated 2026-11-22).
- ok: ord i main 2126 → 2126 (+0.0 %)
- ok: JSON-LD ändrad i tillåten typ (2026-11-15 och 2026-11-22): BlogPosting
- ok: artikelbilden syns med imageAlt: /images/artiklar/arbetsgivarintyg-tjanstgoringsbetyg-v2.webp

### /artiklar/numeriskt-test-guide
- tillåten JSON-LD-skillnad 2026-11-08 och 2026-11-14 och 2026-11-15: 2026-11-08: Fanns redan mot baslinjen före omgången (produktfilmen 2026-10-13, wordCount). Inget ändrat i omgången. 2026-11-15: Faktagranskningen 2026-11-15 (ägarens uppdrag): felaktiga, obelagda och påhittade uppgifter rättade eller strukna, granskade i tre led. Underlag: docs/qa/faktagranskning-2026-11/numeriskt-test-guide.md. 2026-11-14: H8 (U17): ny description. BlogPosting bär description.
- FEL: description: "Numeriskt test vid rekrytering: prova fem uppgifter direkt på sidan, se ett exempel uträknat steg för steg och lär dig räknetricken för tidspressen." → "Numeriskt test vid rekrytering: gör fem uppgifter gratis utan konto, se de vanligaste uppgiftstyperna lösta steg för steg och var fällorna sitter." (META_BYTT finns för sidan, 2026-11-14, men ingen rad har den här texten som efter)
- FEL: h1: ["Numeriskt test vid rekrytering: så tolkar du tabeller under tidspress"] → ["Numeriskt test: så tolkar du tabeller och diagram under tidspress"]
- FEL: rubrikträdet ändrat. Borta: ["h2# Snabbsvar: hur klarar man ett numeriskt test?","h2#vad-numeriska-tester-faktiskt-mater Vad numeriska tester faktiskt mäter","h2#de-vanligaste-uppgiftstyperna De vanligaste uppgiftstyperna","h2#var-fallorna-sitter Var fällorna sitter","h2#ett-exempel-utraknat-steg-for-steg Ett exempel, uträknat steg för steg","h2#strategin-for-att-klara-tidspressen Strategin för att klara tidspressen","h2#mental-matte-som-sparar-sekunder Mental matte som sparar sekunder","h2#sa-tranar-du Så tränar du","h2#vanliga-misstag Vanliga misstag","h2#vem-moter-numeriska-test-och-i-vilka-roller Vem möter numeriska test, och i vilka roller?","h2#testet-ar-en-del-av-helheten Testet är en del av helheten"] Nya: ["h2#vad-numeriska-tester-faktiskt-mater Fem numeriska uppgifter, gratis och utan konto","h2#de-vanligaste-uppgiftstyperna De fem räkneoperationerna som återkommer","h3#procentuell-forandring Procentuell förändring","h3#andel-av-helhet Andel av helhet","h3#flera-steg Flera steg","h2#var-fallorna-sitter Var fällorna sitter: rad, enhet och alternativ","h2#numeriska-test-hos-leverantorerna Numeriska test hos leverantörerna","h3#rakna-med-klocka-varje-dag Räkna med klocka, varje dag","h3#kallor Källor"]
- FEL: FAQ-frågor borta: ["Vad är ett numeriskt test?","Hur förbereder man sig för ett numeriskt test?","Hur bedöms testet?","ld: Vad är ett numeriskt test?","ld: Hur förbereder man sig för ett numeriskt test?","ld: Hur bedöms testet?"]
- ok: nya FAQ-frågor: ["Visa lösning","Vilka jobb har numeriska test?","ld: Vilka jobb har numeriska test?"]
- FEL: ord i main 2941 → 1858 (-36.8 %)
- FEL: interna länkar borta ur innehållet: ["#ett-exempel-utraknat-steg-for-steg","#mental-matte-som-sparar-sekunder","#sa-tranar-du","#strategin-for-att-klara-tidspressen","#testet-ar-en-del-av-helheten","#vanliga-misstag","#vem-moter-numeriska-test-och-i-vilka-roller","/artiklar/arbetsintervju-guide","/artiklar/logiska-tester","/artiklar/personlighetstest-jobb-guide","/artiklar?tag=numerical reasoning svenska","/artiklar?tag=numeriska tester gratis","/artiklar?tag=siffertest rekrytering","/verktyg/rekryteringstester/prova","/verktyg/rekryteringstester/prova?typ=numerisk"]
- ok: nya interna länkar i innehållet: ["#numeriska-test-hos-leverantorerna","#provet","/artiklar/aon-cut-e-test","/artiklar/shl-test","/artiklar?tag=numerical test","/artiklar?tag=numeriska tester öva","/artiklar?tag=numeriskt test gratis"]
- ok: JSON-LD ändrad i tillåten typ (2026-11-08 och 2026-11-14 och 2026-11-15): BlogPosting, FAQPage
- FEL: JSON-LD borta: {"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","item":"https://www.jobbcoach.ai","name":"Hem","position":1},{"@type":"ListItem","item":"https://www.jobbcoach.ai/artiklar","name":"Artiklar","position":2},{"@type":"ListItem","item":"https://www.jobbcoa
- FEL: nya JSON-LD-block: {"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","item":"https://www.jobbcoach.ai","name":"Hem","position":1},{"@type":"ListItem","item":"https://www.jobbcoach.ai/artiklar","name":"Artiklar","position":2},{"@type":"ListItem","item":"https://www.jobbcoa
- ok: artikelbilden syns med imageAlt: /images/artiklar/numeriskt-test-guide-v2.webp

### /artiklar/personlighetstest-jobb-guide
- tillåten JSON-LD-skillnad 2026-11-08 och 2026-11-14 och 2026-11-15: 2026-11-08: analys 2026-11-08, CTR och position: BlogPostings description, keywords, wordCount eller innehållsförteckning följer den nya metadatan och de nya avsnitten. 2026-11-15: Faktagranskningen 2026-11-15 (ägarens uppdrag): felaktiga, obelagda och påhittade uppgifter rättade eller strukna, granskade i tre led. Underlag: docs/qa/faktagranskning-2026-11/personlighetstest-jobb-guide.md. 2026-11-14: A7 (U12): nytt avsnitt Hur ska man svara på ett personlighetstest? med Assessios och Alvas egna råd, ny FAQ Kan man misslyckas på ett personlighetstest?. Titel, description och övriga frågor oförändrade.
- FEL: title: "Personlighetstest vid rekrytering: 10 exempel och Big Five" → "Personlighetstest vid rekrytering: exempel och hur du svarar"
- FEL: description: "Personlighetstest vid rekrytering mäter passning, inte rätt eller fel. Se tio exempelpåståenden, hur de tolkas i Big Five och varför ärliga svar lönar sig." → "Personlighetstest vid rekrytering mäter passning, inte rätt eller fel. Se exempel på påståenden, testen svenska arbetsgivare använder och hur du svarar."
- ok: ny rubrik (2026-11-14): "h2#hur-ska-man-svara-pa-ett-personlighetstest Hur ska man svara på ett personlighetstest?". A7 (U12): nytt H2 med leverantörernas råd. Befintliga rubriker orörda.
- ok: ny rubrik (2026-12-15): "h2#fargtester-och-disc-i-rekrytering Färgtester och DISC i rekrytering". T3: nytt H2 efter Big Five mot typtester, med länken personlighet och färg.
- FEL: rubrikträdet ändrat. Borta: ["h2# Snabbsvar: hur funkar ett personlighetstest vid jobbansökan?","h2#vad-ett-personlighetstest-mater Vad ett personlighetstest mäter","h2#vad-de-fem-dimensionerna-betyder-for-olika-roller Vad de fem dimensionerna betyder för olika roller","h2#exempel-pa-fragor-i-ett-personlighetstest-vid-rekrytering Exempel på frågor i ett personlighetstest vid rekrytering","h3#sa-tolkas-svaren Så tolkas svaren","h2#vanliga-personlighetstest-i-svensk-rekrytering Vanliga personlighetstest i svensk rekrytering","h2#big-five-mot-typtester-en-viktig-skillnad Big Five mot typtester: en viktig skillnad","h2#varfor-du-ska-svara-arligt Varför du ska svara ärligt","h2#hur-mycket-sager-ett-personlighetstest-egentligen Hur mycket säger ett personlighetstest egentligen?","h2#sa-forbereder-du-dig-pa-ratt-satt Så förbereder du dig på rätt sätt","h2#vanliga-missuppfattningar Vanliga missuppfattningar","h2#testet-ar-en-pusselbit Testet är en pusselbit"] Nya: ["h2#vanliga-personlighetstest-i-svensk-rekrytering Personlighetstesten svenska arbetsgivare använder","h2#exempel-pa-fragor-i-ett-personlighetstest-vid-rekrytering Exempel på påståenden och hur de tolkas","h2#vanliga-fragor Vanliga frågor","h3#se-vad-din-profil-vacker-for-fragor Se vad din profil väcker för frågor","h3#kallor Källor"]
- FEL: FAQ-frågor borta: ["Vad mäter ett personlighetstest vid rekrytering?","Hur ser frågorna ut i ett personlighetstest?","Kan man fuska på ett personlighetstest?","Vad är skillnaden mellan Big Five och DISC eller MBTI?","Hur förbereder man sig för ett personlighetstest?","Är personlighetstest rättvist?","Används färgtester som DISC vid rekrytering?","Vad är skillnaden mellan Hogan, Thomas och MAP?","ld: Vad mäter ett personlighetstest vid rekrytering?","ld: Hur ser frågorna ut i ett personlighetstest?","ld: Kan man fuska på ett personlighetstest?","ld: Vad är skillnaden mellan Big Five och DISC eller MBTI?","ld: Hur förbereder man sig för ett personlighetstest?","ld: Är personlighetstest rättvist?","ld: Används färgtester som DISC vid rekrytering?","ld: Vad är skillnaden mellan Hogan, Thomas och MAP?"]
- ok: nya FAQ-frågor: ["Hur lång tid tar ett personlighetstest vid rekrytering?","Får jag se mitt resultat?","ld: Hur lång tid tar ett personlighetstest vid rekrytering?","ld: Får jag se mitt resultat?"]
- FEL: ord i main 4450 → 1948 (-56.2 %)
- ok: länk ur Läs vidare (2026-11-08): /artiklar/alva-labs-logiktest. Läs vidare-korten är automatiska; de fyra nya testartiklarna tränger undan äldre kort. Länken i brödtexten är orörd.
- FEL: interna länkar borta ur innehållet: ["#big-five-mot-typtester-en-viktig-skillnad","#hur-mycket-sager-ett-personlighetstest-egentligen","#sa-forbereder-du-dig-pa-ratt-satt","#testet-ar-en-pusselbit","#vad-de-fem-dimensionerna-betyder-for-olika-roller","#vad-ett-personlighetstest-mater","#vanliga-missuppfattningar","#varfor-du-ska-svara-arligt","/artiklar/aon-personlighetstest","/artiklar/arbetsintervju-guide","/artiklar/arbetspsykologiska-tester","/artiklar/assessio-test","/artiklar/logiska-tester","/artiklar/nervos-infor-intervju-tips","/artiklar/rod-personlighet","/artiklar?tag=big five test","/artiklar?tag=femfaktormodellen","/artiklar?tag=personlighetstest gratis","/verktyg/rekryteringstester/prova"]
- ok: nya interna länkar i innehållet: ["#vanliga-fragor","/artiklar/aon-cut-e-test#adept-15","/artiklar/bla-personlighet","/artiklar/shl-test"]
- ok: JSON-LD ändrad i tillåten typ (2026-11-08 och 2026-11-14 och 2026-11-15): BlogPosting, FAQPage
- ok: artikelbilden syns med imageAlt: /images/artiklar/personlighetstest-jobb-guide-v2.webp

### /artiklar/personligt-brev-kompetenser-egenskaper
- tillåten JSON-LD-skillnad 2026-11-15 och 2026-11-22: 2026-11-15: Faktagranskningen 2026-11-15 (ägarens uppdrag): felaktiga, obelagda och påhittade uppgifter rättade eller strukna, granskade i tre led. Underlag: docs/qa/faktagranskning-2026-11/personligt-brev-kompetenser-egenskaper.md. 2026-11-22: Textbeslut publikt omgång 3 (docs/publikt-omgang3/textbeslut.md), ART-14: meningen om vår CV-analys säger vad analysen gör, inga nyckelord eller branschord. BlogPostings wordCount och dateModified.
- ok: ord i main 2844 → 2844 (+0.0 %)
- ok: JSON-LD ändrad i tillåten typ (2026-11-15 och 2026-11-22): BlogPosting
- ok: artikelbilden syns med imageAlt: /images/artiklar/personligt-brev-kompetenser-egenskaper-v2.webp

### /artiklar/soka-jobb-via-mail
- tillåten JSON-LD-skillnad 2026-11-08 och 2026-11-15 och 2026-11-17 och 2026-11-22 och 2026-11-22: 2026-11-08: analys 2026-11-08, CTR och position: BlogPostings description, keywords, wordCount eller innehållsförteckning följer den nya metadatan och de nya avsnitten. 2026-11-22: Ny länk i löptexten till aktivitetsrapport-arbetsformedlingen eller cv-och-personligt-brev-samma-mall (SEO-slutgranskningen 2026-11-22); wordCount ändras. Rubriker, FAQ och taggar orörda. 2026-11-15: Faktagranskningen 2026-11-15 (ägarens uppdrag): felaktiga, obelagda och påhittade uppgifter rättade eller strukna, granskade i tre led. Underlag: docs/qa/faktagranskning-2026-11/soka-jobb-via-mail.md. 2026-11-22: SEO:s besked på skisserna (docs/publikt-omgang3/seo-besked-skisser.md), ART-17 (textbeslut B-23): efter ungefär en vecka blir efter en till två veckor i FAQ-svaret, snabbsvaret, löptexten och den synliga FAQ:n, och en mening med länk till Sökta tjänster läggs i stycket under H2 Uppföljning. Frågan, rubrikerna och exemplen står. 2026-11-17: SEO-strategens plan, docs/plan-seo-cv-kluster-2026-11-17.md, spår A: BlogPostings wordCount och description följer de nya meningarna och den nya metadatan.
- ok: ord i main 2676 → 2676 (+0.0 %)
- ok: JSON-LD ändrad i tillåten typ (2026-11-08 och 2026-11-15 och 2026-11-17 och 2026-11-22 och 2026-11-22): BlogPosting
- ok: artikelbilden syns med imageAlt: /images/artiklar/soka-jobb-via-mail-v2.webp

### /artiklar/ats-vanligt-cv
- tillåten JSON-LD-skillnad 2026-11-15 och 2026-11-17 och 2026-11-22: 2026-11-15: Faktagranskningen 2026-11-15 (ägarens uppdrag): felaktiga, obelagda och påhittade uppgifter rättade eller strukna, granskade i tre led. Underlag: docs/qa/faktagranskning-2026-11/ats-vanligt-cv.md. 2026-11-22: Textbeslut publikt omgång 3 (docs/publikt-omgang3/textbeslut.md), ART-14: meningen om vår CV-analys säger vad analysen gör, inga nyckelord eller branschord. BlogPostings wordCount och dateModified. 2026-11-17: SEO-strategens plan, docs/plan-seo-cv-kluster-2026-11-17.md, spår A: FAQ-svaret följer texten (A1, A2, A8; frågorna oförändrade) och BlogPostings wordCount och description följer de nya meningarna och den nya metadatan.
- ok: ord i main 2099 → 2099 (+0.0 %)
- ok: JSON-LD ändrad i tillåten typ (2026-11-15 och 2026-11-17 och 2026-11-22): BlogPosting
- ok: artikelbilden syns med imageAlt: /images/artiklar/ats-vanligt-cv-v2.webp

### /artiklar/personligt-brev-avslutning-exempel
- tillåten JSON-LD-skillnad 2026-11-08 och 2026-11-15: 2026-11-08: analys 2026-11-08, CTR och position: BlogPostings description, keywords, wordCount eller innehållsförteckning följer den nya metadatan och de nya avsnitten. 2026-11-15: Faktagranskningen 2026-11-15 (ägarens uppdrag): felaktiga, obelagda och påhittade uppgifter rättade eller strukna, granskade i tre led. Underlag: docs/qa/faktagranskning-2026-11/personligt-brev-avslutning-exempel.md.
- ok: ord i main 4265 → 4265 (+0.0 %)
- ok: JSON-LD ändrad i tillåten typ (2026-11-08 och 2026-11-15): BlogPosting
- ok: artikelbilden syns med imageAlt: /images/artiklar/personligt-brev-avslutning-exempel-v2.webp

### /artiklar/personligt-brev-folkhogskola
- tillåten JSON-LD-skillnad 2026-11-15: Faktagranskningen 2026-11-15 (ägarens uppdrag): felaktiga, obelagda och påhittade uppgifter rättade eller strukna, granskade i tre led. Underlag: docs/qa/faktagranskning-2026-11/personligt-brev-folkhogskola.md.
- ok: ord i main 2364 → 2364 (+0.0 %)
- ok: JSON-LD ändrad i tillåten typ (2026-11-15): BlogPosting
- ok: artikelbilden syns med imageAlt: /images/artiklar/personligt-brev-folkhogskola-v2.webp

### /artiklar/cover-letter-sverige
- tillåten JSON-LD-skillnad 2026-11-08 och 2026-11-15: 2026-11-08: analys 2026-11-08, CTR och position: BlogPostings description, keywords, wordCount eller innehållsförteckning följer den nya metadatan och de nya avsnitten. 2026-11-15: Faktagranskningen 2026-11-15 (ägarens uppdrag): felaktiga, obelagda och påhittade uppgifter rättade eller strukna, granskade i tre led. Underlag: docs/qa/faktagranskning-2026-11/cover-letter-sverige.md.
- ok: ord i main 4301 → 4301 (+0.0 %)
- ok: JSON-LD ändrad i tillåten typ (2026-11-08 och 2026-11-15): BlogPosting
- ok: artikelbilden syns med imageAlt: /images/artiklar/cover-letter-sverige-v2.webp

### /artiklar/cv-exempel-student-nyexaminerad
- tillåten JSON-LD-skillnad 2026-11-14 och 2026-11-15 och 2026-11-17: 2026-11-15: Faktagranskningen 2026-11-15 (ägarens uppdrag): felaktiga, obelagda och påhittade uppgifter rättade eller strukna, granskade i tre led. Underlag: docs/qa/faktagranskning-2026-11/cv-exempel-student-nyexaminerad.md. 2026-11-17: SEO-strategens plan, docs/plan-seo-cv-kluster-2026-11-17.md, spår A: BlogPostings wordCount och description följer de nya meningarna och den nya metadatan. 2026-11-14: A9: en länkmening till soka-sommarjobb efter sommarjobbsexemplet. BlogPostings wordCount följer texten.
- ok: ord i main 2712 → 2712 (+0.0 %)
- ok: JSON-LD ändrad i tillåten typ (2026-11-14 och 2026-11-15 och 2026-11-17): BlogPosting
- ok: artikelbilden syns med imageAlt: /images/artiklar/cv-exempel-student-nyexaminerad-v2.webp

### /
- tillåten JSON-LD-skillnad 2026-10-12 och 2026-11-15 och 2026-11-19 och 2026-11-22 och 2026-11-22 och 2026-11-22: 2026-10-12: Publikt v2 våg 2: startsidan får Organization, WebSite och FAQPage (del A 5.1). Live saknar JSON-LD. 2026-11-22: Textbeslut publikt omgång 3 (docs/publikt-omgang3/textbeslut.md), GEM-1 till GEM-3: svaret på frågan om gratisnivån säger CV-analysens läsbarhetspoäng och genomgång i sju delar och Sökta tjänster. Frågan oförändrad. 2026-11-22: Beslut-agarpunkter D-1 (2026-11-22, efter S-1): svaret på "Är mina uppgifter säkra?" säger lagring i EU, i Irland, Googles AI-tjänst utan namn, e-post och telefon, och kvitton hos Stripe i sju år. Frågan oförändrad. 2026-11-22: ägarens besked 2026-11-22: Facebook-sidan är facebook.com/jobbcoachai 2026-11-15: Punkt 1 i svepet 2026-11-15: produkttexter som inte stämde med koden rättade (docs/qa/produkttexter-2026-11-15.md). FAQ-svaret om dataskydd lovade EU-lagring och radering med ett klick, och jobbmatchningen "varje natt". Frågorna oförändrade. 2026-11-19: Textdäcket 2026-11-19 (T1): GRATIS_FAQ med dagsgränsen, ett grundnivåtest om dagen. Startsidans graf är ett block. Frågorna oförändrade.
- FEL: title: "Jobbcoach.ai - CV, personligt brev, jobbmatchning & rekryteringstester" → "Jobbcoach.ai: CV, personligt brev, jobbmatchning och tester"
- ok: ord i main 1351 → 1351 (+0.0 %)
- ok: JSON-LD ändrad i tillåten typ (2026-10-12 och 2026-11-15 och 2026-11-19 och 2026-11-22 och 2026-11-22 och 2026-11-22): Organization+WebSite+FAQPage

### /verktyg/personlighetstest
- baslinjen omtagen 2026-11-21: Omgång 3, publika proven (skissen godkänd av ägaren 2026-11-20, SEO-godkänd 2026-11-21): personlighetsprovet står direkt under h1 och ingressen. Hjältens knappar Gör testet och Så fungerar det, telefonbildens exempelprofil och provpanelens eget huvud, en andra ingress som upprepade sidans, är borta. Redaktionell text 592 till 589 ord. Title, description, canonical, h1, rubrikträd, JSON-LD, ingress, steg, De fem faktorerna, slutkortet och FAQ:n oförändrade. Panelens huvud står kvar i artiklarna map-test-personlighetstest och personlighetstest-jobb-guide. Undantaget gäller bara ordantalet i main och ankarlänkarna till #provet och #sa-funkar-det.
- tillåten JSON-LD-skillnad 2026-12-15 och 2026-12-15: 2026-12-15: FAQPage: svaret på 'Vad är skillnaden mellan provet och hela testet?' får bisatsen 'visar fem nivåer per faktor, från tydligt mindre till tydligt mer än de flesta' i stället för 'visar ett tal av 100 per faktor' (beslut 5.2), och två frågor läggs till sist: 'Hur många påståenden behöver jag svara på?' och 'Vad är min färg och mitt djur?' (skissen I1). Övriga svar ordagrant. 2026-12-15: WebApplication: description följer den nya descriptionen, featureList med fyra rader och image (sidans OG-bild) läggs till (planen 4.7). FAQPage: rättelserna F12 till F15, R4 och R5 i svaren och sex nya frågor sist (planen 4.5), byggd ur samma lista som FAQ:n på sidan.
- FEL: title: "Personlighetstest gratis: vad rekryteraren läser ut av dig" → "Big Five personlighetstest gratis: så läser rekryteraren dig"
- FEL: h1: ["Personlighetstest, gratis och utan konto"] → ["Personlighetstest enligt Big Five, gratis och utan konto"]
- ok: ny rubrik (2026-12-15): "h2#exempelresultat-rubrik Så kan resultatet se ut efter snabbtestet". Tillägg I1: exempelresultatet efter snabbtestet, efter avsnittet Vad resultatet säger om dig.
- ok: nya rubriker: ["h3 Femfaktormodellen: de fem faktorerna","h3 Big Five-test på svenska: därför IPIP"]
- ok: nya FAQ-frågor: ["Är Big Five samma sak som femfaktormodellen?","Vad står OCEAN för?","ld: Är Big Five samma sak som femfaktormodellen?","ld: Vad står OCEAN för?"]
- ok: ord i main 3588 → 3776 (+5.2 %)
- ok: JSON-LD ändrad i tillåten typ (2026-12-15 och 2026-12-15): FAQPage

### /artiklar
- tillåten JSON-LD-skillnad 2026-11-08: Analys 2026-11-08: nya länkar eller nya artiklar i listan ändrar wordCount, innehållsförteckning eller listans poster.
- FEL: rubriker borta (text och nivå): ["h2 Adaptive Matrigma: så fungerar det adaptiva testet och så använder du de 12 minuterna","h2 Aon personlighetstest: så fungerar ADEPT-15 och så svarar du","h2 Assessio test: så går det till när du får Matrigma och MAP i samma rekrytering","h2 Logiktest på arbetsintervjun: när testet görs på plats, varför det ibland görs om och vad du kan fråga om resultatet","h2 Matrigma exempel med facit: tio matrisuppgifter i samma format, lösta steg för steg"]
- ok: nya rubriker: ["h2 SHL-test: så fungerar Verify, och så övar du på deltesten","h2 Personlighet och färg: vad röd, gul, grön och blå säger om dig i jobbet","h2 Röd personlighet: Pådrivaren, och vad det betyder i jobbet","h2 Alva Labs personlighetstest: så fungerar det och så förbereder du dig","h2 Jobbansökan: så skriver och skickar du den, med exempel"]
- FEL: ord i main 587 → 562 (-4.3 %)
- FEL: interna länkar borta ur innehållet: ["/artiklar/adaptive-matrigma","/artiklar/aon-personlighetstest","/artiklar/assessio-test","/artiklar/logiktest-arbetsintervju","/artiklar/matrigma-exempel-med-facit","/artiklar?tag=adaptiv%20matrigma","/artiklar?tag=adaptive%20matrigma","/artiklar?tag=adept-15","/artiklar?tag=aon%20personlighetstest","/artiklar?tag=assessio","/artiklar?tag=assessio%20test","/artiklar?tag=logiktest%20arbetsintervju","/artiklar?tag=logiskt%20test%20anst%C3%A4llningsintervju","/artiklar?tag=matrigma%20adaptive%20test","/artiklar?tag=matrigma%20exempel","/artiklar?tag=matrigma%20test%20facit"]
- ok: nya interna länkar i innehållet: ["/artiklar/alva-labs-personlighetstest","/artiklar/jobbansokan","/artiklar/personlighet-farg","/artiklar/rod-personlighet","/artiklar/shl-test","/artiklar?tag=alva%20labs%20personlighetstest","/artiklar?tag=alva%20personlighetstest","/artiklar?tag=jobbans%C3%B6kan%20exempel","/artiklar?tag=personlighet%20f%C3%A4rg","/artiklar?tag=personlighet%20r%C3%B6d","/artiklar?tag=personlighetstest%20f%C3%A4rg","/artiklar?tag=r%C3%B6d%20personlighet","/artiklar?tag=shl%20test","/artiklar?tag=shl%20test%20gratis","/artiklar?tag=shl%20verify"]
- ok: JSON-LD ändrad i tillåten typ (2026-11-08): CollectionPage

### /artiklar?tag=cv
- ok: ord i main 259 → 259 (+0.0 %)

### /funktioner
- tillåten JSON-LD-skillnad 2026-10-12 och 2026-11-15 och 2026-11-19 och 2026-11-22 och 2026-11-22 och 2026-11-22: 2026-10-12: Ägarbeslut 8 i del A avsnitt 10: /funktioner får FAQPage ur samma fem frågor som syns på sidan. 2026-11-22: Textbeslut FUN-1: svaret på "Hur ofta uppdateras jobbmatchningen?" sa att matchningen körs när du öppnar sidan. Frågan oförändrad. 2026-11-22: Textbeslut publikt omgång 3 (docs/publikt-omgang3/textbeslut.md), FUN-2: svaret på "Hur kommer jag igång gratis?" sa "en CV-analys med poäng och det tyngsta fyndet". Frågan oförändrad. 2026-11-22: Beslut-agarpunkter D-2 (2026-11-22, efter S-1): svaret på "Är det säkert att lämna mitt CV till er?" säger lagring i EU, i Irland, och kvitton hos Stripe i sju år. Frågan oförändrad. 2026-11-15: Punkt 1 i svepet 2026-11-15: produkttexter som inte stämde med koden rättade (docs/qa/produkttexter-2026-11-15.md). FAQ-svaren om dataskydd (EU-lagring) och jobbmatchningen (varje natt) rättade. Frågorna oförändrade. 2026-11-19: Textdäcket 2026-11-19 (T1): FAQ-svaret om gratisnivån läser GRUNDNIVAN_ALLA_DAG, ett grundnivåtest om dagen. Frågorna oförändrade.
- ok: ord i main 1840 → 1840 (+0.0 %)

### /om-oss
- ok: ord i main 524 → 524 (+0.0 %)
- FEL: JSON-LD ändrad: 1 block borta, 1 nya
    före: {"@context":"https://schema.org","@id":"https://www.jobbcoach.ai/#organization","@type":"Organization","areaServed":{"@type":"Country","name":"Sweden"},"contactPoint":{"@type":"ContactPoint","areaServed":"SE","availableLanguage":["Swedish","English"],"contactType":"customer support","email":"support
    efter: {"@context":"https://schema.org","@id":"https://www.jobbcoach.ai/#organization","@type":"Organization","areaServed":{"@type":"Country","name":"Sweden"},"contactPoint":{"@type":"ContactPoint","areaServed":"SE","availableLanguage":["Swedish","English"],"contactType":"customer support","email":"support

### /priser
- tillåten JSON-LD-skillnad 2026-10-12 och 2026-11-22: 2026-10-12: SEO-granskningen våg 1–3, punkt 3: Nivåkollen skrivs som produktnamn i FAQ-svaret om att börja gratis. Frågorna oförändrade. 2026-11-22: Textbeslut publikt omgång 3 (docs/publikt-omgang3/textbeslut.md), GEM-6 och PRI-8: Product-schemats description är förklaringsraden "Tester, CV, personliga brev, Jobbsöket och Jobbcoachen", och svaret på "Vad ingår i Jobbcoach Premium?" räknar upp förslagen, uppföljningsmejlen och rapporten. Frågorna oförändrade. Beslut-agarpunkter M1 (GEM-4, 2026-11-22): Premiumlistan HELA_PAKETET_RADER har sex rader, alla nivåer i de åtta testtyperna, CV-analysens alla förslag och uppföljningsmejlen med rapporten; samma lista läses av kvotväggsmejlet.
- ok: ord i main 1925 → 1925 (+0.0 %)

### /verktyg/cv-analys
- tillåten JSON-LD-skillnad 2026-10-12: 2026-11-15: FAQ-svaret om vad som händer efter analysen sa 'PDF eller Word'; det förbättrade CV:t laddas ner som PDF. Frågorna oförändrade. 2026-11-22: Textbeslut publikt omgång 3 (docs/publikt-omgang3/textbeslut.md), B1, CVA-2 till CVA-10: WebApplication (description, offer, featureList), HowTo (description, stegen 1 till 4, totalTime struken enligt B-20) och FAQPage (svaren, tre frågor bytta enligt FAQ_BYTT och frågan om inskannad PDF ny). Frågan om tid står. 2026-11-22: Beslut-agarpunkter D-3 (2026-11-22, efter S-1): svaret på "Är mitt CV säkert hos er?" säger lagring i EU, i Irland, i en lagring som bara ditt konto når, maskningen före Googles AI-tjänst och kvitton hos Stripe i sju år. Frågan oförändrad. ägarkrav korrekta termer: "before/after" blir "före och efter".
- ok: ord i main 1588 → 1588 (+0.0 %)

### /verktyg/cv-mallar
- tillåten JSON-LD-skillnad 2026-10-12: 2026-11-15: FAQ och HowTo följer de rättade Word-texterna; ny FAQ 'Vilka mallar finns som Word?'. 2026-11-16: ItemList ur MALL_KATALOG: en Product per mall i det nya utbudet (namn "CV-mall <namn>", svensk kategori per formfamilj, url till ankaret #mall-<id> på /cv-mallar, bild /mallar/v2/<id>-stor.webp), FAQ-svaren sanna om Word och foto. SEO-strategens beslut 2026-11-16. Mallutbudet 2026-11-16 (docs/design/mallar-utbud-2026-11-16.md): de 41 gamla mallarna ersatta av 20 som heter efter stil; tal och namn läses ur katalogen. ägarkrav korrekta termer: HowTo läses ur samma data som de synliga stegen; FAQ-frågan "mobile-friendly" blir "mobilanpassade".
- ok: ord i main 1 → 1 (+0.0 %)

### /verktyg/skapa-cv
- tillåten JSON-LD-skillnad 2026-10-12: 2026-11-15: FAQ, HowTo och WebApplication (featureList, description) följer de rättade Word-texterna. 2026-11-16: FAQ-svaret "Är det gratis att skapa CV online hos er?" sa tre fria mallar; nu gratismallarna ur katalogen. Frågorna oförändrade. 2026-11-22: Textbeslut publikt omgång 3 (docs/publikt-omgang3/textbeslut.md), SCV-1 och SCV-2: fliken heter Ditt CV, och gratisnedladdningen kan vara PDF eller Word. Frågorna oförändrade. 2026-11-17: SEO-strategens plan, docs/plan-seo-cv-kluster-2026-11-17.md, B1: HowTo med de fyra nya stegen utan totalTime, FAQPage med de omskrivna svaren; WebApplication utan sju steg (produktfacit: inga sju steg någonstans). ägarkrav korrekta termer: "live-preview" blir "förhandsvisning", "auto-save" och "mobile-friendly" blir svenska.
- ok: ord i main 1337 → 1337 (+0.0 %)

### /verktyg/personligt-brev
- tillåten JSON-LD-skillnad 2026-10-12: 2026-11-21: WebApplication (description, featureList), HowTo (description, steg 3 och 4) och FAQPage (svaren om tid, Word, mallval och branscher) följer produkten: 40 mallar, Word i 26, brev som sparas av sig själva. Frågorna och offers oförändrade. 2026-11-22: Textbeslut publikt omgång 3 (docs/publikt-omgang3/textbeslut.md), BRV-1: svaret om gratis brev säger att de två senaste går att ändra. Frågan oförändrad. 2026-11-22: Beslut-agarpunkter D-4 (2026-11-22, efter S-1): svaret på "Är det säkert att lämna mitt CV och era brev?" säger lagring i EU, i Irland, maskningen och kvitton hos Stripe i sju år. Frågan oförändrad. 2026-11-15: Punkt 1 i svepet 2026-11-15: produkttexter som inte stämde med koden rättade (docs/qa/produkttexter-2026-11-15.md). FAQ-svaret om dataskydd lovade EU-lagring; WebApplication sa sex tonaliteter (det är fem toner plus automatiskt tonval i Premium). Frågorna oförändrade. ägarkrav korrekta termer: Steget "Välj mall och ton": "Sju mallar och sex tonlägen, från professionellt till entusiastiskt."
- ok: ord i main 1783 → 1783 (+0.0 %)

### /verktyg/jobbmatchning
- tillåten JSON-LD-skillnad 2026-10-12: 2026-10-12: Publikt v2 våg 4 (del A 5.5): FAQ-svaren läser FREE_TIER_JOB_LIMIT och JOB_MATCHES_PER_RUN, och "feed" blir "lista". Frågorna oförändrade. 2026-11-22: Textbeslut JM-1, JM-2, JM-4, JM-8 och B5: HowTo-beskrivningen och steg 1 utan aktivering, steg 3 "Vi hämtar annonserna ur Arbetsförmedlingens öppna API", featureList "nya annonser tre gånger per dygn", FAQ-svaren utan aktivering och "de 25 bästa träffarna". Frågorna oförändrade. ägarkrav korrekta termer: "matchnings-procent" blir "matchning i procent".
- ok: ord i main 1378 → 1378 (+0.0 %)

### /verktyg/jobbcoachen
- tillåten JSON-LD-skillnad 2026-10-12: 2026-11-16: FAQ-svaret om gratisnivån sa tre CV-mallar; nu antalet ur katalogen. Frågorna oförändrade. 2026-11-22: Textbeslut JC-2 och B5: featureList får frågeförslag utifrån sökta tjänster, HowTo-steg 1 och två FAQ-svar säger att Jobbcoachen föreslår frågor utifrån läget, svaret om gratisnivån säger CV-analysens läsbarhetspoäng. Frågorna oförändrade. Beslut-agarpunkter D-12 (2026-11-22): en ny fråga, "Vad vet Jobbcoachen om mig?", efter frågan om att dela CV:t, synlig och i FAQPage. Ingen fråga byts. 2026-11-19: Textdäcket 2026-11-19 (T1): FAQ-svaret om vad som händer när gratissamtalen är slut läser GRUNDNIVAN_ALLA_DAG, ett grundnivåtest om dagen. Frågorna oförändrade. ägarkrav korrekta termer: "Karriärguiden" blir "Jobbcoachen" i namn, steg och FAQ, och "(Källa N) inline" blir "direkt i texten".
- ok: ord i main 1486 → 1486 (+0.0 %)

### /verktyg/rekryteringstester
- tillåten JSON-LD-skillnad 2026-10-12 och 2026-11-19 och 2026-11-22: 2026-10-12: Ägarbeslut 1 i del A avsnitt 10: FAQ-svaren om verbalt och numeriskt läser testConfigs tal för träningspassen och nämner övningsprovet separat. Frågetexterna är oförändrade. 2026-11-22: SEO:s besked på skisserna (docs/publikt-omgang3/seo-besked-skisser.md), rekryteringstester: HowTo-steg 2 heter Lös uppgifterna i din takt och säger att klockan visar provets tid, steg 3 säger antal rätt, tiden mot provets tid och var missarna sitter, provet utan konto gäller nio testtyper. FAQ-svaren om tid och om vad som är gratis säger uppgift och klockans mjuka gräns. Frågorna oförändrade. 2026-11-19: Textdäcket 2026-11-19 (T1, T3, T6): FAQ-svaret "Är testerna gratis?" med dagsgränsen, två nya FAQ-frågor (Vilka uppgifter finns i testet i spatial förmåga? / i deduktiv slutledning?), featureList och offers.description med ett grundnivåtest om dagen. Inga frågor borttagna.
- FEL: rubriker borta (text och nivå): ["h2 Så gick det på provet"]
- ok: nya rubriker: ["h2 Våra prov i siffror","h2 Testföretagen och vad du övar på hos oss"]
- ok: ord i main 3659 → 4079 (+11.5 %)
- FEL: interna länkar borta från sidan: ["/artiklar/logiktest-tips"]
- ok: nya interna länkar i innehållet: ["/artiklar/cubiks-logiks-test","/artiklar/logiska-tester#infor-provet","/artiklar/logiskt-test-figurer","/artiklar/shl-test"]

### /verktyg/linkedin-optimering
- baslinjen omtagen 2026-09-23: Ägarbeslut: LinkedIn-optimeringen ingår i CV-veckan och Allt, gratisnivån har ingen optimering. WebApplication-schemats offer, HowTo-schemats estimatedCost och FAQPage-svaret om kostnaden sa "en gratis optimering i veckan". Omtagen igen 2026-09-23 (Räkna ut-omgången, del 1): WebApplication- och HowTo-schemat hade det gamla produktnamnet "Karriärguidens AI" och anglicismerna Split-view, branschkeywords, score-rapport och copy-paste, och FAQ-frågan hette "Vad är ATS-keywords på LinkedIn?". Bytt till Jobbcoach.ai och svenska facktermer (rekryteringssystem (ATS), nyckelord, delad vy). h1, title, description och canonical oförändrade.
- tillåten JSON-LD-skillnad 2026-11-22 och 2026-11-22: 2026-11-22: Textbeslut publikt omgång 3 (docs/publikt-omgang3/textbeslut.md), GEM-5: "hela CV-analysen" blir "CV-analysens alla förslag" i kostnadssvaret. Frågan oförändrad. 2026-11-22: SEO:s besked på skisserna (docs/publikt-omgang3/seo-besked-skisser.md), linkedin: HowTo-steg 2 sa Inga obligatoriska fält, men Om mig och Erfarenhet krävs (route.ts:868-880). FAQ-svaret om tid säger fälten, inte alla fält. Frågorna oförändrade.
- ok: ord i main 1516 → 1516 (+0.0 %)

### /verktyg/bli-upptackt
- baslinjen omtagen 2026-09-23: Ägarbeslut: synligheten för rekryterare ingår i Allt, och texten ska säga det. Service-schemat (price 0, "Gratis att synas") och FAQPage-schemat fick en fråga om vad det kostar. h1, title, description och canonical oförändrade.
- tillåten JSON-LD-skillnad 2026-11-15 och 2026-11-22 och 2026-11-22 och 2026-11-22: 2026-11-22: Textbeslut BU-1 (B-27): svaret om lön räknar upp samma saker som kortet, med två styrkor. Frågan oförändrad. Beslut-agarpunkter D-10 (2026-11-22): svaret på "Kan min nuvarande chef se att jag är synlig?" säger att arbetsgivarna döljs i läget Anonym först, som är förvalt, och syns i Öppen profil. Frågan oförändrad. 2026-11-15: Punkt 1 i svepet 2026-11-15: produkttexter som inte stämde med koden rättade (docs/qa/produkttexter-2026-11-15.md). Bli upptäckt är gratis för alla (saas-lead): kostnadssvaret och Service-beskrivningen sa att synligheten ingår i Premium, och Service hade ett Offer på 149 kr som tas bort. Frågorna oförändrade. 2026-11-22: FAQ-svaret om vad profilen visar säger att placeringen syns bara när resultatet ligger över mitten. Frågan oförändrad. 2026-11-22: Ägarbeslut 2026-11-22: FAQ-svaret på "Kommer jag bli nerspammad av rekryterare?" sa att bara rekryterare vars sökning matchar profilen kan se den. Det stämmer inte (poolen går att bläddra i utan sökning). Andra meningen säger nu att rekryterare ser profilen utan namn och kontaktuppgifter. Frågan oförändrad.
- ok: ord i main 1232 → 1232 (+0.0 %)

### /rakna-ut
- ok: ord i main 356 → 356 (+0.0 %)

### /rakna-ut/felrekrytering
- ok: ord i main 391 → 391 (+0.0 %)

### /rakna-ut/lon-efter-skatt
- ok: ord i main 655 → 655 (+0.0 %)

### /rakna-ut/loneforhandling
- ok: ord i main 528 → 528 (+0.0 %)

### /rakna-ut/semesterersattning
- ok: ord i main 504 → 504 (+0.0 %)

### /rakna-ut/sourcing
- ok: ord i main 421 → 421 (+0.0 %)

### /rakna-ut/timlon-till-manadslon
- tillåten JSON-LD-skillnad 2026-11-08: analys 2026-11-08, CTR och position: FAQ-svaret säger 31 320 kr i stället för ungefär 31 300, samma tal som den nya description. Frågan oförändrad.
- ok: ord i main 436 → 436 (+0.0 %)

### /rakna-ut/traffsakerhet
- ok: ord i main 365 → 365 (+0.0 %)

### /rakna-ut/uppsagningstid
- ok: ord i main 528 → 528 (+0.0 %)

### /rakna-ut/vad-kostar-en-anstalld
- ok: ord i main 558 → 558 (+0.0 %)

### /artiklar/cv-exempel-yrken
- tillåten JSON-LD-skillnad 2026-11-14 och 2026-11-15 och 2026-11-22: 2026-11-15: Faktagranskningen 2026-11-15 (ägarens uppdrag): felaktiga, obelagda och påhittade uppgifter rättade eller strukna, granskade i tre led. Underlag: docs/qa/faktagranskning-2026-11/cv-exempel-yrken.md. 2026-11-14: Huvudordsplanen steg 1 till 4 (docs/plan-huvudord-2026-12.md) och SEO-förslaget K4 till K6 (docs/qa/seo-tester-omgang2/seo-forslag-k4-k6.md). K4 b: en mening med länk till målsidan och huvudordet i ankartexten högt upp, gamla antal rättade; BlogPostings wordCount följer texten. 2026-11-22: Textbeslut publikt omgång 3 (docs/publikt-omgang3/textbeslut.md), ART-14: meningen om vår CV-analys säger vad analysen gör, inga nyckelord eller branschord. BlogPostings wordCount och dateModified.
- ok: ord i main 1 → 1 (+0.0 %)
- FEL: artikelbilden /images/artiklar/cv-exempel-yrken-v2.webp syns inte på sidan

### /artiklar/bra-cv-guide
- tillåten JSON-LD-skillnad 2026-11-15 och 2026-11-22: 2026-11-15: Faktagranskningen 2026-11-15 (ägarens uppdrag): felaktiga, obelagda och påhittade uppgifter rättade eller strukna, granskade i tre led. Underlag: docs/qa/faktagranskning-2026-11/bra-cv-guide.md. 2026-11-22: Textbeslut publikt omgång 3 (docs/publikt-omgang3/textbeslut.md), ART-14 och ART-16: läsbarhetspoängen och vad som saknas i sju delar, gratis för varje CV, Jobbcoachens förslag i Premium. BlogPostings wordCount och dateModified.
- ok: ord i main 3228 → 3228 (+0.0 %)
- ok: JSON-LD ändrad i tillåten typ (2026-11-15 och 2026-11-22): BlogPosting
- ok: artikelbilden syns med imageAlt: /images/artiklar/bra-cv-guide-v2.webp
