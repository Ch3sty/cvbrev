/**
 * /verktyg/personlighetstest i publikt omgång 3 (skissen personlighetstest,
 * docs/design/publikt-omgang3/sidor/personlighetstest.html, noten
 * noter/personlighetstest.md, SEO:s besked avsnitt 11).
 *
 * Byggd med grundens komponenter (src/components/publikt/v3). Provet är det
 * lyfta kortet: samma fungerande Personlighetsprov som i artiklarna
 * (serverrenderat första påstående, fem svar i HTML:en). Exempelprofilen
 * (Sara) läses genom tolkningens riktiga funktioner och kravprofilerna ur
 * KRAVPROFILER (src/lib/personlighet/smakprov-tolkning.ts). Mätarna visar
 * bandord, aldrig siffror 1 till 5 (SEO: FAQ-svaret säger bandord).
 *
 * Kravprofilvalet fungerar utan JavaScript: sex radioknappar, och varje
 * faktorkort har sex mätare i HTML:en där CSS visar den som hör till valet.
 * Rubrikerna (H3 per faktor) står en gång.
 *
 * Inloggade skickas till hela testet med 50 påståenden (spec avsnitt 6).
 */
import RedirectLoggedIn from '@/components/auth/RedirectLoggedIn'
// Direkt import, inte via mdx-klientens next/dynamic: den dynamiska
// omslutningen gav olika useId på server och klient.
import Personlighetsprov from '@/components/artiklar/personlighetsprov/Personlighetsprov'
import { SIDA } from '@/components/artiklar/personlighetsprov/personlighetsprov-copy'
import { GRUNDTEST_HREF } from '@/lib/intervju/lankar'
import { SALD_PLAN, paketKort, prisPeriod } from '@/lib/plans/plans'
import { ANTAL_PASTAENDEN } from '@/lib/personlighet/smakprov-pastaenden'
import { MedKampanjPris } from '@/components/kampanj/Kampanj'
import { PERSONLIGHET_PROV_MINUTER, TESTTAL } from '@/components/publikt/testtal'
import Djur from '@/components/personlighet/Djur'
import FargkortSuddat from '@/components/personlighet/FargkortSuddat'
import PersMatare from '@/components/personlighet/Matare'
import { BAND } from '@/lib/personlighet/band'
import { ANTAL_YRKESOMRADEN, NIVAER } from '@/lib/personlighet/innehall'
import { jamforelseKalla, provJamforelse } from '@/lib/personlighet/jamforelse'
import { priorVersion } from '@/lib/personlighet/norm'
import { exempelrapportHref } from '@/lib/personlighet/rapport/lankar'
import { EXEMPEL_BILD_MATT, EXEMPEL_BILDER } from '@/lib/personlighet/rapport/exempelbilder'
import type { BigFiveScores } from '@/lib/personalityTest/types'
import { bandFor, DIMENSION_FACETER, DIMENSION_META, DIMENSION_TEXTS, FACET_META } from '@/lib/personalityTest/insights'
import { ITEMS_GRUND } from '@/lib/personalityTest/itemsGrund'
import type { Dimension } from '@/lib/personalityTest/types'
import { KRAVPROFILER, LASNING, bandOrd, faktorUtfall, segment, visadPoang, type Faktor } from '@/lib/personlighet/smakprov-tolkning'
import { SKALA } from '@/lib/personlighet/smakprov-pastaenden'
import Link from 'next/link'
import {
  Sida,
  Hjalte,
  Lyft,
  Sektion,
  SektionHuvud,
  Chip,
  Nr,
  Faq,
  Bocklista,
  Knapp,
  Knapprad,
  TextLank,
  Svav,
  Dorr,
  Ikon,
} from '@/components/publikt/v3'
import './personlighetstest.css'

const URL = 'https://www.jobbcoach.ai/verktyg/personlighetstest'
const T = TESTTAL
const PRIS = prisPeriod(SALD_PLAN)

/** Snabbtestets tid i ord (beslut-premium 5.1: TESTTAL och PERSONLIGHET_PROV_MINUTER är den enda sanningen). */
const TAL_ORD = ['noll', 'en', 'två', 'tre', 'fyra', 'fem', 'sex', 'sju', 'åtta', 'nio', 'tio']
const PROV_MIN_ORD = TAL_ORD[PERSONLIGHET_PROV_MINUTER] ?? String(PERSONLIGHET_PROV_MINUTER)
const versal = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

/** Tillägg P5 (skissen I1): Saras exempel efter snabbtestet, Vänlighet troligen mer omtänksam. */
const SARA_PROV_Z = 1.1
/** Snabbtestets jämförelse, sann för provnormens version (src/lib/personlighet/jamforelse.ts). */
const PROV_JAMFORELSE = provJamforelse(jamforelseKalla(priorVersion('prov')))
/** Trappans band: samma personlighetsdrag hos samma person efter 20, 50 och 120 (skissen I1, I2). */
const TRAPPANS_Z = -0.2

const STEG = [
  {
    rubrik: 'Svara på tjugo påståenden',
    text: 'Fyra per faktor, på samma femgradiga skala som MAP och de flesta test i svensk rekrytering. Tänk på hur du är på jobbet och ta första rimliga svaret.',
  },
  {
    rubrik: 'Se profilen direkt',
    text: 'Du får de fem faktorerna med ett bandord (hög, mitt emellan eller låg) och en mening per faktor om hur en rekryterare läser den.',
  },
  {
    rubrik: 'Spara den med ett gratiskonto',
    text: 'Då ser du profilen läst mot sex vanliga kravprofiler, vad du kan säga på intervjun och vilka påståenden som var omvända.',
  },
  {
    rubrik: 'Gör hela testet',
    text: 'I kontot finns hela testet med femtio påståenden, gratis. Det ger profilen du kan ta med dig till intervjun.',
  },
]

