// src/app/sitemap.ts
import { MetadataRoute } from 'next';
import { getAllPostsMeta, getAllInsikterMeta } from '@/lib/blog'; // Din befintliga funktion för att hämta post-metadata
import { KATEGORIER } from '@/app/(public)/exempel/components/exempel-data';
import { galleriYrken, kortBild } from '@/components/galleri/data';
import { YRKESSIDOR_ANDRAD } from '@/lib/seo/yrkessida';
import { exempelBild } from '@/components/publikt/yrkessida/bild';
import { senastAndrad } from '@/lib/sitemap-datum';
import { OMDIRIGERINGAR_SVEP_A } from '@/lib/seo/redirects-svep-a';
import { OMDIRIGERINGAR_SVEP_B } from '@/lib/seo/redirects-svep-b';
import { OMDIRIGERINGAR_SVEP_C } from '@/lib/seo/redirects-svep-c';
import { sajtkartaSvepA, UTESLUTNA_SVEP_A } from '@/lib/seo/sajtkarta-svep-a';
import { sajtkartaSvepB, UTESLUTNA_SVEP_B } from '@/lib/seo/sajtkarta-svep-b';
import { sajtkartaSvepC, UTESLUTNA_SVEP_C } from '@/lib/seo/sajtkarta-svep-c';

/**
 * Adresser som inte får stå i sajtkartan: allt som omdirigeras i svepets tre
 * moduler och det spåren uttryckligen utesluter (docs/seo-avstamning-2026-12-14.md,
 * SEO:s checklista punkt 3). Sajtkartan ska bara innehålla sidor som svarar 200.
 */
function sajtkartansUteslutna(): Set<string> {
  return new Set([
    ...[...OMDIRIGERINGAR_SVEP_A, ...OMDIRIGERINGAR_SVEP_B, ...OMDIRIGERINGAR_SVEP_C].map((r) => r.source),
    ...UTESLUTNA_SVEP_A,
    ...UTESLUTNA_SVEP_B,
    ...UTESLUTNA_SVEP_C,
  ]);
}

// Inget byggdatum som lastModified (SEO-svepet 2026-12, avstämningen 5.4):
// en sida får ett datum bara när det är sidans riktiga ändringsdatum, annars
// utelämnas det. Sitemapen byggs av MDX-filer i repot och ändras bara vid deploy. Utan
// revalidate räknade varje sökmotorträff som en ISR-läsning på 86 kB.
export const revalidate = 86400;

