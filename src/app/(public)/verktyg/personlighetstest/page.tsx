/**
 * /verktyg/personlighetstest, omritad 2026-12-15 (den godkända skissen
 * docs/design/verktyg-personlighetstest-2026-12/skiss-verktyg-personlighetstest.html,
 * SEO-rättelserna F1 till F16 i seo-verktyg-personlighetstest.md och den
 * slutliga planen plan-personlighetsklustret-slutlig.md, som går före skissen:
 * R1 till R7, FAQ 4.5, köpknappen 4.6, schema 4.7).
 *
 * Ägarens ändringar 2026-12-15: SVT-uppgiften struken helt (R1 utan källan),
 * trappans pallar som en del av kortet, "Tre frågor du sannolikt får på en
 * intervju", och rutan "Det här sparas" illustrerad med ordagrann lydelse.
 *
 * Sektionsordning (planen 4.1): hjälten, provet, Så fungerar det, trappan,
 * exemplet, exempelrapporten, exempelpåståendena, faktorerna, resultatet,
 * modellen, användningarna, leverantörerna, Det här sparas, FAQ.
 *
 * Sara är en person över hela sidan (F16): allt räknas ur exempelrapportens
 * profil i sara.ts. Kravprofilväljaren står kvar som illustration av hur en
 * rekryterare läser en profil och fungerar utan JavaScript (radioknappar och
 * :has). Lägesväljaren i Vad resultatet säger om dig likaså; alla femton
 * raderna står i HTML:en.
 *
 * Sidan är CDN-cachad (reference_vercel_env_saknas): inget läses per
 * besökare på servern. Köpknappen läser inloggningen i klienten.
 * Inloggade skickas till hela testet med 50 påståenden.
 */
import RedirectLoggedIn from '@/components/auth/RedirectLoggedIn'
// Direkt import, inte via mdx-klientens next/dynamic: den dynamiska
// omslutningen gav olika useId på server och klient.
import Personlighetsprov from '@/components/artiklar/personlighetsprov/Personlighetsprov'
import { COPY as PROV, SIDA } from '@/components/artiklar/personlighetsprov/personlighetsprov-copy'
import PriserKopKnapp from '@/app/(public)/priser/components/PriserKopKnapp'
import { PAKET_KORT } from '@/components/pricing/paket-copy'
import { KampanjVarianter } from '@/components/kampanj/Kampanj'
import { GRUNDTEST_HREF } from '@/lib/intervju/lankar'
import { SALD_PLAN, paketKort, prisPeriod } from '@/lib/plans/plans'
import { ANTAL_PASTAENDEN, SKALA } from '@/lib/personlighet/smakprov-pastaenden'
import { PERSONLIGHET_PROV_MINUTER, TESTTAL } from '@/components/publikt/testtal'
import Djur from '@/components/personlighet/Djur'
import FargkortSuddat from '@/components/personlighet/FargkortSuddat'
import PersMatare from '@/components/personlighet/Matare'
import { BAND } from '@/lib/personlighet/band'
import { ANTAL_YRKESOMRADEN, DELAR, FRAGOR, NIVAER } from '@/lib/personlighet/innehall'
import { jamforelseKalla, provJamforelse } from '@/lib/personlighet/jamforelse'
import { priorVersion } from '@/lib/personlighet/norm'
import { exempelrapportHref } from '@/lib/personlighet/rapport/lankar'
import { EXEMPEL_BILDER, tummeFil } from '@/lib/personlighet/rapport/exempelbilder'
import { AVSNITT } from '@/lib/personlighet/rapport/sidor'
import { bandFor, DIMENSION_FACETER } from '@/lib/personalityTest/insights'
import { ITEMS_GRUND } from '@/lib/personalityTest/itemsGrund'
import type { Dimension } from '@/lib/personalityTest/types'
import { KRAVPROFILER, bandOrd, visadPoang, type Faktor } from '@/lib/personlighet/smakprov-tolkning'
import Link from 'next/link'
import { Sida, Hjalte, Lyft, Sektion, SektionHuvud, Chip, Faq, Knapp, TextLank, Svav, Ikon } from '@/components/publikt/v3'
import Bok from './Bok'
import {
  DragIkon,
  FragaBild,
  IpipBild,
  Kortbunt,
  OmvandBild,
  SkalaBild,
  Sexkant,
  SortIkon,
  SparasBild,
  SparasHuvudbild,
  StegBild,
  TidRing,
  Trappsteg,
  VandBild,
  YrkenBild,
} from './bilder'
import { SARA_FARG, SARA_POANG, SARA_SVAR, SARA_Z } from './sara'
import './personlighetstest.css'

const URL = 'https://www.jobbcoach.ai/verktyg/personlighetstest'
const T = TESTTAL
const PRIS = prisPeriod(SALD_PLAN)

/** Snabbtestets tid i ord (beslut-premium 5.1: TESTTAL och PERSONLIGHET_PROV_MINUTER är den enda sanningen). */
const TAL_ORD = ['noll', 'en', 'två', 'tre', 'fyra', 'fem', 'sex', 'sju', 'åtta', 'nio', 'tio']
const PROV_MIN_ORD = TAL_ORD[PERSONLIGHET_PROV_MINUTER] ?? String(PERSONLIGHET_PROV_MINUTER)
const versal = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

/** Snabbtestets jämförelse, sann för provnormens version (src/lib/personlighet/jamforelse.ts). */
const PROV_JAMFORELSE = provJamforelse(jamforelseKalla(priorVersion('prov')))
/** Trappans band: samma personlighetsdrag hos samma person efter 20, 50 och 120 (skissen I1, I2). */
const TRAPPANS_Z = -0.2

/** Köpknappens text som på /priser: kopKnapp() via PAKET_KORT, kampanjens text med namn och slutdatum när en kampanj gäller. */
const KOP_TEXT = <KampanjVarianter ord={PAKET_KORT.allt.knapp} kampanj={(k) => k.copy.prisKnapp} />

const STEG = [
  {
    rubrik: 'Svara på tjugo påståenden',
    text: 'Fyra per faktor, på samma femgradiga skala som MAP och de flesta test i svensk rekrytering. Tänk på hur du är på jobbet och ta första rimliga svaret.',
  },
  {
    rubrik: 'Se profilen direkt',
    // F5
    text: 'Du ser var du skiljer dig mest från andra jobbsökare, alla fem personlighetsdrag med ordet troligen och en rad per drag om hur en rekryterare kan läsa det.',
  },
  {
    rubrik: 'Spara den med ett gratiskonto',
    // F6
    text: 'Då ser du din färg och ditt djur direkt, och dina 20 svar sparas.',
  },
  {
    rubrik: 'Gör hela testet',
    // F7: befintlig text plus två meningar.
    text: 'I kontot finns hela testet med femtio påståenden, gratis. Det ger profilen du kan ta med dig till intervjun. Du fortsätter på påstående 21, så det tar ungefär fyra minuter. Då får du ett resultat du kan lita på, tre frågor du sannolikt får på intervjun och sex yrkesområden där din profil kan vara en styrka.',
  },
  {
    rubrik: 'Ladda ned dina resultat',
    // Ny, SEO 5.2 med ägarens ordval.
    text: 'Med Personlighetstest Fördjupat i Premium laddar du ned dina resultat: frågorna din profil väcker, yrkesområdena där du står stark och vad en rekryterare ser.',
  },
]

const FAKTORER: { rubrik: string; text: string; faktor: Faktor }[] = [
  { rubrik: 'Samvetsgrannhet', faktor: 'conscientiousness', text: 'Struktur, noggrannhet och att göra klart det man lovat. Väger tungt i ekonomi, administration och ledarroller.' },
  { rubrik: 'Utåtriktning', faktor: 'extraversion', text: 'Var du hämtar energi: i möten med människor eller i eget arbete. Väger tungt i sälj och kundkontakt.' },
  { rubrik: 'Stabilitet', faktor: 'stability', text: 'Hur du hanterar press och motgångar. Hög stabilitet är detsamma som låg särbarhet i testets egna termer.' },
  { rubrik: 'Vänlighet', faktor: 'agreeableness', text: 'Samarbete, omtanke och hur rakt du säger ifrån. Väger tungt i vård, omsorg och team med mycket samarbete.' },
  { rubrik: 'Öppenhet', faktor: 'openness', text: 'Nyfikenhet på nya arbetssätt och idéer. Väger tungt där verktyg och metoder byts ofta, som i IT.' },
]

