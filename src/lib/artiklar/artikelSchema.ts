/**
 * BlogPosting-schemat för en artikel. Flyttat ur artiklar/[slug]/page.tsx
 * (redaktionen 2026-12) så att testet kan läsa det: author och publisher är
 * samma Organization med samma @id (src/lib/seo/granskare.ts), ingen Person.
 */

import type { Post } from '@/lib/blog'
import { GRANSKARE_ORGANISATION, SAJT_URL, UTGIVARE_ORGANISATION } from '@/lib/seo/granskare'
import { getCtaVariantForTags } from '@/lib/cta/clusters'
import { KLUSTER_ETIKETT } from '@/components/publikt/innehall/artikel-kluster'

export function artikelSchema(
  post: Post,
  slug: string,
  headings: { text: string; id: string }[]
): Record<string, unknown> | null {
  if (!post || !post.frontmatter || !post.frontmatter.title || !post.frontmatter.date || !slug) return null
  const canonicalUrl = `${SAJT_URL}/artiklar/${slug}`
  const bild = post.frontmatter.image
  const imageUrl = bild ? (bild.startsWith('http') ? bild : `${SAJT_URL}${bild}`) : undefined

  const schema: Record<string, any> = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl },
    headline: post.frontmatter.title,
    description: post.frontmatter.description || undefined,
    image: imageUrl ? { '@type': 'ImageObject', url: imageUrl, width: 1536, height: 1024 } : undefined,
    datePublished: new Date(post.frontmatter.date).toISOString(),
    // Ärligt ändringsdatum (ägarbeslut 3, del B): updated om artikeln
    // ändrats, annars publiceringsdagen. Aldrig byggdagen.
    dateModified: new Date(post.frontmatter.updated ?? post.frontmatter.date).toISOString(),
    author: GRANSKARE_ORGANISATION,
    publisher: UTGIVARE_ORGANISATION,
    url: canonicalUrl,
    inLanguage: 'sv-SE',
    // Klustrets svenska etikett, som sidan visar (teknisk SEO 2026-12-28,
    // punkt 10). wordCount är borttaget: det räknade MDX-koden, inte texten.
    articleSection: KLUSTER_ETIKETT[getCtaVariantForTags(post.frontmatter.tags)],
    keywords: post.frontmatter.tags?.join(', '),
  }

  // Källorna som lades till vid redaktionens granskning (frontmatter
  // granskning.kallor, SEO-läget 2026-12-21) som citation. Bara artiklar med
  // granskning får fältet; övriga artiklars schema är oförändrat.
  const citation = granskningCitation(post.frontmatter.granskning?.kallor)
  if (citation.length > 0) schema.citation = citation

  if (headings && headings.length > 0) {
    schema.hasPart = headings.map((heading) => ({
      '@type': 'WebPageElement',
      name: heading.text,
      url: `${canonicalUrl}#${heading.id}`,
      isPartOf: { '@type': 'Article', url: canonicalUrl },
    }))
    schema.speakable = { '@type': 'SpeakableSpecification', cssSelector: ['h1', 'h2', '.article-content'] }
  }

  for (const key of Object.keys(schema)) {
    const v = schema[key]
    if (v === undefined) delete schema[key]
    else if (typeof v === 'object' && v !== null && Object.keys(v).length === 0) delete schema[key]
  }
  if (schema.image && !schema.image.url) delete schema.image
  return schema
}

/**
 * Granskningskällorna som schema.org CreativeWork. Namnen i frontmatter skrivs
 * "Utgivare: Titel"; då blir utgivaren publisher och resten name. Saknas
 * prefixet står hela namnet som name, utan publisher.
 */
export function granskningCitation(
  kallor: { namn: string; url: string }[] | undefined
): Record<string, unknown>[] {
  return (kallor ?? [])
    .filter((k) => k && typeof k.namn === 'string' && k.namn.trim() !== '' && typeof k.url === 'string' && /^https?:\/\//.test(k.url))
    .map((k) => {
      const m = /^([^:]{2,60}):\s+(.+)$/.exec(k.namn.trim())
      return m
        ? { '@type': 'CreativeWork', name: m[2].trim(), url: k.url, publisher: { '@type': 'Organization', name: m[1].trim() } }
        : { '@type': 'CreativeWork', name: k.namn.trim(), url: k.url }
    })
}
