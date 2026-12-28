/**
 * /om-oss, redaktionen 2026-12 (skissen del C). Sektionerna i OmOssSida.
 * SEO: Organization (samma @id som artiklarnas author och publisher) och
 * AboutPage med brödsmulor som JSON-LD.
 *
 * Användningstalen läses en gång per dygn (revalidate), utan ägaren och
 * testkontona, och avrundas nedåt (src/lib/publikt/antal.ts).
 */
import OmOssSida from './OmOssSida'
import { omOssTal, omRunt } from '@/lib/publikt/antal'
import { getAllInsikterMeta, getAllPostsMeta } from '@/lib/blog'
import { FAKTAGRANSKADE } from '@/lib/artiklar/faktagranskade'
import { LOGO_URL, ORGANISATION_ID, PUBLICERINGSPRINCIPER_URL, SAJT_URL } from '@/lib/seo/granskare'
import { SOCIALA_KONTON } from '@/lib/sociala-konton'

export const revalidate = 86400

export default async function OmOssPage() {
  const tal = await omOssTal()
  const siffror = {
    konton: omRunt(tal.konton),
    tester: omRunt(tal.tester),
    cv: omRunt(tal.cv),
    brev: omRunt(tal.brev),
    artiklar: getAllPostsMeta().length,
    insikter: getAllInsikterMeta().length,
    granskade: FAKTAGRANSKADE.size,
  }

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORGANISATION_ID,
    name: 'Jobbcoach.ai',
    url: SAJT_URL,
    // /logo.png gav 404; samma logotyp och principer som i granskare.ts (teknisk SEO 2026-12-28, punkt 2).
    logo: LOGO_URL,
    publishingPrinciples: PUBLICERINGSPRINCIPER_URL,
    description:
      'Svenska jobbverktyg byggda för svensk arbetsmarknad: rekryteringstester, CV, personliga brev och jobbmatchning, med svenska källor.',
    foundingDate: '2024',
    email: 'info@jobbcoach.ai',
    contactPoint: {
      '@type': 'ContactPoint',
      email: 'support@jobbcoach.ai',
      contactType: 'customer support',
      availableLanguage: ['Swedish', 'English'],
      areaServed: 'SE',
    },
    areaServed: {
      '@type': 'Country',
      name: 'Sweden',
    },
    sameAs: SOCIALA_KONTON,
    knowsAbout: [
      'CV-skrivning',
      'Personliga brev',
      'Jobbsökning',
      'Rekryteringstester',
      'LinkedIn-optimering',
      'Svensk arbetsmarknad',
    ],
  }

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'Om Jobbcoach.ai',
    url: 'https://www.jobbcoach.ai/om-oss',
    about: { '@id': ORGANISATION_ID },
    description:
      'Vad jobbcoach.ai gör, hur mycket som finns och används, hur redaktionen arbetar och hur du når oss. Från cvbrev.se 2023 till jobbcoach.ai 2024.',
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Hem',
          item: 'https://www.jobbcoach.ai',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Om oss',
          item: 'https://www.jobbcoach.ai/om-oss',
        },
      ],
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />

      <OmOssSida siffror={siffror} />
    </>
  )
}
