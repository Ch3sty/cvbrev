import { getAllPostsMeta } from '@/lib/blog';
import { Metadata } from 'next';
import { Fragment } from 'react';
import { generateTagsData } from '@/components/artiklar/ModernCategoriesServer';
// Listan i linjen (docs/design/analys-artiklar-2026-09-23.html, avsnitt 4):
// serverkomponenter, gallerilayouten kvar med gratiskortet inblandat bland
// artikelkorten och Premium i bläck efter pagineringen.
import { TomLista } from '@/components/artiklar/lista/ArtikelLista';
import { ArkivHjalte, ArkivKort, ArkivSidor, TesttypIngress } from '@/components/artiklar/lista/Arkiv';
import { TESTTYPER, TESTTYP_INFO, arTesttyp, testtypPerSlug } from '@/lib/artiklar/testtyp';
import PubliktSida from '@/components/publikt/PubliktSida';
import { Sida } from '@/components/publikt/v3';
import { GratisKort, ListaSlutKort } from '@/components/artiklar/reklam/ArtikelReklam';
import ArtikelKlient from '@/components/artiklar/ArtikelKlient';

const ITEMS_PER_PAGE = 9;
const SITE_URL = 'https://www.jobbcoach.ai';

type ResolvedSearchParams = {
  tag?: string | string[] | undefined;
  testtyp?: string | string[] | undefined;
  page?: string | string[] | undefined;
};

// === METADATA ===
export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<ResolvedSearchParams>;
}): Promise<Metadata> {
  const resolved = await searchParams;
  const tag = typeof resolved?.tag === 'string' ? resolved.tag : undefined;
  const page = typeof resolved?.page === 'string' ? resolved.page : undefined;
  // Testtypen (2026-12-27) följer samma mönster som tag: egen canonical, noindex.
  const testtyp = arTesttyp(resolved?.testtyp) ? resolved.testtyp : undefined;
  const amne = tag ?? (testtyp ? TESTTYP_INFO[testtyp].namn.toLowerCase() : undefined);

  const baseTitle = amne
    ? `Artiklar om ${amne} | jobbcoach.ai`
    : 'Artiklar och karriärtips | jobbcoach.ai';
  const description = amne
    ? `Läs våra senaste artiklar om ${amne}. Tips, guider och insikter för att lyckas med din jobbsökning.`
    : 'Lär dig skriva bättre CV, personliga brev och ansökningar. Vi guidar dig genom moderna jobbsökningsprocesser.';

  // Canonical: alltid till bas-URL utan page-parameter (page=1 är default).
  // Om en tag finns, behåll tag i canonical så Google indexerar filter-vyer.
  const canonicalParams = new URLSearchParams();
  if (tag) canonicalParams.set('tag', tag);
  if (testtyp) canonicalParams.set('testtyp', testtyp);
  if (page && page !== '1') canonicalParams.set('page', page);
  const canonicalQs = canonicalParams.toString();
  const canonicalUrl = canonicalQs
    ? `${SITE_URL}/artiklar?${canonicalQs}`
    : `${SITE_URL}/artiklar`;

  // Filtrerade vyer (tag eller testtyp) noindexas: de är tunna dubbletter som
  // Google annars flaggar som "duplicate without user-selected canonical" och
  // som kannibaliserar artiklarna. follow:true behålls så länkkraft flödar vidare.
  // Arkivets sidor 2 och framåt kan indexeras, med egen canonical (teknisk SEO
  // 2026-12-28, punkt 7). En sida utanför arkivet (page=99) får noindex.
  const sidnr = page ? Number(page) : 1;
  const antalSidor = Math.max(1, Math.ceil(getAllPostsMeta().length / ITEMS_PER_PAGE));
  const ogiltigSida = Boolean(page) && (!Number.isInteger(sidnr) || sidnr < 1 || sidnr > antalSidor || String(sidnr) !== page);
  const isFiltered = Boolean(tag) || Boolean(testtyp) || ogiltigSida;

  // Sidorna 2 och framåt får sidnumret i title, så att de inte delar title med sida 1.
  const sidTitle = !isFiltered && sidnr > 1 ? baseTitle.replace(' | jobbcoach.ai', `, sida ${sidnr} | jobbcoach.ai`) : baseTitle;

  return {
    title: sidTitle,
    description,
    robots: isFiltered
      ? { index: false, follow: true }
      : { index: true, follow: true },
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: 'website',
      url: canonicalUrl,
      title: baseTitle,
      description,
      siteName: 'jobbcoach.ai',
      locale: 'sv_SE',
    },
    twitter: {
      card: 'summary_large_image',
      title: baseTitle,
      description,
    },
    keywords: amne
      ? `${amne}, jobbsökning, CV-tips, karriärtips, jobbcoach`
      : 'CV-tips, personligt brev, jobbsökning, karriär, ansökan',
  };
}

// Sidan läser searchParams (tag, page) och blir därför dynamisk, men all
// data kommer från MDX i repot. Med revalidate får varje kombination av
// parametrar en egen CDN-post i stället för no-store och origin varje gång.
export const revalidate = 86400;

