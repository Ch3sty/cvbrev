/**
 * /cv-exempel, hubben för CV-exempel per yrke (gallerisystemet, SEO-svepet
 * december 2026). Ritas av CvExempelNav. Talen läses ur datan, utan de
 * yrken som slås ihop med 301.
 * SEO: ItemList över yrkessidorna, BreadcrumbList (i hjälten) och FAQPage.
 */
import type { Metadata } from 'next'
import CvExempelNav from './components/CvExempelNav'
import { galleriYrken, ankartext } from '@/components/galleri'
import { CV_GALLERI_FAQ } from '@/app/(public)/exempel/components/galleri-faq'

const ANTAL_CV = galleriYrken('cv').length
const URL = 'https://www.jobbcoach.ai/cv-exempel'
const TITEL = `CV-exempel: ${ANTAL_CV} färdiga CV för svenska yrken | Jobbcoach.ai`
const BESKRIVNING = `CV-exempel för ${ANTAL_CV} svenska yrken, från undersköterska till systemutvecklare. Se hur profil, erfarenhet och kompetenser formuleras och använd exemplet som mall.`

export function generateMetadata(): Metadata {
  return {
    // Huvudordsplanen steg 1 (SEO-förslaget K4 a, 2026-11-14): huvudordet först, inget årtal.
    title: TITEL,
    description: BESKRIVNING,
    keywords:
      'cv exempel, exempel cv, bra cv exempel, cv exempel student, cv exempel säljare, cv exempel barnskötare, ats-optimerat cv, professionellt cv, svenska cv, jobbansökan',
    openGraph: { title: TITEL, description: BESKRIVNING, type: 'website', locale: 'sv_SE', url: URL, siteName: 'Jobbcoach.ai' },
    twitter: { card: 'summary_large_image', title: TITEL, description: BESKRIVNING },
    alternates: { canonical: URL },
    robots: { index: true, follow: true },
  }
}

export default function CVExempelGalleri() {
  const yrken = galleriYrken('cv')
  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'CV-exempel för svenska yrken',
    description: `CV-exempel för ${ANTAL_CV} yrken inom vård, IT, ekonomi, service, utbildning, offentlig sektor och hantverk.`,
    numberOfItems: yrken.length,
    itemListElement: yrken.map((y, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: ankartext('cv', y.namn),
      url: `${URL}/${y.slug}`,
    })),
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: CV_GALLERI_FAQ.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <CvExempelNav faqItems={CV_GALLERI_FAQ} />
    </>
  )
}
