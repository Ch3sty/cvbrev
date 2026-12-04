# QA innehållssvepet 2026-12-03

- pixel7 /artiklar/deduktivt-induktivt-test: första skärmen SKILJER (631 tecken)
- pixel7 /artiklar/talserier: första skärmen SKILJER (666 tecken)
- pixel7 /artiklar/ordforstaelse-test: första skärmen SKILJER (692 tecken)
- pixel7 /artiklar/aon-cut-e-test: första skärmen SKILJER (650 tecken)
- pixel7 /artiklar/logiska-tester: första skärmen SKILJER (621 tecken)
- pixel7 /artiklar/logiska-tester: datablocket finns, stapelytans höjd 168 px
- pixel7 /artiklar/arbetspsykologiska-tester: första skärmen SKILJER (697 tecken)
- pixel7 /artiklar/matrigma-test: första skärmen lika (646 tecken)
- pixel7 /artiklar/matrigma-test: datablocket finns, stapelytans höjd 168 px
- pixel7 /artiklar/matrislogik-test-guide: första skärmen lika (588 tecken)
- pixel7 /artiklar/matrislogik-test-guide: datablocket finns, stapelytans höjd 168 px
- pixel7 /artiklar/logiktest-exempel-med-losningar: första skärmen lika (609 tecken)
- pixel7 /artiklar/logiktest-exempel-med-losningar: datablocket finns, stapelytans höjd 168 px
- pixel7 /verktyg/rekryteringstester: första skärmen lika (776 tecken)
- pixel7 /verktyg/rekryteringstester: datablocket finns, stapelytans höjd 168 px
- 1440 /artiklar/deduktivt-induktivt-test: första skärmen SKILJER (702 tecken)
- 1440 /artiklar/talserier: första skärmen SKILJER (737 tecken)
- 1440 /artiklar/ordforstaelse-test: första skärmen SKILJER (763 tecken)
- 1440 /artiklar/aon-cut-e-test: första skärmen SKILJER (721 tecken)
- 1440 /artiklar/logiska-tester: första skärmen SKILJER (692 tecken)
- 1440 /artiklar/logiska-tester: datablocket finns, stapelytans höjd 168 px
- 1440 /artiklar/arbetspsykologiska-tester: första skärmen SKILJER (768 tecken)
- 1440 /artiklar/matrigma-test: första skärmen lika (717 tecken)
- 1440 /artiklar/matrigma-test: datablocket finns, stapelytans höjd 168 px
- 1440 /artiklar/matrislogik-test-guide: första skärmen lika (659 tecken)
- 1440 /artiklar/matrislogik-test-guide: datablocket finns, stapelytans höjd 168 px
- 1440 /artiklar/logiktest-exempel-med-losningar: första skärmen lika (680 tecken)
- 1440 /artiklar/logiktest-exempel-med-losningar: datablocket finns, stapelytans höjd 168 px
- 1440 /verktyg/rekryteringstester: första skärmen lika (974 tecken)
- 1440 /verktyg/rekryteringstester: datablocket finns, stapelytans höjd 168 px
- mork /artiklar/matrigma-test: elementbild tagen, sidled ok
- mork /verktyg/rekryteringstester: elementbild tagen, sidled ok
- 360 /artiklar/matrigma-test: elementbild tagen, sidled ok
- 360 /verktyg/rekryteringstester: elementbild tagen, sidled ok
- 360-mork /artiklar/matrigma-test: elementbild tagen, sidled ok
- 360-mork /verktyg/rekryteringstester: elementbild tagen, sidled ok

## Fel

- pixel7 /artiklar/deduktivt-induktivt-test: första skärmen skiljer
- pixel7 /artiklar/talserier: första skärmen skiljer
- pixel7 /artiklar/ordforstaelse-test: första skärmen skiljer
- pixel7 /artiklar/aon-cut-e-test: första skärmen skiljer
- pixel7 /artiklar/logiska-tester: första skärmen skiljer
- pixel7 /artiklar/arbetspsykologiska-tester: första skärmen skiljer
- 1440 /artiklar/deduktivt-induktivt-test: första skärmen skiljer
- 1440 /artiklar/talserier: första skärmen skiljer
- 1440 /artiklar/ordforstaelse-test: första skärmen skiljer
- 1440 /artiklar/aon-cut-e-test: första skärmen skiljer
- 1440 /artiklar/logiska-tester: första skärmen skiljer
- 1440 /artiklar/arbetspsykologiska-tester: första skärmen skiljer

## Tolkning

- Första skärmen jämfördes med origin/main (55c86e6a) byggd på samma sätt (`next build --webpack`, port 8311), synlig text i första skärmen. De sex "fel" ovan är bara lästiden i hjälten ("18 min läsning" blir "21 min läsning" och så vidare), som räknas ut ur ordantalet. Ingen annan text, rubrik, knapp eller bild i första skärmen skiljer.
- En jämförelse mot www.jobbcoach.ai gav dessutom en hjälte som står 76 px längre ned på artiklarna. Det kommer av byggsättet: origin/main byggd med webpack visar samma 76 px (.pub-sek och .ib-hjalte laddas i annan ordning än med Turbopack, som Vercel bygger med). Det är inte en följd av svepet.
- Datablocket står aldrig i första skärmen (kontrollerat på alla fem sidor i båda storlekarna). Stapelytan har fast höjd 168 px. Ingen sidled på 360 px, ljust och mörkt.
- Skärmdumparna ligger i mappen men committas inte (regeln om QA-bilder utanför git).
