/**
 * /personligt-brev-exempel, hubben för personligt brev per yrke, i
 * gallerisystemet (skissen docs/design/skiss-gallerisystem-2026-12-14.html,
 * del D, i plommon) och SEO-svepet december 2026 (avstämningen 5.1 och 6).
 *
 *  - Sökfältet i hjälten filtrerar bara listan i serverns HTML; formuläret
 *    pekar på #yrken, så inga ?q=-adresser uppstår.
 *  - Branscherna som H2 med antal ur datan, alla yrken som länkar med
 *    ankartexten "Personligt brev för {yrke}", alt-text på varje bild.
 *  - Avsnittet med ett allmänt brev, de tre färdiga breven och
 *    exempeldelarna ur tre artiklar som slås ihop hit (BrevHubbText).
 *  - Mallfrågorna och guiden om mallar har flyttat till /personligt-brev-mallar.
 *
 * SEO: ItemList, BreadcrumbList (i hjälten) och FAQPage. Serverkomponent.
 */
import type { Metadata } from 'next'
import Link from 'next/link'
import { Sida, Faq, O, Knapp, TextLank } from '@/components/publikt/v3'
import {
  BranschChips,
  BranschGrupp,
  BranschRader,
  GalleriHjalte,
  YrkesSok,
  ankartext,
  branscher,
  galleriYrken,
  sokPoster,
} from '@/components/galleri'
import { BREV_GALLERI_FAQ, type FaqItem } from '@/app/(public)/exempel/components/galleri-faq'
import { AllmantBrev, FardigaBrev, PerBransch, StaKvar } from './components/BrevHubbText'

const ANTAL_BREV = galleriYrken('brev').length
const URL = 'https://www.jobbcoach.ai/personligt-brev-exempel'
// Huvudordsplanen steg 1 (SEO-förslaget K4 a, 2026-11-14): galleriet tar exempelorden.
const TITEL = `Personligt brev exempel: ${ANTAL_BREV} färdiga brev för svenska yrken`
const BESKRIVNING = `Personligt brev exempel för ${ANTAL_BREV} yrken, skrivna för svenska rekryterare. Se inledning, koppling till annonsen och avslutning, och använd brevet som mall.`

/** Branscherna med kort (skissen: tre öppna, mest sökta först). */
const OPPNA = 3

/**
 * Frågorna. SEO:s besked 14 (JA MED ÄNDRING, LD_UNDANTAG FAQPage): sista
 * meningen i svaret om samma brev för flera jobb utan "dubblar dina chanser".
 * Synligt svar och FAQPage läser samma lista.
 */
const FRAGOR: FaqItem[] = BREV_GALLERI_FAQ.map((f) => ({
  ...f,
  a: f.a.replace(
    'Det tar bara några minuter extra och dubblar dina chanser.',
    'Det tar bara några minuter extra, och rekryteraren ser att brevet gäller just den tjänsten.',
  ),
}))

export function generateMetadata(): Metadata {
  return {
    title: TITEL,
    description: BESKRIVNING,
    keywords: 'personligt brev exempel, exempel på personligt brev, personligt brev exempel yrke, jobbansökan exempel',
    openGraph: { title: TITEL, description: BESKRIVNING, type: 'website', locale: 'sv_SE', url: URL, siteName: 'Jobbcoach.ai' },
    twitter: { card: 'summary_large_image', title: TITEL, description: BESKRIVNING },
    alternates: { canonical: URL },
    robots: { index: true, follow: true },
  }
}

export default function PersonligtBrevExempelGalleri() {
  const yrken = galleriYrken('brev')
  const alla = branscher('brev')

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Exempel på personligt brev för svenska yrken',
    description: `${ANTAL_BREV} exempel på personligt brev för yrken i ${alla.length} branscher.`,
    numberOfItems: yrken.length,
    itemListElement: yrken.map((y, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: ankartext('brev', y.namn),
      url: `${URL}/${y.slug}`,
    })),
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FRAGOR.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }

  return (
    <Sida farg="brev">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <GalleriHjalte
        id="hjalte"
        brodsmulor={[
          { namn: 'Hem', href: '/' },
          { namn: 'Personligt brev exempel', href: '/personligt-brev-exempel' },
        ]}
        h1={`Personligt brev exempel för ${ANTAL_BREV} yrken`}
        under={
          <>
            Färdiga brev med rekryterarens kommentarer. <b>Varje yrke har också ett CV</b>, för samma person, och du byter mall direkt på sidan.
          </>
        }
      >
        <YrkesSok poster={sokPoster('brev')} listaId="yrken" tomId="yrken-tom" etikett="Vilket yrke söker du?" mork />
      </GalleriHjalte>

      <div className="gk-bredd" style={{ paddingTop: 18 }}>
        <BranschChips typ="brev" branscher={alla} />
      </div>

      <div className="gk-bredd" id="yrken" style={{ paddingBottom: 10, scrollMarginTop: 80 }}>
        {alla.slice(0, OPPNA).map((b, i) => (
          <BranschGrupp key={b.kategori.slug} typ="brev" bransch={b} prioritet={i === 0} />
        ))}
        <BranschRader typ="brev" branscher={alla.slice(OPPNA)} />
      </div>
      <div className="gk-bredd">
        <p id="yrken-tom" className="gk-sok-tom" hidden>
          Inga yrken matchar sökningen. Prova ett närliggande yrke, eller utgå från det allmänna brevet nedan.
        </p>
        <p style={{ marginTop: 18 }}>
          <Link className="gk-tlank" href="#allmant-brev">
            Hittar du inte ditt yrke? Utgå från ett allmänt personligt brev
          </Link>
        </p>
      </div>

      <AllmantBrev />
      <FardigaBrev />
      <StaKvar />
      <PerBransch />

      <section className="gk-sekt" id="fragor">
        <div className="gk-bredd">
          <Faq
            etikett="Vanliga frågor om brevexemplen"
            rubrik="Det du undrar om exemplen på personligt brev"
            ingress={
              <>
                Hittar du inte svaret? <a href="mailto:support@jobbcoach.ai">Hör av dig</a>.
              </>
            }
            fragor={FRAGOR}
          />
        </div>
      </section>

      <section className="gk-sekt" style={{ paddingTop: 0 }}>
        <div className="gk-bredd">
          <O
            farg="cv"
            rubrikNiva="h2"
            rubrik="Behöver du även CV?"
            varde={`En hel ansökan behöver båda. Vi har ${galleriYrken('cv').length} CV-exempel för samma yrken och samma personer, i samma design som breven.`}
            knappar={
              <>
                <Knapp href="/cv-exempel" variant="vit">
                  Se CV-exemplen
                </Knapp>
                <TextLank href="/personligt-brev-mallar">Mallar för personligt brev</TextLank>
              </>
            }
          />
        </div>
      </section>
    </Sida>
  )
}
