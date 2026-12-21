// src/app/robots.ts
import { MetadataRoute } from 'next';

// Helt statisk text. Den ska aldrig kosta en ISR-läsning per anrop.
export const revalidate = false;

export default function robots(): MetadataRoute.Robots {
  // Din webbplats bas-URL
  const baseUrl = 'https://www.jobbcoach.ai'; // *** UPPDATERA VID BEHOV ***

  return {
    rules: [ // Du kan ha flera regler för olika user-agents, eller en generell
      {
        userAgent: '*', // Gäller för alla robotar
        allow: '/', // Tillåt genomsökning av allt som standard
        // Konverteringsflödena är ingångar till produkten, inte innehåll att
        // ranka på. De pekar canonical till exempel- respektive mallsidan.
        disallow: ['/skapa-brev/start', '/verktyg/skapa-cv/start', '/cv-mallar/start', '/cv-mallar/prova'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`, // Peka på din sitemap
  };
}