export default function sitemap(): MetadataRoute.Sitemap {
  // Din webbplats bas-URL
  const baseUrl = 'https://www.jobbcoach.ai';

  // 1. Lägg till dina statiska sidor manuellt
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/funktioner`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/exempel`,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/priser`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    // Indexerade men saknades i sajtkartan (teknisk SEO 2026-12-28, punkt 9).
    // /press först nu, när sidan har egen title och canonical (punkt 4).
    ...['hjalpcenter', 'integrationer', 'press'].map((sida) => ({
      url: `${baseUrl}/${sida}`,
      changeFrequency: 'monthly' as const,
      priority: 0.4,
    })),
    {
      url: `${baseUrl}/artiklar`,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/cv-mallar`,
      changeFrequency: 'weekly',
      priority: 0.95, // Huvudhub fOr "cv mall"-sokintent
    },
    // Stilsidorna (SEO-svepet 2026-11-17, B5 och B8): /cv-mallar minus 0,1.
    ...['word', 'foto', 'enkla'].map((stil) => ({
      url: `${baseUrl}/cv-mallar/${stil}`,
      changeFrequency: 'weekly' as const,
      priority: 0.85,
    })),
    {
      url: `${baseUrl}/cv-exempel`,
      lastModified: new Date(YRKESSIDOR_ANDRAD),
      // Yrkeskortens bilder står på hubben (bildsajtkartan, plan I).
      images: galleriYrken('cv').map((y) => `${baseUrl}${kortBild('cv', y.slug)}`),
      changeFrequency: 'weekly',
      priority: 0.9, // Galleri-översikt
    },
    {
      url: `${baseUrl}/personligt-brev-exempel`,
      lastModified: new Date(YRKESSIDOR_ANDRAD),
      // Yrkeskortens bilder står på hubben (bildsajtkartan, plan I).
      images: galleriYrken('brev').map((y) => `${baseUrl}${kortBild('brev', y.slug)}`),
      changeFrequency: 'weekly',
      priority: 0.9, // Galleri-översikt
    },
    {
      url: `${baseUrl}/for-rekryterare`,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/for-rekryterare/insikter`,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/rakna-ut`,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/jobbkartan`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    ...[
      'lon-efter-skatt',
      'uppsagningstid',
      'semesterersattning',
      'timlon-till-manadslon',
      'loneforhandling',
      'vad-kostar-en-anstalld',
      'felrekrytering',
      'sourcing',
      'traffsakerhet',
    ].map((slug) => ({
      url: `${baseUrl}/rakna-ut/${slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    {
      url: `${baseUrl}/om-oss`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      // Policysidan, målet för de gamla författaradresserna (redaktionen 2026-12).
      url: `${baseUrl}/redaktionen`,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/kontakt`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/integritetspolicy`,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/anvandarvillkor`,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/for-rekryterare/villkor`,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  // 2. Verktyg-undersidor (konverteringstunga sidor)
  const verktygPages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/verktyg/skapa-cv`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/verktyg/bli-upptackt`,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/verktyg/cv-analys`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/verktyg/personligt-brev`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/verktyg/linkedin-optimering`,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/verktyg/jobbmatchning`,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      // Sökta tjänster, ny i publikt omgång 3 (seo-besked-skisser.md).
      url: `${baseUrl}/verktyg/sokta-tjanster`,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/verktyg/rekryteringstester`,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/verktyg/jobbcoachen`,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      // Personlighetsprovet utan konto (docs/design/rod-trad-prov-spec-2026-09-24.md).
      url: `${baseUrl}/verktyg/personlighetstest`,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
  ];

  // 3. Hämta alla artikel-slugs och datum dynamiskt
  const posts = getAllPostsMeta();

  // Dynamisk definition av nya artiklar (senaste 90 dagarna)
  const ninetyDaysAgo = new Date();
  ninetyDaysAgo.setDate(ninetyDaysAgo.getDate() - 90);

  const articlePages: MetadataRoute.Sitemap = posts.map((post) => {
    // Publiceringsdatumet avgör om artikeln räknas som ny; lastModified är
    // senaste innehållsändringen (updated före date, se sitemap-datum.ts).
    const postDate = new Date(post.date);
    const isNewArticle = postDate >= ninetyDaysAgo;

    return {
      url: `${baseUrl}/artiklar/${post.slug}`,
      lastModified: senastAndrad(post),
      changeFrequency: isNewArticle ? 'weekly' : 'monthly',
      priority: isNewArticle ? 0.8 : 0.7,
    };
  });


  // 4 och 5. Yrkessidorna för CV och brev (SEO-svepet 2026-12, avstämningen 3.3 och 5.4):
  // sidans riktiga ändringsdatum (YRKESSIDOR_ANDRAD, samma som förtroenderaden och
  // dateModified) och exemplets bild. Listan läses ur galleriets data; de
  // sammanslagna yrkena (hemtjanst, kundtjanst, stadare) står inte där.
  const yrkesAndrad = new Date(YRKESSIDOR_ANDRAD);
  const yrkesPost = (typ: 'cv' | 'brev', slug: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: `${baseUrl}${typ === 'cv' ? '/cv-exempel' : '/personligt-brev-exempel'}/${slug}`,
    lastModified: yrkesAndrad,
    changeFrequency: 'monthly',
    priority,
    images: [`${baseUrl}${exempelBild(typ, slug)}`, `${baseUrl}${kortBild(typ, slug)}`],
  });
  const cvExempelPages: MetadataRoute.Sitemap = galleriYrken('cv').map((y) => yrkesPost('cv', y.slug, 0.85));
  const brevExempelPages: MetadataRoute.Sitemap = galleriYrken('brev').map((y) => yrkesPost('brev', y.slug, 0.8));

  // 6. Kategori-sidor (NYA: 6 CV-kategorier + 6 brev-kategorier = 12 nya rankingsidor)
  const cvKategoriPages: MetadataRoute.Sitemap = KATEGORIER.map((kat) => ({
    url: `${baseUrl}/cv-exempel/kategori/${kat.slug}`,
    lastModified: new Date(YRKESSIDOR_ANDRAD),
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  const brevKategoriPages: MetadataRoute.Sitemap = KATEGORIER.map((kat) => ({
    url: `${baseUrl}/personligt-brev-exempel/kategori/${kat.slug}`,
    lastModified: new Date(YRKESSIDOR_ANDRAD),
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  // 7. Yrkesmallsidorna (/cv-mallar/[yrke]) är sammanslagna med /cv-exempel/[yrke]
  // i svepet (redirects-svep-b.ts) och står inte längre i sajtkartan.

  // 8. Insikter för rekryterare (/for-rekryterare/insikter/[slug])
  const insikterPages: MetadataRoute.Sitemap = getAllInsikterMeta().map((post) => ({
    url: `${baseUrl}/for-rekryterare/insikter/${post.slug}`,
    lastModified: senastAndrad(post),
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  // 9. Kombinera alla sidor. Svepets moduler står först, så att en sida som
  // finns både där och här får modulens riktiga datum (dubbletter tas bort,
  // första vinner). Omdirigerade och uteslutna adresser filtreras bort.
  const uteslutna = sajtkartansUteslutna();
  const alla = [
    ...sajtkartaSvepA(baseUrl),
    ...sajtkartaSvepB(baseUrl),
    ...sajtkartaSvepC(baseUrl),
    ...staticPages,
    ...verktygPages,
    ...articlePages,
    ...cvExempelPages,
    ...brevExempelPages,
    ...cvKategoriPages,
    ...brevKategoriPages,
    ...insikterPages,
  ];
  const sett = new Set<string>();
  return alla.filter((post) => {
    const sokvag = post.url.slice(baseUrl.length) || '/';
    if (uteslutna.has(sokvag) || sett.has(post.url)) return false;
    sett.add(post.url);
    return true;
  });
}