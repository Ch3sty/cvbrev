/**
 * /cv-exempel/kategori/[kategori] i gallerisystemet (SEO-svepet december
 * 2026): titel per bransch, en kort text, alla yrken som kort med
 * ankartexten "CV för {yrke}" och rådet per bransch ur cv-exempel-yrken.
 * Schema CollectionPage, ItemList och BreadcrumbList (i hjälten).
 */
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { KategoriSida, bransch, branscher, kategoriMetadata } from '@/components/galleri'
import BranschRadSektion from '../../components/BranschRadSektion'

interface PageProps {
  params: Promise<{ kategori: string }>
}

export function generateStaticParams() {
  return branscher('cv').map((b) => ({ kategori: b.kategori.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { kategori } = await params
  return kategoriMetadata('cv', kategori)
}

export default async function CvKategoriSida({ params }: PageProps) {
  const { kategori } = await params
  if (!bransch('cv', kategori)) notFound()
  return <KategoriSida typ="cv" slug={kategori} rad={<BranschRadSektion kategori={kategori} />} />
}
