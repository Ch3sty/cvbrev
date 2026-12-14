/**
 * /personligt-brev-mallar (ny i SEO-svepet december 2026). Byggd efter
 * brevskissen version 4 (docs/design/skiss-brevmallar-och-exempelbilder-2026-12-14.html)
 * med gallerisystemets ändringar (docs/design/skiss-gallerisystem-2026-12-14.html, del C):
 * samma mallkort som /cv-mallar med brevet framme, samma filter utan Foto,
 * och yrkesblocket i stället för exempelbandet.
 *
 * Ordningen: hjälten, galleriet med Jobbcoachens rad, yrkesblocket, CV och
 * brev i samma design, de fyra delarna på ett riktigt brev med raderna
 * "Jobbcoachen" och "Du ändrar" och omskrivningen på brevpapper, guiden ur
 * artikeln personligt-brev-mall-gratis (301 hit), frågorna och artiklarna.
 *
 * Schema: ItemList över de 40 mallarna, BreadcrumbList (i hjälten) och
 * FAQPage. Inloggade skickas till mallvalet i brevrummet.
 */
import type { Metadata } from 'next'
import Link from 'next/link'
import { Sida, Faq, faqSchema, Knapp, Knapprad, PrisRad } from '@/components/publikt/v3'
import {
  GalleriFilter,
  GalleriHjalte,
  MallForhandsvisning,
  MallKort,
  SmaIkon,
  YrkesKort,
  YrkesSok,
  galleriYrken,
  sokPoster,
  type FilterVal,
  type MallKortData,
} from '@/components/galleri'
import RedirectLoggedIn from '@/components/auth/RedirectLoggedIn'
import { brevMallKatalog } from '@/lib/letters/brevmall/katalog'
import { SALD_PLAN, paketNamn } from '@/lib/plans/plans'
import FyraDelarVal from './FyraDelarVal'
import {
  ANTAL,
  BESKRIVNING,
  BREVMALLAR_FAQ,
  EXEMPEL_ANTAL,
  FAMILJ_NAMN,
  GRATIS,
  GRATIS_NAMN,
  PREMIUM_ANTAL,
  TITEL,
  WORD_ANTAL,
} from './brevmallar-data'
import './brevmallar.css'

const URL = 'https://www.jobbcoach.ai/personligt-brev-mallar'

export const metadata: Metadata = {
  title: TITEL,
  description: BESKRIVNING,
  openGraph: { title: TITEL, description: BESKRIVNING, type: 'website', locale: 'sv_SE', url: URL, siteName: 'Jobbcoach.ai' },
  twitter: { card: 'summary_large_image', title: TITEL, description: BESKRIVNING },
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
}

const KATALOG = brevMallKatalog()
const KORT: MallKortData[] = KATALOG.map((k) => ({ id: k.id, namn: k.namn, niva: k.niva, word: k.word, familj: k.familj, kort: k.kort }))

/** Filtren: brevet har aldrig foto, och inga brevfilter har en egen sida, så alla är knappar. */
const FILTER: FilterVal[] = [
  { id: 'alla', namn: 'Alla', antal: ANTAL },
  { id: 'gratis', namn: 'Gratis', antal: GRATIS.length },
  { id: 'word', namn: 'Word', antal: WORD_ANTAL },
  ...Object.entries(FAMILJ_NAMN).map(([id, namn]) => ({ id, namn, antal: KATALOG.filter((k) => k.familj === id).length })),
]

