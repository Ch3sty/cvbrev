// src/app/robots.ts
import { MetadataRoute } from 'next';

// Helt statisk text. Den ska aldrig kosta en ISR-läsning per anrop.
export const revalidate = false;

const BASE_URL = 'https://www.jobbcoach.ai';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        // Ingen disallow (teknisk SEO 2026-12-28, punkt 5). Konverteringsflödena
        // har noindex, och noindex fungerar bara om sidan får crawlas:
        // /cv-mallar/prova var "Indexerad men blockerad av robots.txt".
        // /skapa-brev/start har noindex i generateMetadata, som nu står i head
        // för sökrobotar (htmlLimitedBots i next.config.ts). /verktyg/skapa-cv/start
        // är en route och /cv-mallar/start en 308, så de behöver ingen.
      },
    ],
    sitemap: [
      `${BASE_URL}/sitemap.xml`,
      // Tillfällig, med de omdirigerade adresserna (punkt 6). Tas bort senast 1 mars 2027.
      `${BASE_URL}/sitemap-omdirigeringar.xml`,
    ],
  };
}
