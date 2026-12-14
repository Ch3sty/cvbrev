import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import BrevExempelMall from '@/components/publikt/innehall/exempel/BrevExempelMall'
import { sidData, yrkesSchema } from '@/components/publikt/yrkessida/sida'
import { exampleData } from './exempel-data'
import { galleriYrken } from '@/components/galleri'
import { BREV_PUBLICERAD } from './publicerad'

// Metadata ur samma regler som sidan (src/lib/seo/yrkessida.ts): titel, H1 och
// description genereras i kod enligt SEO-avstämningen 2026-12-14 (3.1 och 3.3),
// med backning per sida i src/lib/seo/titel-undantag.ts. metaTitle och
// metaDescription i datan används inte längre.
export async function generateMetadata({ params }: { params: Promise<{ yrke: string }> }): Promise<Metadata> {
  const { yrke } = await params
  const data = exampleData[yrke]
  if (!data) return { title: 'Exemplet finns inte' }

  const sida = sidData('brev', yrke, data)
  const canonicalUrl = `https://www.jobbcoach.ai/personligt-brev-exempel/${yrke}`
  const { titel, beskrivning } = sida.rubriker

  return {
    title: titel,
    description: beskrivning,
    alternates: { canonical: canonicalUrl },
    // OG-bilden genereras per yrke av opengraph-image.tsx.
    openGraph: {
      type: 'article',
      url: canonicalUrl,
      title: titel,
      description: beskrivning,
      siteName: 'Jobbcoach.ai',
      locale: 'sv_SE',
      modifiedTime: sida.andrad,
    },
    twitter: { card: 'summary_large_image', title: titel, description: beskrivning },
    authors: [{ name: 'jobbcoach.ai' }],
    creator: 'jobbcoach.ai',
    publisher: 'jobbcoach.ai',
  }
}

// Alla yrken byggs vid bygget (SSG). Sammanslagna yrken finns inte i datan.
export async function generateStaticParams() {
  return Object.keys(exampleData).map((yrke) => ({ yrke }))
}

export default async function Page({ params }: { params: Promise<{ yrke: string }> }) {
  const { yrke } = await params
  const data = exampleData[yrke]
  if (!data) notFound()

  const sida = sidData('brev', yrke, data)
  const schema = yrkesSchema(sida, BREV_PUBLICERAD[yrke] ?? sida.andrad, data.exempelBrev.brevText)

  return (
    <>
      {schema.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <BrevExempelMall sida={sida} data={data} cvPerson={galleriYrken('cv').find((y) => y.slug === yrke)?.person} />
    </>
  )
}
