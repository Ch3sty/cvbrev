# Baslinje för omtaget av testklustret (hämtad 2026-12-28)

Ersätter avläsningen 12 jan i plan v3 avsnitt 7. Alla siffror är **mätt**. Inget på sajten ändrades när datan hämtades.

## Grupper

- **kluster** (29 adresser): de 27 artiklarna med `testtyp` i frontmatter som inte är kontroller, plus /verktyg/personlighetstest och /verktyg/rekryteringstester. Med i listan: adaptive-matrigma, alva-labs-logiktest, alva-labs-personlighetstest, aon-cut-e-test, aon-personlighetstest, arbetspsykologiska-tester, assessio-test, cubiks-logiks-test, deduktivt-induktivt-test, i-prov, logiktest-arbetsintervju, logiktest-exempel-med-losningar, logiktest-tips, logiska-tester, logiskt-test-figurer, map-test-personlighetstest, matrigma-exempel-med-facit, matrigma-test, matrislogik-test-guide, numeriskt-test-guide, ordforstaelse-test, personlighetstest-jobb-guide, rotation-test-guide, talserier, tester-hos-myndigheter, verbalt-test-guide, verifierade-testresultat-vs-cv. /artiklar/shl-test fanns inte 28 dec.
- **kontroll** (13 adresser): varfor-ska-vi-anstalla-dig-svar, beskriva-sig-sjalv-intervju-egenskaper, loneansprak-intervju, personliga-egenskaper-intervju, stanine-testresultat, krav-for-att-bli-polis, personlighet-farg, bla-, gron-, gul- och rod-personlighet, /cv-exempel, /personligt-brev-exempel.
- **ovrigt**: resten av sajten (bara i fråga × sida-filerna).

## Filer

| Fil | Källa | Period | Innehåll |
|---|---|---|---|
| gsc-fraga-sida-01-15dec.csv | Search Console, `dataState: all` | 1 till 15 dec 2026 | grupp, fråga, sida, klick, visningar, CTR, position. Hela sajten |
| gsc-fraga-sida-16-19dec.csv | Search Console | 16 till 19 dec (raset) | som ovan |
| gsc-fraga-sida-20-27dec.csv | Search Console | 20 till 27 dec | som ovan |
| gsc-sida-dag-01-27dec.csv | Search Console | 1 till 27 dec per dag | datum, grupp, sida, klick, visningar, CTR, position. Kluster och kontroller |
| gsc-sajt-dag-01-27dec.csv | Search Console | 1 till 27 dec per dag | hela egendomen sc-domain:jobbcoach.ai |
| posthog-sida-dag-01-28dec.csv | PostHog 148688, `$pageview` | 1 till 28 dec per dag, Europe/Stockholm | datum, grupp, sökväg, sidvisningar, personer. Interna konton undantagna (`is_internal`) |
| posthog-sajt-dag-01-28dec.csv | PostHog | 1 till 28 dec per dag | hela sajten, samma undantag |

## Översikt (summerat ur filerna)

| | 1 till 15 dec | 16 till 19 dec | 20 till 27 dec |
|---|---|---|---|
| GSC klick / visningar, kluster | 524 / 38 396 | 32 / 2 004 | 35 / 3 154 |
| GSC klick / visningar, kontroller | 50 / 4 441 | 14 / 2 423 | 26 / 3 546 |
| GSC klick / visningar, hela sajten | 978 / 87 576 | 91 / 12 997 | 154 / 20 006 |
| PostHog sidvisningar, kluster | 1 067 | 104 | 77 |
| PostHog sidvisningar, kontroller | 80 | 20 | 38 |

Perioderna är olika långa (15, 4 och 8 dagar). Jämför per dag.

## Förbehåll

- Search Console-data för 26 och 27 dec är preliminär (`dataState: all`). Hämta om de dagarna vid avläsningen om exakthet krävs.
- Fråga × sida summerar till mindre än sidnivån, eftersom Search Console döljer anonymiserade frågor. Jämför fråga × sida med fråga × sida och sida med sida.
- Sidnivån per dag är summerad per adress utan parametrar. Position är snittposition, viktad av Search Console per rad, och kan inte summeras rakt. Väg med visningar.
- PostHog räknar bara besökare som tillåter spårning. Siffrorna är riktning, inte total trafik.
- Jul och nyår sänker jobbsökandet. December 2025 låg 33 % under januari (planerarens säsong, plan v3 avsnitt 7).

## Så läses baslinjen av

Hämta samma utsnitt med samma grupper och samma filter. Jämför **per dag i snitt**, kluster mot kontroller, och aldrig en enskild dag.

**Tis 2 feb (indexering och riktning).**
1. GSC sida per dag 20 jan till 31 jan mot 1 till 15 dec och 20 till 27 dec här. Klustrets andel av sajtens visningar, och samma andel för kontrollerna.
2. Fråga × sida: har matrigma-test tagit frågorna som 1 till 15 dec gick till adaptive-matrigma, matrigma-exempel-med-facit och assessio-test? Samma för logiska-tester (logiktest-tips, logiktest-arbetsintervju) och aon-cut-e-test (aon-personlighetstest). Filtrera filen på de gamla adresserna och följ frågorna.
3. Antal egna sidor per fråga på "matrigma", "logiktest" och "assessio test gratis". Kannibaliseringen ska minska.
4. Januari är säsongsmässigt starkare än december. En uppgång i klustret räknas bara om den är större än kontrollernas.

**Tis 16 feb (riktning mot kontrollerna).** Samma jämförelse för 3 till 15 feb. Visningar per dag och visningsviktad position för kluster och kontroller, plus de tio största sidorna var för sig.

**Vecka 1 och 4 efter nästa kärnuppdatering (avgörande).** Sju dagar efter utrullningen mot sju dagar före, och mot 1 till 15 dec här. Rör sig kluster och kontroller lika avgör sajtnivån. Ligger klustret kvar under plats 30 medan kontrollerna håller flyttas tyngden till verktygssidorna (plan v3 avsnitt 7).
