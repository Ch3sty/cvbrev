/**
 * BlogPosting-schemat för en artikel. Flyttat ur artiklar/[slug]/page.tsx
 * (redaktionen 2026-12) så att testet kan läsa det: author och publisher är
 * samma Organization med samma @id (src/lib/seo/granskare.ts), ingen Person.
 */

import type { Post } from '@/lib/blog'
import { GRANSKARE_ORGANISATION, SAJT_URL, UTGIVARE_ORGANISATION } from '@/lib/seo/granskare'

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
    articleSection: 'Career Advice',
    wordCount: post.content.split(/\s+/).length,
    keywords: post.frontmatter.tags?.join(', '),
  }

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
