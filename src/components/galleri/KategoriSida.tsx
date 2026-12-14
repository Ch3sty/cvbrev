/**
 * Kategorisidorna /cv-exempel/kategori/{bransch} och
 * /personligt-brev-exempel/kategori/{bransch} i gallerisystemet (SEO-svepet
 * december 2026, avstämningen 5.1 och 6 spår A punkt 6). Samma system som
 * hubbarna: hjälten med sökfältet, branschchippen med branschen vald, alla
 * yrken som kort med ankartexten "CV för {yrke}" eller "Personligt brev för
 * {yrke}" och alt-text, och ett valfritt avsnitt (rådet per bransch).
 *
 * Kategorisidan tar branschorden, yrkessidan yrkesorden (avstämningen 2.1
 * punkt 2). Brödsmulan går Hem › CV-exempel › Bransch, inte via /exempel.
 * Serverkomponent. Talen ur datan.
 */
import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { Sida, O, Knapp, TextLank } from '@/components/publikt/v3'
import { BranschChips, BranschRader } from './Bransch'
import { GalleriHjalte } from './GalleriHjalte'
import { YrkesKort } from './YrkesKort'
import { YrkesSok } from './YrkesSok'
import { ankartext, bransch, branscher, exempelBas, kategoriHref, sokPoster, yrkesHref, type Bransch, type DokTyp } from './data'
import './galleri.css'

const BAS = 'https://www.jobbcoach.ai'
const DOK: Record<DokTyp, { exempel: string; hubb: string; sing: string }> = {
  cv: { exempel: 'CV-exempel', hubb: 'CV-exempel', sing: 'CV' },
  brev: { exempel: 'Personligt brev exempel', hubb: 'Personligt brev exempel', sing: 'personligt brev' },
}

/** Branschens ingress med antalet ur datan (vården sa "20+ yrken"). */
export function kategoriText(b: Bransch): string {
  return b.kategori.introIngress.replace(/\b20\+ yrken\b/, `${b.yrken.length} yrken`)
}

function forstaLed(namn: string) {
  return namn.split(/,| och /)[0].trim()
}

/** Title högst 60 tecken: den första formen som ryms. */
export function kategoriTitel(typ: DokTyp, b: Bransch): string {
  const n = b.yrken.length
  const lower = b.kategori.namn.toLowerCase()
  const forst = forstaLed(lower)
  const kandidater =
    typ === 'cv'
      ? [`CV-exempel inom ${lower}: ${n} yrken`, `CV-exempel ${lower} (${n} yrken)`, `CV-exempel inom ${forst}: ${n} yrken`]
      : [
          `Personligt brev exempel inom ${lower}: ${n} yrken`,
          `Personligt brev ${lower}: ${n} exempel`,
          `Personligt brev exempel inom ${forst}: ${n} yrken`,
        ]
  return kandidater.find((t) => t.length <= 60) ?? kandidater[kandidater.length - 1]
}

/** Description 110 till 158 tecken. */
export function kategoriBeskrivning(typ: DokTyp, b: Bransch): string {
  const n = b.yrken.length
  const lower = b.kategori.namn.toLowerCase()
  const bas =
    typ === 'cv'
      ? `CV-exempel för ${n} yrken inom ${lower}. ${b.kategori.kortBeskrivning}.`
      : `Personligt brev exempel för ${n} yrken inom ${lower}. ${b.kategori.kortBeskrivning}.`
  const tillagg = typ === 'cv' ? ' Färdiga CV med rekryterarens kommentarer.' : ' Färdiga brev med rekryterarens kommentarer.'
  return bas.length + tillagg.length <= 158 ? bas + tillagg : bas
}

export function kategoriMetadata(typ: DokTyp, slug: string): Metadata {
  const b = bransch(typ, slug)
  if (!b) return {}
  const url = `${BAS}${kategoriHref(typ, b.kategori.slug)}`
  const titel = kategoriTitel(typ, b)
  const beskrivning = kategoriBeskrivning(typ, b)
  return {
    title: titel,
    description: beskrivning,
    openGraph: { title: titel, description: beskrivning, type: 'website', locale: 'sv_SE', url, siteName: 'Jobbcoach.ai' },
    twitter: { card: 'summary_large_image', title: titel, description: beskrivning },
    alternates: { canonical: url },
    robots: { index: true, follow: true },
  }
}

