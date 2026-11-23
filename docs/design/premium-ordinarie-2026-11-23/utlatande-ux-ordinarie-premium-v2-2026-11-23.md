## Besked UX: Premium utan kampanj, version 2 (2026-11-23)

**Kort:** Ja till sju av åtta beslut som de står. LinkedIn-knappen ska byta text, och fem saker ska rättas i bygget. Ingen ny ritning behövs före bygget, men bygget får inte gå live medan en kampanj pågår.

Underlaget: art directorns rapport, renderingarna i `foto2` (jag har tittat på köpsteget i 320, 360 och 412, ljust och mörkt, start i 412, 768 och 1440, verktygsön, LinkedIn, prissidan i 320 och 412 och prenumerationssidan i 412 och 1440), skissens CSS och `kopsteg.css`. Inget är klicktestat.

---

### 1. Remsan i köpsteget under 440 px
**Ja.** Påståendet stämmer. `kopsteg.css` lägger plattorna i två lika spalter (`1fr 1fr`), men "Rekryteringstester" är ett ord som inte kan brytas, så vänstra spalten tar sin bredd och den högra trycks ut. Väggen har `overflow: hidden` och klipper den. Det syns i bilderna `kt-idag-360` och `kt-idag-320`.

Gränsen 440 är rätt: alla telefoner får samma form, i stället för en brytpunkt mitt bland telefonbredderna. Remsan liknar också lappen köparen nyss tryckte på, och ser inte ut som fyra knappar.

### 2. Samma ordning i lappen på dator
**Ja.** Knappen hamnar direkt under priset överallt, som på prissidans lapp, och delarna blir en talong under perforeringen. En ordning är lättare att känna igen än två.

### 3. Lappen på längden vid 700 till 999 px och på prenumerationssidans dator
**Ja, med en rättning på prenumerationssidan.** Vid 768 löser det problemet med ett jättepris i en 700 px bred lapp (bilden `start-o-ny-768`).

Rättningen: i inloggat läge börjar "dator" vid 1024 px, och då är lappen bara cirka 700 px bred. Köpdelen tar 448 px, så talongen blir runt 190 px med listan i två spalter. Det går inte ihop, och det är inte renderat. Se punkt 9.

### 4. "Allt i Premium" i talongen på prenumerationssidan
**Ja.** Det är sidan där en inloggad gratisanvändare bestämmer sig, så hela listan hör hemma där. Etiketten är prissidans egen, och knappen ligger ändå överst.

### 5. Glasknappen "Optimera min profil" på LinkedIn-sidan
**Ändra så här: knappen heter "Skapa konto gratis".** Dagens text lovar något kontot inte kan göra, och förklaringen står i liten text under. "Skapa konto gratis" finns redan som lydelse på prissidan.

Kan texten inte ändras i den här omgången (SEO eller copy säger nej) är glasknappen godkänd som den står. Den är bättre än dagens kopparknapp med samma löfte.

### 6. Telefonknappens plats på prissidan
**Ja.** Rubrik med pris, vad som ingår, knappen, och sedan "Ingen bindningstid" som lugnande rad direkt under. Knappens nederkant ligger 426 px ned vid 412, alltså i första skärmen.

### 7. Fast färg på knappens klack i mörkt läge
**Ja, och ge väggens kopparkant samma färg.** I `kop-mork-ny-1440` och `kt-mork-b-412` är knappens klack rättad, men väggens nederkant är fortfarande ljust persikofärgad av samma skäl.

### 8. Prissidans h1
**Ja, godtagbart.** Tre rader vid 412 och 360 är lika många som i dag, men brytningen hamnar nu mellan namnet och priset i stället för mitt i "149 kr". Fyra rader vid 320 är en ovanlig bredd, och inget klipps.

---

### 9. Före bygget

**Ingen ny ritning krävs.** Det här får byggaren lösa mot skissens mönster, med en skärmdump per punkt till saas-lead:

| Vad | Regel för byggaren |
|---|---|
| **Köpsteget vid 320** | Bilden `kt-b-320` visar fyra staplade plattor, inte remsan, fast CSS:en säger remsa under 440. Remsan ska gälla ända ned till 320. Staplade plattor tar över 220 px och trycker ned korten under foten. |
| **Prenumerationssidan, 1024 till cirka 1279 px** | Lappen på längden och listan i två spalter bara när lappen själv är minst cirka 900 px bred. Annars stående lapp som i telefon. Skärmdump vid 1024 och 1280. |
| **Mörkt läge, köpsteget** | Väggens kant enligt punkt 7. Den tomma kryssrutan är mörkgrå på mörk botten i `kt-mork-b-412` och behöver en synlig kant. |
| **Prissidans telefonknapp vid 320** | Texten bryts på två rader med "månaden" ensam. 15 px text under 360 px, som lappens knapp redan har. |
| **De fyra orenderade verktygssidorna** | Samma komponent som Jobbmatchning. Längsta knapptexten är "Analysera mitt CV gratis". Skärmdump vid 412 och 1440 av var och en. |
| **Köpsteget vid 768** | Ingen ändring i version 2, det är dagens enspaltiga form. En skärmdump räcker. |
| **Prenumerationssidan i spårläge** | Samma lapp med kundens egen rubrik och textrad mellan pris och knapp. Knappen byter pris direkt utan köpsteg, så raden om avräkningen (`KONTO.bytPrisrad`) måste stå kvar intill knappen. |

**Kräver ny ritning, men inte före det här bygget:**
- **Verktygsön i kampanjläge.** Knappraden lämnar köpdelen, och kampanjens biljett är ritad med knappen inuti.
- **Prenumerationssidan under kampanj.** I dag visar den 149 kr också under kampanj (`kopKnapp()` utan kampanj), så den nya lappen blir inte sämre än dagens. Men kampanjpriset ska inte saknas där nästa gång.

**Ett villkor för driftsättningen:** verktygsöns nya markup får inte gå live medan en kampanj pågår, alltså inte före natten mot 1 december. Annars måste kampanjläget på verktygssidorna kontrolleras i bild först. Jag har inte sett hur dagens kampanj-CSS beter sig mot den nya markupen.

**Kan vänta:**
- Verktygsöns prislapp har ingen väg till prissidan. På Jobbmatchning leder länken till CV-exempel. En länk "Se vad som ingår" är en fråga för SEO.
- "Grundnivå" klipps i artikelns slutkort vid 360. Det finns redan i dag.

### Inte sett
- Ingen riktig telefon och ingen inloggad sida. Köpsteget och prenumerationssidan är ritade ur koden.
- Sajtens riktiga topprad vid 320 är inte mätt, skissen har en förenklad kopia.
- Lappen på längden är bara renderad vid 768, inte vid 700 och 999.

### Filer
- `C:\Users\chris\AppData\Local\Temp\claude\dceaf5763afec129\2f505274-a60e-456c-8335-21ea685ee053\scratchpad\rapport-art-director-ordinarie-premium-v2-2026-11-23.md`
- `C:\Users\chris\cvbrev-publikt3\docs\design\skiss-ordinarie-premium-2026-11-23.html` (förslagets CSS från rad 1755, prenumerationssidan från rad 1804)
- `C:\Users\chris\cvbrev-publikt3\src\app\dashboard\valj-spar\kopsteg.css` (rad 14 och 28)
- `C:\Users\chris\AppData\Local\Temp\claude\dceaf5763afec129\2f505274-a60e-456c-8335-21ea685ee053\scratchpad\ord-skiss\foto2\matt.json`