/** Yrkesblockets åtta kort (skissen del C), mest sökta först. */
const URVAL = ['underskoterska', 'sjukskoterska', 'kassorska', 'butikssaljare', 'kock', 'lagerarbetare', 'truckforare', 'larare']
/** Paren i avsnittet "CV och brev i samma design" (skissen). */
const MINIPAR = ['linne', 'kolumn', 'ritning', 'terrakotta']
const ARTIKLAR = [
  { slug: 'personligt-brev-mall-word', rubrik: 'Personligt brev mall i Word', rad: 'Så väljer och fyller du i mallen' },
  { slug: 'cv-och-personligt-brev-samma-mall', rubrik: 'CV och personligt brev i samma design', rad: 'Så får ansökan en röd tråd' },
  { slug: 'personligt-brev-layout', rubrik: 'Layouten i ett personligt brev', rad: 'Marginaler, typsnitt och luft' },
  { slug: 'hur-langt-ska-personligt-brev-vara', rubrik: 'Hur långt ska ett personligt brev vara?', rad: 'En sida, och varför' },
  { slug: 'personligt-brev-struktur-innehall', rubrik: 'Struktur och innehåll', rad: 'Inledning, huvuddel och avslutning' },
  { slug: 'skriva-personligt-brev-guide', rubrik: 'Så skriver du ett personligt brev', rad: 'Ett som rekryteraren läser hela' },
]

function itemListSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Mallar för personligt brev',
    description: `${ANTAL} mallar för personligt brev i samma design som CV-mallarna.`,
    numberOfItems: ANTAL,
    itemListElement: KORT.map((m, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: `Personligt brev mall ${m.namn}`,
      url: `${URL}#mall-${m.id}`,
      image: `https://www.jobbcoach.ai/mallar/brev/${m.id}.webp`,
    })),
  }
}

