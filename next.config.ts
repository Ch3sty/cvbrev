import type { NextConfig } from "next";
import { OMDIRIGERINGAR_SVEP_A } from "./src/lib/seo/redirects-svep-a";
import { OMDIRIGERINGAR_SVEP_B } from "./src/lib/seo/redirects-svep-b";
import { OMDIRIGERINGAR_SVEP_C } from "./src/lib/seo/redirects-svep-c";
import { OMDIRIGERINGAR_OMTAG_V3 } from "./src/lib/seo/redirects-omtag-v3";

// Korta adresser till länkarna i YouTube-filmernas beskrivningar och fästa
// kommentarer: jobbcoach.ai/yt/<namn>. De långa adresserna med utm-märkning
// såg ut som skräp i beskrivningen (ägaren 2026-11-30), och en extern
// förkortningstjänst ger sämre förtroende och ett beroende vi inte vill ha.
// Tillfälliga (307) så att ett mål kan bytas utan att webbläsare minns det
// gamla. utm_campaign är filmens kampanjnamn, utm_content säger var länken
// stod. En ny film får sina rader här och i filmens manus (video/).
// Vaktas av src/lib/seo/__tests__/kortlankar.test.ts.
const YT_UTM = 'utm_source=youtube&utm_medium=video'
const YOUTUBE_KORTLANKAR = [
  {
    source: '/yt/matrigma',
    destination: `/verktyg/rekryteringstester/prova?typ=matris&mitt_test=matrigma&${YT_UTM}&utm_campaign=matrigma&utm_content=beskrivning`,
    permanent: false,
  },
  {
    source: '/yt/matrigma-guide',
    destination: `/artiklar/matrigma-test?${YT_UTM}&utm_campaign=matrigma&utm_content=beskrivning`,
    permanent: false,
  },
  {
    source: '/yt/matrigma-ova',
    destination: `/verktyg/rekryteringstester/prova?typ=matris&mitt_test=matrigma&${YT_UTM}&utm_campaign=matrigma&utm_content=kommentar`,
    permanent: false,
  },
  // Film 2, Alva Labs logiktest. Kampanjnamnet alva-labs är saas-leads (samma som i filmens manus).
  {
    source: '/yt/alva',
    destination: `/verktyg/rekryteringstester/prova?typ=matris&mitt_test=alva&${YT_UTM}&utm_campaign=alva-labs&utm_content=beskrivning`,
    permanent: false,
  },
  {
    source: '/yt/alva-guide',
    destination: `/artiklar/alva-labs-logiktest?${YT_UTM}&utm_campaign=alva-labs&utm_content=beskrivning`,
    permanent: false,
  },
  {
    source: '/yt/alva-ova',
    destination: `/verktyg/rekryteringstester/prova?typ=matris&mitt_test=alva&${YT_UTM}&utm_campaign=alva-labs&utm_content=kommentar`,
    permanent: false,
  },
  // Film 3, Logiktest (navfilmen, gäller inget enskilt test). Därför utan
  // mitt_test: provet ska inte anta Matrigma eller Alva åt besökaren.
  {
    source: '/yt/logiktest',
    destination: `/verktyg/rekryteringstester/prova?typ=matris&${YT_UTM}&utm_campaign=logiktest&utm_content=beskrivning`,
    permanent: false,
  },
  {
    source: '/yt/logiktest-guide',
    destination: `/artiklar/logiska-tester?${YT_UTM}&utm_campaign=logiktest&utm_content=beskrivning`,
    permanent: false,
  },
  {
    source: '/yt/logiktest-ova',
    destination: `/verktyg/rekryteringstester/prova?typ=matris&${YT_UTM}&utm_campaign=logiktest&utm_content=kommentar`,
    permanent: false,
  },
  // Nivåfilmen, som logiktest-raderna utan mitt_test (gäller inget enskilt test).
  {
    source: '/yt/nivaer',
    destination: `/verktyg/rekryteringstester/prova?typ=matris&${YT_UTM}&utm_campaign=nivaer&utm_content=beskrivning`,
    permanent: false,
  },
  {
    source: '/yt/nivaer-guide',
    destination: `/artiklar/logiska-tester?${YT_UTM}&utm_campaign=nivaer&utm_content=beskrivning`,
    permanent: false,
  },
  {
    source: '/yt/nivaer-ova',
    destination: `/verktyg/rekryteringstester/prova?typ=matris&${YT_UTM}&utm_campaign=nivaer&utm_content=kommentar`,
    permanent: false,
  },
  // Matrigma, tio uppgifter.
  {
    source: '/yt/matrigma10',
    destination: `/verktyg/rekryteringstester/prova?typ=matris&mitt_test=matrigma&${YT_UTM}&utm_campaign=matrigma10&utm_content=beskrivning`,
    permanent: false,
  },
  {
    source: '/yt/matrigma10-guide',
    destination: `/artiklar/matrigma-test?${YT_UTM}&utm_campaign=matrigma10&utm_content=beskrivning`,
    permanent: false,
  },
  {
    source: '/yt/matrigma10-ova',
    destination: `/verktyg/rekryteringstester/prova?typ=matris&mitt_test=matrigma&${YT_UTM}&utm_campaign=matrigma10&utm_content=kommentar`,
    permanent: false,
  },
  // Personlighetsfilmen.
  {
    source: '/yt/personlighet',
    destination: `/verktyg/personlighetstest?${YT_UTM}&utm_campaign=personlighet&utm_content=beskrivning`,
    permanent: false,
  },
  {
    source: '/yt/personlighet-guide',
    destination: `/artiklar/personlighetstest-jobb-guide?${YT_UTM}&utm_campaign=personlighet&utm_content=beskrivning`,
    permanent: false,
  },
  {
    source: '/yt/personlighet-ova',
    destination: `/verktyg/personlighetstest?${YT_UTM}&utm_campaign=personlighet&utm_content=kommentar`,
    permanent: false,
  },
  // MAP-filmen.
  {
    source: '/yt/map',
    destination: `/verktyg/personlighetstest?${YT_UTM}&utm_campaign=map&utm_content=beskrivning`,
    permanent: false,
  },
  {
    source: '/yt/map-guide',
    destination: `/artiklar/map-test-personlighetstest?${YT_UTM}&utm_campaign=map&utm_content=beskrivning`,
    permanent: false,
  },
  {
    source: '/yt/map-ova',
    destination: `/verktyg/personlighetstest?${YT_UTM}&utm_campaign=map&utm_content=kommentar`,
    permanent: false,
  },
  // I-prov-filmen.
  {
    source: '/yt/iprov',
    destination: `/verktyg/rekryteringstester/prova?typ=iprov&${YT_UTM}&utm_campaign=iprov&utm_content=beskrivning`,
    permanent: false,
  },
  {
    source: '/yt/iprov-guide',
    destination: `/artiklar/i-prov?${YT_UTM}&utm_campaign=iprov&utm_content=beskrivning`,
    permanent: false,
  },
  {
    source: '/yt/iprov-ova',
    destination: `/verktyg/rekryteringstester/prova?typ=iprov&${YT_UTM}&utm_campaign=iprov&utm_content=kommentar`,
    permanent: false,
  },
  // Jobbintervjufilmen (personlighetstestet på intervjun).
  {
    source: '/yt/personlighet-intervju',
    destination: `/verktyg/personlighetstest?${YT_UTM}&utm_campaign=personlighet-intervju&utm_content=beskrivning`,
    permanent: false,
  },
  {
    source: '/yt/personlighet-intervju-guide',
    destination: `/artiklar/personlighetstest-jobb-guide?${YT_UTM}&utm_campaign=personlighet-intervju&utm_content=beskrivning`,
    permanent: false,
  },
  {
    source: '/yt/personlighet-intervju-ova',
    destination: `/verktyg/personlighetstest?${YT_UTM}&utm_campaign=personlighet-intervju&utm_content=kommentar`,
    permanent: false,
  },
  // Färgfilmen.
  {
    source: '/yt/farg',
    destination: `/verktyg/personlighetstest?${YT_UTM}&utm_campaign=farg&utm_content=beskrivning`,
    permanent: false,
  },
  {
    source: '/yt/farg-guide',
    destination: `/artiklar/personlighet-farg?${YT_UTM}&utm_campaign=farg&utm_content=beskrivning`,
    permanent: false,
  },
  {
    source: '/yt/farg-ova',
    destination: `/verktyg/personlighetstest?${YT_UTM}&utm_campaign=farg&utm_content=kommentar`,
    permanent: false,
  },
  // Filmen om testet och rapporten.
  {
    source: '/yt/testet',
    destination: `/verktyg/personlighetstest?${YT_UTM}&utm_campaign=yt-l8&utm_content=beskrivning`,
    permanent: false,
  },
  {
    source: '/yt/testet-guide',
    destination: `/personlighet/exempelrapport?${YT_UTM}&utm_campaign=yt-l8&utm_content=beskrivning`,
    permanent: false,
  },
  {
    source: '/yt/testet-ova',
    destination: `/verktyg/personlighetstest?${YT_UTM}&utm_campaign=yt-l8&utm_content=kommentar`,
    permanent: false,
  },
  // Shorten om blå (färgfilmen): artikeln om varför blå inte betyder noggrann.
  {
    source: '/yt/bla',
    destination: `/artiklar/bla-personlighet?${YT_UTM}&utm_campaign=farg&utm_content=beskrivning`,
    permanent: false,
  },
  // Polisfilmen (krav för att bli polis 2027).
  {
    source: '/yt/polis',
    destination: `/verktyg/rekryteringstester/prova?typ=iprov&${YT_UTM}&utm_campaign=polis&utm_content=beskrivning`,
    permanent: false,
  },
  {
    source: '/yt/polis-guide',
    destination: `/artiklar/krav-for-att-bli-polis?${YT_UTM}&utm_campaign=polis&utm_content=beskrivning`,
    permanent: false,
  },
  {
    source: '/yt/polis-ova',
    destination: `/verktyg/rekryteringstester/prova?typ=iprov&${YT_UTM}&utm_campaign=polis&utm_content=kommentar`,
    permanent: false,
  },
  // AI-filmen (kommer AI ta ditt jobb?): tabellen över alla yrken.
  {
    source: '/yt/ai',
    destination: `/artiklar/sakra-yrken-ai?${YT_UTM}&utm_campaign=ai-jobben&utm_content=beskrivning`,
    permanent: false,
  },
  {
    source: '/yt/ai-guide',
    destination: `/artiklar/kommer-ai-ta-mitt-jobb?${YT_UTM}&utm_campaign=ai-jobben&utm_content=beskrivning`,
    permanent: false,
  },
  {
    source: '/yt/ai-ova',
    destination: `/artiklar/sakra-yrken-ai?${YT_UTM}&utm_campaign=ai-jobben&utm_content=kommentar`,
    permanent: false,
  },
]

