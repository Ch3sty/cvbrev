// src/app/sitemap.ts
import { MetadataRoute } from 'next';
import { getAllPostsMeta, getAllInsikterMeta } from '@/lib/blog'; // Din befintliga funktion för att hämta post-metadata
import { KATEGORIER } from '@/app/(public)/exempel/components/exempel-data';
import { YRKESMALL_PUBLIKA } from '@/app/(public)/cv-mallar/yrkesmall-data';
import { getAllAuthorIds } from '@/lib/authors';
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

// Sitemapen byggs av MDX-filer i repot och ändras bara vid deploy. Utan
// revalidate räknade varje sökmotorträff som en ISR-läsning på 86 kB.
export const revalidate = 86400;

export default function sitemap(): MetadataRoute.Sitemap {
  // Din webbplats bas-URL
  const baseUrl = 'https://www.jobbcoach.ai';

  // 1. Lägg till dina statiska sidor manuellt
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/funktioner`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/exempel`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/priser`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/artiklar`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/cv-mallar`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.95, // Huvudhub fOr "cv mall"-sokintent
    },
    // Stilsidorna (SEO-svepet 2026-11-17, B5 och B8): /cv-mallar minus 0,1.
    ...['word', 'foto', 'enkla'].map((stil) => ({
      url: `${baseUrl}/cv-mallar/${stil}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.85,
    })),
    {
      url: `${baseUrl}/cv-exempel`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9, // Galleri-översikt
    },
    {
      url: `${baseUrl}/personligt-brev-exempel`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9, // Galleri-översikt
    },
    {
      url: `${baseUrl}/for-rekryterare`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/for-rekryterare/insikter`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/rakna-ut`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/jobbkartan`,
      lastModified: new Date(),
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
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    {
      url: `${baseUrl}/om-oss`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/kontakt`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/integritetspolicy`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/anvandarvillkor`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/for-rekryterare/villkor`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  // 2. Verktyg-undersidor (konverteringstunga sidor)
  const verktygPages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/verktyg/skapa-cv`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/verktyg/bli-upptackt`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/verktyg/cv-analys`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/verktyg/personligt-brev`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/verktyg/linkedin-optimering`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/verktyg/jobbmatchning`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      // Sökta tjänster, ny i publikt omgång 3 (seo-besked-skisser.md).
      url: `${baseUrl}/verktyg/sokta-tjanster`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/verktyg/rekryteringstester`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/verktyg/jobbcoachen`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      // Personlighetsprovet utan konto (docs/design/rod-trad-prov-spec-2026-09-24.md).
      url: `${baseUrl}/verktyg/personlighetstest`,
      lastModified: new Date(),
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

  // Författarsidor (E-E-A-T)
  const authorPages: MetadataRoute.Sitemap = getAllAuthorIds().map((id) => ({
    url: `${baseUrl}/authors/${id}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.5,
  }));

  // 4. Lägg till CV-exempel sidor
  const CV_EXEMPEL = [
    'aldreboende',
    'civilingenjor',
    'gymnasieelev',
    'underskoterska',
    'vardadministrator',
    'vardbitrade',
    'hemtjanst',
    'forskollarare',
    'ingenjor',
    'receptionist',
    'lagerarbetare',
    'administrator',
    'lokalvardare',
    'handlaggare',
    'lakare',
    'butiksbitrade',
    'it-konsult',
    'student',
    'larare',
    'sjukskoterska',
    'specialistsjukskoterska',
    'butikssaljare',
    'saljare',
    'sommarjobb',
    'ekonomiassistent',
    'barnmorska',
    'barnskotare',
    'personlig-assistent',
    'kurator',
    'servitris-restaurangbitrade',
    'chef',
    'produktchef',
    'projektledare',
    'elevassistent',
    'enhetschef',
    'kundradgivare',
    'kundtjanst',
    'kundtjanstmedarbetare',
    'kock',
    'fysioterapeut',
    'grundskollarare',
    'specialpedagog',
    'kontorsassistent',
    'automationsingenior',
    'konstruktor',
    'truckforare',
    'logistiker',
    'loneadministrator',
    'lagerchef',
    'fastighetsskotare',
    'hemtjanstpersonal',
    'servicemedarbetare',
    'socialsekreterare',
    'hr-specialist',
    'controller',
    'kassorska',
    'butikschef',
    'account-manager',
    'systemutvecklare',
    'devops-engineer',
    'projektledare-it',
    'fritidspedagog',
    'redovisningsekonom',
    'bartender',
    'konditor',
    'ekonom',
    'scrum-master',
    'teamledare',
    'fritidsledare',
    'psykolog',
    'lss-handlaggare',
    'hotellvard',
    'administrativ-assistent',
    'boendestod',
    'koksbitrade',
    'barista',
    'logistikassistent',
    'terminalarbetare',
    'vaktmastare',
    'socionom',
    'stodpedagog',
    'chauffor',
    'it-tekniker',
    'telefonforsaljare',
    'diskare',
    'snickare',
    'elektriker',
    'vaktare',
    'stadare',
    // Lägg till fler CV-exempel här när de skapas
  ];

  const cvExempelPages: MetadataRoute.Sitemap = CV_EXEMPEL.map((yrke) => ({
    url: `${baseUrl}/cv-exempel/${yrke}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.85, // Högt prio för SEO-viktiga sidor
  }));

  // 5. Lägg till personligt brev exempel-sidor
  const PERSONLIGT_BREV_EXEMPEL = [
    'aldreboende',
    'civilingenjor',
    'gymnasieelev',
    'underskoterska',
    'student',
    'larare',
    'sjukskoterska',
    'butikssaljare',
    'saljare',
    'sommarjobb',
    'ekonomiassistent',
    'barnskotare',
    'bartender',
    'personlig-assistent',
    'administrator',
    'forskollarare',
    'handlaggare',
    'ingenjor',
    'it-konsult',
    'kurator',
    'lagerarbetare',
    'lakare',
    'receptionist',
    'lokalvardare',
    'butiksbitrade',
    'servitris-restaurangbitrade',
    'chef',
    'projektledare',
    'elevassistent',
    'kundtjanst',
    'vardbitrade',
    'hemtjanst',
    'kock',
    'kontorsassistent',
    'konstruktor',
    'specialpedagog',
    'fritidspedagog',
    'redovisningsekonom',
    'hr-specialist',
    'systemutvecklare',
    'account-manager',
    'controller',
    'scrum-master',
    'truckforare',
    'lagerchef',
    'barnmorska',
    'specialistsjukskoterska',
    'loneadministrator',
    'teamledare',
    'enhetschef',
    'produktchef',
    'boendestod',
    'barista',
    'koksbitrade',
    'logistikassistent',
    'lss-handlaggare',
    'kundradgivare',
    'hotellvard',
    'vardadministrator',
    'kundtjanstmedarbetare',
    'terminalarbetare',
    'administrativ-assistent',
    'grundskollarare',
    'socialsekreterare',
    'projektledare-it',
    'butikschef',
    'fysioterapeut',
    'ekonom',
    'devops-engineer',
    'psykolog',
    'logistiker',
    'fastighetsskotare',
    'hemtjanstpersonal',
    'servicemedarbetare',
    'automationsingenior',
    'kassorska',
    'fritidsledare',
    'konditor',
    'vaktmastare',
    'socionom',
    'stodpedagog',
    'chauffor',
    'it-tekniker',
    'telefonforsaljare',
    'diskare',
    'snickare',
    'elektriker',
    'vaktare',
    // Lägg till fler personligt brev-exempel här när de skapas
  ];

  const brevExempelPages: MetadataRoute.Sitemap = PERSONLIGT_BREV_EXEMPEL.map((yrke) => ({
    url: `${baseUrl}/personligt-brev-exempel/${yrke}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  // 6. Kategori-sidor (NYA: 6 CV-kategorier + 6 brev-kategorier = 12 nya rankingsidor)
  const cvKategoriPages: MetadataRoute.Sitemap = KATEGORIER.map((kat) => ({
    url: `${baseUrl}/cv-exempel/kategori/${kat.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  const brevKategoriPages: MetadataRoute.Sitemap = KATEGORIER.map((kat) => ({
    url: `${baseUrl}/personligt-brev-exempel/kategori/${kat.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  // 7. Yrkesmall-sidor (/cv-mallar/[yrke]) - dedikerade fOr "cv mall {yrke}"-sokintent.
  // Pilotens fem (B3) 308:ar till /cv-exempel och står inte här.
  const yrkesmallPages: MetadataRoute.Sitemap = YRKESMALL_PUBLIKA.map(({ slug }) => ({
    url: `${baseUrl}/cv-mallar/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  // 8. Insikter för rekryterare (/for-rekryterare/insikter/[slug])
  const insikterPages: MetadataRoute.Sitemap = getAllInsikterMeta().map((post) => ({
    url: `${baseUrl}/for-rekryterare/insikter/${post.slug}`,
    lastModified: senastAndrad(post),
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  // 9. Kombinera alla sidor. Svepets moduler lägger till sina poster, och
  // omdirigerade eller uteslutna adresser filtreras bort.
  const uteslutna = sajtkartansUteslutna();
  const alla = [
    ...staticPages,
    ...verktygPages,
    ...articlePages,
    ...authorPages,
    ...cvExempelPages,
    ...brevExempelPages,
    ...cvKategoriPages,
    ...brevKategoriPages,
    ...yrkesmallPages,
    ...insikterPages,
    ...sajtkartaSvepA(baseUrl),
    ...sajtkartaSvepB(baseUrl),
    ...sajtkartaSvepC(baseUrl),
  ];
  const sett = new Set<string>();
  return alla.filter((post) => {
    const sokvag = post.url.slice(baseUrl.length) || '/';
    if (uteslutna.has(sokvag) || sett.has(post.url)) return false;
    sett.add(post.url);
    return true;
  });
}