export function kategoriSchema(typ: DokTyp, b: Bransch) {
  const url = `${BAS}${kategoriHref(typ, b.kategori.slug)}`
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: `${DOK[typ].exempel} inom ${b.kategori.namn.toLowerCase()}`,
      description: kategoriText(b),
      url,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: `${DOK[typ].exempel} inom ${b.kategori.namn.toLowerCase()}`,
      numberOfItems: b.yrken.length,
      itemListElement: b.yrken.map((y, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: ankartext(typ, y.namn),
        url: `${BAS}${yrkesHref(typ, y.slug)}`,
      })),
    },
  ]
}

export function KategoriSida({ typ, slug, rad }: { typ: DokTyp; slug: string; rad?: ReactNode }) {
  const b = bransch(typ, slug)
  if (!b) return null
  const alla = branscher(typ)
  const lower = b.kategori.namn.toLowerCase()
  const annan: DokTyp = typ === 'cv' ? 'brev' : 'cv'
  const annanB = bransch(annan, slug)
  const poster = sokPoster(typ).filter((p) => b.yrken.some((y) => y.slug === p.slug))

  return (
    <Sida farg={typ}>
      {kategoriSchema(typ, b).map((s) => (
        <script key={s['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <GalleriHjalte
        brodsmulor={[
          { namn: 'Hem', href: '/' },
          { namn: DOK[typ].hubb, href: exempelBas(typ) },
          { namn: b.kategori.namn, href: kategoriHref(typ, b.kategori.slug) },
        ]}
        h1={`${DOK[typ].exempel} inom ${lower}`}
        under={kategoriText(b)}
      >
        <YrkesSok poster={poster} listaId="yrken" tomId="yrken-tom" etikett={`Sök bland ${b.yrken.length} yrken`} mork />
      </GalleriHjalte>

      <div className="gk-bredd" style={{ paddingTop: 18 }}>
        <BranschChips typ={typ} branscher={alla} aktiv={b.kategori.slug} etikett="Byt bransch" />
      </div>

      <section className="gk-sekt" style={{ paddingTop: 28 }}>
        <div className="gk-bredd">
          <h2 className="gk-h2">
            {b.yrken.length} yrken inom {lower}
          </h2>
          <ul className="gk-kortnat" id="yrken">
            {b.yrken.map((y, i) => (
              <li key={y.slug} data-yrke={`${y.namn} ${y.slug} ${y.synonymer.join(' ')}`.toLowerCase()}>
                <YrkesKort typ={typ} yrke={y} prioritet={i < 2} />
              </li>
            ))}
          </ul>
          <p id="yrken-tom" className="gk-sok-tom" hidden>
            Inga yrken matchar sökningen. Prova ett närliggande yrke eller byt bransch ovan.
          </p>
        </div>
      </section>

      {rad}

      <section className="gk-sekt gk-sekt-papper">
        <div className="gk-bredd">
          <h2 className="gk-h2">Hittade du inte ditt yrke?</h2>
          <p className="gk-varde">
            Välj ett närliggande yrke i en annan bransch. Strukturen och tonen går ofta att låna mellan yrken med liknande arbetsuppgifter.
          </p>
          <BranschRader typ={typ} branscher={alla.filter((x) => x.kategori.slug !== b.kategori.slug)} rubrikNiva="h3" />
        </div>
      </section>

      {annanB ? (
        <section className="gk-sekt">
          <div className="gk-bredd">
            <O
              farg={annan}
              rubrikNiva="h2"
              rubrik={annan === 'brev' ? `Behöver du även ett personligt brev inom ${lower}?` : `Behöver du även ett CV inom ${lower}?`}
              varde={`Samma ${annanB.yrken.length} yrken, samma personer, i samma design.`}
              knappar={
                <>
                  <Knapp href={kategoriHref(annan, b.kategori.slug)} variant="vit">
                    {annan === 'brev' ? 'Personligt brev' : 'CV-exempel'} inom {lower}
                  </Knapp>
                  <TextLank href={exempelBas(annan)}>{annan === 'brev' ? 'Alla exempel på personligt brev' : 'Alla CV-exempel'}</TextLank>
                </>
              }
            />
          </div>
        </section>
      ) : null}
    </Sida>
  )
}