const FAKTORER: { rubrik: string; text: string; faktor: Faktor }[] = [
  { rubrik: 'Samvetsgrannhet', faktor: 'conscientiousness', text: 'Struktur, noggrannhet och att göra klart det man lovat. Väger tungt i ekonomi, administration och ledarroller.' },
  { rubrik: 'Utåtriktning', faktor: 'extraversion', text: 'Var du hämtar energi: i möten med människor eller i eget arbete. Väger tungt i sälj och kundkontakt.' },
  { rubrik: 'Stabilitet', faktor: 'stability', text: 'Hur du hanterar press och motgångar. Hög stabilitet är detsamma som låg särbarhet i testets egna termer.' },
  { rubrik: 'Vänlighet', faktor: 'agreeableness', text: 'Samarbete, omtanke och hur rakt du säger ifrån. Väger tungt i vård, omsorg och team med mycket samarbete.' },
  { rubrik: 'Öppenhet', faktor: 'openness', text: 'Nyfikenhet på nya arbetssätt och idéer. Väger tungt där verktyg och metoder byts ofta, som i IT.' },
]

/** Faktorns "i arbetet"-text per namn, till tydligaste draget i resultatet. Samma text som avsnittet De fem faktorerna. */
const I_ARBETET: Record<string, string> = Object.fromEntries(FAKTORER.map((f) => [f.rubrik, f.text]))

const FAQ = [
  {
    q: 'Är personlighetstestet gratis?',
    a: 'Ja. Provet med tjugo påståenden kräver inget konto. Med ett gratiskonto sparar du profilen och får hela tolkningen, och hela testet med femtio påståenden ingår också gratis.',
  },
  {
    q: 'Vilken modell bygger testet på?',
    a: 'Femfaktormodellen, även kallad Big Five. Det är samma modell som MAP från Assessio och de flesta personlighetstest i svensk rekrytering bygger på. Faktorerna är samvetsgrannhet, utåtriktning, stabilitet, vänlighet och öppenhet.',
  },
  {
    q: 'Räcker tjugo påståenden för en profil?',
    a: 'Tjugo påståenden ger en riktning, inte ett exakt tal. Därför visar vi bandord i stället för poäng. Vill du ha en profil du kan lita på gör du hela testet med femtio påståenden i kontot.',
  },
  {
    q: 'Vad är omvända påståenden?',
    a: 'Hälften av påståendena är formulerade åt andra hållet, så att "stämmer inte" ger högt värde på faktorn. Det är så ett test ser om du svarar konsekvent. Efter att du skapat ett konto ser du vilka tio som var omvända och hur konsekvent du svarade.',
  },
  {
    q: 'Kan jag öva inför ett skarpt personlighetstest?',
    a: 'Du kan vänja dig vid formatet, och det är värt det. Svaren ska däremot vara ärliga: de flesta test har en indikator som flaggar tillrättalagda svar, och den som svarar sig in i fel roll hamnar på en arbetsplats där hen trivs sämre.',
  },
  {
    q: 'Vad ingår om jag betalar?',
    a: `Grundtestet med femtio påståenden är gratis. Med ${paketKort()}, ${prisPeriod(SALD_PLAN)}, ingår det fördjupade testet med 120 påståenden och 30 delfaktorer, och intervjuprovet utan tak.`,
  },
  // Tillägg 2026-12-14 (plan personlighetstest 4.7). Tiderna ur testConfig.
  {
    q: 'Hur lång tid tar personlighetstestet?',
    a: `Provet med tjugo påståenden tar två till tre minuter. Hela testet med femtio påståenden tar högst ${TESTTAL.personlighetGrund.minuter} minuter för de flesta, och det fördjupade testet med 120 påståenden ungefär ${TESTTAL.personlighetFordjupad.minuter}.`,
  },
  {
    q: 'Vad ser rekryteraren av mitt resultat?',
    a: 'Ingenting. Resultatet är ditt. Rekryterarens eget test, till exempel MAP, gör du i rekryteringen. Vårt test visar hur en rekryterare brukar läsa en sådan profil, så att du vet vad du kan få frågor om.',
  },
  {
    q: 'Varifrån kommer påståendena?',
    a: 'Provets tjugo påståenden är skrivna för arbetslivet. Hela testet och det fördjupade testet bygger på International Personality Item Pool (IPIP), en fri samling påståenden för femfaktormodellen som forskare får använda, översatt till svenska.',
  },
  {
    q: 'Kan jag göra testet flera gånger?',
    a: 'Ja. Provet utan konto kan du göra tre gånger per dygn. Hela testet går att göra om i kontot, och tidigare resultat sparas. Profilen rör sig långsamt, så det är mest värt att göra om inför en ny rekrytering.',
  },
  {
    q: 'Vad är skillnaden mellan provet och hela testet?',
    a: 'Provet har tjugo påståenden och visar ett bandord och en rad per faktor. Hela testet har femtio påståenden och visar fem nivåer per faktor, från tydligt mindre till tydligt mer än de flesta, med styrkor, det att vara medveten om, hur faktorn märks i arbetslivet, profilen mot sex kravprofiler och intervjutips för din profil.',
  },
  // Tillägg P5 (skissen I1): två frågor sist, i FAQPage-schemat genom samma lista.
  {
    q: 'Hur många påståenden behöver jag svara på?',
    a: 'Tjugo räcker för en första bild. Med femtio i ett gratiskonto får du ett resultat du kan lita på, och Personlighetstest Fördjupat med 120 ger det säkraste och utförligaste svaret. Svaren från snabbtestet följer med, så du börjar aldrig om.',
  },
  {
    q: 'Vad är min färg och mitt djur?',
    a: 'En förenklad bild av två av dina fem personlighetsdrag: hur utåtriktad du är och hur rak eller omtänksam du är mot andra. De räknas fram ur snabbtestet och syns med ett gratiskonto.',
    // T7 (plan-artiklar-personlighet P8), tidigarelagd av ägaren 2026-12-15: länk efter svaret; svaret och schemat orörda.
    lank: { text: 'Läs mer om färgerna och vad de betyder', href: '/artiklar/personlighet-farg' },
  },
]