const FAQ = [
  {
    q: 'Är personlighetstestet gratis?',
    a: 'Ja. Provet med tjugo påståenden kräver inget konto. Med ett gratiskonto sparar du profilen och får hela tolkningen, och hela testet med femtio påståenden ingår också gratis.',
  },
  {
    q: 'Vilken modell bygger testet på?',
    a: 'Femfaktormodellen, även kallad Big Five. Det är samma modell som MAP från Assessio och de flesta personlighetstest i svensk rekrytering bygger på. Faktorerna är samvetsgrannhet, utåtriktning, stabilitet, vänlighet och öppenhet.',
  },
  // Tillägg, omtaget v3 (plan 5.3 punkt 3, skiss a3): efter modellfrågan, så att de står ihop.
  {
    q: 'Är Big Five samma sak som femfaktormodellen?',
    a: 'Ja. Big Five är det engelska namnet och femfaktormodellen det svenska. Båda syftar på samma fem faktorer: öppenhet, samvetsgrannhet, utåtriktning, vänlighet och känslomässig stabilitet.',
  },
  {
    q: 'Vad står OCEAN för?',
    a: 'Det är begynnelsebokstäverna i de engelska namnen på de fem faktorerna: Openness (öppenhet), Conscientiousness (samvetsgrannhet), Extraversion (utåtriktning), Agreeableness (vänlighet) och Neuroticism, som vi visar vänd som känslomässig stabilitet.',
  },
  {
    q: 'Räcker tjugo påståenden för en profil?',
    // F12
    a: 'Tjugo påståenden ger en riktning, inte ett exakt tal. Därför står det troligen vid varje personlighetsdrag, och vi visar aldrig poäng. Vill du ha en profil du kan lita på gör du hela testet med femtio påståenden i kontot.',
  },
  {
    q: 'Vad är omvända påståenden?',
    // F13
    a: 'Hälften av påståendena är formulerade åt andra hållet, så att "stämmer inte" ger högt värde på faktorn. Det är så ett test ser om du svarar konsekvent. När du har gjort personlighetstestet med femtio påståenden ser du vilka påståenden som var ställda åt andra hållet och om dina svar hänger ihop.',
  },
  {
    q: 'Kan jag öva inför ett skarpt personlighetstest?',
    a: 'Du kan vänja dig vid formatet, och det är värt det. Svaren ska däremot vara ärliga: de flesta test har en indikator som flaggar tillrättalagda svar, och den som svarar sig in i fel roll hamnar på en arbetsplats där hen trivs sämre.',
  },
  {
    q: 'Vad ingår om jag betalar?',
    // R4
    a: `Personlighetstestet med femtio påståenden är gratis. Med ${paketKort()}, ${PRIS}, ingår Personlighetstest Fördjupat med ${T.personlighetFordjupad.fragor} påståenden: alla frågor din profil väcker, var den är en styrka i alla ${ANTAL_YRKESOMRADEN} yrkesområden och dina resultat att ladda ned som PDF. Intervjuprovet utan tak ingår också.`,
  },
  {
    q: 'Hur lång tid tar personlighetstestet?',
    // R5 och F15
    a: `Provet med tjugo påståenden tar ungefär ${PROV_MIN_ORD} minuter. Hela testet med femtio påståenden tar ungefär ${T.personlighetGrund.minuter} minuter, och fortsätter du från snabbtestet återstår ungefär fyra, och det fördjupade testet med ${T.personlighetFordjupad.fragor} påståenden ungefär ${T.personlighetFordjupad.minuter}.`,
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
    // F14 och slutet enligt skissen
    a: 'Provet har tjugo påståenden och visar ett troligt läge och en rad per personlighetsdrag. Färg och djur räknas fram och syns med ett gratiskonto. Hela testet har femtio påståenden och visar fem nivåer per faktor, från tydligt mindre till tydligt mer än de flesta, med styrka och baksida, hur personlighetsdraget märks i jobbet, jobb där profilen är en styrka i sex yrkesområden och tre frågor du sannolikt får på intervjun.',
  },
  {
    q: 'Hur många påståenden behöver jag svara på?',
    a: 'Tjugo räcker för en första bild. Med femtio i ett gratiskonto får du ett resultat du kan lita på, och Personlighetstest Fördjupat med 120 ger det säkraste och utförligaste svaret. Svaren från snabbtestet följer med, så du börjar aldrig om.',
  },
  {
    q: 'Vad är min färg och mitt djur?',
    a: 'En förenklad bild av två av dina fem personlighetsdrag: hur utåtriktad du är och hur rak eller omtänksam du är mot andra. De räknas fram ur snabbtestet och syns med ett gratiskonto.',
    // T7: länk efter svaret; svaret och schemat orörda.
    lank: { text: 'Läs mer om färgerna och vad de betyder', href: '/artiklar/personlighet-farg' },
  },
  // Sex nya (SEO 3.5, planen 4.5), sist i listan och i FAQPage-schemat.
  {
    q: 'Finns det ett gratis Big Five-test på svenska?',
    a: 'Ja, det här. Tjugo påståenden utan konto och femtio gratis med konto, båda på femfaktormodellen med svenska påståenden ur IPIP.',
  },
  {
    q: 'Är det här samma sak som 16 personligheter eller Myers-Briggs?',
    a: 'Nej. De sorterar dig i en typ. Vårt test visar var du ligger på fem skalor, som testen i svensk rekrytering. Färgen och djuret är en förenkling av två av skalorna, ingen typ.',
  },
  {
    q: 'Kan ett personlighetstest visa vilket jobb som passar mig?',
    a: `Det kan visa var din profil brukar vara en styrka, inte vilket jobb du ska ha. Du ser sex yrkesområden gratis och alla ${ANTAL_YRKESOMRADEN} i det fördjupade testet, med källa för varje krav.`,
  },
  {
    q: 'Hur tillförlitligt är ett personlighetstest?',
    // Utan SVT-källan (ägaren 2026-12-15), samma sakinnehåll som R1.
    a: 'Det beror på påståendena och på vilka svaren jämförs med. Därför visar vi var du troligen ligger, inte ett exakt tal, och hur säkert svaret är efter 20, 50 och 120 påståenden. I en rekrytering vägs resultatet ihop med intervju och referenser.',
  },
  {
    q: 'Kan man misslyckas på ett personlighetstest?',
    a: 'Nej, det finns inga rätta svar. Det som kan gå fel är tillrättalagda svar, och de flesta test märker dem. Läs svaret om att öva ovan.',
  },
  {
    q: 'Kan jag ladda ned mitt resultat?',
    a: 'Ja, med Personlighetstest Fördjupat i Premium laddar du ned dina resultat som PDF. Exemplet på sidan visar hur de ser ut. Snabbtestet och personlighetstestet med femtio påståenden sparas i kontot.',
  },
]

/** Exempel ur hela testet (IPIP, fri källa), ett per faktor. Läses ur itemsGrund, skrivs aldrig av. */
const EXEMPEL_ID: { id: string; faktor: Faktor; namn: string; vand?: boolean }[] = [
  { id: 'g-21', faktor: 'conscientiousness', namn: 'Samvetsgrannhet' },
  { id: 'g-01', faktor: 'extraversion', namn: 'Utåtriktning' },
  // Ett oro-påstående: ett högt svar ger lägre Stabilitet.
  { id: 'g-31', faktor: 'stability', namn: 'Stabilitet', vand: true },
  { id: 'g-11', faktor: 'agreeableness', namn: 'Vänlighet' },
  { id: 'g-41', faktor: 'openness', namn: 'Öppenhet' },
]
const EXEMPEL_PASTAENDEN = EXEMPEL_ID.map((e) => ({ ...e, text: ITEMS_GRUND.find((i) => i.id === e.id)?.text ?? '' })).filter((e) => e.text)

/** Faktorerna med engelska namnet, för avsnittet om femfaktormodellen. */
const BIG_FIVE: { namn: string; engelska: string; text: string; faktor: Faktor }[] = [
  { namn: 'Samvetsgrannhet', engelska: 'Conscientiousness', text: 'struktur, noggrannhet och uthållighet', faktor: 'conscientiousness' },
  { namn: 'Utåtriktning', engelska: 'Extraversion', text: 'hur mycket energi du får av andra människor', faktor: 'extraversion' },
  { namn: 'Känslomässig stabilitet', engelska: 'Neuroticism, vänd skala', text: 'hur lugn du förblir under press', faktor: 'stability' },
  { namn: 'Vänlighet', engelska: 'Agreeableness', text: 'samarbete, omtanke och hur rakt du säger ifrån', faktor: 'agreeableness' },
  { namn: 'Öppenhet', engelska: 'Openness', text: 'nyfikenhet på nya idéer och arbetssätt', faktor: 'openness' },
]

