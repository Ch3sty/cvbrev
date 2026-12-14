/**
 * /personligt-brev-exempel/kategori/[kategori] i gallerisystemet (SEO-svepet
 * december 2026, avstämningen 5.1): kategorisidorna tar branschorden, och
 * yrkena länkas med "Personligt brev för {yrke}". Schema CollectionPage,
 * ItemList och BreadcrumbList (i hjälten).
 */
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { KategoriSida, bransch, branscher, kategoriMetadata } from '@/components/galleri'

interface PageProps {
  params: Promise<{ kategori: string }>
}

export function generateStaticParams() {
  return branscher('brev').map((b) => ({ kategori: b.kategori.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { kategori } = await params
  return kategoriMetadata('brev', kategori)
}

export default async function BrevKategoriSida({ params }: PageProps) {
  const { kategori } = await params
  if (!bransch('brev', kategori)) notFound()
  return <KategoriSida typ="brev" slug={kategori} />
}