/** Exempel ur hela testet (IPIP, fri källa), ett per faktor. Läses ur itemsGrund, skrivs aldrig av. */
const EXEMPEL_ID: { id: string; faktor: string }[] = [
  { id: 'g-21', faktor: 'Samvetsgrannhet' },
  { id: 'g-01', faktor: 'Utåtriktning' },
  { id: 'g-31', faktor: 'Stabilitet' },
  { id: 'g-11', faktor: 'Vänlighet' },
  { id: 'g-41', faktor: 'Öppenhet' },
]
const EXEMPEL_PASTAENDEN = EXEMPEL_ID.map((e) => ({ ...e, text: ITEMS_GRUND.find((i) => i.id === e.id)?.text ?? '' })).filter((e) => e.text)

/** Faktorerna med engelska namnet, för avsnittet om femfaktormodellen. */
const BIG_FIVE: { namn: string; engelska: string; text: string }[] = [
  { namn: 'Samvetsgrannhet', engelska: 'Conscientiousness', text: 'struktur, noggrannhet och uthållighet' },
  { namn: 'Utåtriktning', engelska: 'Extraversion', text: 'hur mycket energi du får av andra människor' },
  { namn: 'Känslomässig stabilitet', engelska: 'Neuroticism, vänd skala', text: 'hur lugn du förblir under press' },
  { namn: 'Vänlighet', engelska: 'Agreeableness', text: 'samarbete, omtanke och hur rakt du säger ifrån' },
  { namn: 'Öppenhet', engelska: 'Openness', text: 'nyfikenhet på nya idéer och arbetssätt' },
]

/** Faktorerna i tabellen över läsningarna, i provets ordning. */
const LAS_ORDNING: { faktor: Faktor; namn: string }[] = FAKTORER.map((f) => ({ faktor: f.faktor, namn: f.rubrik }))

/** Delfaktorerna per dimension, i provets ordning av faktorer. */
const FACETT_ORDNING: Dimension[] = ['conscientiousness', 'extraversion', 'neuroticism', 'agreeableness', 'openness']

/** Exempelkortet ur hela testet: öppenhet, låg. */
const EXEMPELKORT = DIMENSION_TEXTS.openness.low

/** Leverantörernas test, med längd enligt leverantören (siffrorna ur artiklarna). */
const LEVERANTORER: { namn: string; text: string; tid: string; href: string; lank: string }[] = [
  {
    namn: 'MAP från Assessio',
    text: 'Ett av de vanligaste personlighetstesten i svensk rekrytering, byggt på femfaktormodellen.',
    tid: '20 till 40 minuter',
    href: '/artiklar/map-test-personlighetstest',
    lank: 'MAP-testet från Assessio',
  },
  {
    namn: 'Alva Labs',
    text: 'Kommer ofta i samma utskick som Alvas logiktest, och läses mot rollens kravprofil.',
    tid: 'cirka 15 minuter',
    href: '/artiklar/alva-labs-personlighetstest',
    lank: 'Alva Labs personlighetstest',
  },
  {
    namn: 'Aon och cut-e',
    text: 'ADEPT-15 och cut-e:s personlighetsformulär, vanliga hos större arbetsgivare.',
    tid: 'cirka 30 minuter',
    href: '/artiklar/aon-cut-e-test',
    lank: 'Aon och cut-e',
  },
]

/** Saras profil, exempel. Samma nivåer som exemplet på /verktyg/rekryteringstester. */
const SARA: BigFiveScores = { conscientiousness: 88, extraversion: 26, neuroticism: 28, agreeableness: 58, openness: 52 }
const FORVALD_KRAVPROFIL = 'Ledarskap och projektledning'

/** Kravets spann på skalan 0 till 100, ur bandgränserna (bandFor: låg under 40, hög från 70). */
function kravSpann(krav: 'hog' | 'mittPlus'): [number, number] {
  return krav === 'hog' ? [70, 100] : [40, 100]
}

