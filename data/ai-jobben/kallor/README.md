# Källfiler för artikeln om AI och säkra yrken

Filerna läses av `scripts/ai-jobben/bygg-exponering.mjs`. Alla utom AF 2020 hämtas om med
`node scripts/ai-jobben/hamta-kallor.mjs`. Hämtade 2026-12-10.

| Fil | Källa | Version | Licens |
|---|---|---|---|
| `ilo-wp140-tabell-a1.csv` | ILO Working Paper 140, *Generative AI and Jobs: A Refined Global Index of Occupational Exposure* (Gmyrek m.fl.), bilaga, tabell A1 "ISCO-08 occupations by exposure gradient". Läst ur HTML-versionen https://webapps.ilo.org/static/english/intserv/working-papers/wp140/index.html. DOI 10.54394/HETP0387 | publicerad 2025-05-20 | CC BY 4.0. Vi måste ange ILO som källa och att vi har bearbetat (översatt till SSYK), se METOD.md |
| `scb-nyckel-ssyk2012-isco08-20160905.xlsx` | SCB, Nyckel SSYK 2012 - ISCO-08, https://www.scb.se/contentassets/0c0089cc085a45d49c1dc83923ad933a/webb_nyckel_ssyk2012_isco-08_20160905.xlsx (länkad från scb.se/ssyk) | 2016-09-05, den senaste SCB publicerar | SCB:s öppna data |
| `scb-nyckel-ssyk2012-isco08.csv` | Fliken "Nyckel" ur filen ovan, en rad per SSYK-kod, ISCO-koderna mellanslagsseparerade | samma | samma |
| `af-2020-5-bilaga1-ssyk2.csv` | Arbetsförmedlingen analys 2020:5, *Automatiseringen på den svenska arbetsmarknaden* (Fredrik Mörtberg, 2020-06-22), bilaga 1 "Yrken efter prognostiserad automatiseringsgrad till 2030", s. 10–11. https://arbetsformedlingen.se/download/18.5adf6e0818d401a1f5720db/1707834846991/automatisering-svenska-arbetsmarknaden.pdf | 2020-06-22 | offentlig handling. Handavskriven ur pdf:en; alla 43 gruppnamn stämmer ordagrant med SCB:s SSYK-2-namn, och koden är satt därifrån |
| `daioe-v1.1.0-ssyk2012-2025.csv` | DAIOE: Dynamic AI Occupational Exposure (Engberg m.fl., AI-Econ Lab, Örebro universitet), Zenodo https://doi.org/10.5281/zenodo.22551410, filen `vintage-2025/daioe_ssyk2012.tsv` ur `daioe-v1.1.0-scores.zip`, bara år 2025 och kolumnerna `daioe_g2gen` och `pctl_rank_g2gen`. Hämtad 2026-12-20 med `node scripts/ai-jobben/hamta-kallor.mjs daioe` | 1.1.0, publicerad 2026-10-08 | CC BY 4.0 för datan (LICENSE-DATA i arkivet), MIT för koden. Vi anger källan och att vi har valt ut kolumner och avrundat |
| `af-yrkesbarometer-nationell.json` | Arbetsförmedlingen, yrkesbarometern, https://data.arbetsformedlingen.se/prognoser/yrkesbarometer.json, bara de nationella raderna (`lan` = "00") och de fält vi använder | omgång 2026-2 | CC0 |

## Kontroller vid hämtningen

- ILO-tabellen har 427 ISCO-koder. Saknas: de tre militära (ILO uteslöt dem) och sex "övriga"-koder
  (1439, 3139, 3435, 5249, 7319, 8189) som saknar arbetsuppgifter i den polska klassifikationen ILO byggde på.
- Medel och standardavvikelse jämfördes automatiskt mot ILO:s pdf (WP140_web.pdf). 394 rader var
  identiska; resten kunde inte jämföras automatiskt eftersom pdf:ens radbrytningar förskjuter
  värdena en rad, och stickprov på dem stämmer med HTML-versionen.
- ILO:s publicerade gradient stämmer med ILO:s egen definition (tabell 5) för 423 av 427 koder. De fyra
  avvikande (1311, 1323, 3154, 5245) ligger exakt på gränsen 0,40 och beror på avrundning. Vi använder
  ILO:s publicerade gradient.
- SCB-nyckeln har 429 SSYK-koder, samma som Jobbkartan. Fliken "Grunden" (en rad per yrkesbenämning)
  avviker från fliken "Nyckel" för sju koder (1120, 1361, 1732, 2419, 2642, 2652, 2654). Vi följer
  "Nyckel", som är SCB:s nyckel på fyrsiffernivå.
- AF 2020 finns inte publicerad per fyrsiffrig SSYK-kod. Rapporten säger att prognosen gjordes på
  429 yrken, men bara grupperna på tvåsiffrig nivå är publicerade (sökt i rapporten, uppföljaren
  2021:2, AF:s statistiksidor och data.arbetsformedlingen.se).