export default function PersonligtBrevMallar() {
  const yrken = galleriYrken('brev')
  const urval = URVAL.map((s) => yrken.find((y) => y.slug === s)).filter((y): y is NonNullable<typeof y> => Boolean(y))
  return (
    <Sida farg="brev">
      <RedirectLoggedIn to="/dashboard/mina-brev/mallar" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema()) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(BREVMALLAR_FAQ)) }} />

      <GalleriHjalte
        brodsmulor={[
          { namn: 'Hem', href: '/' },
          { namn: 'Mallar för personligt brev', href: '/personligt-brev-mallar' },
        ]}
        h1="Mallar för personligt brev"
        under={
          <>
            {ANTAL} mallar i samma design som våra CV-mallar. <b>{GRATIS_NAMN} är gratis</b> att skriva och spara brev i, ett brev laddar du ner gratis, och{' '}
            {WORD_ANTAL} finns även som Word.
          </>
        }
        bild={
          <div className="pbm-hjalte-bild">
            <div className="pbm-fan">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="f1" src="/mallar/brev/terrakotta.webp" alt="" width={480} height={679} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="f2" src="/mallar/v2/koppar-stor.webp" alt="" width={300} height={424} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="f3" src="/mallar/brev/koppar.webp" alt="" width={480} height={679} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="f4" src="/mallar/brev/ritning.webp" alt="" width={480} height={679} />
              <span className="pbm-fan-par">CV och brev i samma design</span>
            </div>
          </div>
        }
      >
        <GalleriFilter val={FILTER} listaId="mall-galleri" />
      </GalleriHjalte>

      <section className="gk-galleri" aria-label={`${ANTAL} mallar för personligt brev`}>
        <div className="gk-bredd">
          <p className="gk-galleri-rad">
            <span>
              <b>{ANTAL} mallar</b> · brevet framme, CV:t i samma design bakom
            </span>
            <span>Klicka på en mall för att se den stor</span>
          </p>
          <ul className="gk-nat" id="mall-galleri">
            {KORT.map((m, i) => (
              <MallKort key={m.id} mall={m} fram="brev" index={i} prioritet={i < 4} />
            ))}
            <li className="gk-jc">
              <div>
                <p className="gk-ey">Jobbcoachen</p>
                <h3>Klistra in annonsen och få ett förslag i den här designen</h3>
                <ol className="gk-jc-steg">
                  <li>Skriv tjänsten och arbetsgivaren, berätta vad du har gjort och klistra in annonsen om du har den</li>
                  <li>Jobbcoachen skriver ett förslag i mallen du valt, och du läser första stycket direkt</li>
                  <li>Med ett gratiskonto får du hela förslaget och ändrar allt du vill</li>
                </ol>
                <div className="gk-jc-rad">
                  <a className="gk-knapp gk-knapp-liten" href="/skapa-brev/start" rel="nofollow" data-cta-klick="/skapa-brev/start">
                    Låt Jobbcoachen skriva ett förslag
                  </a>
                  <span className="gk-jc-fin">Inget konto för att börja. Ett brev laddar du ner gratis i {GRATIS_NAMN}, fler ingår i Premium.</span>
                </div>
              </div>
              <div className="gk-jc-bild" aria-hidden="true">
                {['linne', 'koppar', 'ritning'].map((id) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={id} src={`/mallar/brev/${id}.webp`} alt="" width={480} height={679} loading="lazy" decoding="async" />
                ))}
              </div>
            </li>
          </ul>
          <MallForhandsvisning listaId="mall-galleri" fram="brev" mallar={KORT} familjNamn={FAMILJ_NAMN} />
          <div className="pbm-prem">
            <div>
              <p className="gk-ey" style={{ color: 'var(--koppar-ljus)' }}>
                {paketNamn(SALD_PLAN)}
              </p>
              <p className="pbm-prem-rubrik">
                {PREMIUM_ANTAL} mallar till och fler nedladdningar ingår i Premium, som PDF eller Word.
              </p>
              <p style={{ marginTop: 8 }}>Du provar varje mall med ditt eget brev innan du bestämmer dig, och du byter mall när du vill.</p>
            </div>
            <Knapprad>
              <PrisRad />
              <Knapp href="/priser" data-cta-klick="/priser">
                Se vad som ingår
              </Knapp>
            </Knapprad>
          </div>
        </div>
      </section>

      {/* Personligt brev för ditt yrke (gallerisystemet del C): vägen från mallen till ett färdigt brev. */}
      <section className="gk-sekt gk-sekt-papper" id="yrken">
        <div className="gk-bredd">
          <p className="gk-ey">Personligt brev för ditt yrke</p>
          <h2 className="gk-h2">Se brevet för ditt yrke i den mall du vill</h2>
          <p className="gk-varde">
            {EXEMPEL_ANTAL} färdiga brev med rekryterarens kommentarer. Öppna ditt yrke och byt mall direkt på sidan.
          </p>
          <div style={{ marginTop: 22 }}>
            <YrkesSok poster={sokPoster('brev')} listaId="pbm-yrken" />
          </div>
          <ul className="gk-yg-rad" id="pbm-yrken" style={{ marginTop: 22 }}>
            {urval.map((y) => (
              <li key={y.slug} data-yrke={`${y.namn} ${y.slug}`.toLowerCase()}>
                <YrkesKort typ="brev" yrke={y} />
              </li>
            ))}
          </ul>
          <p style={{ marginTop: 18 }}>
            <Link className="gk-tlank" href="/personligt-brev-exempel">
              Alla {EXEMPEL_ANTAL} exempel på personligt brev
              <SmaIkon namn="pil" bredd={2.6} />
            </Link>
          </p>
        </div>
      </section>

      <section className="gk-sekt">
        <div className="gk-bredd pbm-samma">
          <div>
            <p className="gk-ey">CV och personligt brev</p>
            <h2 className="gk-h2">CV och brev i samma design</h2>
            <p className="gk-varde">
              Alla {ANTAL} brevmallar finns som CV i samma design och med samma namn. Väljer du Koppar för CV:t får brevet samma namnhuvud,
              typsnitt och färg. Det är två egna dokument som hör ihop.
            </p>
            <p className="pbm-text" style={{ marginTop: 12 }}>
              Rekryteraren läser CV:t och brevet efter varandra. När de ser ut som två delar av samma ansökan blir det lättare att följa dig från
              det ena till det andra, och det ser genomtänkt ut.
            </p>
            <ul className="pbm-bockar">
              {[
                'Samma namn, typsnitt och färg i huvudet på båda dokumenten',
                'Mallarna heter likadant: Linne för brevet är Linne för CV:t',
                'Brevet har aldrig foto, även när CV:t har plats för ett',
              ].map((t) => (
                <li key={t}>
                  <i>
                    <SmaIkon namn="bock" bredd={3} />
                  </i>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <div className="pbm-lankrad">
              <Link className="gk-knapp gk-knapp-vit" href="/cv-mallar">
                Se CV-mallarna
              </Link>
              <Link className="gk-tlank" href="/artiklar/cv-och-personligt-brev-samma-mall">
                Så får ansökan en röd tråd
              </Link>
            </div>
          </div>
          <div>
            <div className="pbm-parbild" aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="p-cv" src="/mallar/v2/koppar-stor.webp" alt="" width={300} height={424} loading="lazy" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="p-brev" src="/mallar/brev/koppar.webp" alt="" width={480} height={679} loading="lazy" />
              <span className="p-lapp">Samma huvud</span>
              <span className="p-namn" style={{ left: '12%' }}>
                CV i Koppar
              </span>
              <span className="p-namn" style={{ right: '12%' }}>
                Brev i Koppar
              </span>
            </div>
            <ul className="pbm-minipar" aria-hidden="true">
              {MINIPAR.map((id) => {
                const m = KATALOG.find((k) => k.id === id)
                return m ? (
                  <li key={id}>
                    <div className="mp">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={`/mallar/v2/${id}-liten.webp`} alt="" width={112} height={158} loading="lazy" />
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={`/mallar/brev/${id}.webp`} alt="" width={480} height={679} loading="lazy" />
                    </div>
                    <b>{m.namn}</b>
                  </li>
                ) : null
              })}
            </ul>
          </div>
        </div>
      </section>

      <FyraDelar />

      <Guide />

      <section className="gk-sekt gk-sekt-papper" id="fragor">
        <div className="gk-bredd">
          <Faq etikett="Frågor och svar" rubrik="Vanliga frågor om mallar för personligt brev" fragor={BREVMALLAR_FAQ} />
        </div>
      </section>

      <section className="gk-sekt">
        <div className="gk-bredd">
          <p className="gk-ey">Läs mer</p>
          <h2 className="gk-h2">Mer om brevets form</h2>
          <div className="pbm-artiklar">
            {ARTIKLAR.map((a) => (
              <Link key={a.slug} className="pbm-art" href={`/artiklar/${a.slug}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/images/artiklar/${a.slug}-v2.webp`} alt="" width={600} height={400} loading="lazy" decoding="async" />
                <div>
                  <b>{a.rubrik}</b>
                  <span>{a.rad}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Sida>
  )
}

/* ------------------------------------------------------------------------ */
/* De fyra delarna (brevskissen version 4)                                    */
/* ------------------------------------------------------------------------ */

function Rad({ jc, du }: { jc: string; du: string }) {
  return (
    <p className="pbm-jcdel">
      <b>
        <SmaIkon namn="prat" bredd={2.2} />
        Jobbcoachen
      </b>
      <span>{jc}</span>
      <b className="du">
        <SmaIkon namn="penna" bredd={2.2} />
        Du ändrar
      </b>
      <span>{du}</span>
    </p>
  )
}

function Omskrivning({ fore, efter, not }: { fore: string; efter: string; not: string }) {
  return (
    <figure className="pbm-rev">
      <div className="pbm-rev-papper">
        <p className="pbm-rev-ut">
          <span className="pbm-dold">Före: </span>
          <s>{fore}</s>
        </p>
        <p className="pbm-rev-in">
          <span className="pbm-rev-caret" aria-hidden="true">
            ^
          </span>
          <span className="pbm-dold">Efter: </span>
          <ins>{efter}</ins>
        </p>
      </div>
      <figcaption className="pbm-rev-not">
        <svg className="pbm-rev-pil" viewBox="0 0 60 40" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M56 24C44 8 26 6 10 18" />
          <path d="M19 9l-9 9 11 5" />
        </svg>
        <span>{not}</span>
      </figcaption>
    </figure>
  )
}

function FyraDelar() {
  return (
    <section className="gk-sekt" id="fyra-delar">
      <div className="gk-bredd">
        <p className="gk-ey">Strukturen</p>
        <h2 className="gk-h2">Fyra delar i varje brev</h2>
        <p className="gk-varde">
          Oavsett vilken mall du väljer finns det fyra delar som måste fungera. Här är de, utpekade i ett riktigt brev i Linne, vad Jobbcoachen gör
          med varje del när den skriver ditt förslag, och vad du själv ändrar efteråt.
        </p>
        <div className="pbm-fyra">
          <div className="pbm-ark-ram">
            <div className="pbm-ark" role="img" aria-label="Exempelbrev i mallen Linne med de fyra delarna utmärkta">
              <div className="pbm-del" data-d="1" data-aktiv="">
                <span className="pbm-nr">1</span>
                <p className="a-namn">Erik Lindberg</p>
                <p className="a-titel">Projektledare inom IT</p>
                <p className="a-kontakt">erik.lindberg@email.se · 073-456 78 90 · Stockholm</p>
                <p className="a-datum">Stockholm, 21 november 2026</p>
                <p className="a-mott">
                  <b>Nordanvind Energi</b>
                  <br />
                  Maria Ekström, rekryterande chef
                </p>
                <p className="a-rubrik">Ansökan: IT-projektledare till kundplattformen</p>
                <p>Hej Maria,</p>
              </div>
              <div className="pbm-del" data-d="2">
                <span className="pbm-nr">2</span>
                <p>
                  När ni skriver att kundplattformen ska byggas om utan att kunderna märker av bytet känner jag igen uppdraget. På Nordea ledde jag
                  införandet av en ny mobilbanksplattform för 1,2 miljoner kunder, med ett team på tolv personer och en budget på 15 miljoner kronor.
                  Vi gick i mål två veckor före plan.
                </p>
              </div>
              <div className="pbm-del" data-d="3">
                <span className="pbm-nr">3</span>
                <p>
                  Jag är van att hålla ihop utvecklare, leverantörer och verksamhet i samma plan, och jag rapporterar hellre en risk för tidigt än
                  för sent. Det har gett mig styrgrupper som litar på planen.
                </p>
                <p>
                  Energibranschen är ny för mig, men kraven på driftsäkerhet och regelefterlevnad är desamma som i banken. Resten lär jag mig gärna
                  av er.
                </p>
              </div>
              <div className="pbm-del" data-d="4">
                <span className="pbm-nr">4</span>
                <p>Jag berättar gärna mer om hur jag skulle lägga upp de första nittio dagarna.</p>
                <p>
                  Med vänlig hälsning
                  <br />
                  <b>Erik Lindberg</b>
                </p>
              </div>
            </div>
          </div>
          <ol className="pbm-delar">
            <li data-d="1" data-aktiv="" tabIndex={0}>
              <h3>
                <i>1</i>Kontaktuppgifter och hälsningsfras
              </h3>
              <p>
                Namnet på första raden, mejl och telefon på raden efter, datum nedanför. Skriv &quot;Hej&quot; och namnet om du vet vem som läser,
                annars &quot;Hej rekryterande chef&quot;.
              </p>
              <Rad
                jc="Sätter ditt namn, din kontakt och datumet, och arbetsgivaren ur annonsen. Hälsningen blir &quot;Hej,&quot; tills du skriver in mottagarens namn."
                du="Hälsningen, mottagaren, företaget och tjänsten. Kontaktuppgifterna ändrar du i profilen, och brevet ritas om."
              />
            </li>
            <li data-d="2" tabIndex={0}>
              <h3>
                <i>2</i>Inledningen
              </h3>
              <p>Här fastnar flest. Börja med det i annonsen som fick dig att söka och koppla det till något du har gjort.</p>
              <Omskrivning
                fore="Härmed söker jag tjänsten som projektledare hos er. Jag är en driven och engagerad person som har lång erfarenhet av branschen."
                efter="Det som fick mig att söka projektledartjänsten hos er var ert nyligen vunna tunnelbanekontrakt. Det är samma typ av storskaliga anläggningsprojekt jag drivit de senaste fem åren."
                not="Nämner något konkret ur annonsen."
              />
              <Rad
                jc="Läser annonsen, nämner tjänsten och vad du kan bidra med, och undviker de vanligaste inledningsfraserna."
                du="Hela stycket, fritt."
              />
            </li>
            <li data-d="3" tabIndex={0}>
              <h3>
                <i>3</i>Huvuddelen
              </h3>
              <p>Ett krav per stycke och ett exempel per krav. Ungefär 80 till 120 ord per stycke är lagom.</p>
              <Rad
                jc="I kontot kopplar den annonsens krav till exempel ur ditt CV och visar vilka krav brevet svarar på. Utan konto skriver den ur det du berättar om dig."
                du="Varje stycke, fritt."
              />
            </li>
            <li data-d="4" tabIndex={0}>
              <h3>
                <i>4</i>Avslutningen
              </h3>
              <p>Gör nästa steg lätt för rekryteraren: när du kan nås och på vilket nummer.</p>
              <Omskrivning
                fore="Hoppas att ni tar min ansökan i beaktande. Ser fram emot att eventuellt höra från er när det passar."
                efter="Jag berättar gärna mer i en intervju. Du når mig på 070-123 45 67 vardagar efter klockan 16."
                not="Säger när och var jag når dig."
              />
              <Rad jc="Sammanfattar vad du bidrar med och ber om en intervju. När och var du nås skriver du själv." du="Hela stycket, fritt." />
            </li>
          </ol>
        </div>
        <FyraDelarVal id="fyra-delar" />
        <div className="pbm-fyra-fot">
          <div>
            <p className="pbm-fyra-fot-rubrik">Klistra in annonsen, få ett förslag och ändra allt du vill.</p>
            <p className="pbm-fyra-fot-fin">
              Jobbcoachen skriver de fyra delarna i den design du valt. Utan konto läser du första stycket direkt, med ett gratiskonto får du hela
              förslaget och ändrar varje stycke fritt. {GRATIS_NAMN} är gratis att skriva och spara brev i, och ett brev per konto laddar du ner gratis som PDF eller Word. Fler nedladdningar ingår i Premium.
            </p>
          </div>
          <a className="gk-knapp gk-knapp-liten" href="/skapa-brev/start" rel="nofollow" data-cta-klick="/skapa-brev/start">
            Låt Jobbcoachen skriva ett förslag
          </a>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------------ */
/* Guiden: innehållet ur artikeln personligt-brev-mall-gratis (301 hit)     */
/* ------------------------------------------------------------------------ */

function Guide() {
  return (
    <section className="gk-sekt gk-sekt-ton" id="guide">
      <div className="gk-bredd">
        <p className="gk-ey">Guide</p>
        <h2 className="gk-h2">Så använder du en mall för personligt brev</h2>
        <div className="pbm-guide">
          <p>
            Många gratismallar ser fina ut. De har plats för namn, datum och hälsningsfras, och sedan står det &quot;[Beskriv din erfarenhet
            här]&quot; och &quot;[Motivera varför du söker just det här jobbet]&quot;. Hakparenteserna är lika svåra att fylla som ett tomt
            dokument. Mallen ger dig formen, men inte hjälp med det som faktiskt är svårt: innehållet.
          </p>
          <p>
            Därför finns det två sorters gratismallar. Den ena är en tom fil med hakparenteser. Den andra är ett ifyllt brev för ett yrke, där du ser
            hur en undersköterska, säljare eller lärare har kopplat sin erfarenhet till annonsens krav. Bara den andra sparar tid. Hos oss finns båda
            i samma design: mallen här ovan och{' '}
            <Link href="/personligt-brev-exempel">{EXEMPEL_ANTAL} exempel på personligt brev</Link>.
          </p>

          <h3>Anpassa mallen till jobbet, varje gång</h3>
          <p>En mall är råvara. Det här är de fyra sakerna du gör varje gång du använder en.</p>
          <ul>
            <li>
              <b>Byt ut öppningen.</b> Den första meningen ska vara skriven för just det här jobbet. Börja med en detalj om arbetsgivaren om du har
              gjort research, med dina år inom samma slags arbete om du har lång erfarenhet, eller med det i annonsen som du redan har gjort.
            </li>
            <li>
              <b>Hitta tre konkreta exempel.</b> Ta fram annonsen, markera de tre viktigaste kraven och skriv ner ett exempel ur din egen erfarenhet
              per krav. Sedan formar du exemplen till stycken.
            </li>
            <li>
              <b>Visa att du har läst på.</b> En lansering, ett projekt eller en kund som arbetsgivaren jobbar med. Tio minuter på deras webbplats och
              LinkedIn räcker, och det är ofta det som gör att brevet känns äkta.
            </li>
            <li>
              <b>Anpassa tonen till branschen.</b> Samma projektledare skriver formellare till en bank än till ett nystartat techbolag. Läs två eller
              tre exempel från branschen du söker till, så hör du skillnaden direkt.
            </li>
          </ul>

          <h3>Tonen per bransch</h3>
          <p>Strukturen är densamma överallt. Språket skiljer sig, och det är det rekryteraren hör först.</p>
          <p>
            <b>Vård och omsorg</b> vill ha en omsorgsfull, professionell och något formell ton. Lyft patientfokus, samarbete och hur du hanterar svåra
            situationer.
          </p>
          <blockquote>
            Som undersköterska på avdelning 31 har jag de senaste tre åren ansvarat för basal omvårdnad av äldre patienter med komplexa vårdbehov,
            ofta med demens. Det jag tycker mest om i jobbet är att hitta sätt att skapa lugn för patienter som annars är oroliga.
          </blockquote>
          <p>
            <b>IT och nystartade bolag</b> tål en mer personlig ton och kortare meningar. Konkreta projekt, teknik och resultat i siffror.
          </p>
          <blockquote>
            Jag har byggt distribuerade system i Go i fyra år, senast i ett betalflöde där vi tog ner svarstiden i kassan från 800 till 180
            millisekunder.
          </blockquote>
          <p>
            <b>Bank, juridik och försäkring</b> kräver en strikt formell ton, tydlig struktur och branschens egna ord: certifieringar, regelverk och
            erfarenhet inom området.
          </p>
          <p>
            <b>Butik, restaurang och service</b> vill ha en vänlig och konkret ton där servicekänslan får synas. Korta meningar fungerar bra.
          </p>
          <p>
            <b>Utbildning</b> vill höra pedagogiken: ämnen, åldersgrupper, samarbete med kollegor och vårdnadshavare, och resultat där det går.
          </p>

          <h3>Det här ska du undvika i en mall</h3>
          <ul>
            <li>
              <b>Dekorativa ramar, ikoner och sidopaneler.</b> De ser påkostade ut men gör brevet svårare att läsa, både för människor och för
              rekryteringssystem.
            </li>
            <li>
              <b>Mallar översatta från engelska.</b> En amerikansk cover letter är mer säljande än ett svenskt brev. Använd den bara om arbetsgivaren
              ber om ett brev på engelska.
            </li>
            <li>
              <b>Staplar och stjärnor för dina styrkor.</b> De går inte att läsa ut och säger mer om mallen än om dig.
            </li>
            <li>
              <b>Listor med adjektiv.</b> &quot;Driven, ambitiös, kommunikativ&quot; skriver alla. Ett exempel säger mer än tre adjektiv.
            </li>
            <li>
              <b>Färdiga motiveringsfraser.</b> &quot;Jag drivs av att utvecklas i en dynamisk miljö&quot; säger ingenting om dig. Skriv din egen
              motivering.
            </li>
          </ul>

          <h3>Var hittar du en gratis mall?</h3>
          <div className="pbm-tabell">
            <table>
              <thead>
                <tr>
                  <th scope="col">Källa</th>
                  <th scope="col">Format</th>
                  <th scope="col">Bra för</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Mallarna här, {GRATIS_NAMN} gratis</td>
                  <td>PDF och Word</td>
                  <td>Ett brev i samma design som CV:t, med förslag skrivet på din annons</td>
                </tr>
                <tr>
                  <td>Våra {EXEMPEL_ANTAL} exempel på personligt brev</td>
                  <td>Webb</td>
                  <td>Se hur ett brev ser ut för ditt yrke</td>
                </tr>
                <tr>
                  <td>Arbetsförmedlingen</td>
                  <td>Webb, Word</td>
                  <td>En säker grundstruktur att luta sig mot</td>
                </tr>
                <tr>
                  <td>Universitetens karriärtjänster</td>
                  <td>Word, PDF</td>
                  <td>Klassiska mallar, bra om du har studerat där</td>
                </tr>
                <tr>
                  <td>Utländska CV-sajter</td>
                  <td>Word, PDF</td>
                  <td>Påkostad design, men nedladdningen kostar ofta pengar</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Vilka delar av ett färdigt brev som kan stå kvar och vilka du skriver om går vi igenom på sidan med{' '}
            <Link href="/personligt-brev-exempel#allmant-brev">ett allmänt personligt brev att utgå från</Link>.
          </p>

          <h3>Word, PDF eller direkt i verktyget?</h3>
          <p>
            Skicka PDF, oavsett var du skrev. En PDF ser likadan ut på alla datorer och telefoner, medan en Word-fil kan byta typsnitt hos mottagaren.
            Skriver du i Word eller Google Docs: använd ett vanligt typsnitt i 11 till 12 punkter och spara som PDF innan du skickar. I{' '}
            <Link href="/verktyg/personligt-brev">verktyget för personligt brev</Link> skriver Jobbcoachen ett förslag på din annons, och du laddar
            ner brevet som PDF eller Word. Döp filen efter dig och arbetsgivaren, till exempel &quot;Personligt brev - Anna Andersson -
            Företaget.pdf&quot;, aldrig &quot;dokument1.pdf&quot;.
          </p>

          <h3>När mallen inte räcker</h3>
          <p>
            <b>Karriärbyte.</b> Leta upp ett exempel i branschen du söker dig till, inte i den du lämnar, och beskriv din erfarenhet med deras ord. En
            lärare som söker HR skriver &quot;konflikthantering&quot; snarare än &quot;elevvård&quot;.
          </p>
          <p>
            <b>Lucka i CV:t.</b> Nämn den kort och gå vidare. &quot;Mellan 2022 och 2023 var jag föräldraledig. Sedan augusti är jag tillbaka i full
            tjänst.&quot; Rekryterare reagerar mer på undanglidanden än på själva luckan.
          </p>
          <p>
            <b>Spontanansökan.</b> Utan annons måste du själv förklara varför arbetsgivaren behöver dig. Det kräver mer research än en vanlig
            ansökan, och vi har en egen guide om{' '}
            <Link href="/artiklar/personligt-brev-spontanansokan">personligt brev för spontanansökan</Link>.
          </p>
          <p>
            Hela vägen från tomt dokument till färdigt brev går vi igenom i guiden{' '}
            <Link href="/artiklar/skriva-personligt-brev-guide">så skriver du ett personligt brev</Link>.
          </p>
        </div>
      </div>
    </section>
  )
}