/** Mätaren för en faktor mot en kravprofil: spannet streckat, Saras värde som punkt, utfallet som chip. Inga siffror. */
function Matare({ faktor, profilIndex, forvald }: { faktor: Faktor; profilIndex: number; forvald: boolean }) {
  const profil = KRAVPROFILER[profilIndex]
  const regel = profil.regler.find((r) => r.faktor === faktor)
  const p = visadPoang(SARA, faktor)
  const band = bandFor(p)
  const passar = regel ? (regel.krav === 'hog' ? band === 'high' : band !== 'low') : true
  const spann = regel ? kravSpann(regel.krav) : null
  const etikett = `Exempel: Saras värde är ${bandOrd(band).toLowerCase()}. ${
    regel ? `${profil.namn} frågar efter ${regel.krav === 'hog' ? 'hög' : 'mitt emellan eller hög'}.` : `${profil.namn} ställer inget krav på faktorn.`
  }`
  return (
    <div className={['pt-matt', !passar ? 'pt-fraga' : '', forvald ? 'pt-forvald' : ''].filter(Boolean).join(' ')} data-k={profilIndex}>
      <div className="pt-matt-topp">
        {bandOrd(band)}
        <Chip typ={!regel ? 'ton' : passar ? 'gratis' : 'koppar'}>{!regel ? 'Inget krav i den här profilen' : passar ? 'Passar kravprofilen' : 'Räkna med en fråga'}</Chip>
      </div>
      <div className="pt-spann" role="img" aria-label={etikett}>
        {spann ? <span className="pt-krav" style={{ left: `${spann[0]}%`, right: `${100 - spann[1]}%` }} /> : null}
        <span className="pt-du" style={{ left: `${p}%` }} />
      </div>
      <div className="pt-axel" aria-hidden="true">
        <span>Låg</span>
        <span>Mitt emellan</span>
        <span>Hög</span>
      </div>
    </div>
  )
}

