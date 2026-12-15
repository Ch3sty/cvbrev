# QA: /verktyg/personlighetstest omritad och klustrets länkar, 2026-12-15

Gren `feat/verktyg-personlighetstest-v2` (från origin/main 4fe6f298). Bygg och QA: Opus 5.5.

## Vad som byggts

- **Verktygssidan** enligt den godkända skissen (`docs/design/verktyg-personlighetstest-2026-12/`), med den slutliga planens R1 till R7, FAQ 4.5 (13 + 6 frågor, FAQPage ur samma lista), schema 4.7 (featureList, image) och köpknappen 4.6 (`PriserKopKnapp`, `yta="public_personality"`, `plats="personlighetstest"`, `cta` primary i trappan och secondary under exemplet, kampanjtexten via `KampanjVarianter`). Description enligt 4.3 med ägarens ja. Title och H1 orörda. H2-bytet "Så ser dina resultat från det fördjupade testet ut".
- **Sara** räknas överallt ur exempelrapportens `SARA_Z` med produktens funktioner (`sara.ts`, F16).
- **Exempelrapporten** som bläddring med elva sidor (bilder ur rapportmallen, `scripts/personlighet/exempelbilder.ts`, nu med `nr` och 200 px miniatyrer).
- **Ägarens sista ändringar:** trappans pallar som en del av kortet (stort tal, kortbunt och trappsteg som bild, namn och etikett grupperade, kolumnerna stiger 76/38/0 px); "Tre frågor du sannolikt får på en intervju"; "Det här sparas" illustrerat på mörk vägg med fyra scener och en huvudbild, lydelsen ordagrann.
- **SVT struken (ägaren 2026-12-15):** ingen SVT-siffra, ingen SVT-länk och ingen annan källa i dess ställe, varken i H3 "Hur säkert är ett personlighetstest?", i FAQ eller i schemat. Rubriken står kvar. Stycket är R1 utan SVT: "Ett test är aldrig säkrare än påståendena och jämförelsen bakom det, och i en rekrytering vägs resultatet ihop med intervju och referenser. Därför visar vi var du troligen ligger, inte ett exakt tal, och hur säkert svaret är efter 20, 50 och 120 påståenden." FAQ-svaret om tillförlitlighet säger samma sak. Ett test vaktar att SVT inte står på sidan.
- **L1:** raden "Snabbtestet är första steget i vårt personlighetstest, ..." i `Personlighetsprov` i artikelläget, i alla lägen och i HTML:en, inte på verktyget, mätt med `personality_tool_link_clicked { source_slug }`.
- **L2, L3, L4, L6, Alva-länken (L5 första halvan)** som nya meningar ordagrant ur planen. T8 (färglänken i arbetspsykologiska-tester) ingår inte (uppdraget: inga färglänkar från logik- och intervjuartiklar).
- **Guiden T1 till T4:** H3 Hogan och H3 Thomas sist i "Vanliga personlighetstest i svensk rekrytering", H2 "Färgtester och DISC i rekrytering" efter "Big Five mot typtester" med länken "personlighet och färg", två FAQ sist i `faq:` och `<FAQItem>`, och en egen källrad. Fakta lästa i dag på Hogans och Thomas egna sidor; Thomas sidor säger olika om HPTI:s antal drag och påståenden, så texten säger bara att HPTI bygger på femfaktormodellen och tar under tio minuter. Adda- och Akavia-uppgifterna är desamma som i färghubben.
- **Alva-flytten** som egen commit med den gamla texten i commit-meddelandet.

## Verifiering (en gång, när allt var klart)

- **tsc:** rent.
- **vitest:** 480 filer, 6 039 test gröna. Kontrakten för sidan uppdaterade till besluten (R3, R4, H2-bytet, elva sidor, sex nya FAQ, FAQ och FAQPage lika, ingen SVT-uppgift). Provets spärrtest tillåter bara de två exempelfrågorna i F9; trappans bild visar bara början på frågorna. Nytt test för L1 (raden finns i artiklarna, inte på verktyget, mäts med slug).
- **Bygge:** `next build --webpack` med 6 GB, exit 0. Sidan statisk (CDN, 1 dygn), inget läses per besökare på servern.
- **SEO-diff mot live** (15 sidor: verktyget, guiden, de sex artiklarna med nya länkar, Alva-logiksidan och de åtta sidorna med snabbtestet inbäddat): `docs/qa/seo-diff/verktyg-personlighetstest-2026-12-diff.md`, **Fel 0**. Undantag i `scripts/seo-baslinje/verktyg-personlighetstest-2026-12-undantag.json`: description (4.3), H2-bytet, WebApplication och FAQPage, guidens tre nya rubriker, guidelänken bort från Alva-logiksidan. Inga andra rubriker, FAQ-frågor eller länkar borta. Verktyget 2 461 → 3 588 ord, 13 → 19 FAQ, guiden 3 957 → 4 420 ord. Alla åtta inbäddningar fick +17 ord (L1-raden i HTML:en).
- **Rendering** (produktionsbygget, Pixel 7 412 px och 1440, ljust och mörkt): ingen horisontell skroll, inga konsolfel i produktionsbygget. På Pixel 7 syns provets första påstående utan skroll (faktaraden och provets ingång, vars text står ordagrant i hjältens ingress, visas från 900 px; texten finns kvar i HTML:en). Bläddringen klicktestad (pil, miniatyr), lägesväljaren och kravprofilväljaren fungerar. Guiden, Alva-logiksidan och logiska-tester renderade: L1-raden under panelen, Hogan och Thomas, färgavsnittet, Alva-avsnittets två stycken och L6-meningen står rätt.
- **Mörkt läge:** publika sidor står i ljust läge (globals.css, `data-p3-sida`); i mörkt läge blir bara provets panel mörk, som på live i dag. Ingen egen mörk version av sidan byggd.
- **Jämfört med skissen:** sektionsordning, form och text som skissen, med planens rättelser. Avvikelser: pallarna omritade enligt ägarens ändring 1; "Det här sparas" på mörk vägg med illustrationer (ändring 3); exempelrapportens elva sidor är bilder ur rapportmallen, inte HTML (skissens egen anteckning); yrkesområdena i telefon 2 är de produkten själv visar för Saras snabbtest (Hotell, restaurang, storhushåll med flera), inte skissens.

## Kvar för samordnaren

- Push och deploy. Planen ville L1 i ett eget släpp 2026-12-30 (MAP-fönstret); här ligger allt i samma deploy enligt uppdraget.
- Ägaren: indexeringsbegäran för verktyget och `/artiklar/alva-labs-personlighetstest` i Search Console (planen 5 punkt 3, alva-flytt 4.1).
- Schema `image` pekar på `/verktyg/personlighetstest/opengraph-image-putrxx`, Nexts fasta suffix för segmentet (kontrollerat i bygget). Byts sökvägen eller Next-versionen ska adressen kontrolleras igen.