export default async function ArticlesIndexPage({
  searchParams,
}: {
  searchParams: Promise<ResolvedSearchParams>;
}) {
  const resolvedParams = await searchParams;

  // === DATA-FETCHING ===
  const allPosts = getAllPostsMeta();
  const tagsData = generateTagsData();
  const typPerSlug = testtypPerSlug();
  const testtyper = TESTTYPER.map((typ) => ({
    typ,
    count: Object.values(typPerSlug).filter((t) => t === typ).length,
  })).filter((t) => t.count > 0);

  // === FILTER ===
  const tagFilter =
    typeof resolvedParams?.tag === 'string' ? resolvedParams.tag : undefined;
  const testtypFilter = arTesttyp(resolvedParams?.testtyp) ? resolvedParams.testtyp : undefined;
  const pageParam =
    typeof resolvedParams?.page === 'string' ? resolvedParams.page : '1';
  const page = parseInt(pageParam, 10);
  const currentPage = isNaN(page) || page < 1 ? 1 : page;

  const filteredPosts = (tagFilter
    ? allPosts.filter(
        (post) =>
          post.tags &&
          Array.isArray(post.tags) &&
          post.tags.some(
            (t) => typeof t === 'string' && t.toLowerCase() === tagFilter.toLowerCase()
          )
      )
    : allPosts
  ).filter((post) => !testtypFilter || typPerSlug[post.slug] === testtypFilter);
  const filterNamn = tagFilter ?? (testtypFilter ? TESTTYP_INFO[testtypFilter].namn : undefined);
  const filterQs = tagFilter
    ? `?tag=${encodeURIComponent(tagFilter)}`
    : testtypFilter
      ? `?testtyp=${testtypFilter}`
      : '';

  // === PAGINATION ===
  const totalPosts = filteredPosts.length;
  const totalPages = Math.ceil(totalPosts / ITEMS_PER_PAGE);
  const validCurrentPage = Math.min(currentPage, Math.max(totalPages, 1));
  const startIndex = (validCurrentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const paginatedPosts = filteredPosts.slice(startIndex, endIndex);

  // === FEATURED + REGULAR-DELNING ===
  const showFeatured = !filterNamn && validCurrentPage === 1 && paginatedPosts.length > 0;
  const featuredPost = showFeatured ? paginatedPosts[0] : null;
  const regularPosts = showFeatured ? paginatedPosts.slice(1) : paginatedPosts;

  // Gratiskortet en gång i rutnätet, efter fjärde kortet räknat med det stora,
  // bara i den ofiltrerade listan.
  const showInlineCTA = !filterNamn && regularPosts.length >= 6;
  const inlineCTAIndex = 3;

  // === SEO: SCHEMA MARKUP ===
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Hem',
        item: SITE_URL,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Artiklar',
        item: `${SITE_URL}/artiklar`,
      },
      ...(filterNamn
        ? [
            {
              '@type': 'ListItem',
              position: 3,
              name: filterNamn,
              item: `${SITE_URL}/artiklar${filterQs}`,
            },
          ]
        : []),
    ],
  };

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: filterNamn
      ? `Artiklar om ${filterNamn}`
      : 'Karriärbiblioteket — alla artiklar',
    description: filterNamn
      ? `Samling av artiklar om ${filterNamn}.`
      : 'Vår samling av karriärguider, CV-tips och artiklar för att lyckas med jobbsökningen.',
    url: `${SITE_URL}/artiklar${filterQs}`,
    inLanguage: 'sv-SE',
    isPartOf: { '@type': 'WebSite', name: 'jobbcoach.ai', url: SITE_URL },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: paginatedPosts.slice(0, 10).map((post, idx) => ({
        '@type': 'ListItem',
        position: startIndex + idx + 1,
        url: `${SITE_URL}/artiklar/${post.slug}`,
        name: post.title,
      })),
    },
  };

  // Tre artikelbilder i hjältens solfjäder: de tre senaste med bild.
  const bunt = allPosts
    .map((p) => p.image)
    .filter((s): s is string => Boolean(s))
    .slice(0, 3);

  // Publikt omgång 3: grundens skal i grafit (listan har ingen egen del).
  return (
    <Sida>
    <PubliktSida>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />

      <ArkivHjalte
        antal={allPosts.length}
        kategorier={tagsData}
        aktiv={tagFilter}
        testtyper={testtyper}
        aktivTesttyp={testtypFilter}
        bunt={bunt}
      />

      <section className="pub-sek pub-yta-mark ib-arkiv-lista">
        <div className="pub-wrap">
          {testtypFilter ? <TesttypIngress typ={testtypFilter} /> : null}
          {filteredPosts.length === 0 ? (
            <TomLista tag={tagFilter} populara={tagsData.slice(0, 4).map((t) => t.tag)} />
          ) : (
            <>
              <ul className="ib-rel">
                {featuredPost ? (
                  <ArkivKort post={featuredPost} stor prioritet testtyp={typPerSlug[featuredPost.slug]} />
                ) : null}
                {regularPosts.map((post, idx) => (
                  <Fragment key={post.slug}>
                    {showInlineCTA && idx === inlineCTAIndex ? (
                      <li className="ib-arkiv-gratis">
                        <GratisKort cluster="lista" position="inline" />
                      </li>
                    ) : null}
                    <ArkivKort
                      post={post}
                      prioritet={!featuredPost && idx === 0}
                      testtyp={typPerSlug[post.slug]}
                    />
                  </Fragment>
                ))}
              </ul>

              {totalPages > 1 ? (
                <ArkivSidor
                  sida={validCurrentPage}
                  sidor={totalPages}
                  totalt={totalPosts}
                  perSida={ITEMS_PER_PAGE}
                  tag={tagFilter}
                  testtyp={testtypFilter}
                />
              ) : null}
            </>
          )}
        </div>
      </section>

      {filteredPosts.length > 0 ? <ListaSlutKort /> : null}
      <ArtikelKlient />
    </PubliktSida>
    </Sida>
  );
}