/** Delarna per personlighetsdrag i det fördjupade testet, nya namn ur innehållet, Stabilitet vänd. */
const DIMENSION_FOR: Record<Faktor, Dimension> = {
  conscientiousness: 'conscientiousness',
  extraversion: 'extraversion',
  stability: 'neuroticism',
  agreeableness: 'agreeableness',
  openness: 'openness',
}

/** Leverantörernas test, med längd enligt leverantören (siffrorna ur artiklarna). andel och start ritar klockan. */
const LEVERANTORER: { namn: string; text: string; tid: string; href: string; lank: string; andel: number; start: number }[] = [
  {
    namn: 'MAP från Assessio',
    text: 'Ett av de vanligaste personlighetstesten i svensk rekrytering, byggt på femfaktormodellen.',
    tid: '20 till 40 minuter',
    href: '/artiklar/map-test-personlighetstest',
    lank: 'MAP-testet från Assessio',
    andel: 20 / 60,
    start: 30,
  },
  {
    namn: 'Alva Labs',
    text: 'Kommer ofta i samma utskick som Alvas logiktest, och läses mot rollens kravprofil.',
    tid: 'cirka 15 minuter',
    href: '/artiklar/alva-labs-personlighetstest',
    lank: 'Alva Labs personlighetstest',
    andel: 15 / 60,
    start: -90,
  },
  {
    namn: 'Aon och cut-e',
    text: 'ADEPT-15 och cut-e:s personlighetsformulär, vanliga hos större arbetsgivare.',
    tid: 'cirka 30 minuter',
    href: '/artiklar/aon-cut-e-test',
    lank: 'Aon och cut-e',
    andel: 30 / 60,
    start: -90,
  },
]

/** Rutan "Det här sparas". Lydelsen godkänd av ägaren 2026-12-14, ordagrann. */
const SPARAS = [
  'Utan konto sparas svaren i sju dygn och raderas sedan.',
  'Hämtar man provet till ett gratiskonto sparas profilen.',
  'Hela testet sparas i kontot och kan göras om.',
  'Ingen arbetsgivare ser resultatet, om man inte själv väljer Bli upptäckt.',
] as const

const FORVALD_KRAVPROFIL = 'Ledarskap och projektledning'

/** Kravets spann på skalan 0 till 100, ur bandgränserna (bandFor: låg under 40, hög från 70). */
function kravSpann(krav: 'hog' | 'mittPlus'): [number, number] {
  return krav === 'hog' ? [70, 100] : [40, 100]
}