const nextConfig: NextConfig = {
  // Metadata i head för sökrobotar (teknisk SEO 2026-12-28, punkt 1,
  // docs/rapporter/teknisk-seo-gemensam-2026-12-28.md). Next strömmar
  // metadata i body på sidor som läser searchParams, och Google godtar
  // rel=canonical bara i head. Inställningen ERSÄTTER Nexts standardlista,
  // så hela listan står här: Googlebot plus HTML_LIMITED_BOT_UA_RE ordagrant
  // ur node_modules/next/dist/shared/lib/router/utils/html-bots.js i Next
  // 16.0.7. Skriven som literal, importeras inte från Nexts interna sökväg.
  // Kontrollera listan mot filen vid varje uppgradering av Next.
  htmlLimitedBots: /Googlebot|[\w-]+-Google|Google-[\w-]+|Chrome-Lighthouse|Slurp|DuckDuckBot|baiduspider|yandex|sogou|bitlybot|tumblr|vkShare|quora link preview|redditbot|ia_archiver|Bingbot|BingPreview|applebot|facebookexternalhit|facebookcatalog|Twitterbot|LinkedInBot|Slackbot|Discordbot|WhatsApp|SkypeUriPreview|Yeti|googleweblight/i,

  // Byggkatalogen går att flytta med NEXT_DIST_DIR. Utan den ligger bygget i
  // .next, precis som förut, och Vercel rör aldrig variabeln. Den finns för
  // att en QA-körning ska kunna bygga i .next-qa utan att slå sönder
  // dev-servern som redan står och tittar på .next. Byggkataloger som matchar
  // .next-* ligger i .gitignore.
  ...(process.env.NEXT_DIST_DIR ? { distDir: process.env.NEXT_DIST_DIR } : {}),

  // Inaktivera strict mode under utveckling för att undvika dubbla renderingar
  reactStrictMode: false,

  // Källkartor stannar i utvecklingsbygget. Produktionsbygget hade 189 MB
  // .map-filer av 263 MB i server/, alltså 72 procent av allt som deployas.
  // De filerna läser ingen i produktion, men de räknas mot bade Deployment
  // Storage och Functions Storage eftersom varje lambda drar med sin chunk.
  // Turbopack slår på serverkartor som standard, så de måste stängas av
  // explicit. Felsökning i produktion sker via Vercels loggar, inte via
  // kartor som ligger bredvid koden.
  productionBrowserSourceMaps: false,

  // Tree-shaka tunga barrel-paket sa bara anvanda exporter hamnar i bundlen.
  // Lucide importeras brett (manga ikoner per sida), framer-motion ar tungt.
  experimental: {
    optimizePackageImports: ['lucide-react', 'framer-motion', '@heroicons/react'],
    // Se noten vid productionBrowserSourceMaps: serverkartorna stod för
    // merparten av deploy-storleken utan att göra nytta i produktion.
    // serverSourceMaps styr webpack-vägen, turbopackSourceMaps den vi kör.
    // Båda behövs: bara den senare tar faktiskt bort filerna ur bygget.
    serverSourceMaps: false,
    turbopackSourceMaps: false,
  },

  // Turbopack konfiguration för att undvika workspace root varningar
  turbopack: {
    resolveAlias: {
      '@': './src',
    },
  },

  // Output file tracing root för att undvika lockfile varningar
  outputFileTracingRoot: process.cwd(),

  // KRITISKT: Explicit inkludera native binärfiler för Vercel deployment
  // Turbopack (Next.js 16 standard) inkluderar inte binärfiler automatiskt
  outputFileTracingIncludes: {
    '/api/letters/download': ['./node_modules/@sparticuz/chromium/**/*'],
    // CV-PDF:en bäddar in mallarnas typsnitt från disk (src/lib/cv/mallar/typsnitt-inbaddning.ts),
    // så att lambdan ger samma PDF som lokalt och aldrig hämtar typsnitt över nätet.
    '/api/cv/generate-formatted': ['./node_modules/@sparticuz/chromium/**/*', './public/fonts/cv/**/*'],
    // Personlighetsrapporten (P5): samma kedja, rapportens typsnitt läses från disk (rapport/typsnitt.server.ts).
    '/api/personlighet/rapport/*': ['./node_modules/@sparticuz/chromium/**/*', './public/fonts/rapport/**/*'],
    // pdf.js laddar sin arbetsfil (pdf.worker.mjs) med en dynamisk import som
    // spårningen inte ser; utan den faller sidbilderna.
    '/api/jobbcoachen/upload': ['./node_modules/@napi-rs/canvas/**/*', './node_modules/pdfjs-dist/legacy/build/**/*'],
    '/api/public/quick-score': ['./node_modules/@napi-rs/canvas/**/*', './node_modules/pdfjs-dist/legacy/build/**/*'],
    // Bild-PDF:er läses med OCR i funktionen (src/lib/cv-parser/ocr.ts).
    // Vår arbetstråd (ocr-trad.cjs) och tesseract.js egen arbetstråd startas
    // ur filsökvägar, och kärnan läser sin .wasm från disk, så spårningen ser
    // dem inte. Med här: trådskripten och deras beroenden, kärnorna (med och
    // utan simd; tesseract.js 7 väljer i praktiken varianten utan -lstm, men
    // båda tas med) och den svenska språkdatan. Inte .wasm.js-filerna, de är
    // webbläsarens variant. Saknas något blir det beskedet för bildbaserad
    // PDF, aldrig ett bildanrop till modellen.
    '/api/cv/upload': [
      './node_modules/@napi-rs/canvas/**/*',
      './node_modules/pdfjs-dist/legacy/build/**/*',
      './src/lib/cv-parser/ocr-trad.cjs',
      './node_modules/tesseract.js/package.json',
      './node_modules/tesseract.js/src/**/*',
      './node_modules/tesseract.js/node_modules/regenerator-runtime/**/*',
      './node_modules/tesseract.js-core/package.json',
      './node_modules/tesseract.js-core/tesseract-core{,-simd,-relaxedsimd}{,-lstm}.{js,wasm}',
      './node_modules/wasm-feature-detect/**/*',
      './node_modules/is-url/**/*',
      './node_modules/bmp-js/**/*',
      './node_modules/@tesseract.js-data/swe/4.0.0_best_int/swe.traineddata.gz',
    ],
    // Helskärmens sidor (src/lib/cv/mallar/sidbilder.ts): nedladdningens PDF-kedja
    // och pdf.js med @napi-rs/canvas som ritar sidorna.
    '/api/cv/sidor': ['./node_modules/@sparticuz/chromium/**/*', './public/fonts/cv/**/*', './node_modules/@napi-rs/canvas/**/*', './node_modules/pdfjs-dist/legacy/build/**/*'],
    '/api/public/cv/sidor': ['./node_modules/@sparticuz/chromium/**/*', './public/fonts/cv/**/*', './node_modules/@napi-rs/canvas/**/*', './node_modules/pdfjs-dist/legacy/build/**/*'],
    '/api/public/exempel/cv/sidor': ['./node_modules/@sparticuz/chromium/**/*', './public/fonts/cv/**/*', './node_modules/@napi-rs/canvas/**/*', './node_modules/pdfjs-dist/legacy/build/**/*'],
    // Delningsbilden för Räkna ut läser Schibsted Grotesk från disk (TTF).
    // Webbsidans woff2 i samma mapp bakas in av next/font och behövs inte här.
    '/api/og/rakna-ut/[slug]': ['./src/assets/fonts/**/*.ttf'],
    // Personlighetsdelningens bilder (P6): länkens bild och Spara bild, samma typsnitt.
    '/api/og/personlighet/[token]': ['./src/assets/fonts/**/*.ttf'],
    '/api/personlighet/delning/bild': ['./src/assets/fonts/**/*.ttf'],
    // Sidornas delningsbilder (opengraph-image.tsx via ogBild) läser samma
    // typsnitt. Nyckeln träffar varje rutt som heter opengraph-image, också
    // de som ritas vid anrop (per yrke och per bransch).
    'opengraph-image': ['./src/assets/fonts/**/*.ttf'],
  },

  // Markera dessa paket som externa för serverside bundling
  // (native bindings i .node-filer kan inte bundlas av Turbopack)
  // tesseract.js: arbetstråden hittas via __dirname, så paketet får inte buntas.
  serverExternalPackages: ['@sparticuz/chromium', 'puppeteer-core', '@napi-rs/canvas', 'pdfjs-dist', 'tesseract.js', 'tesseract.js-core'],

  // Tillåt TypeScript errors i builds (om det behövs)
  typescript: {
    ignoreBuildErrors: false,
  },
  
  // Anpassa webpack för att bättre hantera vissa moduler
  webpack: (config, { isServer, dev }) => {
    // Specifik hantering för PDF.js och pdf-parse
    if (isServer) {
      // @ts-ignore - config.externals kan vara undefined
      config.externals = [...(config.externals || []), 'pdfjs-dist', 'mammoth', 'canvas', 'pdf-parse', '@napi-rs/canvas', 'tesseract.js'];
    }
    
    // Lägg till node-polyfills
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        path: false,
        stream: false,
      };
    }
    
    // Optimera watchOptions för utveckling för att förhindra onödiga rebuilds
    if (dev) {
      config.watchOptions = {
        ...config.watchOptions,
        // Undvik att reagera på ändringar i node_modules
        ignored: ['**/node_modules/**', '**/.git/**'],
        // Aggregera alla ändringar under en kort period
        aggregateTimeout: 300,
        // Ändra till 'false' för att undvika polling
        poll: false,
      };
    }
    
    return config;
  },
  
  // Förhindra att statiska bilder optimeras under utveckling (kan orsaka onödiga rebuilds)
  images: {
    dangerouslyAllowSVG: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  
  // Ta bort swcMinify eftersom det inte längre känns igen i din version av Next.js
  // Minifiering hanteras numera automatiskt av Next.js

  // 301 Redirects för personligt brev exempel-galleri
  async redirects() {
    return [
      // Tvinga www-version (kanonisk domän). Google ser jobbcoach.ai och
      // www.jobbcoach.ai som tva separata sajter sa lange detta inte finns.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'jobbcoach.ai' }],
        destination: 'https://www.jobbcoach.ai/:path*',
        permanent: true,
      },
      ...YOUTUBE_KORTLANKAR,
      // SEO-svepet december 2026 (docs/seo-avstamning-2026-12-14.md, avsnitt 6):
      // varje spår har sin egen modul i src/lib/seo, och listorna läses här.
      ...OMDIRIGERINGAR_SVEP_A,
      ...OMDIRIGERINGAR_SVEP_B,
      ...OMDIRIGERINGAR_SVEP_C,
      // Omtaget av testklustret v3 (docs/plan-omtag-tester-v3-2026-12-28.md, avsnitt 4): sex 301:or.
      ...OMDIRIGERINGAR_OMTAG_V3,
      // Gästinbjudningarna och den kortkrävande provperioden är borttagna
      // (ägarens beslut 2026-09-22). Adresserna levde i mejl och externa
      // länkar, så de pekas om till prissidan i stället för att ge 404.
      { source: '/invite/:code', destination: '/priser', permanent: true },
      // /registrera har aldrig funnits som rutt, men paketreleasen 22 sep och
      // reklamkorten 23 sep länkade dit. Publika sidor CDN-cachas ett dygn, så
      // gamla länkar lever kvar en stund. Frågesträngen (paket) följer med.
      { source: '/registrera', destination: '/register', permanent: false },
      { source: '/trial-signup', destination: '/priser', permanent: true },
      { source: '/trial-signup/:path*', destination: '/priser', permanent: true },
      { source: '/dashboard/gastinbjudningar', destination: '/priser', permanent: true },
      { source: '/dashboard/invite-friends', destination: '/priser', permanent: true },
      // Testflödet etapp 0 (docs/plan-testflode-2026-11-20.md): de gamla
      // provsidorna har ersatts av övningsproven. Bara startsidorna flyttas;
      // gamla sessioner och resultat under /test/ står kvar. Appens tvilling
      // använder samma adresser (proxyn skriver om), så den följer med.
      { source: '/dashboard/tester/matrislogik-prov', destination: '/dashboard/tester/ovningsprov/logik', statusCode: 301 },
      { source: '/dashboard/tester/verbal-resonemang-prov', destination: '/dashboard/tester/ovningsprov/verbal', statusCode: 301 },
      { source: '/dashboard/tester/numeriskt-test-prov', destination: '/dashboard/tester/ovningsprov/numerisk', statusCode: 301 },
      // Mallsatsningen (plan-mallar avsnitt 5): den gamla mallstarten går till
      // provsidan, 308 med samma frågesträng (mall, typsnitt, yrke).
      { source: '/cv-mallar/start', destination: '/cv-mallar/prova', permanent: true },
      // SEO-strategen 2026-11-16 (Search Console): /cv-mallar är kanonisk och har
      // fått /verktyg/cv-mallar:s innehåll; Google bortsåg från canonical-taggen.
      { source: '/verktyg/cv-mallar', destination: '/cv-mallar', permanent: true },
      // SEO för CV-klustret 2026-11-17 (docs/plan-seo-cv-kluster-2026-11-17.md, B2):
      // de tre mallartiklarna slås ihop med /cv-mallar och /cv-mallar/word, och
      // piloten slår ihop fem yrkespar med exempelsidan. Ett hopp, inga kedjor.
      { source: '/artiklar/cv-mall-gratis-guide', destination: '/cv-mallar', permanent: true },
      { source: '/artiklar/cv-mall-word-gratis', destination: '/cv-mallar/word', permanent: true },
      { source: '/artiklar/cv-mall-pdf-gratis', destination: '/cv-mallar', permanent: true },
      { source: '/cv-mall-gratis-guide', destination: '/cv-mallar', permanent: true },
      { source: '/cv-mall-word-gratis', destination: '/cv-mallar/word', permanent: true },
      { source: '/cv-mallar/saljare', destination: '/cv-exempel/saljare', permanent: true },
      { source: '/cv-mallar/butikssaljare', destination: '/cv-exempel/butikssaljare', permanent: true },
      { source: '/cv-mallar/barnskotare', destination: '/cv-exempel/barnskotare', permanent: true },
      { source: '/cv-mallar/ingenjor', destination: '/cv-exempel/ingenjor', permanent: true },
      { source: '/cv-mallar/larare', destination: '/cv-exempel/larare', permanent: true },
      // Sammanslagningarna december 2026, del 1 (docs/plan-301-paket-2026-12-03.md):
      // tre brevguider slås ihop med skriva-personligt-brev-guide, som bär
      // deras avsnitt. Ett hopp, inga kedjor.
      { source: '/artiklar/hur-skriver-man-ett-personligt-brev', destination: '/artiklar/skriva-personligt-brev-guide', permanent: true },
      { source: '/artiklar/tips-pa-personligt-brev', destination: '/artiklar/skriva-personligt-brev-guide', permanent: true },
      { source: '/artiklar/bra-personligt-brev', destination: '/artiklar/skriva-personligt-brev-guide', permanent: true },
      // Del 2: kompetensklustret, tre källor in i två mål. mjuka-harda-kompetenser
      // står kvar (egen sökavsikt). Ett hopp, inga kedjor.
      { source: '/artiklar/olika-kompetenser-typer', destination: '/artiklar/vad-ar-kompetenser-guide', permanent: true },
      { source: '/artiklar/kompetenser-cv-guide', destination: '/artiklar/fardigheter-kompetenser-cv', permanent: true },
      { source: '/artiklar/fardigheter-cv-exempel', destination: '/artiklar/fardigheter-kompetenser-cv', permanent: true },
      // Rekryteringstester är produktnamnet och den adress folk skriver för hand.
      // Search Console 2026-11-19: okänd för Google, inga visningar eller länkar,
      // så det här är bekvämlighet mot 404, inte en SEO-flytt. Ett hopp.
      { source: '/rekryteringstester', destination: '/verktyg/rekryteringstester', permanent: true },
      // Redaktionen i stället för påhittade skribenter (docs/design/redaktionen-2026-12):
      // författarsidorna är borttagna och går till policysidan, karriärsidan till Om oss.
      { source: '/authors', destination: '/redaktionen', permanent: true },
      { source: '/authors/:slug*', destination: '/redaktionen', permanent: true },
      { source: '/karriar', destination: '/om-oss', permanent: true },
      // Gamla prefix-lösa artikel-URL:er (externa backlinks Google minns) → /artiklar/<slug>.
      // Åtgärdar "Not found (404)" i Search Console.
      ...[
        'byta-jobb-praktiska-tips',
        'byta-karriar-jobbsokande-guide',
        'hur-skriver-man-cv',
        'cv-och-personligt-brev',
        'referenser-cv',
        'exempel-pa-cv-guide',
        'skillnad-cv-personligt-brev',
        'vad-ar-ett-cv',
        'bra-cv-guide',
        'hur-ska-ett-cv-se-ut',
        'vanliga-misstag-personligt-brev',
        'hur-langt-ska-personligt-brev-vara',
        'personligt-brev-innehall-checklista',
        'personligt-brev-format-guide',
      ].map((slug) => ({
        source: `/${slug}`,
        destination: `/artiklar/${slug}`,
        permanent: true,
      })),
      // Gamla paths där slug bytt namn / flyttat till annan sektion.
      {
        source: '/hur-skriver-man-personligt-brev',
        destination: '/artiklar/skriva-personligt-brev-guide',
        permanent: true,
      },
      {
        source: '/personligt-brev-exempel-roller',
        // Generella-artikeln slås ihop med hubben i svepet (redirects-svep-a.ts), så målet är hubben direkt.
        destination: '/personligt-brev-exempel',
        permanent: true,
      },
      {
        source: '/personligt-brev-saljare',
        destination: '/personligt-brev-exempel/saljare',
        permanent: true,
      },
      // Gamla app-/verktygs-paths.
      { source: '/skapa-brev', destination: '/verktyg/personligt-brev', permanent: true },
      { source: '/skapa-cv', destination: '/verktyg/skapa-cv', permanent: true },
      { source: '/analysera-cv', destination: '/verktyg/cv-analys', permanent: true },
      // Yrkesspecifika personliga brev exempel
      {
        source: '/artiklar/personligt-brev-underskoterska',
        destination: '/personligt-brev-exempel/underskoterska',
        permanent: true,
      },
      {
        source: '/artiklar/personligt-brev-sjukskoterska',
        destination: '/personligt-brev-exempel/sjukskoterska',
        permanent: true,
      },
      {
        source: '/artiklar/personligt-brev-larare',
        destination: '/personligt-brev-exempel/larare',
        permanent: true,
      },
      {
        source: '/artiklar/personligt-brev-student',
        destination: '/personligt-brev-exempel/student',
        permanent: true,
      },
      {
        source: '/artiklar/personligt-brev-sommarjobb',
        destination: '/personligt-brev-exempel/sommarjobb',
        permanent: true,
      },
      {
        source: '/artiklar/personligt-brev-administrator',
        destination: '/personligt-brev-exempel/administrator',
        permanent: true,
      },
      {
        source: '/artiklar/personligt-brev-forskollarare',
        destination: '/personligt-brev-exempel/forskollarare',
        permanent: true,
      },
      {
        source: '/artiklar/personligt-brev-handlaggare',
        destination: '/personligt-brev-exempel/handlaggare',
        permanent: true,
      },
      {
        source: '/artiklar/personligt-brev-ingenjor',
        destination: '/personligt-brev-exempel/ingenjor',
        permanent: true,
      },
      {
        source: '/artiklar/personligt-brev-it',
        destination: '/personligt-brev-exempel/it-konsult',
        permanent: true,
      },
      {
        source: '/artiklar/personligt-brev-kurator',
        destination: '/personligt-brev-exempel/kurator',
        permanent: true,
      },
      {
        source: '/artiklar/personligt-brev-lagerarbetare',
        destination: '/personligt-brev-exempel/lagerarbetare',
        permanent: true,
      },
      {
        source: '/artiklar/personligt-brev-lakare',
        destination: '/personligt-brev-exempel/lakare',
        permanent: true,
      },
      {
        source: '/artiklar/personligt-brev-receptionist',
        destination: '/personligt-brev-exempel/receptionist',
        permanent: true,
      },
      {
        source: '/artiklar/personligt-brev-stadare',
        destination: '/personligt-brev-exempel/lokalvardare',
        permanent: true,
      },
      {
        source: '/artiklar/personligt-brev-lokalvardare',
        destination: '/personligt-brev-exempel/lokalvardare',
        permanent: true,
      },
      // Redirect gamla stadare-URL till lokalvardare
      {
        source: '/personligt-brev-exempel/stadare',
        destination: '/personligt-brev-exempel/lokalvardare',
        permanent: true,
      },
      {
        source: '/artiklar/personligt-brev-barnskotare',
        destination: '/personligt-brev-exempel/barnskotare',
        permanent: true,
      },
      {
        source: '/artiklar/personligt-brev-butikssaljare',
        destination: '/personligt-brev-exempel/butikssaljare',
        permanent: true,
      },
      {
        source: '/artiklar/personligt-brev-saljare',
        destination: '/personligt-brev-exempel/saljare',
        permanent: true,
      },
      {
        source: '/artiklar/personligt-brev-ekonomiassistent',
        destination: '/personligt-brev-exempel/ekonomiassistent',
        permanent: true,
      },
      {
        source: '/artiklar/personligt-brev-personlig-assistent',
        destination: '/personligt-brev-exempel/personlig-assistent',
        permanent: true,
      },
      {
        source: '/artiklar/personligt-brev-butiksbitrade',
        destination: '/personligt-brev-exempel/butiksbitrade',
        permanent: true,
      },
      {
        source: '/artiklar/personligt-brev-butiksmedarbetare',
        destination: '/personligt-brev-exempel/butiksbitrade',
        permanent: true,
      },
      {
        source: '/artiklar/personligt-brev-servitris',
        destination: '/personligt-brev-exempel/servitris-restaurangbitrade',
        permanent: true,
      },
      {
        source: '/artiklar/personligt-brev-restaurangbitrade',
        destination: '/personligt-brev-exempel/servitris-restaurangbitrade',
        permanent: true,
      },
      {
        source: '/artiklar/personligt-brev-chef',
        destination: '/personligt-brev-exempel/chef',
        permanent: true,
      },
      {
        source: '/artiklar/personligt-brev-projektledare',
        destination: '/personligt-brev-exempel/projektledare',
        permanent: true,
      },
      {
        source: '/artiklar/personligt-brev-stadare-ny',
        destination: '/personligt-brev-exempel/lokalvardare',
        permanent: true,
      },
      // Sammanslagningar 2026-09-23 (analys-seo-tillvaxt, åtgärd 3 och 6):
      // översikten om rekryteringstester lever nu på verktygssidan, och
      // metodartikeln om avslutningar är inbakad i exempelartikeln.
      {
        source: '/artiklar/rekryteringstester-guide',
        destination: '/verktyg/rekryteringstester',
        permanent: true,
      },
      {
        source: '/artiklar/hur-avslutar-man-personligt-brev',
        destination: '/artiklar/personligt-brev-avslutning-exempel',
        permanent: true,
      },
      // Generella exempel-artiklar som redirectar till galleriet
      {
        source: '/artiklar/personligt-brev-exempel-roller',
        destination: '/personligt-brev-exempel',
        permanent: true,
      },
      {
        source: '/artiklar/personligt-brev-exempel-unga',
        destination: '/personligt-brev-exempel/student',
        permanent: true,
      },
      // Yrkesspecifika artiklar som tas bort och redirectas till exempelsidor
      {
        source: '/artiklar/personligt-brev-chefsroll',
        destination: '/personligt-brev-exempel/chef',
        permanent: true,
      },
      {
        source: '/artiklar/personligt-brev-forsta-jobb',
        destination: '/personligt-brev-exempel/student',
        permanent: true,
      },
      {
        source: '/artiklar/personligt-brev-vard-omsorg',
        destination: '/personligt-brev-exempel/sjukskoterska',
        permanent: true,
      },
      // OBS: Lägg INTE till redirects för nya yrken automatiskt!
      // Endast yrken som hade gamla artiklar under /artiklar/personligt-brev-* behöver redirects
    ]
  },

  // Videorna i public/videos har versionen i filnamnet (tester-v3-...) och
  // ändras aldrig under samma namn, så de får cachas ett år. Utan regeln ger
  // Vercel statiska filer max-age=0 och varje uppspelning hämtar om filen.
  async headers() {
    return [
      {
        source: '/videos/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
      // Exempelrapporten (P5): publik men noindex, både i metadata och som header.
      {
        source: '/personlighet/exempelrapport',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
      },
      // Delade personlighetsresultat (P6): noindex i metadata och som header.
      // Ingen spärr i robots.txt (då kan sökmotorn inte läsa noindex), inte i
      // sajtkartan. Sidan är dynamisk (force-dynamic), så en borttagen länk
      // slår igenom direkt och inget ligger i dygnscachen.
      {
        source: '/personlighet/delat/:token',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
      },
    ]
  },

  // Räkna ut: en länk med kalkylatorns nyckelparameter visar den delade vyn,
  // som räknar resultatet på servern och pekar og:image på resultatets bild
  // (/api/og/rakna-ut/<slug>). Utan parametrar är sidan statisk som förut.
  // Nyckeln per kalkylator står i NYCKEL i src/lib/rakna/delning.ts, och
  // testet i src/lib/rakna/__tests__/delning.test.ts håller listorna i takt.
  async rewrites() {
    const nyckel: Record<string, string> = {
      'lon-efter-skatt': 'lon',
      uppsagningstid: 'vem',
      semesterersattning: 'lage',
      'timlon-till-manadslon': 'belopp',
      loneforhandling: 'lon',
      'vad-kostar-en-anstalld': 'lon',
      felrekrytering: 'lon',
      sourcing: 'kanal',
      traffsakerhet: 'metod',
    }
    return {
      beforeFiles: Object.entries(nyckel).map(([slug, key]) => ({
        source: `/rakna-ut/${slug}`,
        has: [{ type: 'query' as const, key }],
        destination: `/rakna-ut/${slug}/delad`,
      })),
      afterFiles: [],
      fallback: [],
    }
  },
};

export default nextConfig;