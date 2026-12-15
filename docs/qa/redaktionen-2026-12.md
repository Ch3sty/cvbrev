# QA-logg: redaktionen i stället för påhittade skribenter

Datum: 2026-12-15/16. Gren `feat/redaktionen` från origin/main f46776db. Byggt av Opus 5.5 efter planen och skissen i `docs/design/redaktionen-2026-12/` och ägarens besked (inklusive tilläggen 2026-12-15: cvbrev.se 2023, jobbcoach.ai 2024, brev med på Om oss).

## Gjort

- Helena, Johan och Linda bort: `src/lib/authors.ts`, `/authors/[slug]`, sex bilder i `public/images/jobbcoach/`, sajtkartan, delningsbildskriptet och dess test, förhandsvisningen, färgtestet. Exempelbrevet i `PersonligtBrevExampleButikssaljare.tsx` har en annan påhittad avsändare (Moa Lundgren).
- Avsändaren är redaktionen: `src/lib/seo/granskare.ts` (REDAKTIONEN, ORGANISATION_ID, author och publisher med samma `@id`). Artiklarna (schemat flyttat till `src/lib/artiklar/artikelSchema.ts`), yrkessidorna och insikterna läser härifrån. Startsidans och Om oss Organization har samma `@id`. og `article:author` = "Redaktionen på jobbcoach.ai".
- Hjälten: märket, länken till /redaktionen, datum, lästid och brickan "Granskad {datum}". Ingen h3, inget porträtt.
- Avsändarkortet före FAQ: märket, namnet, meningen ur policyn, rättelseraden (frontmatter `rattelser`), Publicerad, Senast ändrad (bara med `updated`), Senast granskad, länken "Så arbetar redaktionen".
- "Senast granskad": `granskadDatum()` i `src/lib/artiklar/granskadDatum.ts`. Frontmatter `granskad`, annars 2026-11-15 för de 139 artiklar som har underlag i `docs/qa/faktagranskning-2026-11` (listan kopierad till `faktagranskade.ts`, testet håller den lika med mappen), aldrig före publiceringen, annars publiceringsdagen. Aldrig byggdagen.
- /redaktionen: policytexten ordagrant, åtta h2, raden om support@, AboutPage med `about` = organisationen, i sajtkartan och foten.
- Om oss enligt skissen C. Talen räknas en gång per dygn utan `admin_undantagna_konton()` och avrundas nedåt (`omRunt`): konton, slutförda tester (logik + personlighet), inlästa CV och personliga brev. Går undantagen inte att läsa visas inga tal. Startsidans kontotal räknas nu också utan ägare och testkonton.
- Årtal: Om oss historia säger cvbrev.se 2023 och "cvbrev.se blev jobbcoach.ai" vintern 2024; stämpeln och `foundingDate` säger 2024 (jobbcoach.ai). Metabeskrivningarnas "sedan 2023" står kvar. Presssidans "Grundat 2024" orörd.
- 308: `/authors`, `/authors/:slug*` till /redaktionen, `/karriar` till /om-oss. Karriärsidan borttagen (fanns inte i foten eller sajtkartan).
- Twitter/X: `twitter:site` @jobbcoach_ai bort ur layout.tsx, opengraph-metadata.ts och metadata.ts. YouTube i `sociala-konton.ts` (sameAs) och i foten.
- Osanna strängar: "Granskad av HR-experter" (hjälte, signatur), arkivets "granskas av HR-experter och uppdateras varje vecka", elva metabeskrivningar med "Skrivet av rekryteringsexperter" (nu "Granskat av redaktionen"), "Vår erfarenhet" i `bild-i-cv-ja-eller-nej.mdx` och `cv-och-personligt-brev-samma-mall.mdx` (minsta ändring, ingen rubrik eller annan text rörd), "Möt teamet" i Om oss delningstext och schema, startsidans "Bekräftat av medierna" blev "Vad medierna skriver om jobbsök" (artiklarna bekräftar trenden, inte oss).
- "Felen vi ser oftast" står kvar (ägarens besked).

## Tester

- `tsc --noEmit`: rent.
- Full vitest: 482 filer gröna, 3 överhoppade.
- Nya: `src/lib/__tests__/inga-pahittade-personer.test.ts` (namnen, "HR-expert", "Skrivet av rekryteringsexperter", "Senior Karriärcoach", "Chefsrekryterare", `/authors/` och `images/jobbcoach/` finns inte i src/, content/ eller public/; author och publisher är Organization med samma `@id` och ingen Person, på tre utvalda och var tionde artikel), `src/lib/artiklar/__tests__/granskadDatum.test.ts`, omdirigeringstestet utökat med de fyra adresserna.
- `next build --webpack` (NODE_OPTIONS=--max-old-space-size=6144): exit 0, /om-oss och /redaktionen statiska med revalidate 1 dygn.

## 308 lokalt (next start)

`/authors`, `/authors/helena`, `/authors/johan`, `/authors/linda`: 308 till /redaktionen. `/karriar`: 308 till /om-oss. `/redaktionen` och `/om-oss`: 200.

## SEO-diff mot live

Före: `docs/qa/seo-diff/redaktionen-fore-live.json` (live 2026-12-15). Efter: `redaktionen-efter.json` (lokalt bygge). Rapport: `redaktionen-diff.md`. 14 sidor plus /redaktionen. Grinden visar 16 FEL, alla förväntade enligt planen:

- Sju artiklar: hjältens `h3` med personnamnet borta, inga andra rubriker ändrade.
- Fyra artiklar: första bilden var porträttet, är nu artikelbilden med imageAlt (de tre andra gick redan som tillåtna).
- BlogPosting: author Person till Organization (`#organization`, url /redaktionen), publisher med samma `@id`.
- /om-oss: ny h1, rubrikerna enligt skissen C (tidigare "Tre saker vi lovar", "Svenska källor i botten", "Du betalar bara när du behöver mer", "Användarna ville ha mer", "En plattform med fler verktyg" borta), nytt schema. Inga innehållslänkar borta utom ankaret `#vart-team`; nya länkar /redaktionen, /kontakt, /integritetspolicy.
- Startsidan, /artiklar, /verktyg/personlighetstest, yrkessidorna, insikten och /kontakt: inga fel. Ramen har fått /redaktionen. FAQ oförändrade överallt.

Inget undantag är inlagt i `scripts/seo-baslinje`, så grinden mot just den här före-filen visar fallen ovan. De gamla baslinjerna i `scripts/seo-baslinje` nämner fortfarande /authors och porträtten; de räknas som historik.

## Rendering (next start, Chrome, Pixel 7 412 och 1440)

Skärmdumpar granskade mot skissen: artikeln hur-langt-ska-personligt-brev-vara (med updated) och loneforhandling (utan updated), hjälte och avsändarkort; förhandsvisningen med avsändarkortet före och efter en rättelse (exempeltext, bara i förhandsvisningen och som märkt exempel på /redaktionen); /om-oss och /redaktionen hela sidan. Ingen sidled rullning (scrollWidth 412 respektive 1425 med rullningslist), inga konsolfel. Hjälten har ingen h3 kvar.

Avvikelse från skissen: på Om oss står stämpeln "Grundat 2024" ovanför knapparna i stället för under (Hjalte-komponentens ordning). Lämnat som det är.

## Ägarens steg efter deploy

URL-inspektion av de tre /authors-adresserna och /karriar, Rich Results Test på två artiklar, skicka in sajtkartan på nytt. Avläsning enligt planen 4 jan, 18 jan och 15 feb 2027.