/** Mätaren för en faktor mot en kravprofil: spannet streckat, Saras värde som punkt, utfallet som chip. Inga siffror. */
function Matare({ faktor, profilIndex, forvald }: { faktor: Faktor; profilIndex: number; forvald: boolean }) {
  const profil = KRAVPROFILER[profilIndex]
  const regel = profil.regler.find((r) => r.faktor === faktor)
  const p = visadPoang(SARA_POANG, faktor)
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

function Bock() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="currentColor" opacity=".15" />
      <path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Las({ storlek = 16 }: { storlek?: number }) {
  return (
    <svg width={storlek} height={storlek} viewBox="0 0 24 24" aria-hidden="true">
      <rect x="5" y="11" width="14" height="10" rx="2.5" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}

function KapitelIkon({ typ }: { typ: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      {typ === 'fragor' ? (
        <>
          <path d="M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-7l-5 4v-4H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M10 9a2 2 0 1 1 2.8 1.8c-.6.3-.8.7-.8 1.2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <circle cx="12" cy="14.3" r="1.1" fill="currentColor" />
        </>
      ) : typ === 'yrken' ? (
        <>
          {[3, 9.5, 16].flatMap((x) => [3, 9.5, 16].map((y) => <rect key={`${x}${y}`} x={x} y={y} width="5" height="5" rx="1.3" fill={(x + y) % 2 ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.6" />))}
        </>
      ) : typ === 'skiljer' ? (
        <>
          <path d="M12 3v18" stroke="currentColor" strokeWidth="1.6" strokeDasharray="2 2" />
          <path d="M13 8h8m-3-3 3 3-3 3M11 16H3m3-3-3 3 3 3" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </>
      ) : (
        <>
          <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="2.2" />
          <path d="M15.5 15.5L21 21" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M8 10.5h5M10.5 8v5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
    </svg>
  )
}

/** Den del av ett troligen-rubrik som blir lägesväljarens etikett: "Troligen mer strukturerad" blir "Mer strukturerad". */
const lagesEtikett = (rubrik: string) => versal(rubrik.replace(/^Troligen /, ''))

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
    // Planen 4.7.
    featureList: [
      `${ANTAL_PASTAENDEN} påståenden utan konto`,
      'Fem personlighetsdrag jämförda med svenska jobbsökare',
      'Färg och djur med gratiskonto',
      'Resultat att ladda ned som PDF i Premium',
    ],
    // Sidans OG-bild. Next ger segmentets opengraph-image ett fast suffix ur sökvägen (kontrollerat i bygget 2026-12-15, samma adress som og:image utan frågesträngen).
    image: `${URL}/opengraph-image-putrxx`,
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

  const forvald = Math.max(0, KRAVPROFILER.findIndex((k) => k.namn === FORVALD_KRAVPROFIL))
  const svar = SARA_SVAR
  const tydligast = svar.drag[0]
  // Hjältebildens ordning som i skissen: de som sticker ut först, sedan resten.
  const dragIOrdning = svar.drag
  const fraga1 = FRAGOR.drag.conscientiousness.mer[0]
  const fraga2 = FRAGOR.drag.extraversion.mindre[0]
  const exempelNiva = NIVAER.openness.nivaer.nagotMindre
  const omslag = EXEMPEL_BILDER[0]
  const kapitel = (['fragor', 'yrken', 'skiljer', 'rekryt'] as const).map((t) => AVSNITT.find((a) => a.typ === t)!).filter(Boolean)

  return (
    <>
      <RedirectLoggedIn to={GRUNDTEST_HREF} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <Sida farg="tran" className="pt-sida">
        {/* ================= 1 Hjälten ================= */}
        <Hjalte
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
              faktor om hur en rekryterare läser den. <b>Inget konto, ungefär {PROV_MIN_ORD} minuter.</b> Din färg och ditt djur räknas fram ur
              samma svar och syns när du skapar ett gratiskonto.
            </>
          }
          knappar={
            <>
              <Knapp href="#provet" pil>
                Gör provet nu
              </Knapp>
              <span className="pt-hlankar">
                <TextLank href="#exempelresultat">Se ett exempel på resultatet</TextLank>
                <TextLank href="#faktorerna">Så läser rekryteraren profilen</TextLank>
              </span>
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
              aria-label="Exempel: Saras resultat efter snabbtestet, med fem personlighetsdrag, det suddade färgkortet och en rad om hur en rekryterare kan läsa henne"
            >
              <Svav className="pt-svav-topp" gungar>
                <em>{PROV.resultat.stickerUt}</em>
                <b>{tydligast.nivaOrd}</b>
              </Svav>
              <div className="pt-hres">
                <div className="pt-hres-topp">
                  <em>Det här utmärker Sara, troligen</em>
                  <b>{svar.rubrik}</b>
                </div>
                <div className="pt-hres-kropp">
                  {dragIOrdning.map((d) => (
                    <div className="pt-hdrag" key={d.key}>
                      <span>
                        <small>{d.namn}</small>
                        <b>{d.nivaOrd}</b>
                      </span>
                      <PersMatare z={d.z} band={BAND.prov} prov liten etikett={`Exempel: Saras läge i ${d.namn}`} />
                    </div>
                  ))}
                  <div className="pt-hres-farg">
                    <FargkortSuddat ey="Din färg och ditt djur" klar="är framräknade" />
                  </div>
                </div>
              </div>
              <Svav className="pt-svav-botten" gungar sen>
                <em>Rekryteraren lär fråga</em>
                <b>{tydligast.rad}</b>
              </Svav>
            </div>
          }
          lyft
        />

        {/* ================= 2 Provet ================= */}
        <Lyft id="provet" etikett="Personlighetsprovet">
          <div className="pt-prov">
            <div className="pt-prov-panel">
              <Personlighetsprov slug="verktyg/personlighetstest" sida />
            </div>
            <div className="pt-efter">
              <p className="p3-ey">Det här får du</p>
              <ul>
                <li>
                  <i>
                    <Ikon namn="bock" />
                  </i>
                  <div>
                    Profilen direkt<span>Fem personlighetsdrag, troligen, jämfört med hur jobbsökare brukar svara.</span>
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
                  <i className="pt-dj">
                    <Djur farg="mittemellan" storlek={30} className="pers-silhuett" />
                  </i>
                  <div>
                    Din färg och ditt djur<span>Räknas fram ur dina svar och syns när du skapar ett gratiskonto.</span>
                  </div>
                </li>
                <li>
                  <i className="pt-las">
                    <Las />
                  </i>
                  <div>
                    Tre frågor du sannolikt får på intervjun<span>Med ett gratiskonto och 30 påståenden till.</span>
                  </div>
                </li>
                <li>
                  <i className="pt-las">
                    <Las />
                  </i>
                  <div>
                    Jobb där din profil är en styrka<span>Med ett gratiskonto och 30 påståenden till.</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </Lyft>

        {/* ================= 3 Så fungerar det ================= */}
        <Sektion id="sa-funkar-det" botten="papper">
          <SektionHuvud etikett="Från kryss till profil" rubrik="Så fungerar det" varde="Från tjugo kryss till en profil du kan ta med dig in i intervjun." />
          <ol className="pt-vag5">
            {STEG.map((s, i) => (
              <li key={s.rubrik} className={i === 4 ? 'pt-steg5 pt-prem' : 'pt-steg5'}>
                <span className="pt-nr" aria-hidden="true">
                  {i + 1}
                </span>
                <div className={`pt-bild ${i === 2 ? 'pt-bild-gron' : ''} ${i === 4 ? 'pt-bild-omslag' : ''}`.trim()} aria-hidden="true">
                  {i === 0 ? (
                    <StegBild nr={1} />
                  ) : i === 1 ? (
                    <StegBild nr={2} />
                  ) : i === 2 ? (
                    <span className="pt-b-farg">
                      <Djur farg="gron" storlek={74} />
                      <span className="pt-b-farg-rader">
                        <i />
                        <i />
                        <span className="pt-b-las">
                          <Las storlek={20} />
                        </span>
                      </span>
                    </span>
                  ) : i === 3 ? (
                    <StegBild nr={4} />
                  ) : (
                    <>
                      <img className="pt-omslag-mini" src={`/personlighet/${tummeFil(omslag.fil)}`} alt="" width={74} height={105} loading="lazy" decoding="async" />
                      <Chip typ="premium">Premium</Chip>
                    </>
                  )}
                </div>
                <h3 className="p3-h3">{s.rubrik}</h3>
                <p>{s.text}</p>
                {i === 4 ? (
                  <a className="pt-ny-lank" href="#exempelrapport">
                    Se ett exempel
                  </a>
                ) : null}
              </li>
            ))}
          </ol>
        </Sektion>

        {/* ================= 4 Trappan ================= */}
        <Sektion id="hela-testet" luft="utan-topp" botten="papper" className="pt-trappsekt">
          <div className="pt-trio-vagg">
            <SektionHuvud
              etikett="Hela testet"
              rubrik="Femtio påståenden, gratis i kontot"
              varde="Provet ger en riktning. Hela testet ger profilen rekryteraren faktiskt jämför med, och den sparas inför intervjun."
            />
            <p className="pt-trapprad">Ju fler påståenden du svarar på, desto säkrare och utförligare blir resultatet.</p>

            <input className="pt-trio-in" type="radio" name="pt-trio" id="pt-trio-1" aria-label="Snabbtest, 20 påståenden" />
            <input className="pt-trio-in" type="radio" name="pt-trio" id="pt-trio-2" defaultChecked aria-label="Personlighetstest, 50 påståenden" />
            <input className="pt-trio-in" type="radio" name="pt-trio" id="pt-trio-3" aria-label="Fördjupat, 120 påståenden" />
            <div className="pt-trio-flikar" aria-hidden="true">
              <label htmlFor="pt-trio-1">
                <b>{ANTAL_PASTAENDEN}</b>Snabbtest
              </label>
              <label htmlFor="pt-trio-2">
                <b>{T.personlighetGrund.fragor}</b>Personlighetstest
              </label>
              <label htmlFor="pt-trio-3">
                <b>{T.personlighetFordjupad.fragor}</b>Fördjupat
              </label>
            </div>

            <div className="pt-trio">
              {/* Snabbtest */}
              <div className="pt-kol pt-k1">
                <div className="pt-pall">
                  <div className="pt-pall-motiv">
                    <span className="pt-pall-tal">
                      {ANTAL_PASTAENDEN}
                      <small>påståenden</small>
                    </span>
                    <Kortbunt antal={1} />
                    <Trappsteg steg={0} />
                  </div>
                  <div className="pt-pall-namn">
                    <p className="pt-steg-namn">Snabbtest</p>
                    <Chip>Utan konto</Chip>
                  </div>
                </div>
                <div className="pt-k-namn">
                  <p>{versal(PROV_MIN_ORD)} minuter. Profilen direkt, med en rad per faktor om hur rekryteraren läser den.</p>
                </div>
                <div className="pt-k-far">
                  <span className="pt-et">Det här får du tillbaka</span>
                  <div className="pt-mini" aria-hidden="true">
                    {svar.drag.slice(0, 4).map((d) => {
                      const a = Math.max(0, Math.min(100, ((d.z - BAND.prov + 2.6) / 5.2) * 100))
                      const b = Math.max(0, Math.min(100, ((d.z + BAND.prov + 2.6) / 5.2) * 100))
                      return (
                        <div className="pt-mini-rad" key={d.key}>
                          {d.namn}
                          <i style={{ ['--a' as string]: `${a}%`, ['--b' as string]: `${b}%` }} />
                        </div>
                      )
                    })}
                    <div className="pt-mini-las">
                      <span className="pt-bl" />
                      <span>Färg och djur väntar i kontot</span>
                      <Las storlek={18} />
                    </div>
                  </div>
                </div>
                <div className="pt-k-band">
                  <span className="pt-et">
                    <span>Så säkert</span>
                    <span>brett</span>
                  </span>
                  <div className="pt-band">
                    <PersMatare z={TRAPPANS_Z} band={BAND.prov} liten etikett="Bandet efter snabbtestet, 20 påståenden" />
                  </div>
                </div>
                <div className="pt-k-ser">
                  <span className="pt-mobil-et">Vad du ser i varje steg</span>
                  <p className="pt-villkor">Efter snabbtestet ser du direkt</p>
                  <ul className="pt-ser-lista">
                    <li>
                      <Bock />
                      Var du skiljer dig mest
                    </li>
                    <li>
                      <Bock />
                      En första bild av alla fem personlighetsdrag
                    </li>
                  </ul>
                  <p className="pt-liten">Färg och djur räknas fram och syns när du skapar ett gratiskonto.</p>
                </div>
                <div className="pt-k-cta">
                  <Knapp href="#provet" bred>
                    Gör provet nu
                  </Knapp>
                </div>
              </div>

              {/* Personlighetstest */}
              <div className="pt-kol pt-k2">
                <div className="pt-pall">
                  <div className="pt-pall-motiv">
                    <span className="pt-pall-tal">
                      {T.personlighetGrund.fragor}
                      <small>påståenden</small>
                    </span>
                    <Kortbunt antal={2} />
                    <Trappsteg steg={1} />
                  </div>
                  <div className="pt-pall-namn">
                    <p className="pt-steg-namn">Personlighetstest</p>
                    <Chip typ="gratis">Gratis i kontot</Chip>
                  </div>
                </div>
                <div className="pt-k-namn">
                  <p>{T.personlighetGrund.minuter} minuter. Profilen sparas i ditt konto, så du kan läsa den igen.</p>
                </div>
                <div className="pt-k-far">
                  <span className="pt-et">Det här får du tillbaka</span>
                  <div className="pt-mini" aria-hidden="true">
                    <div className="pt-mini-farg">
                      <Djur farg="gron" storlek={54} />
                      <span>
                        <b>
                          {SARA_FARG.namn}, {SARA_FARG.typnamn}
                        </b>
                        Ditt djur: {SARA_FARG.djur}
                      </span>
                    </div>
                    <div className="pt-mini-fragor">
                      {[FRAGOR.drag.agreeableness.mer[0], fraga2, fraga1].map((f, i) => (
                        <span key={f.text}>
                          <i>{i + 1}</i>
                          {/* Bara början: frågorna hör till kontot, bilden visar formen. */}
                          <span>{f.text.split(' ').slice(0, 6).join(' ')} …</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="pt-k-band">
                  <span className="pt-et">
                    <span>Så säkert</span>
                    <span>smalare</span>
                  </span>
                  <div className="pt-band">
                    <PersMatare z={TRAPPANS_Z} band={BAND.grund} liten etikett="Bandet efter personlighetstestet, 50 påståenden" />
                  </div>
                </div>
                <div className="pt-k-ser">
                  <span className="pt-mobil-et">Vad du ser i varje steg</span>
                  <p className="pt-villkor">När du svarat på 30 till, med ett gratiskonto, ser du också</p>
                  <ul className="pt-ser-lista">
                    <li className="pt-arv">
                      <Bock />
                      Allt från snabbtestet
                    </li>
                    <li>
                      <Bock />
                      Ett resultat du kan lita på
                    </li>
                    <li>
                      <Bock />
                      Färg och djur
                    </li>
                    <li>
                      <Bock />
                      Styrka och baksida i varje personlighetsdrag
                    </li>
                    <li>
                      <Bock />
                      Tre frågor du sannolikt får på en intervju
                    </li>
                    <li>
                      <Bock />
                      Jobb där profilen är en styrka
                    </li>
                  </ul>
                  <p className="pt-liten">Svaren följer med, så du börjar aldrig om.</p>
                </div>
                <div className="pt-k-cta">
                  <Knapp href="/register?borja=tester" bred>
                    Skapa konto gratis
                  </Knapp>
                  <TextLank href="#provet">Gör provet först</TextLank>
                </div>
              </div>

              {/* Fördjupat */}
              <div className="pt-kol pt-k3">
                <div className="pt-pall">
                  <div className="pt-pall-motiv">
                    <span className="pt-pall-tal">
                      {T.personlighetFordjupad.fragor}
                      <small>påståenden</small>
                    </span>
                    <Kortbunt antal={3} />
                    <Trappsteg steg={2} />
                  </div>
                  <div className="pt-pall-namn">
                    <p className="pt-steg-namn">Fördjupat</p>
                    <Chip typ="premium">Premium</Chip>
                  </div>
                </div>
                <div className="pt-k-namn">
                  {/* R3: priset står bara i köpknappen. */}
                  <p>
                    {T.personlighetFordjupad.minuter} minuter. Alla frågor din profil väcker, var den är en styrka i alla {ANTAL_YRKESOMRADEN} yrkesområden och dina
                    resultat att ladda ned.
                  </p>
                </div>
                <div className="pt-k-far">
                  <span className="pt-et">Det här får du tillbaka</span>
                  <div className="pt-mini" aria-hidden="true">
                    <div className="pt-mini-pdf">
                      <div className="pt-ark pt-a1">
                        <i className="pt-r" />
                        <i />
                        <i style={{ width: '60%' }} />
                      </div>
                      <div className="pt-ark pt-a2">
                        <i className="pt-r" />
                        <i className="pt-o" />
                        <i />
                        <i />
                        <i style={{ width: '70%' }} />
                        <i />
                      </div>
                      <div className="pt-ark pt-a3">
                        <i className="pt-r" />
                        <i />
                        <i className="pt-o" />
                        <i />
                        <i style={{ width: '50%' }} />
                      </div>
                      <span className="pt-ladda">
                        <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M12 4v11M7 10.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M5 19.5h14" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                        </svg>
                        Ladda ned dina resultat
                      </span>
                    </div>
                  </div>
                </div>
                <div className="pt-k-band">
                  <span className="pt-et">
                    <span>Så säkert</span>
                    <span>smalast</span>
                  </span>
                  <div className="pt-band">
                    <PersMatare z={TRAPPANS_Z} band={BAND.fordjupat} liten etikett="Bandet efter det fördjupade testet, 120 påståenden" />
                  </div>
                </div>
                <div className="pt-k-ser">
                  <span className="pt-mobil-et">Vad du ser i varje steg</span>
                  <p className="pt-villkor">Med det fördjupade testet (Premium) ser du också</p>
                  <ul className="pt-ser-lista">
                    <li className="pt-arv">
                      <Bock />
                      Allt från personlighetstestet
                    </li>
                    <li>
                      <Bock />
                      Alla frågor din profil väcker
                    </li>
                    <li>
                      <Bock />
                      Alla {ANTAL_YRKESOMRADEN} yrkesområden
                    </li>
                    <li>
                      <Bock />
                      Det som skiljer dig från andra
                    </li>
                    <li>
                      <Bock />
                      Dina resultat att ladda ned
                    </li>
                  </ul>
                  <p className="pt-liten">{T.personlighetFordjupad.fragor} påståenden ger det säkraste svaret.</p>
                </div>
                <div className="pt-k-cta">
                  {/* Planen 4.6: sajtens köpknapp, mätt per yta (cta primary = trappan). */}
                  <PriserKopKnapp cta="primary" etikett={KOP_TEXT} klass="p3-knapp p3-knapp-bred" yta="public_personality" plats="personlighetstest" />
                  <TextLank href="#exempelrapport">Bläddra i ett exempel först</TextLank>
                </div>
              </div>

              <div className="pt-radband" aria-hidden="true">
                Vad du ser i varje steg<small>Varje steg lägger till. Inget försvinner.</small>
              </div>
            </div>
            <p className="pt-trio-not">Samma personlighetsdrag hos samma person. Det orange bandet visar var hen troligen ligger.</p>
          </div>
        </Sektion>

        {/* ================= 5 Exemplet efter snabbtestet ================= */}
        <section id="exempelresultat" className="pt-morkband pt-exband" aria-labelledby="exempelresultat-rubrik">
          <div className="p3-bredd">
            <SektionHuvud
              etikett="Exempel"
              rubrik="Så kan resultatet se ut efter snabbtestet"
              rubrikId="exempelresultat-rubrik"
              varde="Så ser resultatet ut för Sara, ett påhittat exempel, efter 20 påståenden. Allt nedan är det du ser efter 20 påståenden. Färgen, djuret, frågan och yrkesområdena syns med ett gratiskonto."
            />
            <div className="pt-exscen">
              <ol className="pt-nummerlista">
                <li>
                  <span className="pt-pin">1</span>
                  <span>
                    <b>De tre som sticker ut</b>
                    <span>Rubriken säger var du skiljer dig mest från andra jobbsökare, med ordet troligen.</span>
                  </span>
                </li>
                <li>
                  <span className="pt-pin">2</span>
                  <span>
                    <b>Alla fem personlighetsdrag</b>
                    <span>Var du troligen ligger, och en rad om hur en rekryterare läser det.</span>
                  </span>
                </li>
                <li>
                  <span className="pt-pin">3</span>
                  <span>
                    <b>Din färg och ditt djur</b>
                    <span>Framräknade ur samma svar. De syns när du skapar ett gratiskonto.</span>
                  </span>
                </li>
                <li>
                  <span className="pt-pin">4</span>
                  <span>
                    <b>En fråga du sannolikt får</b>
                    <span>Ur dina egna svar. Hela frågan och två till syns när du svarat klart i kontot.</span>
                  </span>
                </li>
                <li className="pt-nl-knapp">
                  <Knapp href="#provet" pil>
                    Gör provet nu
                  </Knapp>
                </li>
              </ol>

              <div className="pt-scen-tel pt-tel-a">
                <span className="pt-scen-bak" />
                <p className="pt-scen-namn">Direkt efter provet</p>
                <div className="pt-tel">
                  <div className="pt-tel-vagg">
                    <div className="pt-tel-topp">
                      <span>{PROV.resultat.namn}</span>
                      <small>{PROV.resultat.under}</small>
                    </div>
                    <div className="pt-pinnad">
                      <span className="pt-pin">1</span>
                      <p className="pt-tel-ey">Det här utmärker Sara, troligen</p>
                      <p className="pt-exres-rubrik">{svar.rubrik}</p>
                    </div>
                  </div>
                  <div className="pt-tel-golv">
                    <div className="pt-pinnad">
                      <span className="pt-pin">3</span>
                      <FargkortSuddat ey="Din färg och ditt djur" klar="är framräknade" />
                    </div>
                    <div className="pers-kort pt-pinnad pt-exres">
                      <span className="pt-pin">2</span>
                      <p className="pers-kort-ey">{PROV.resultat.dragRubrik}</p>
                      {svar.drag.map((d) => (
                        <div className="pers-drag" key={d.key}>
                          <div className="pers-drag-topp">
                            <span className="pers-drag-namn">
                              {d.namn}
                              <small className="pers-drag-under">{d.undertext}</small>
                            </span>
                            {d.stickerUt ? <span className="pt-chip-koppar">{PROV.resultat.stickerUt}</span> : null}
                          </div>
                          <p className="pers-drag-niva">{d.nivaOrd}</p>
                          <PersMatare z={d.z} band={BAND.prov} prov etikett={`Exempel: Saras läge i ${d.namn} jämfört med hur jobbsökare brukar svara`} />
                          <div className="pers-poler" aria-hidden="true">
                            <span>{d.polord.mindre}</span>
                            <span>{d.polord.mer}</span>
                          </div>
                          {d.stickerUt ? <p className="pers-drag-rad">{d.rad}</p> : null}
                        </div>
                      ))}
                      <p className="pers-liten">Färgen och djuret räknas fram ur samma svar. De syns när du sparar provet med ett gratiskonto.</p>
                      <p className="pers-liten">{PROV_JAMFORELSE}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-scen-tel pt-tel-b">
                <span className="pt-scen-bak" />
                <p className="pt-scen-namn">Längre ned i samma resultat</p>
                <div className="pt-tel">
                  <div className="pt-tel-golv pt-tel-golv-b">
                    <div className="pt-sparr">
                      <p className="pt-tel-ey">{PROV.sparr.eyebrow}</p>
                      <p className="pt-sparr-rubrik">{PROV.sparr.rubrik}</p>
                      <div className="pers-framsteg pers-framsteg-mork">
                        <div className="pers-framsteg-bar" role="img" aria-label={PROV.sparr.framsteg.aria}>
                          <i style={{ width: '40%' }} />
                        </div>
                        <div className="pers-framsteg-etik">
                          <span>{PROV.sparr.framsteg.vanster}</span>
                          <span>{PROV.sparr.framsteg.hoger}</span>
                        </div>
                      </div>
                      <FargkortSuddat ey={PROV.sparr.fargEy} klar={PROV.sparr.fargKlar} stor />
                      {svar.fraga ? (
                        <div className="pers-fh pt-pinnad">
                          <span className="pt-pin">4</span>
                          <p className="pers-fh-ey">{PROV.sparr.fragaEy}</p>
                          <div className="pers-glimt" role="img" aria-label={PROV.sparr.fragaAria}>
                            <p className="pers-glimt-forsta">
                              <span>”{svar.fraga.borjan}</span>
                              <i />
                            </p>
                            <i style={{ width: '94%' }} />
                            <i style={{ width: '58%' }} />
                          </div>
                        </div>
                      ) : null}
                      <div className="pers-fh">
                        <p className="pers-fh-ey">{PROV.sparr.jobbEy}</p>
                        <ul className="pers-fh-jobb">
                          {svar.yrken.map((y) => (
                            <li key={y}>
                              <span>{y}</span>
                              <i aria-hidden="true" />
                              <span className="sr-only">{PROV.sparr.jobbAria}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <Knapp href="/register?borja=tester" bred>
                        {PROV.sparr.knapp}
                      </Knapp>
                      <p className="pt-foljer">{PROV.sparr.foljer}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= 6 Exempelrapporten ================= */}
        <section id="exempelrapport" className="pt-morkband pt-rbandet" aria-labelledby="exempelrapport-rubrik">
          <div className="p3-bredd pt-rband-in">
            <div className="pt-rb-text">
              <SektionHuvud
                etikett="Exempel"
                // Planen 4.6 fråga 2: H2-bytet från "Så ser rapporten från det fördjupade testet ut".
                rubrik="Så ser dina resultat från det fördjupade testet ut"
                rubrikId="exempelrapport-rubrik"
                varde="Bläddra i Saras resultat. Sara är påhittad, men resultatet är gjort på samma sätt som det du laddar ned efter Personlighetstest Fördjupat: frågorna hennes profil väcker, yrkesområdena där hon står stark och vad en rekryterare ser."
              />
              <p className="p3-ey pt-kapitel-ey">Det här laddar du ned</p>
              <ul className="pt-kapitel">
                {kapitel.map((k) => (
                  <li key={k.typ}>
                    <i>
                      <KapitelIkon typ={k.typ} />
                    </i>
                    <span>
                      {k.rubrik}
                      <small>{k.under}</small>
                    </span>
                  </li>
                ))}
              </ul>
              <div className="pt-rb-knappar">
                <Knapp href={exempelrapportHref('publik_sida')} variant="vit">
                  Bläddra i hela exemplet
                </Knapp>
                {/* Planen 4.6: köpknappen under exemplet (cta secondary = exempelrapporten). */}
                <PriserKopKnapp cta="secondary" etikett={KOP_TEXT} klass="p3-knapp" yta="public_personality" plats="personlighetstest" />
              </div>
            </div>
            <Bok bilder={EXEMPEL_BILDER} />
          </div>
        </section>

        {/* ================= 7 Exempel på påståenden ================= */}
        <Sektion id="exempel-pastaenden">
          <SektionHuvud
            etikett="Så ser frågorna ut"
            rubrik="Exempel på påståenden i testet"
            varde="Här är fem påståenden ur hela testet, ett per faktor. Du tar ställning till varje påstående på samma femgradiga skala som i provet."
          />
          <div className="pt-pastkort-rad">
            {EXEMPEL_PASTAENDEN.map((e) => (
              <div key={e.id} className={`pt-pastkort ${e.vand ? 'pt-vand' : ''}`.trim()}>
                <q>{e.text}</q>
                <span className="pt-pk-fot">
                  {e.vand ? (
                    <span className="pt-vand-mark">
                      <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M19 8a8 8 0 1 0 1 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                        <path d="M20 3.5V8.5h-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      Åt andra hållet
                    </span>
                  ) : null}
                  <span className="pt-fchip">
                    <DragIkon faktor={e.faktor} storlek={22} />
                    {e.namn}
                  </span>
                </span>
              </div>
            ))}
          </div>
          <ol className="pt-skal5" aria-label="Skalan i testet">
            {SKALA.map((s) => (
              <li key={s.value}>
                <b>{s.value}</b>
                {s.label}
              </li>
            ))}
          </ol>
          <div className="pt-omvand">
            <div className="pt-omvand-bild">
              <OmvandBild />
            </div>
            <div className="pt-staplad">
              <p className="p3-text">
                Hälften av påståendena är formulerade åt andra hållet, så att ett högt svar ger ett lägre värde på faktorn. Det är så testet ser om du
                svarar konsekvent. Tänk på hur du är på jobbet, och ta första rimliga svaret.
              </p>
              <p className="p3-text">
                Fler exempel, med vad det betyder om du instämmer, finns i{' '}
                <Link href="/artiklar/personlighetstest-jobb-guide">guiden om personlighetstest vid rekrytering</Link>.
              </p>
            </div>
          </div>
        </Sektion>

        {/* ================= 8 De fem faktorerna mot en kravprofil ================= */}
        <Sektion id="faktorerna" botten="papper" className="pt-faktorsekt">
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
                <span className="pt-ik">
                  <DragIkon faktor={f.faktor} />
                </span>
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

          <article className="pt-ifr-kort">
            <div>
              <p className="p3-ey">Inför intervjun</p>
              <h3 className="pt-ifr-h3">Frågor rekryteraren lär ställa</h3>
              <p className="pt-ifr-varde">
                Där profilen och kravprofilen skiljer sig kommer frågan. I personlighetstestet med femtio påståenden får du tre frågor din profil sannolikt
                väcker, varför de kommer och vad rekryteraren lyssnar efter.
              </p>
              <p>Med det fördjupade testet i Premium får du också fler frågor din profil sannolikt väcker, och vad rekryteraren lyssnar efter.</p>
              <div className="pt-ifr-knappar">
                <Knapp href="#provet" variant="vit">
                  Gör provet utan konto
                </Knapp>
                <span className="p3-liten">Hela tolkningen följer med ett gratiskonto.</span>
              </div>
            </div>
            <div className="pt-ifragor">
              {[
                { f: 'conscientiousness' as Faktor, sida: 'mer' as const, fraga: fraga1 },
                { f: 'extraversion' as Faktor, sida: 'mindre' as const, fraga: fraga2 },
              ].map((x, i) => (
                <div key={x.fraga.text} className="pt-ifr-par">
                  <div className="pt-ifr">
                    <em>
                      Fråga {i + 1}, mer {NIVAER[x.f].polord[x.sida].toLowerCase()}
                    </em>
                    <b>”{x.fraga.text}”</b>
                  </div>
                  <div className="pt-ifr pt-isvar">
                    <em>Varför frågan kommer</em>
                    <p>Det och vad rekryteraren lyssnar efter står i ditt resultat efter personlighetstestet.</p>
                  </div>
                </div>
              ))}
            </div>
          </article>
        </Sektion>

        {/* ================= 9 Vad resultatet säger om dig ================= */}
        <Sektion id="resultatet">
          <SektionHuvud
            etikett="Resultatet"
            rubrik="Vad resultatet säger om dig"
            varde="Snabbtestet visar aldrig poäng. Varje personlighetsdrag får ett av tre lägen, till exempel troligen mer omtänksam, troligen som de flesta eller troligen mer rak. Till varje läge hör en rad om hur en rekryterare kan läsa det. Här är alla femton."
          />
          <div className="pt-lasningar">
            {FAKTORER.map((f) => {
              const n = NIVAER[f.faktor]
              const lagen = [
                { v: 'mer', t: n.troligen.mer },
                { v: 'som', t: n.troligen.somDeFlesta },
                { v: 'mindre', t: n.troligen.mindre },
              ] as const
              return (
                <article key={f.faktor} className="pt-lkort">
                  <div className="pt-lkort-topp">
                    <span className="pt-ik">
                      <DragIkon faktor={f.faktor} storlek={30} />
                    </span>
                    <div>
                      <h3 className="p3-h3">{f.rubrik}</h3>
                      <small>{n.undertext}</small>
                    </div>
                  </div>
                  <div className="pt-lagen" role="radiogroup" aria-label={`Läge för ${f.rubrik}`}>
                    {lagen.map((l) => (
                      <label key={l.v}>
                        <input type="radio" name={`pt-l-${f.faktor}`} value={l.v} defaultChecked={l.v === 'mer'} />
                        {l.v === 'som' ? 'Som de flesta' : lagesEtikett(l.t.rubrik)}
                      </label>
                    ))}
                  </div>
                  <div className="pt-l-axel" aria-hidden="true">
                    <i />
                  </div>
                  <div className="pt-l-poler" aria-hidden="true">
                    <span>{n.polord.mindre}</span>
                    <span>{n.polord.mer}</span>
                  </div>
                  {lagen.map((l) => (
                    <p key={l.v} className={`pt-l-text pt-l-${l.v}`}>
                      <em>{l.t.rubrik}</em>
                      {l.t.rad}
                    </p>
                  ))}
                </article>
              )
            })}
          </div>

          <div className="pt-tva-test">
            <div className="pt-panel pt-gratis">
              <div className="pt-p-topp">
                <Chip typ="gratis">Gratis i kontot</Chip>
                <Chip>{T.personlighetGrund.fragor} påståenden</Chip>
              </div>
              <h3 className="p3-h3">I hela testet får du också</h3>
              <p>
                Hela testet med femtio påståenden visar fem nivåer per faktor, från tydligt mindre till tydligt mer än de flesta. Varje personlighetsdrag får
                en rubrik och en beskrivning, din styrka, baksidan och hur draget märks i jobbet. Du ser också din färg och ditt djur, jobb där profilen är en
                styrka i sex yrkesområden och tre frågor du sannolikt får på intervjun.
              </p>
              <div className="pt-exkort" aria-label="Exempel på ett personlighetsdrag ur hela testet">
                <span className="pt-ex-ey">
                  Exempel: {NIVAER.openness.namn}, {exempelNiva.rubrik.toLowerCase()}
                </span>
                <p className="pt-exkort-rubrik">{exempelNiva.rubrik}</p>
                <PersMatare z={-0.7} band={BAND.grund} etikett={`Exempel: ${exempelNiva.rubrik}`} />
                <div className="pers-poler" aria-hidden="true">
                  <span>{NIVAER.openness.polord.mindre}</span>
                  <span>{NIVAER.openness.polord.mer}</span>
                </div>
                <p>
                  <b>I jobbet</b> {exempelNiva.iJobbet}
                </p>
                <div className="pt-sb">
                  <div className="pt-s">
                    <b>Styrka</b>
                    {exempelNiva.styrkan}
                  </div>
                  <div className="pt-k">
                    <b>Baksida</b>
                    {exempelNiva.baksidan}
                  </div>
                </div>
              </div>
            </div>
            <div className="pt-panel pt-prem">
              <div className="pt-p-topp">
                <Chip typ="premium">Premium</Chip>
                <Chip typ="vagg">{T.personlighetFordjupad.fragor} påståenden</Chip>
              </div>
              <h3 className="p3-h3">I det fördjupade testet</h3>
              <p>Det fördjupade testet delar varje faktor i sex delfaktorer, 30 totalt. Det ingår i {paketKort()}.</p>
              <div className="pt-delar">
                {FAKTORER.map((f) => (
                  <div className="pt-del-rad" key={f.faktor}>
                    <Sexkant faktor={f.faktor} />
                    <div>
                      <b>{NIVAER[f.faktor].namn}:</b>
                      <ul className="pt-del-chips">
                        {DIMENSION_FACETER[DIMENSION_FOR[f.faktor]].map((d) => (
                          <li key={d}>{DELAR[d].namn}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Sektion>

        {/* ================= 10 Modellen ================= */}
        <Sektion id="big-five" botten="papper">
          <SektionHuvud
            etikett="Modellen"
            rubrik="Bygger på femfaktormodellen (Big Five)"
            varde="Femfaktormodellen beskriver personlighet på fem dimensioner med en skala, inte som typer. Det är samma modell som MAP och de flesta personlighetstest i svensk rekrytering bygger på."
          />
          <div className="pt-modell">
            <div className="pt-m-rad">
              <div className="pt-m-bild">
                <SkalaBild />
              </div>
              <p className="p3-text pt-m-stor">
                Varje faktor är en skala från låg till hög, och de flesta hamnar någonstans i mitten. Ingen ände är bättre än den andra. Det som avgör i en
                rekrytering är hur profilen möter det rollen kräver.
              </p>
            </div>
            {/* Tillägg, omtaget v3 (plan 5.3, skiss a3): H3 ovanför listan som redan fanns. */}
            <div className="pt-staplad">
              <h3 className="p3-h3">Femfaktormodellen: de fem faktorerna</h3>
              <p className="p3-text">
                Modellen kallas ofta{' '}
                <a href="https://openpress.usask.ca/introductiontopsychology/?p=867" rel="noopener" target="_blank">
                  OCEAN
                </a>
                , efter begynnelsebokstäverna i de engelska namnen.
              </p>
            </div>
            <ul className="pt-fem">
              {BIG_FIVE.map((f) => (
                <li key={f.namn}>
                  <span className="pt-ik">
                    <DragIkon faktor={f.faktor} />
                  </span>
                  <b>{f.namn}</b> <small>({f.engelska}):</small> <span>{f.text}.</span>
                </li>
              ))}
            </ul>
            <div className="pt-m-rad pt-vand2">
              <div className="pt-m-bild">
                <VandBild />
              </div>
              <div className="pt-staplad">
                <p className="p3-text">
                  I forskningen heter den femte faktorn Neuroticism och mäter hur starkt du reagerar på påfrestningar. Vi visar samma skala vänd, som
                  Känslomässig stabilitet, så att ett högt värde betyder lugn under press.
                </p>
                <p className="p3-text">
                  <Chip className="pt-iprovet">I provet</Chip> I provet står den kort som Stabilitet.
                </p>
              </div>
            </div>
            <div className="pt-m-rad">
              <div className="pt-m-bild">
                <IpipBild />
              </div>
              <div className="pt-staplad">
                {/* Tillägg, omtaget v3 (plan 5.3, skiss a3). */}
                <h3 className="p3-h3">Big Five-test på svenska: därför IPIP</h3>
                <p className="p3-text">
                  Ett Big Five-test på svenska behöver påståenden som mäter samma sak som i forskningen. Därför har vi inte skrivit egna påståenden till
                  hela testet. Vi har översatt påståenden ur International Personality Item Pool (IPIP), en samling för femfaktormodellen som forskare får
                  använda fritt. Översättningen är vår egen, och provets tjugo påståenden är skrivna för arbetslivet.
                </p>
                <p className="p3-text">
                  Påståendena i hela testet och i det fördjupade testet kommer från{' '}
                  <a href="https://ipip.ori.org/" rel="noopener" target="_blank">
                    International Personality Item Pool (IPIP)
                  </a>
                  , en samling påståenden för femfaktormodellen som är fri att använda för forskning, översatt till svenska av oss.
                </p>
                {/* Tillägg, omtaget v3 (plan 5.3 punkt 4, belagt 28 dec). */}
                <p className="p3-text">
                  <b>NEO-PI och HEXACO.</b>{' '}
                  <a href="https://www.parinc.com/products/NEO-PI-3" rel="noopener" target="_blank">
                    NEO-PI-3
                  </a>{' '}
                  är Paul Costa och Robert McCraes test på femfaktormodellen. Det ges ut av förlaget PAR och mäter de fem domänerna med 30 underskalor.{' '}
                  <a href="https://hexaco.org/" rel="noopener" target="_blank">
                    HEXACO
                  </a>
                  , som Kibeom Lee och Michael Ashton har tagit fram, har sex dimensioner: de fem bekanta och en sjätte, ärlighet och ödmjukhet. Vårt test
                  håller sig till de fem.
                </p>
                <p className="p3-text">
                  Vill du läsa mer om modellen finns den i <Link href="/artiklar/personlighetstest-jobb-guide">guiden om personlighetstest vid rekrytering</Link>.
                </p>
              </div>
            </div>
          </div>
        </Sektion>

        {/* ================= 11 Användningarna ================= */}
        <Sektion id="anvandningar">
          <SektionHuvud
            etikett="Tre användningar"
            rubrik="Vad kan du använda ett personlighetstest till?"
            varde="Ett personlighetstest beskriver hur du brukar tänka, känna och agera, utifrån hur du svarar på påståenden om dig själv. Det finns inga rätta svar. Ett bra test jämför dina svar med hur många andra har svarat och visar var du skiljer dig."
          />
          <p className="p3-text pt-tre-ey">Vårt test används till tre saker:</p>
          <ul className="pt-tre-anv">
            <li>
              <span className="pt-anv-bild pt-anv-gron">
                <Djur farg="gron" storlek={74} />
              </span>
              <b>Självinsikt.</b>
              <span>Du ser dina fem personlighetsdrag, din färg och ditt djur, och vad som skiljer dig från de flesta.</span>
            </li>
            <li>
              <span className="pt-anv-bild">
                <YrkenBild />
              </span>
              <b>Yrkesval.</b>
              <span>
                Resultatet visar sex yrkesområden där din profil kan vara en styrka, och i det fördjupade testet alla {ANTAL_YRKESOMRADEN} av
                Arbetsförmedlingens yrkesområden.
              </span>
            </li>
            <li>
              <span className="pt-anv-bild pt-anv-koppar">
                <FragaBild />
              </span>
              <b>Förberedelse inför rekrytering.</b>
              <span>Du får frågorna din profil sannolikt väcker på intervjun och vet vad du kan få frågor om när arbetsgivarens eget test kommer.</span>
            </li>
          </ul>
          <div className="pt-anv-tva">
            <div>
              <h3 className="p3-h3">Olika sorters personlighetstest</h3>
              <ul className="pt-sorter">
                <li>
                  <span className="pt-sort-ik">
                    <SortIkon typ="bigfive" />
                  </span>
                  <span>
                    <b>Femfaktormodellen (Big Five)</b> mäter fem personlighetsdrag på glidande skalor. Det är den modell forskningen använder och som MAP,
                    Alva Labs och de flesta test i svensk rekrytering bygger på. Vårt test hör hit.
                  </span>
                </li>
                <li>
                  <span className="pt-sort-ik">
                    <SortIkon typ="typ" />
                  </span>
                  <span>
                    {/* R2 */}
                    <b>Typtester</b>, som 16Personalities och Myers-Briggs (MBTI), delar in människor i ett antal typer. De är populära för självinsikt, men
                    de vanliga testen i svensk rekrytering, som MAP och Alva Labs, bygger på femfaktormodellen.
                  </span>
                </li>
                <li>
                  <span className="pt-sort-ik">
                    <SortIkon typ="farg" />
                  </span>
                  <span>
                    <b>Färgtester och DISC</b> beskriver fyra beteendestilar med färger. Vi räknar fram en färg ur två av de fem personlighetsdragen;{' '}
                    <Link href="/artiklar/personlighet-farg">färgerna och vad de betyder</Link> förklarar skillnaden.
                  </span>
                </li>
                <li>
                  <span className="pt-sort-ik">
                    <SortIkon typ="yrke" />
                  </span>
                  <span>
                    <b>Studie- och yrkestester</b> matchar intressen mot utbildningar och yrken. De mäter intressen, inte personlighet.
                  </span>
                </li>
              </ul>
            </div>
            <div className="pt-saker">
              <h3 className="p3-h3">Hur säkert är ett personlighetstest?</h3>
              <div className="pt-saker-bild" aria-hidden="true">
                {[
                  { tal: ANTAL_PASTAENDEN, namn: 'Snabbtest', band: BAND.prov },
                  { tal: T.personlighetGrund.fragor, namn: 'Personlighetstest', band: BAND.grund },
                  { tal: T.personlighetFordjupad.fragor, namn: 'Fördjupat', band: BAND.fordjupat },
                ].map((r) => (
                  <div className="pt-sb-rad" key={r.namn}>
                    <span className="pt-sb-tal">
                      <b>{r.tal}</b>
                      <small>{r.namn}</small>
                    </span>
                    <div className="pt-band">
                      <PersMatare z={0.3} band={r.band} liten />
                    </div>
                  </div>
                ))}
              </div>
              {/* R1 utan SVT-uppgiften (ägaren 2026-12-15): ingen källa i dess ställe. */}
              <p className="p3-text">
                Ett test är aldrig säkrare än påståendena och jämförelsen bakom det, och i en rekrytering vägs resultatet ihop med intervju och referenser.
                Därför visar vi var du troligen ligger, inte ett exakt tal, och hur säkert svaret är efter 20, 50 och 120 påståenden.
              </p>
            </div>
          </div>
        </Sektion>

        {/* ================= 12 Leverantörerna ================= */}
        <Sektion id="i-rekryteringen" botten="papper">
          <SektionHuvud
            etikett="I rekryteringen"
            rubrik="Personlighetstestet du får i en rekrytering"
            varde={
              <>
                Arbetsgivaren skickar sitt eget test. Här är de vanligaste i Sverige, med längd enligt leverantören. Hur testen används och vad du ska tänka på
                står i <Link href="/artiklar/personlighetstest-jobb-guide">guiden om personlighetstest vid rekrytering</Link>.
              </>
            }
          />
          <div className="pt-lev">
            {LEVERANTORER.map((l) => (
              <article key={l.namn}>
                <h3 className="p3-h3">{l.namn}</h3>
                <p>{l.text}</p>
                <div className="pt-tid">
                  <TidRing andel={l.andel} start={l.start} />
                  <span>
                    <small>Tid:</small> <b>{l.tid}</b>
                  </span>
                </div>
                <Link href={l.href}>{l.lank}</Link>
              </article>
            ))}
          </div>
          <p className="p3-text pt-format">
            Formatet är detsamma som i vårt prov: påståenden på en femgradig skala, utan rätt eller fel. Vårt test är inte leverantörernas test och ger inte
            deras resultat, men du vänjer dig vid formatet.
          </p>
        </Sektion>

        {/* ================= 13 Det här sparas ================= */}
        {/* Lydelsen godkänd av ägaren 2026-12-14, ordagrann (datalagring). Bli upptäckt kontrollerad:
            personlighetsdelen visas bara med eget samtycke (ConsentModal). */}
        <Sektion id="det-har-sparas" luft="tat">
          <div className="pt-sparas">
            <div className="pt-sparas-huvud">
              <h2 className="p3-h2">Det här sparas, och det här ser ingen annan</h2>
              <SparasHuvudbild />
            </div>
            <ul>
              {SPARAS.map((t, i) => (
                <li key={t} className={`pt-sparas-${i}`}>
                  <span className="pt-sparas-bild">
                    <SparasBild nr={i as 0 | 1 | 2 | 3} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </Sektion>

        {/* ================= 14 FAQ ================= */}
        <Sektion luft="utan-topp" botten="papper" className="pt-faqsekt">
          <Faq
            rubrik="Vanliga frågor om personlighetstestet"
            fragor={FAQ}
            efter={
              <div className="p3-knapprad">
                <Knapp href="#provet" pil>
                  Gör provet nu
                </Knapp>
                <TextLank href="/verktyg/rekryteringstester">Alla rekryteringstester</TextLank>
              </div>
            }
          />
        </Sektion>
      </Sida>
    </>
  )
}