export default function PersonlighetstestSida() {
  const webAppSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Jobbcoach.ai Personlighetstest',
    url: URL,
    description: SIDA.description,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web browser',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'SEK', description: 'Gratis, utan konto' },
    isAccessibleForFree: true,
    inLanguage: 'sv',
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }

  const utfall = faktorUtfall(SARA)
  const tydligast = utfall[0]
  const utslag = utfall.filter((u) => u.band !== 'mid').slice(0, 2)
  const forvald = Math.max(0, KRAVPROFILER.findIndex((k) => k.namn === FORVALD_KRAVPROFIL))

  return (
    <>
      <RedirectLoggedIn to={GRUNDTEST_HREF} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <Sida farg="tran" className="pt-sida">
        <Hjalte
          // BreadcrumbList påslaget 2026-12-14 (plan personlighetstest 4.8, SEO).
          brodsmulorSchema
          brodsmulor={[
            { name: 'Hem', href: '/' },
            { name: 'Verktyg', href: '/funktioner' },
            { name: 'Personlighetstest', href: '/verktyg/personlighetstest' },
          ]}
          etikett="Personlighetstest, femfaktormodellen"
          h1={SIDA.h1}
          varde={
            <>
              Tjugo påståenden på samma modell som MAP och de flesta test i svensk rekrytering. Du får din profil direkt och en rad per
              faktor om hur en rekryterare läser den. <b>Inget konto, ungefär {PROV_MIN_ORD} minuter.</b>
            </>
          }
          knappar={
            <>
              <Knapp href="#provet" pil>
                Gör provet nu
              </Knapp>
              <TextLank href="#faktorerna">Så läser rekryteraren profilen</TextLank>
            </>
          }
          brickor={[
            { tal: String(ANTAL_PASTAENDEN), text: 'påståenden' },
            { tal: `${PERSONLIGHET_PROV_MINUTER} min`, text: 'ungefär' },
            { tal: String(FAKTORER.length), text: 'faktorer i profilen' },
          ]}
          bild={
            <div
              className="pt-hbild"
              role="img"
              aria-label="Exempel: Sara Lindströms profil med fem faktorer, hennes tydligaste drag och en fråga hon kan få på intervjun"
            >
              <Svav className="pt-drag" gungar>
                <em>Ditt tydligaste drag</em>
                <b>
                  {tydligast.bandOrd} {tydligast.namn.toLowerCase()}
                </b>
              </Svav>
              <div className="pt-profil">
                <em>Din profil, exempel</em>
                <b>Fem faktorer med bandord</b>
                {FAKTORER.map((f) => {
                  const p = visadPoang(SARA, f.faktor)
                  const seg = segment(p)
                  return (
                    <div className="pt-frad" key={f.faktor}>
                      <b>{f.rubrik}</b>
                      <span className="p3-chip">{bandOrd(bandFor(p))}</span>
                      <span className="pt-skala">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <i key={s} className={s < seg ? 'pt-pa' : s === seg ? 'pt-nu' : undefined} />
                        ))}
                      </span>
                    </div>
                  )
                })}
              </div>
              <Svav className="pt-fragasv" gungar sen>
                <em>Rekryteraren lär fråga</em>
                <b>{tydligast.lasning}</b>
              </Svav>
            </div>
          }
          lyft
        />

        {/* Provet: sidans första handling, det fungerande provet ur artiklarna */}
        <Lyft id="provet" etikett="Personlighetsprovet">
          <div className="pt-prov">
            <div className="pt-prov-panel">
              <Personlighetsprov slug="verktyg/personlighetstest" sida iArbetet={I_ARBETET} />
            </div>
            <div className="pt-efter">
              <p className="p3-ey">Det här får du</p>
              <ul>
                <li>
                  <i>
                    <Ikon namn="bock" />
                  </i>
                  <div>
                    Profilen direkt<span>Fem faktorer med bandord: hög, mitt emellan eller låg.</span>
                  </div>
                </li>
                <li>
                  <i>
                    <Ikon namn="bock" />
                  </i>
                  <div>
                    En rad per faktor<span>Så läser en rekryterare den.</span>
                  </div>
                </li>
                <li>
                  <i className="pt-las">
                    <Ikon namn="las" />
                  </i>
                  <div>
                    Profilen mot sex kravprofiler<span>Med ett gratiskonto.</span>
                  </div>
                </li>
                <li>
                  <i className="pt-las">
                    <Ikon namn="las" />
                  </i>
                  <div>
                    Vad du kan säga på intervjun<span>Med ett gratiskonto.</span>
                  </div>
                </li>
                {/* Tillägg P5 (skissen I1): färg och djur, samma villkor som raderna ovan. */}
                <li className="pt-nyrad">
                  <i className="pt-las pt-silhuett">
                    <Djur farg="mittemellan" storlek={26} className="pers-silhuett" />
                  </i>
                  <div>
                    Din färg och ditt djur<span>Räknas fram ur dina svar och syns när du skapar ett gratiskonto.</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </Lyft>

        {/* Tillägg 2026-12-14, plan 4.2: exempel på påståenden i hela testet */}
        <Sektion id="exempel-pastaenden">
          <SektionHuvud
            etikett="Så ser frågorna ut"
            rubrik="Exempel på påståenden i testet"
            varde="Här är fem påståenden ur hela testet, ett per faktor. Du tar ställning till varje påstående på samma femgradiga skala som i provet."
          />
          <div className="pt-exempel">
            <table className="pt-tabell">
              <thead>
                <tr>
                  <th scope="col">Påstående</th>
                  <th scope="col">Faktor</th>
                </tr>
              </thead>
              <tbody>
                {EXEMPEL_PASTAENDEN.map((e) => (
                  <tr key={e.id}>
                    <td>{e.text}</td>
                    <td>{e.faktor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <ol className="pt-skalrad" aria-label="Skalan i testet">
              {SKALA.map((s) => (
                <li key={s.value}>
                  <b>{s.value}</b>
                  <span>{s.label}</span>
                </li>
              ))}
            </ol>
            <p className="p3-text">
              Hälften av påståendena är formulerade åt andra hållet, så att ett högt svar ger ett lägre värde på faktorn. Det är så testet ser om du
              svarar konsekvent. Tänk på hur du är på jobbet, och ta första rimliga svaret.
            </p>
            <p className="p3-text">
              Fler exempel, med vad det betyder om du instämmer, finns i{' '}
              <Link href="/artiklar/personlighetstest-jobb-guide">guiden om personlighetstest vid rekrytering</Link>.
            </p>
          </div>
        </Sektion>

        {/* Så fungerar det: stegen som väg med en bild var */}
        <Sektion id="sa-funkar-det">
          <SektionHuvud etikett="Från kryss till profil" rubrik="Så fungerar det" varde="Från tjugo kryss till en profil du kan ta med dig in i intervjun." />
          <ol className="pt-vag">
            {STEG.map((s, i) => (
              <li key={s.rubrik}>
                <Nr typ={i === 3 ? 'koppar' : 'ton'}>{i + 1}</Nr>
                <h3 className="p3-h3">{s.rubrik}</h3>
                <p>{s.text}</p>
                <div className="pt-stegbild" aria-hidden="true">
                  {i === 0 ? (
                    <span className="pt-b-likert">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <i key={n} className={n === 4 ? 'pt-v' : undefined}>
                          {n}
                        </i>
                      ))}
                    </span>
                  ) : i === 1 ? (
                    <span className="pt-b-profil">
                      {FAKTORER.map((f) => {
                        const seg = segment(visadPoang(SARA, f.faktor))
                        return (
                          <span key={f.faktor}>
                            {[1, 2, 3, 4, 5].map((n) => (
                              <i key={n} className={n < seg ? 'pt-pa' : n === seg ? 'pt-nu' : undefined} />
                            ))}
                          </span>
                        )
                      })}
                    </span>
                  ) : i === 2 ? (
                    <span className="pt-b-krav">
                      {KRAVPROFILER.slice(0, 3).map((k) => (
                        <span key={k.namn}>{k.namn}</span>
                      ))}
                    </span>
                  ) : (
                    <span className="pt-b-femtio">{T.personlighetGrund.fragor}</span>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </Sektion>

        {/* Tillägg 2026-12-14, plan 4.3: femfaktormodellen */}
        <Sektion id="big-five">
          <SektionHuvud
            etikett="Modellen"
            rubrik="Bygger på femfaktormodellen (Big Five)"
            varde="Femfaktormodellen beskriver personlighet på fem dimensioner med en skala, inte som typer. Det är samma modell som MAP och de flesta personlighetstest i svensk rekrytering bygger på."
          />
          <div className="pt-bigfive">
            <p className="p3-text">
              Varje faktor är en skala från låg till hög, och de flesta hamnar någonstans i mitten. Ingen ände är bättre än den andra. Det som avgör
              i en rekrytering är hur profilen möter det rollen kräver.
            </p>
            <ul className="pt-bigfive-lista">
              {BIG_FIVE.map((f) => (
                <li key={f.namn}>
                  <b>{f.namn}</b> ({f.engelska}): {f.text}.
                </li>
              ))}
            </ul>
            <p className="p3-text">
              Påståendena i hela testet och i det fördjupade testet kommer från{' '}
              <a href="https://ipip.ori.org/" rel="noopener" target="_blank">
                International Personality Item Pool (IPIP)
              </a>
              , en samling påståenden för femfaktormodellen som är fri att använda för forskning, översatt till svenska av oss.
            </p>
            <p className="p3-text">
              I forskningen heter den femte faktorn Neuroticism och mäter hur starkt du reagerar på påfrestningar. Vi visar samma skala vänd, som
              Känslomässig stabilitet, så att ett högt värde betyder lugn under press. I provet står den kort som Stabilitet. Vill du läsa mer om
              modellen finns den i <Link href="/artiklar/personlighetstest-jobb-guide">guiden om personlighetstest vid rekrytering</Link>.
            </p>
          </div>
        </Sektion>

        {/* De fem faktorerna läst mot en kravprofil som går att välja */}
        <Sektion id="faktorerna" botten="ton" className="pt-faktorsekt">
          <SektionHuvud
            etikett="Vad testet mäter"
            rubrik="De fem faktorerna och vad rekryteraren ser i dem"
            varde="Ingen faktor är bra eller dålig i sig. Det som avgör är hur profilen möter kravprofilen för rollen."
          >
            <p className="p3-text">Här är Saras profil, ett exempel, läst mot en av de sex kravprofilerna. Välj en annan roll så byts mätarna.</p>
          </SektionHuvud>
          <fieldset className="pt-roller">
            <legend>Kravprofil</legend>
            {KRAVPROFILER.map((k, i) => (
              <label key={k.namn}>
                <input type="radio" name="kravprofil" value={i} defaultChecked={i === forvald} />
                <span>{k.namn}</span>
              </label>
            ))}
          </fieldset>
          <div className="pt-forkl" aria-hidden="true">
            <span>
              <i />
              Saras värde
            </span>
            <span>
              <i className="pt-k" />
              Det kravprofilen frågar efter
            </span>
          </div>
          <div className="pt-fakt">
            {FAKTORER.map((f) => (
              <article key={f.faktor}>
                <div>
                  <h3 className="p3-h3">{f.rubrik}</h3>
                  <p>{f.text}</p>
                </div>
                <div className="pt-matare">
                  {KRAVPROFILER.map((k, i) => (
                    <Matare key={k.namn} faktor={f.faktor} profilIndex={i} forvald={i === forvald} />
                  ))}
                </div>
              </article>
            ))}
          </div>

          <article className="p3-o p3-med-bild pt-ifragor-o">
            <div className="p3-o-rad">
              <div className="p3-o-text">
                <div className="p3-o-huvud">
                  <Dorr ikon="tran" />
                  <p className="p3-ey">Inför intervjun</p>
                </div>
                <h3 className="p3-h2">Frågor rekryteraren lär ställa</h3>
                <p className="p3-varde">
                  Där profilen och kravprofilen skiljer sig kommer frågan. Vi skriver ut vilka frågor din profil brukar ge och hur du kan svara,
                  faktor för faktor.
                </p>
                <p>Med det fördjupade testet i Premium får du också fler frågor din profil sannolikt väcker, och vad rekryteraren lyssnar efter.</p>
                <div className="p3-knapprad">
                  <Knapp href="#provet" variant="vit">
                    Gör provet utan konto
                  </Knapp>
                  <span className="p3-liten">Hela tolkningen följer med ett gratiskonto.</span>
                </div>
              </div>
              <div className="p3-o-bild">
                <div className="pt-ifragor">
                  {utslag.map((u, i) => (
                    <div key={u.key} className="pt-ifr-par">
                      <div className="pt-ifr">
                        <em>
                          Fråga {i + 1}, {u.bandOrd.toLowerCase()} {u.namn.toLowerCase()}
                        </em>
                        <b>{u.lasning}</b>
                      </div>
                      {/* Intervjurådet hör till tolkningen i gratiskontot (provets spärr,
                          personlighetsprov-resultat.test.tsx): här står bara var det finns. */}
                      <div className="pt-ifr pt-isvar">
                        <em>Så svarar du</em>
                        <p>Rådet för just den här frågan står i tolkningen när du har sparat profilen med ett gratiskonto.</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>
        </Sektion>

        {/* Tillägg 2026-12-14, plan 4.4: vad resultatet säger. Läsningarna ur LASNING, korten ur DIMENSION_TEXTS. */}
        <Sektion id="resultatet">
          <SektionHuvud
            etikett="Resultatet"
            rubrik="Vad resultatet säger om dig"
            varde="Provet visar ett bandord per faktor, aldrig poäng: hög, mitt emellan eller låg. Till varje bandord hör en mening om hur en rekryterare läser det. Här är alla femton."
          />
          <div className="pt-tabell-ram">
            <table className="pt-tabell pt-las-tabell">
              <thead>
                <tr>
                  <th scope="col">Faktor</th>
                  <th scope="col">Hög</th>
                  <th scope="col">Mitt emellan</th>
                  <th scope="col">Låg</th>
                </tr>
              </thead>
              <tbody>
                {LAS_ORDNING.map((f) => (
                  <tr key={f.faktor}>
                    <th scope="row">{f.namn}</th>
                    <td>{LASNING[f.faktor].high}</td>
                    <td>{LASNING[f.faktor].mid}</td>
                    <td>{LASNING[f.faktor].low}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="pt-resultat">
            <div className="p3-kort">
              <h3 className="p3-h3">I hela testet får du också</h3>
              <p>
                Hela testet med femtio påståenden visar fem nivåer per faktor, från tydligt mindre till tydligt mer än de flesta. Varje faktor får ett kort med en rubrik och en beskrivning, dina
                styrkor, det att vara medveten om och hur faktorn märks i arbetslivet. Du ser också profilen mot sex kravprofiler och får
                intervjutips för just din profil.
              </p>
              <div className="pt-exkort" aria-label="Exempel på ett kort ur hela testet">
                <em>Exempel: {DIMENSION_META.openness.name}, låg</em>
                <b>{EXEMPELKORT.headline}</b>
                <p>{EXEMPELKORT.description}</p>
                <span>Styrkor</span>
                <ul>
                  {EXEMPELKORT.strengths.slice(0, 2).map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="p3-kort">
              <h3 className="p3-h3">I det fördjupade testet</h3>
              <p>Det fördjupade testet delar varje faktor i sex delfaktorer, 30 totalt. Det ingår i {paketKort()}.</p>
              <ul className="pt-facetter">
                {FACETT_ORDNING.map((d) => (
                  <li key={d}>
                    <b>{DIMENSION_META[d].name}:</b> {DIMENSION_FACETER[d].map((f) => FACET_META[f].name).join(', ')}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Sektion>

        {/* Tillägg P5 (skissen I1): så kan resultatet se ut efter snabbtestet, Saras påhittade exempel. */}
        <Sektion id="exempelresultat">
          <SektionHuvud
            etikett="Exempel"
            rubrik="Så kan resultatet se ut efter snabbtestet"
            rubrikId="exempelresultat-rubrik"
            varde="Så ser resultatet ut för Sara, ett påhittat exempel, efter 20 påståenden."
          />
          <div className="pers-kort pt-exres">
            <p className="pers-kort-ey">Det här utmärker Sara, troligen</p>
            <p className="pt-exres-rubrik">Troligen omtänksam, eftertänksam och strukturerad</p>
            <div className="pers-drag">
              <div className="pers-drag-topp">
                <span className="pers-drag-namn">
                  {NIVAER.agreeableness.namn}
                  <small className="pers-drag-under">{NIVAER.agreeableness.undertext}</small>
                </span>
              </div>
              <p className="pers-drag-niva">{NIVAER.agreeableness.troligen.mer.rubrik}</p>
              <PersMatare z={SARA_PROV_Z} band={BAND.prov} prov etikett="Exempel: Saras läge i Vänlighet jämfört med hur jobbsökare brukar svara" />
              <div className="pers-poler" aria-hidden="true">
                <span>{NIVAER.agreeableness.polord.mindre}</span>
                <span>{NIVAER.agreeableness.polord.mer}</span>
              </div>
            </div>
            <FargkortSuddat ey="Din färg och ditt djur" klar="är framräknade" />
            <p className="pers-liten">Färgen och djuret räknas fram ur samma svar. De syns när du sparar provet med ett gratiskonto.</p>
            <p className="pers-liten">{PROV_JAMFORELSE}</p>
          </div>
        </Sektion>

        {/* Hela testet: tre steg i en trappa */}
        <Sektion>
          <div className="p3-vagg pt-femtio">
            <SektionHuvud
              etikett="Hela testet"
              rubrik="Femtio påståenden, gratis i kontot"
              varde="Provet ger en riktning. Hela testet ger profilen rekryteraren faktiskt jämför med, och den sparas inför intervjun."
            />
            {/* Tillägg P5 (skissen I1, I2): raden över trappan och ett band i varje steg. */}
            <p className="pt-trapprad">Ju fler påståenden du svarar på, desto säkrare och utförligare blir resultatet.</p>
            <div className="pt-trappa">
              <div className="pt-steg">
                <p className="pt-tal">
                  {ANTAL_PASTAENDEN}
                  <small>påståenden</small>
                </p>
                <p className="pt-steg-namn">
                  Snabbtest <Chip typ="vagg">Utan konto</Chip>
                </p>
                <p>{versal(PROV_MIN_ORD)} minuter. Profilen direkt, med en rad per faktor om hur rekryteraren läser den.</p>
                <div className="pt-band">
                  <PersMatare z={TRAPPANS_Z} band={BAND.prov} liten etikett="Bandet efter snabbtestet, 20 påståenden" />
                </div>
              </div>
              <div className="pt-steg pt-mitt">
                <p className="pt-tal">
                  {T.personlighetGrund.fragor}
                  <small>påståenden</small>
                </p>
                <p className="pt-steg-namn">
                  Personlighetstest <Chip typ="gratis">Gratis i kontot</Chip>
                </p>
                <p>{T.personlighetGrund.minuter} minuter. Profilen sparas i ditt konto, så du kan läsa den igen.</p>
                <div className="pt-band">
                  <PersMatare z={TRAPPANS_Z} band={BAND.grund} liten etikett="Bandet efter personlighetstestet, 50 påståenden" />
                </div>
                <Bocklista paPapper punkter={['Profilen mot sex kravprofiler', 'Styrkorna och det att vara medveten om', 'Det du kan säga på intervjun']} />
                <Knapprad>
                  <Knapp href="/register?borja=tester">Skapa konto gratis</Knapp>
                  <TextLank href="#provet">Gör provet först</TextLank>
                </Knapprad>
              </div>
              <div className="pt-steg pt-prem">
                <p className="pt-tal">
                  {T.personlighetFordjupad.fragor}
                  <small>påståenden</small>
                </p>
                <p className="pt-steg-namn">
                  Fördjupat <Chip typ="premium">Premium</Chip>
                </p>
                <p>
                  {T.personlighetFordjupad.minuter} minuter, 30 delfaktorer. Din arbetsstil och fler frågor din profil väcker. Ingår i{' '}
                  {paketKort()}, <MedKampanjPris text={PRIS} />.
                </p>
                <div className="pt-band">
                  <PersMatare z={TRAPPANS_Z} band={BAND.fordjupat} liten etikett="Bandet efter det fördjupade testet, 120 påståenden" />
                </div>
              </div>
            </div>
            <p className="pt-trappa-not">Samma personlighetsdrag hos samma person. Det orange bandet visar var hen troligen ligger.</p>
            {/* Tillägg P5 (skissen I1, v7): vad du ser i varje steg. */}
            <div className="p3-kort pt-stegvis">
              <p className="p3-ey">Vad du ser i varje steg</p>
              <div className="pt-stegvis-rader">
                <div>
                  <p className="pt-villkor">Efter snabbtestet ser du direkt</p>
                  <ul className="pt-tillkommer">
                    <li>Var du skiljer dig mest</li>
                    <li>En första bild av alla fem personlighetsdrag</li>
                  </ul>
                  <p className="pt-liten">Färg och djur räknas fram och syns när du skapar ett gratiskonto.</p>
                </div>
                <div>
                  <p className="pt-villkor">När du svarat på 30 till, med ett gratiskonto, ser du också</p>
                  <ul className="pt-tillkommer">
                    <li>Ett resultat du kan lita på</li>
                    <li>Färg och djur</li>
                    <li>Tre frågor du sannolikt får</li>
                    <li>Jobb där profilen är en styrka</li>
                  </ul>
                  <p className="pt-liten">Svaren följer med, så du börjar aldrig om.</p>
                </div>
                <div>
                  <p className="pt-villkor">Med det fördjupade testet (Premium) ser du också</p>
                  <ul className="pt-tillkommer">
                    <li>Alla frågor din profil väcker</li>
                    <li>Alla {ANTAL_YRKESOMRADEN} yrkesområden</li>
                    <li>Det som skiljer dig från andra</li>
                    <li>En detaljerad rapport om dig</li>
                  </ul>
                  <p className="pt-liten">{T.personlighetFordjupad.fragor} påståenden ger det säkraste svaret.</p>
                </div>
              </div>
            </div>
          </div>
        </Sektion>

        {/* Tillägg P5 (skissen I3): exempelrapporten direkt efter trappan. Fyra uppslag ur samma mall som PDF:en, bläddringen på egen noindex-sida. */}
        <Sektion id="exempelrapport">
          <SektionHuvud
            etikett="Exempel"
            rubrik="Så ser rapporten från det fördjupade testet ut"
            rubrikId="exempelrapport-rubrik"
            varde="Bläddra i rapporten för Sara, en påhittad jobbsökare. Den är gjord på samma sätt som rapporten du får efter Personlighetstest Fördjupat: frågorna hennes profil väcker, yrkesområdena där hon står stark och vad en rekryterare ser."
          />
          <div className="pt-uppslag">
            {EXEMPEL_BILDER.map((b) => (
              <figure key={b.fil}>
                <img
                  src={`/personlighet/${b.fil}`}
                  alt={b.alt}
                  width={EXEMPEL_BILD_MATT.bredd}
                  height={EXEMPEL_BILD_MATT.hojd}
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>{b.text}</figcaption>
              </figure>
            ))}
          </div>
          <Knapprad>
            <Knapp href={exempelrapportHref('publik_sida')} variant="vit">
              Bläddra i hela exemplet
            </Knapp>
          </Knapprad>
        </Sektion>

        {/* Tillägg 2026-12-14, plan 4.5. Lydelsen godkänd av ägaren 2026-12-14. Bli upptäckt kontrollerad:
            personlighetsdelen visas bara med eget samtycke (ConsentModal). */}
        <Sektion id="det-har-sparas">
          <div className="p3-kort pt-sparas">
            <h2 className="p3-h2">Det här sparas, och det här ser ingen annan</h2>
            <ul>
              <li>Utan konto sparas svaren i sju dygn och raderas sedan.</li>
              <li>Hämtar man provet till ett gratiskonto sparas profilen.</li>
              <li>Hela testet sparas i kontot och kan göras om.</li>
              <li>Ingen arbetsgivare ser resultatet, om man inte själv väljer Bli upptäckt.</li>
            </ul>
          </div>
        </Sektion>

        {/* Tillägg 2026-12-14, plan 4.6: leverantörernas test */}
        <Sektion id="i-rekryteringen">
          <SektionHuvud
            etikett="I rekryteringen"
            rubrik="Personlighetstestet du får i en rekrytering"
            varde="Arbetsgivaren skickar sitt eget test. Här är de vanligaste i Sverige, med längd enligt leverantören."
          />
          <div className="pt-leverantorer">
            {LEVERANTORER.map((l) => (
              <div key={l.namn} className="p3-kort">
                <h3 className="p3-h3">{l.namn}</h3>
                <p>{l.text}</p>
                <p>
                  <b>Tid:</b> {l.tid}
                </p>
                <p>
                  <Link href={l.href}>{l.lank}</Link>
                </p>
              </div>
            ))}
          </div>
          <p className="p3-text pt-format">
            Formatet är detsamma som i vårt prov: påståenden på en femgradig skala, utan rätt eller fel. Vårt test är inte leverantörernas test och
            ger inte deras resultat, men du vänjer dig vid formatet.
          </p>
        </Sektion>

        <Sektion luft="utan-topp">
          <Faq
            rubrik="Vanliga frågor om personlighetstestet"
            fragor={FAQ}
            efter={
              <Knapprad>
                <Knapp href="#provet" pil>
                  Gör provet nu
                </Knapp>
                <TextLank href="/verktyg/rekryteringstester">Alla rekryteringstester</TextLank>
              </Knapprad>
            }
          />
        </Sektion>
      </Sida>
    </>
  )
}
